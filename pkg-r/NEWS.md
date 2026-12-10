# reactlog (development)

* Reports open at the last user mark if one exists, or at the first idle point. Nodes appear white until they are defined and keep their positions when you scrub. Dependency highlights update smoothly when you move between modules.

* `reactlog_show()`, `reactlog_render()`, and the live app shortcut open the shared Reactlog report. You can send someone the rendered HTML file and they can explore it offline.

* Reports for large apps (200 or more reactive nodes) are easier to read. They hide nodes that have no dependencies and never ran, and fold nodes that share a name prefix, such as `input$viz_xvar` and `output$viz_plot`, into a group you can click to expand. The "All nodes" choice and the unused-nodes button next to the node count bring everything back.

* The report graph is laid out with dagre. Connected nodes flow left to right, separate parts of the graph are packed side by side instead of stacked, and edges curve around nodes. Showing every node of a large app now gives a compact graph instead of an unreadable grid. A node with many inputs or outputs shows them as a grid a few columns wide, so the graph uses a wide screen instead of growing tall.

* The report opens in a new "Auto highlight" view. It keeps every node on screen and highlights the node that is being invalidated or calculated at the current step. Other nodes are dimmed but keep their state colour. "All nodes" and "Current activity" are still in the same menu.

* `reactlog_render(source_file=)` accepts several files and directories, and adds files that the log names when they exist on this computer. The App code tab groups files by folder and jumps to a node's code. When the log has no line numbers, the report finds the node's code by its label. `reactlog_record()` now runs the app with `options(keep.source = TRUE)` and includes every `.R` file of an app that has no `app.R`.

* New keyboard shortcuts in the report: `/` or Cmd/Ctrl+K moves to the search box. Esc clears the search, and with no search it clears the selection. The header shows the name of the current step.

* The report legend groups states, links, and timeline symbols in a table. The current-step symbol uses the same downward arrowhead as the timeline playhead. User marks, errors, and isolated links appear when the loaded log contains them.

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
