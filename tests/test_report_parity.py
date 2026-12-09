"""Exercise the installed R and Python renderers with the same saved R trace."""

import json
import subprocess
from pathlib import Path

from playwright.sync_api import Page, expect

from reactlog import format_reactlog_html, load_reactlog_json


def test_rendered_reports_replay_the_same_trace(page: Page, tmp_path: Path):
    log = [
        {"action": "define", "reactId": "x", "type": "reactiveVal", "label": "café"},
        {"action": "define", "reactId": "y", "type": "observable", "label": "total"},
        {"action": "invalidateStart", "reactId": "x"},
        {"action": "invalidateStart", "reactId": "y"},
        {"action": "enter", "reactId": "y", "ctxId": 1},
        {"action": "dependsOn", "reactId": "y", "depOnReactId": "x"},
        {"action": "exit", "reactId": "y", "ctxId": 1},
        {"action": "userMark", "label": "checkpoint"},
        {"action": "idle"},
    ]
    for i, event in enumerate(log):
        event["time"] = 1700000000 + i * 0.125
    trace = tmp_path / "trace.json"
    trace.write_text(json.dumps(log), encoding="utf-8")
    subprocess.run(
        ["Rscript", "--vanilla", "-e", """
            log <- reactlog::reactlog_read("trace.json")
            stopifnot(file.copy(reactlog::reactlog_render(log), "r.html"))
            stopifnot(file.copy(reactlog::reactlog_render(log, time = FALSE), "untimed.html"))
        """],
        cwd=tmp_path,
        check=True,
    )
    report = load_reactlog_json(trace.read_text(encoding="utf-8"))
    (tmp_path / "python.html").write_text(format_reactlog_html(report, ""), encoding="utf-8")

    errors = []
    page.on("pageerror", lambda error: errors.append(str(error)))
    snapshots = []
    for name in ("r.html", "python.html", "untimed.html"):
        page.goto((tmp_path / name).as_uri())
        scrubber = page.get_by_role("slider", name="Timeline step scrubber")
        expect(scrubber).to_have_attribute("max", "7")
        expect(page.locator(".timeline-marker.is-mark")).to_have_count(1)
        expect(scrubber).to_have_value("6")
        scrubber.fill("5")
        node = page.locator('.graph-node[data-id="y"]')
        expect(node).to_contain_text("total")
        if name == "untimed.html":
            expect(node).not_to_contain_text("250ms")
        else:
            expect(node).to_contain_text("250ms")
        snapshots.append(page.evaluate("""() => ({
          actions: reactlogData.events.map(e => e.action),
          states: [...graphStateAtStep().states].sort(),
          edges: reactlogData.edges,
          marks: [...document.querySelectorAll('.timeline-marker')].map(m => m.title),
          controls: [...document.querySelectorAll('button[id]')].map(b => b.id),
        })"""))
    assert snapshots[0] == snapshots[1] == snapshots[2]
    assert errors == []


def test_r_report_legend_tracks_the_loaded_log_and_shows_app_code(page: Page, tmp_path: Path):
    entries = [
        {"action": "define", "reactId": "x", "type": "reactiveVal", "label": "Input"},
        {"action": "define", "reactId": "y", "type": "observable", "label": "Calculation"},
        {"action": "dependsOn", "reactId": "y", "depOnReactId": "x"},
    ]
    (tmp_path / "trace.json").write_text(json.dumps(entries), encoding="utf-8")
    (tmp_path / "app.R").write_text('message("</script> & demo")\n', encoding="utf-8")
    subprocess.run(
        ["Rscript", "--vanilla", "-e", """
            log <- reactlog::reactlog_read("trace.json")
            stopifnot(file.copy(reactlog::reactlog_render(log, source_file = "app.R"), "r.html"))
        """],
        cwd=tmp_path,
        check=True,
    )

    page.goto((tmp_path / "r.html").as_uri())
    page.get_by_role("tab", name="App code").click()
    expect(page.locator("#source-panel code")).to_contain_text('message("</script> & demo")')

    legend = page.get_by_role("table", name="Graph legend")
    button = page.get_by_role("button", name="Show State, Links, and Timeline legend")
    button.click()
    expect(legend.get_by_text("Dependency", exact=True)).to_be_visible()
    expect(legend.get_by_text("Isolated dependency", exact=True)).to_be_hidden()
    expect(legend.get_by_text("User mark", exact=True)).to_be_hidden()
    expect(legend.get_by_text("Error", exact=True).filter(visible=True)).to_have_count(0)
    page.keyboard.press("Escape")

    rich_entries = [
        *entries[:2],
        {**entries[2], "isolate": True},
        {"action": "userMark", "label": "checkpoint"},
        {"action": "outputError", "reactId": "y", "error": "demo error"},
    ]
    for trace, visible in [(rich_entries, True), (entries, False)]:
        page.evaluate("trace => loadReactlogObject(trace, 'Imported trace')", trace)
        button.click()
        for label in ["Isolated dependency", "User mark"]:
            assert legend.get_by_text(label, exact=True).is_visible() == visible
        expect(legend.get_by_text("Error", exact=True).filter(visible=True)).to_have_count(
            2 if visible else 0
        )
        page.keyboard.press("Escape")
