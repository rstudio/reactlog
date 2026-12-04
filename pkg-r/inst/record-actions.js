(() => {
  if (window !== window.top) return;
  const sessionId = () => window.Shiny?.shinyapp?.config?.sessionId;
  const capture = window.reactlogCapture = {
    actions: [],
    finished: false,
    waitForSession() {
      return new Promise(resolve => {
        const ready = () => {
          window.jQuery(document).on("shiny:inputchanged", event => {
            if (event.name && !event.name.startsWith(".")) record("Changed", event.name);
          });
          resolve();
        };
        if (sessionId()) return ready();
        const timer = setInterval(() => {
          if (sessionId()) {
            clearInterval(timer);
            ready();
          }
        }, 50);
      });
    },
    async readTrace(path) {
      const response = await fetch(path + "?" + new URLSearchParams({session: sessionId()}));
      if (!response.ok) throw new Error("Shiny trace request failed (" + response.status + ")");
      return response.text();
    },
    addFinishButton() {
      const button = document.createElement("button");
      button.type = "button";
      button.dataset.reactlogFinish = "";
      button.textContent = "Finish recording";
      button.style.cssText = "position:fixed;right:16px;bottom:16px;z-index:2147483647;" +
        "padding:8px 12px;border:0;border-radius:6px;background:#165d91;color:white;font:14px sans-serif;";
      button.addEventListener("click", () => {
        button.remove();
        capture.finished = true;
      }, {once: true});
      document.body.append(button);
    },
  };

  function record(verb, label) {
    const time = Date.now() / 1000;
    const last = capture.actions.at(-1);
    if (verb === "Changed" && last?.label === label &&
        last.details.startsWith("Clicked ") && time - last.time < 0.1) return;
    capture.actions.push({
      action: "userAction",
      time,
      label,
      details: verb + " " + label,
    });
  }
  document.addEventListener("click", event => {
    const element = event.target.closest?.('button, a, [role="button"], [role="option"]');
    if (!element || element.closest("[data-reactlog-finish]")) return;
    record("Clicked", element.id || element.getAttribute("aria-label") ||
      element.textContent.trim() || element.tagName.toLowerCase());
  }, true);
})();
