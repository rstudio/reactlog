#' Record a local Shiny app
#'
#' Open a local Shiny app in Chrome and record browser actions, the Shiny
#' reactlog, and a WebM video. Click **Finish recording** in the app to save
#' the files. Open the returned HTML file to play the video alongside the
#' timeline. Keep the WebM next to the report.
#'
#' @param app_dir Directory containing the Shiny app. When it contains
#'   `app.R`, the report includes that file in the App code tab.
#' @param output_dir New directory for `reactlog.html`, `reactlog.json`,
#'   and `recording.webm`.
#' @param interact Optional function that receives a headless Chromote
#'   session. The recording ends when the function returns.
#' @return The path to the HTML report, invisibly.
#' @details Requires Chrome or Chromium, FFmpeg on `PATH`, and the R packages
#'   chromote, callr, httpuv, processx, and shiny. The video shows everything
#'   visible in the app tab, including any information you enter.
#' @export
reactlog_record <- function(app_dir, output_dir = "reactlog-recording", interact = NULL) {
  for (pkg in c("callr", "chromote", "httpuv", "processx", "shiny")) {
    if (!requireNamespace(pkg, quietly = TRUE)) {
      stop("Install ", pkg, " to record a Shiny app.", call. = FALSE)
    }
  }
  chrome <- chromote::find_chrome()
  ffmpeg <- Sys.which("ffmpeg")
  if (is.null(chrome) || !nzchar(ffmpeg)) {
    stop("Recording requires Chrome or Chromium and FFmpeg on PATH.", call. = FALSE)
  }

  app_dir <- normalizePath(app_dir, mustWork = TRUE)
  if (file.exists(output_dir)) stop("Choose a new output directory.", call. = FALSE)
  dir.create(dirname(output_dir), recursive = TRUE, showWarnings = FALSE)
  output_dir <- file.path(normalizePath(dirname(output_dir), mustWork = TRUE), basename(output_dir))
  work <- tempfile(".reactlog-", tmpdir = dirname(output_dir))
  dir.create(work, mode = "0700")
  on.exit(unlink(work, recursive = TRUE), add = TRUE)
  output <- file.path(work, "report")
  dir.create(output)

  host <- "127.0.0.1"
  app_port <- httpuv::randomPort()
  trace_route <- paste0("/", basename(tempfile("reactlog-trace-")))
  app <- callr::r_bg(
    function(app_dir, host, port, trace_route) {
      # keep.source lets Shiny log the file and lines of each reactive.
      options(shiny.reactlog = TRUE, keep.source = TRUE)
      app <- shiny::shinyAppDir(app_dir)
      handler <- app$httpHandler
      app$httpHandler <- function(req) {
        if (!identical(req$PATH_INFO, trace_route)) return(handler(req))
        session <- shiny::parseQueryString(req$QUERY_STRING)$session
        if (is.null(session) || !nzchar(session)) return(shiny::httpResponse(400L))
        log <- reactlog::reactlog_write(shiny::reactlog(), file = NULL, session_token = session)
        shiny::httpResponse(content_type = "application/json", content = log)
      }
      shiny::runApp(app, host = host, port = port, launch.browser = FALSE)
    },
    args = list(app_dir, host, app_port, trace_route),
    stdout = file.path(work, "shiny-output.log"),
    stderr = file.path(work, "shiny.log"),
    supervise = TRUE
  )
  on.exit(app$kill_tree(), add = TRUE, after = FALSE)
  wait_for_recording_port(app, app_port, "Shiny")

  chrome_port <- httpuv::randomPort()
  chrome_process <- processx::process$new(
    chrome,
    args = c(
      chromote::default_chrome_args(),
      if (!is.null(interact)) "--headless",
      paste0("--user-data-dir=", file.path(work, "chrome")),
      paste0("--remote-debugging-port=", chrome_port),
      paste0("--remote-allow-origins=http://", host, ":", chrome_port),
      "--no-first-run", "about:blank"
    ),
    stderr = file.path(work, "chrome.log"),
    cleanup_tree = TRUE,
    supervise = TRUE
  )
  on.exit(chrome_process$kill_tree(), add = TRUE, after = FALSE)
  wait_for_recording_port(chrome_process, chrome_port, "Chrome")

  browser <- chromote::Chromote$new(browser = chromote::ChromeRemote$new(host, chrome_port))
  on.exit(browser$close(), add = TRUE, after = FALSE)
  page <- browser$new_session(width = 1024, height = 720)
  page$Page$bringToFront()
  script <- system.file("record-actions.js", package = "reactlog", mustWork = TRUE)
  page$Page$addScriptToEvaluateOnNewDocument(source = paste(readLines(script), collapse = "\n"))

  frames <- new.env(parent = emptyenv())
  frames$times <- numeric()
  save_frame <- function(data, time) {
    file <- file.path(work, sprintf("%06d.jpg", length(frames$times) + 1L))
    writeBin(jsonlite::base64_dec(data), file)
    frames$times <- c(frames$times, time)
  }
  # Chrome can skip compositor frames when the page settles quickly.
  save_frame(page$Page$captureScreenshot(format = "jpeg")$data, as.numeric(Sys.time()))
  disconnect <- page$Page$screencastFrame(function(frame) {
    if (!is.null(frame$metadata$timestamp)) save_frame(frame$data, frame$metadata$timestamp)
    page$Page$screencastFrameAck(frame$sessionId, wait_ = FALSE)
  })
  on.exit(disconnect(), add = TRUE, after = FALSE)
  page$Page$startScreencast(format = "jpeg", quality = 80L, maxWidth = 1024L, maxHeight = 720L)
  page$go_to(paste0("http://", host, ":", app_port))

  js_value <- function(code) {
    result <- page$Runtime$evaluate(code, returnByValue = TRUE, awaitPromise = TRUE)
    if (!is.null(result$exceptionDetails)) {
      details <- result$exceptionDetails
      stop(details$text, "\n", details$exception$description, call. = FALSE)
    }
    result$result$value
  }
  js_value("window.reactlogCapture.waitForSession()")
  if (is.null(interact)) {
    js_value("window.reactlogCapture.addFinishButton()")
    message("Interact with the app in Chrome, then click Finish recording.")
    while (!isTRUE(js_value("window.reactlogCapture.finished"))) Sys.sleep(0.15)
  } else {
    interact(page)
  }
  actions <- js_value("window.reactlogCapture.actions")
  page$Page$stopScreencast()
  save_frame(page$Page$captureScreenshot(format = "jpeg")$data, as.numeric(Sys.time()))
  frame_times <- frames$times

  raw_log <- js_value(sprintf(
    "window.reactlogCapture.readTrace(%s)", jsonlite::toJSON(trace_route, auto_unbox = TRUE)
  ))
  log <- jsonlite::fromJSON(raw_log, simplifyVector = FALSE)
  if (!length(log)) stop("Shiny did not produce a reactlog for this session.", call. = FALSE)
  log <- c(log, actions)
  times <- vapply(log, function(event) event$time, numeric(1))
  log <- lapply(order(times), function(i) {
    event <- log[[i]]
    event$time <- max(0, times[[i]] - frame_times[[1]])
    event
  })
  attr(log, "version") <- "1"

  # Keep the elapsed time between Chrome frames, including pauses between actions.
  frame_files <- sprintf("file '%06d.jpg'", seq_along(frame_times))
  durations <- c(pmax(0.001, diff(frame_times)), 0.15)
  writeLines(c(
    as.vector(rbind(frame_files, sprintf("duration %.6f", durations))),
    utils::tail(frame_files, 1L)
  ), file.path(work, "frames.txt"))
  video <- file.path(output, "recording.webm")
  processx::run(ffmpeg, c(
    "-loglevel", "error", "-f", "concat", "-i", "frames.txt",
    "-vf", "fps=20,scale=trunc(iw/2)*2:trunc(ih/2)*2",
    "-c:v", "libvpx-vp9", "-pix_fmt", "yuv420p", video
  ), wd = work)

  reactlog_write(log, file.path(output, "reactlog.json"))
  source_file <- file.path(app_dir, "app.R")
  html <- reactlog_render(
    log, source_file = if (file.exists(source_file)) source_file else app_dir, video_file = video
  )
  stopifnot(file.copy(html, file.path(output, "reactlog.html")))
  if (file.exists(output_dir) || !file.rename(output, output_dir)) {
    stop("Could not save the recording in ", output_dir, call. = FALSE)
  }
  invisible(file.path(output_dir, "reactlog.html"))
}

wait_for_recording_port <- function(process, port, name) {
  deadline <- Sys.time() + 20
  while (process$is_alive() && Sys.time() < deadline) {
    connection <- tryCatch(
      suppressWarnings(socketConnection("127.0.0.1", port, open = "r+b", timeout = 1)),
      error = function(err) NULL
    )
    if (!is.null(connection)) {
      close(connection)
      return(invisible())
    }
    Sys.sleep(0.05)
  }
  stop(name, " could not start.\n", paste(readLines(process$get_error_file()), collapse = "\n"),
       call. = FALSE)
}
