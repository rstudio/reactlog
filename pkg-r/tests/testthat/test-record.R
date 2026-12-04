test_that("a Chromote recording contains the user action, WebM, and app source", {
  skip_if_not_installed("shiny")
  skip_if_not_installed("chromote")
  skip_if_not_installed("callr")
  skip_if_not_installed("httpuv")
  skip_if(Sys.which("ffmpeg") == "")
  skip_if(is.null(chromote::find_chrome()))

  app <- tempfile()
  output <- tempfile()
  dir.create(app)
  on.exit(unlink(c(app, output), recursive = TRUE))
  writeLines(c(
    "library(shiny)",
    'ui <- fluidPage(actionButton("go", "Go"), textOutput("result"))',
    "server <- function(input, output) { output$result <- renderText(input$go) }",
    "shinyApp(ui, server)"
  ), file.path(app, "app.R"))

  report <- reactlog_record(app, output, interact = function(browser) {
    browser$Runtime$evaluate('document.querySelector("#go").click()')
    result <- browser$Runtime$evaluate(
      'new Promise(resolve => {
        const result = document.querySelector("#result");
        if (result.textContent === "1") return resolve(result.textContent);
        const observer = new MutationObserver(() => {
          if (result.textContent === "1") {
            observer.disconnect();
            resolve(result.textContent);
          }
        });
        observer.observe(result, {childList: true, subtree: true});
      })',
      awaitPromise = TRUE, returnByValue = TRUE
    )
    expect_identical(result$result$value, "1")
  })

  log <- reactlog_read(file.path(output, "reactlog.json"))
  clicks <- Filter(function(event) {
    identical(event$action, "userAction") && identical(event$details, "Clicked go")
  }, log)
  expect_identical(vapply(clicks, function(event) event$label, ""), "go")
  expect_true(any(vapply(log, function(event) identical(event$label, "output$result"), TRUE)))
  expect_identical(
    readBin(file.path(output, "recording.webm"), "raw", 4),
    as.raw(c(0x1a, 0x45, 0xdf, 0xa3))
  )
  html <- paste(readLines(report, encoding = "UTF-8"), collapse = "\n")
  expect_match(html, "actionButton", fixed = TRUE)
  expect_match(html, 'src="recording.webm"', fixed = TRUE)
})
