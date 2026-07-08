/* env.js — fill form defaults from a runtime .env (KEY=VALUE) at the site root.
   Static-site friendly: fetches + parses .env in the browser (no build step).
   - Any element with data-env="KEY" gets its value/text from .env.
   - Missing key (or no .env at all) → the field is left blank.
   - After filling, an `input` + `change` event is dispatched so each page's
     existing live-preview logic re-renders. window.onEnvLoaded(env) runs last
     for page-specific defaults (e.g. the retail item rows).
   .env is git-ignored (your real defaults); .env.sample is the committed template. */
(function () {
  function parse(text) {
    var env = {};
    text.split(/\r?\n/).forEach(function (raw) {
      var line = raw.trim();
      if (!line || line.charAt(0) === "#") return;
      var eq = line.indexOf("=");
      if (eq < 0) return;
      var key = line.slice(0, eq).trim();
      var val = line.slice(eq + 1).trim();
      var dq = val.length >= 2 && val.charAt(0) === '"' && val.charAt(val.length - 1) === '"';
      if (dq || (val.length >= 2 && val.charAt(0) === "'" && val.charAt(val.length - 1) === "'")) {
        val = val.slice(1, -1);
      }
      if (dq) val = val.replace(/\\n/g, "\n").replace(/\\t/g, "\t");  // escapes only in double-quoted
      env[key] = val;
    });
    return env;
  }

  function apply(env) {
    document.querySelectorAll("[data-env]").forEach(function (el) {
      var val = env[el.getAttribute("data-env")];
      if (val == null) val = "";
      if ("value" in el) el.value = val; else el.textContent = val;
      el.dispatchEvent(new Event("input", { bubbles: true }));
      el.dispatchEvent(new Event("change", { bubbles: true }));
    });
    window.ENV = env;
    if (typeof window.onEnvLoaded === "function") window.onEnvLoaded(env);
    document.dispatchEvent(new Event("env:ready"));
  }

  function run() {
    fetch(new URL("../.env", document.baseURI), { cache: "no-store" })
      .then(function (r) { return r.ok ? r.text() : ""; })
      .catch(function () { return ""; })
      .then(function (txt) { apply(parse(txt || "")); });
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", run);
  else run();
})();
