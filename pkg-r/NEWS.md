# reactlog (development)

* `reactlog_show()`, `reactlog_render()`, and the live app shortcut open the shared Reactlog report. You can send someone the rendered HTML file and they can explore it offline.

* Reports for large apps (200 or more reactive nodes) are easier to read. They open on the current activity instead of every node, hide nodes that have no dependencies and never ran, and fold nodes that share a name prefix, such as `input$viz_xvar` and `output$viz_plot`, into a group you can click to expand. The "All nodes" choice and the unused-nodes button next to the node count bring everything back.

* The report legend groups states, links, and timeline symbols in a table. User marks, errors, and isolated links appear when the loaded log contains them.

* `reactlog_render(source_file = ...)` includes an app's source in the App code tab. The Reactivity sample includes its `app.R` in both the live and saved demo reports.

* `reactlog_record()` records a local Shiny app with Chrome and FFmpeg. The report plays the WebM recording alongside the reactive timeline.

* `reactlog_show()` accepts a saved JSON log or a recording directory. For a directory, it opens the saved report with its video.

* The R package now lives in `pkg-r/`. For development installs use `remotes::install_github("rstudio/reactlog/pkg-r")`.

- `reactlog_show()` now uses `shiny::reactlog()` as its default `log`, so `reactlog_show()` works with no arguments after running an app (#91)

- The graph legend now shows that a solid line is a dependency, a dashed line is an `isolate()`d dependency, and a dotted line is an inactive dependency (one that existed earlier but is not active at the current step) (#76)

- New `reactlog_read()` reads a file written by `reactlog_write()` back into a log that `reactlog_show()` can display (#71)

- Migrated project license from GPL-3 to the MIT License.

- Added a `?` button to the reactlog header. Hover over it or click it to see every keyboard shortcut, with key names for your operating system. The navigation button tooltips now also use your operating system's key names. The vignette has the same list (#73)

- Documented that `reactlog_show()` passes `...` on to `reactlog_render()`, so `session_token` can be set from `reactlog_show()`. The docs used to say `...` was ignored (#120)

- Fixed `reactlog_render()` printing "Loading required namespace: shiny" (#120)

- Fixed an "unknown data.action" browser console error for every `invalidateLater` entry during replay (#120)

- Fixed the status text for `asyncStop` entries, which said "Start asynchronous calculations" (#120)

- Fixed `Shift+Right` moving past the last log entry (#120)

- Fixed double clicking a graph element also matching elements with a longer id, such as `r30` for `r3` (#120)

- Fixed the next / previous user mark buttons skipping a mark that is the very next step (#120)

- Fixed clicking the timeline moving to a spot to the right of where it was clicked (#120)

# reactlog 1.1.1

- Fixed Font Awesome icon warning about `refresh` icon (#87)

# reactlog 1.1.0

- Added a shiny module to inline the current `reactlog`. See `?reactlog_module_ui` for an example (#66)
- Added `reactlog_enable()` and `reactlog_disable()` which replace the need to explicitly set R options (#61)
- Use log entry for status bar instead of a final graph (#67)
- Allow reactlog to handle isolate calls in a non-reactive context (#68)


# reactlog 1.0.0

Initialize package
