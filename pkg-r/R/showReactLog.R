


#' Reactive Log Visualizer
#'
#' Provides an interactive browser-based tool for visualizing reactive
#' dependencies and execution in your application.
#'
#' To use the reactive log visualizer, start with a fresh R session and
#' run the command \code{reactlog_enable()}; then launch your
#' application in the usual way (e.g. using [shiny::runApp()]). At
#' any time you can hit \preformatted{Ctrl+F3}
#' (or for Mac users, \preformatted{Cmd+F3}) in your
#' web browser to launch the reactive log visualization.
#'
#' The reactive log visualization only includes reactive activity up
#' until the time the report was loaded. If you want to see more recent
#' activity, refresh the browser.
#'
#' When given a recording directory, `reactlog_show()` opens the saved
#' `reactlog.html` beside its video. The `time` and `...` arguments apply when
#' rendering a log object or JSON file.
#'
#' Note that Shiny does not distinguish between reactive dependencies
#' that "belong" to one Shiny user session versus another, so the
#' visualization will include all reactive activity that has taken place
#' in the process, not just for a particular application or session.
#'
#' As an alternative to pressing \preformatted{Ctrl/Cmd+F3}--for example, if you
#' are using reactives outside of the context of a Shiny
#' application--you can run the [shiny::reactlogShow()] function, which will
#' generate the reactive log visualization as a static HTML file and
#' launch it in your default browser. In this case, refreshing your
#' browser will not load new activity into the report; you will need to
#' call [shiny::reactlogShow()] explicitly.
#'
#' For security and performance reasons, do not enable the reactlog
#' in production environments. When the option is
#' enabled, it's possible for any user of your app to see at least some
#' of the source code of your reactive expressions and observers.
#'
#' @param log A Shiny log object. `reactlog_show()` also accepts the path to a
#'   JSON file from [reactlog_write()] or a directory from [reactlog_record()].
#'   If omitted in `reactlog_show()`, uses [shiny::reactlog()].
#' @param time A boolean that specifies whether or not to display the
#' time that each reactive takes to calculate a result.
#' @param ... Arguments passed on to `reactlog_render()`, such as `session_token`.
#' @seealso [shiny::reactlogShow()] and
#' [reactlog::reactlog_enable()]
#' @export
#' @examples
#'
#' \dontrun{
#' library(shiny)
#' library(reactlog)
#'
#' # tell shiny to log reactivity
#' reactlog_enable()
#'
#' # run a shiny app
#' app <- system.file("examples/01_hello", package = "shiny")
#' runApp(app)
#'
#' # once app has closed, display reactlog
#' reactlog_show()
#'
#' # Reopen a saved JSON log or a recording directory
#' reactlog_show("reactlog.json")
#' reactlog_show("reactivity-recording")
#' }

reactlog_show <- function(log = shiny::reactlog(), time = TRUE, ...) {
  if (is.character(log) && length(log) == 1L && is.null(attr(log, "version"))) {
    if (dir.exists(log)) {
      report <- file.path(log, "reactlog.html")
      if (!utils::file_test("-f", report)) {
        stop("Recording directory is missing reactlog.html: ", log, call. = FALSE)
      }
      # Encode path characters while preserving file URL separators.
      path <- normalizePath(report, winslash = "/", mustWork = TRUE)
      path <- utils::URLencode(enc2utf8(path), reserved = TRUE, repeated = TRUE)
      path <- gsub("%2F", "/", path, fixed = TRUE)
      path <- sub("^([A-Za-z])%3A/", "/\\1:/", path)
      return(utils::browseURL(paste0("file://", sub("^//", "", path))))
    }
    if (!utils::file_test("-f", log)) {
      stop("Expected a Reactlog JSON file or recording directory: ", log, call. = FALSE)
    }
    log <- reactlog_read(log)
  }
  file <- reactlog_render(log, time = as.logical(time), ...)
  utils::browseURL(file)
}

#' Write reactlog
#'
#' Write the reactlog to a file.  If a session token is provided, all reactive
#' interactions will be subsetted to either the global session or the
#' session provided.
#'
#' @param log produced by shiny to be written
#' @param file location of output file. If a \code{NULL} file is given, the
#'   json representation is return.
#' @param session_token Session token identifier to be used when subsetting the
#'   complete reactlog
#' @seealso [reactlog_read()] to read the file back in.
#' @export
#' @examples
#' \dontrun{
#' reactlog_write(shiny::reactlog(), "reactlog.json")
#' log <- reactlog_read("reactlog.json")
#' reactlog_show(log)
#' }
reactlog_write <- function(log, file = stdout(), session_token = NULL) {
  if (!is.null(session_token)) {
    log <- Filter(
      function(x) {
        is.null(x$session) || identical(x$session, session_token)
      },
      log
    )
  }
  json <- jsonlite::toJSON(
    log, pretty = TRUE,
    # from shiny pkg
    null = "null", na = "null",
    auto_unbox = TRUE, digits = getOption("shiny.json.digits", 16),
    use_signif = TRUE, force = TRUE, POSIXt = "ISO8601", UTC = TRUE,
    rownames = FALSE, keep_vec_names = TRUE, strict_atomic = TRUE
  )
  if (is.null(file)) {
    # return the json as a character string
    json
  } else {
    # write to the file connection
    write_utf8(json, file = file)
  }
}

#' Read reactlog
#'
#' Read a reactlog written by [reactlog_write()], so it can be passed to
#' [reactlog_show()] or [reactlog_render()].
#'
#' @param file JSON file written by [reactlog_write()].
#' @return The reactlog: a list of log entries with a `version` attribute.
#' @export
reactlog_read <- function(file) {
  log <- jsonlite::read_json(file, simplifyVector = FALSE)
  # ponytail: the JSON has no version field; "1" is the only version so far
  attr(log, "version") <- "1"
  log
}

write_utf8 <- function(x, file, ...) {
  writeLines(enc2utf8(x), file, ..., useBytes = TRUE)
}
