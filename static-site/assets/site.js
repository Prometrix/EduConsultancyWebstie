/* ==========================================================================
   Edu Consultancy — site behaviour
   Plain JavaScript, no dependencies. Everything here is progressive: the site
   works with JavaScript switched off, this only improves it.

     1. Mobile navigation
     2. Desktop dropdown menus (keyboard + touch)
     3. FAQ accordion — one answer open at a time
     4. Filters (colleges, courses, exams) + ?stream= / ?city= / ?level= links
     5. "Happening now" marker on the admission-year board
     6. Current year in the footer
   ========================================================================== */

(function () {
  "use strict";

  /* 1. Mobile navigation -------------------------------------------------- */

  var toggle = document.querySelector("[data-nav-toggle]");
  var drawer = document.querySelector("[data-mobile-nav]");

  if (toggle && drawer) {
    toggle.addEventListener("click", function () {
      var open = drawer.classList.toggle("is-open");
      toggle.setAttribute("aria-expanded", open ? "true" : "false");
      toggle.textContent = open ? "Close" : "Menu";
    });

    document.addEventListener("keydown", function (event) {
      if (event.key === "Escape" && drawer.classList.contains("is-open")) {
        drawer.classList.remove("is-open");
        toggle.setAttribute("aria-expanded", "false");
        toggle.textContent = "Menu";
        toggle.focus();
      }
    });
  }

  /* 2. Desktop dropdown menus --------------------------------------------- */
  /* CSS opens these on hover and on focus-within. This adds click/tap and
     closes them on Escape or an outside click. */

  var menuButtons = document.querySelectorAll("[data-menu-button]");

  function closeAllMenus() {
    document.querySelectorAll(".nav__panel.is-open").forEach(function (panel) {
      panel.classList.remove("is-open");
      var btn = panel.parentNode.querySelector("[data-menu-button]");
      if (btn) btn.setAttribute("aria-expanded", "false");
    });
  }

  menuButtons.forEach(function (button) {
    button.addEventListener("click", function (event) {
      event.preventDefault();
      var panel = button.parentNode.querySelector(".nav__panel");
      if (!panel) return;
      var isOpen = panel.classList.contains("is-open");
      closeAllMenus();
      if (!isOpen) {
        panel.classList.add("is-open");
        button.setAttribute("aria-expanded", "true");
      }
    });
  });

  if (menuButtons.length) {
    document.addEventListener("click", function (event) {
      if (!event.target.closest(".nav__item")) closeAllMenus();
    });
    document.addEventListener("keydown", function (event) {
      if (event.key === "Escape") closeAllMenus();
    });
  }

  /* 3. FAQ accordion ------------------------------------------------------- */
  /* Built from <details>, so every answer is readable without JavaScript.
     This closes the others when one is opened. */

  document.querySelectorAll("[data-accordion]").forEach(function (group) {
    var panels = group.querySelectorAll("details");
    panels.forEach(function (panel) {
      panel.addEventListener("toggle", function () {
        if (!panel.open) return;
        panels.forEach(function (other) {
          if (other !== panel) other.open = false;
        });
      });
    });
  });

  /* 4. Filters ------------------------------------------------------------- */

  document.querySelectorAll("[data-filter-root]").forEach(function (root) {
    var groups = root.querySelectorAll("[data-filter-key]");
    var items = Array.prototype.slice.call(
      root.querySelectorAll("[data-filter-item]")
    );
    var search = root.querySelector("[data-filter-search]");
    var status = root.querySelector("[data-filter-status]");
    var noun = root.getAttribute("data-filter-noun") || "results";
    var state = {};

    if (!items.length) return;

    /* Pick up ?stream=engineering, ?city=Bengaluru, ?level=ug and so on,
       so the links in the header menu and the home-page finder land on a
       pre-filtered list. */
    var params = new URLSearchParams(window.location.search);

    groups.forEach(function (group) {
      var key = group.getAttribute("data-filter-key");
      var fromUrl = (params.get(key) || "").toLowerCase();
      var chips = group.querySelectorAll(".chip");
      var matched = "";

      chips.forEach(function (chip) {
        var value = (chip.getAttribute("data-filter-value") || "").toLowerCase();
        if (fromUrl && value === fromUrl) matched = value;
      });

      state[key] = matched;

      chips.forEach(function (chip) {
        var value = (chip.getAttribute("data-filter-value") || "").toLowerCase();
        chip.setAttribute("aria-pressed", value === matched ? "true" : "false");
        chip.addEventListener("click", function () {
          state[key] = value;
          chips.forEach(function (other) {
            other.setAttribute(
              "aria-pressed",
              other === chip ? "true" : "false"
            );
          });
          apply();
          syncUrl();
        });
      });
    });

    if (search) {
      search.addEventListener("input", apply);
    }

    function matches(item) {
      for (var key in state) {
        var wanted = state[key];
        if (!wanted) continue;
        var have = (item.getAttribute("data-" + key) || "").toLowerCase();
        /* data-stream can hold several space-separated values */
        if ((" " + have + " ").indexOf(" " + wanted + " ") === -1) return false;
      }
      if (search && search.value.trim()) {
        var needle = search.value.trim().toLowerCase();
        var haystack = (
          (item.getAttribute("data-search") || "") +
          " " +
          item.textContent
        ).toLowerCase();
        if (haystack.indexOf(needle) === -1) return false;
      }
      return true;
    }

    function apply() {
      var shown = 0;
      items.forEach(function (item) {
        var ok = matches(item);
        item.classList.toggle("is-hidden", !ok);
        if (ok) shown += 1;
      });
      if (status) {
        status.textContent =
          shown === items.length
            ? "Showing all " + items.length + " " + noun + "."
            : "Showing " + shown + " of " + items.length + " " + noun + ".";
      }
    }

    function syncUrl() {
      var next = new URLSearchParams();
      for (var key in state) {
        if (state[key]) next.set(key, state[key]);
      }
      var query = next.toString();
      window.history.replaceState(
        null,
        "",
        window.location.pathname + (query ? "?" + query : "")
      );
    }

    apply();
  });

  /* Home-page finder: build a link to the filtered college list ------------ */

  var finder = document.querySelector("[data-finder]");
  if (finder) {
    finder.addEventListener("submit", function (event) {
      event.preventDefault();
      var query = new URLSearchParams();
      finder.querySelectorAll("select, input[type=hidden]").forEach(function (f) {
        if (f.value) query.set(f.name, f.value);
      });
      var base = finder.getAttribute("action") || "colleges.html";
      var q = query.toString();
      window.location.href = base + (q ? "?" + q : "");
    });
  }

  /* 5. "Happening now" marker ---------------------------------------------- */
  /* Runs in the visitor's browser, so the pages themselves stay static and
     cacheable. data-months holds 1-12 month numbers. */

  var month = new Date().getMonth() + 1;
  document.querySelectorAll("[data-months]").forEach(function (row) {
    var months = (row.getAttribute("data-months") || "").split(/\s+/);
    if (months.indexOf(String(month)) !== -1) row.classList.add("is-now");
  });

  /* 6. Footer year ---------------------------------------------------------- */

  document.querySelectorAll("[data-year]").forEach(function (node) {
    node.textContent = String(new Date().getFullYear());
  });
})();
