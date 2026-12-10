test_that("backslashes in the log are kept in the rendered page", {
  log <- list(list(
    action = "define", reactId = "r1", label = "a\\b\"c\\",
    type = "observable", session = NULL, time = 1
  ))
  attr(log, "version") <- "1"
  file <- reactlog_render(log)
  html <- paste(readLines(file, warn = FALSE), collapse = "\n")

  expect_true(grepl("\"a\\\\b\\\"c\\\\\"", html, fixed = TRUE))
})

test_that("reactlog_show() passes ... to reactlog_render()", {
  log <- structure(list(), version = "1")
  local_mocked_bindings(browseURL = function(...) NULL, .package = "utils")
  expect_no_error(reactlog_show(log, session_token = "abc"))
  # no message match: "unused argument" is translated in other locales
  expect_error(reactlog_show(log, foo = 1))
})

test_that("reactlog_show() defaults to shiny::reactlog()", {
  skip_if_not_installed("shiny")
  called <- FALSE
  local_mocked_bindings(
    reactlog = function() {
      called <<- TRUE
      structure(list(), version = "1")
    },
    .package = "shiny"
  )
  local_mocked_bindings(browseURL = function(...) NULL, .package = "utils")
  reactlog_show()
  expect_true(called)
})

test_that("reactlog_read() reads back what reactlog_write() wrote", {
  log <- list(list(
    action = "define", reactId = "r1", label = "a\\b\"c\\",
    type = "observable", session = NULL, time = 1
  ))
  attr(log, "version") <- "1"
  file <- tempfile(fileext = ".json")
  on.exit(unlink(file))
  reactlog_write(log, file)

  log2 <- reactlog_read(file)
  expect_identical(attr(log2, "version"), "1")
  expect_identical(reactlog_write(log2, NULL), reactlog_write(log, NULL))
  expect_no_error(reactlog_render(log2))
})

test_that("reactlog_show opens a self-contained report filtered to the session", {
  entries <- list(
    list(action = "define", reactId = "global-node", type = "observable"),
    list(action = "define", reactId = "local-node", session = "first",
         label = "</script> & __REACTLOG_TITLE__"),
    list(action = "define", reactId = "other-session-node", session = "second")
  )
  log <- structure(entries, version = "1")
  json <- tempfile(fileext = ".json")
  on.exit(unlink(json))
  reactlog_write(log, json)
  local_mocked_bindings(browseURL = identity, .package = "utils")
  from_log <- reactlog_show(log, session_token = "first", time = FALSE)
  from_json <- reactlog_show(json, session_token = "first", time = FALSE)
  lines <- readLines(from_log, encoding = "UTF-8")
  expect_identical(readLines(from_json, encoding = "UTF-8"), lines)
  html <- paste(lines, collapse = "\n")
  expect_match(html, 'id="scrubber-range"', fixed = TRUE)
  expect_match(html, 'data-calculation-time="false"', fixed = TRUE)
  expect_match(html, "global-node", fixed = TRUE)
  expect_match(html, "local-node", fixed = TRUE)
  expect_false(grepl("other-session-node", html, fixed = TRUE))
  # Recover the inline JSON exactly as the browser receives it.
  data <- sub("(?s)^.*?let reactlogData = (.*?);\\n    let rawAppSource =.*$", "\\1", html,
              perl = TRUE)
  expect_identical(jsonlite::fromJSON(data, simplifyVector = FALSE)[[2]]$label, entries[[2]]$label)
  expect_false(grepl("</script>", data, fixed = TRUE))
  expect_false(grepl("<script src=", html, fixed = TRUE))
})

test_that("reactlog_render embeds several source files and directories", {
  app <- tempfile("app")
  dir.create(file.path(app, "tools"), recursive = TRUE)
  on.exit(unlink(app, recursive = TRUE))
  writeLines("x <- 1", file.path(app, "server.R"))
  writeLines("y <- 2", file.path(app, "tools", "plot.R"))
  writeLines("not code", file.path(app, "notes.txt"))
  extra <- tempfile(fileext = ".R")
  writeLines("z <- 3", extra)

  sources <- read_sources(c(pkg = app, extra))
  expect_equal(names(sources), c("pkg/server.R", "pkg/tools/plot.R", basename(extra)))
  expect_equal(sources[["pkg/tools/plot.R"]], "y <- 2")

  log <- list(list(action = "createContext", ctxId = "ctx1", srcfile = extra, session = NULL))
  attr(log, "version") <- "1"
  html <- paste(readLines(reactlog_render(log, source_file = app)), collapse = "\n")
  expect_match(html, paste0(basename(app), "/tools/plot.R"), fixed = TRUE)
  expect_match(html, "z \\u003c- 3", fixed = TRUE)
})

test_that("reactlog_show opens the saved report in its recording directory", {
  recording <- tempfile("saved #100% session ")
  dir.create(recording)
  on.exit(unlink(recording, recursive = TRUE))
  local_mocked_bindings(browseURL = identity, .package = "utils")
  expect_error(reactlog_show(recording), "missing reactlog.html", fixed = TRUE)

  report <- file.path(recording, "reactlog.html")
  writeLines('<video src="recording.webm"></video>', report)
  file.create(file.path(recording, "recording.webm"))

  url <- reactlog_show(recording)
  expect_match(url, "^file://")
  expect_match(url, "saved%20%23100%25%20session%20", fixed = TRUE)
  expect_true(endsWith(utils::URLdecode(url), normalizePath(report, winslash = "/")))
})
