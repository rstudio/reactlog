# Reactlog

Reactlog shows how a Shiny application's reactive dependencies change as it runs.

* The [R package](pkg-r/) opens the reactive graph from a running Shiny app. [Try the demo](https://rstudio.github.io/reactlog/demo/reactlog.html).
* The [Python package](pkg-py/) turns a saved R or Python trace into an interactive HTML report.

Both packages open the same interactive report. The timeline, graph, HTML, and styles live in `viewer/`. Run `npm ci` and `npm run build-report` at the repository root to build the viewer for both packages.

Open the [Reactivity demo](https://rstudio.github.io/reactlog/demo/reactivity.html) and select **App code** to see the sample's `app.R`.

### Record a local R app

Install Chrome or Chromium, FFmpeg on your `PATH`, and the R packages `chromote`, `callr`, `httpuv`, and `processx`. Then record the bundled Shiny app:

```r
app <- system.file("examples/03_reactivity", package = "reactlog")
reactlog::reactlog_record(app, "reactivity-recording")
reactlog::reactlog_show("reactivity-recording")
```

Use the app in the Chrome window, then click **Finish recording**. The new directory contains the HTML report, the JSON log, and the WebM video. Keep the HTML and video together to replay them offline.
