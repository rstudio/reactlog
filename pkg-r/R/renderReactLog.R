#' @export
#' @rdname reactlog_show
#' @param session_token token to be used to subset which session is displayed.
#'   Defaults to all sessions.
#' @param source_file Optional paths to the app's R source files. A path can
#'   be a file or a directory; a directory adds every `.R` file in it. Name a
#'   directory to choose the folder name shown in the report, for example
#'   `c(radiant.data = system.file("app", package = "radiant.data"))`. The
#'   report shows these files in the App code tab. Files that the log names and
#'   that exist on this computer are added too. Set the `reactlog.source_file`
#'   option to show source in a local app's live report.
#' @param video_file Optional WebM recording. Keep it next to the exported HTML.
reactlog_render <- function(
  log, session_token = NULL, time = TRUE,
  source_file = getOption("reactlog.source_file"), video_file = NULL
) {
  log <- reactlog_upgrade(log)
  json <- as.character(reactlog_write(log, file = NULL, session_token = session_token))
  sources <- read_sources(c(source_file, logged_source_files(log)))
  if (length(sources)) {
    json <- paste0(
      '{"log":', json, ',"sources":',
      jsonlite::toJSON(sources, auto_unbox = TRUE), "}"
    )
  }
  # A trace label may contain HTML, including a closing script tag.
  json <- gsub("<", "\\u003c", json, fixed = TRUE)
  json <- gsub(">", "\\u003e", json, fixed = TRUE)
  json <- gsub("&", "\\u0026", json, fixed = TRUE)

  read_asset <- function(name) {
    path <- system.file("report", name, package = "reactlog", mustWork = TRUE)
    paste(readLines(path, encoding = "UTF-8", warn = FALSE), collapse = "\n")
  }
  html <- read_asset("reactlog.html")
  video_src <- if (is.null(video_file)) "" else utils::URLencode(
    basename(video_file), reserved = TRUE, repeated = TRUE
  )
  fields <- c(
    THEME = "dark", TITLE = "Shiny App", CALCULATION_TIME = if (isTRUE(time)) "true" else "false",
    CSS = read_asset("reactlog.css"), SCRIPT = read_asset("reactlog.js"),
    DATA = json, RAW_SOURCE = "null", SOURCE_HTML = "",
    VIDEO_BEGIN = if (is.null(video_file)) "<!--" else "",
    VIDEO_END = if (is.null(video_file)) "-->" else "",
    VIDEO_SRC = video_src
  )
  # Substitute only in the template. Labels and source can contain placeholder names.
  slots <- gregexpr("__REACTLOG_([A-Z_]+)__", html, perl = TRUE)
  keys <- sub("^__REACTLOG_(.+)__$", "\\1", regmatches(html, slots)[[1]])
  stopifnot(all(keys %in% names(fields)))
  regmatches(html, slots) <- list(unname(fields[keys]))

  file <- tempfile(fileext = ".html")
  write_utf8(html, file = file)
  file
}

# Files that the log's source references name, when they can still be read here.
logged_source_files <- function(log) {
  files <- lapply(log, function(entry) if (is.list(entry)) entry$srcfile)
  files <- unique(as.character(unlist(files)))
  files <- files[!is.na(files) & nzchar(files)]
  files[file.exists(files) & !dir.exists(files)]
}

# Read files and directories of R code into a named list of file contents.
# A directory gives "<folder>/<path in folder>"; a file gives its base name.
read_sources <- function(paths) {
  if (!length(paths)) return(list())
  labels <- names(paths)
  if (is.null(labels)) labels <- rep("", length(paths))
  found <- lapply(seq_along(paths), function(i) {
    path <- paths[[i]]
    if (!dir.exists(path)) {
      name <- if (nzchar(labels[[i]])) labels[[i]] else basename(path)
      return(data.frame(name = name, path = path))
    }
    files <- list.files(path, pattern = "\\.[rR]$", recursive = TRUE)
    folder <- if (nzchar(labels[[i]])) labels[[i]] else basename(normalizePath(path))
    data.frame(name = file.path(folder, files, fsep = "/"), path = file.path(path, files))
  })
  found <- do.call(rbind, found)
  found <- found[!duplicated(normalizePath(found$path, mustWork = TRUE)), ]
  found$name <- make.unique(found$name)
  lapply(stats::setNames(found$path, found$name), function(path) {
    paste(readLines(path, encoding = "UTF-8", warn = FALSE), collapse = "\n")
  })
}
