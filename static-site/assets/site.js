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

  /* Home-page enquiry form -------------------------------------------------
     There is no server behind this site, so the form composes a WhatsApp
     message to the number in data-whatsapp and hands it to the visitor to
     send. They see exactly what goes out, which is also why nothing is sent
     silently on their behalf.

     To send enquiries somewhere real instead, put the endpoint on the form:
       <form data-enquiry-form data-endpoint="https://...">
     The answers are then POSTed to it as JSON and the WhatsApp step is
     skipped. Anything that accepts a JSON POST works -- a form service, a
     spreadsheet webhook, a CRM. */

  var enquiry = document.querySelector("[data-enquiry-form]");
  if (enquiry) {
    var status = enquiry.querySelector("[data-enquiry-status]");

    var say = function (message, state) {
      if (!status) return;
      status.textContent = message;
      if (state) status.setAttribute("data-state", state);
      else status.removeAttribute("data-state");
    };

    var labelOf = function (field) {
      var span = field.closest(".field") && field.closest(".field").querySelector("span");
      return span ? span.textContent.trim() : field.name;
    };

    enquiry.addEventListener("submit", function (event) {
      event.preventDefault();

      /* Validate here rather than leaving it to the browser, so the message
         names the field that is missing. */
      var missing = null;
      enquiry.querySelectorAll("[required]").forEach(function (field) {
        if (missing) return;
        var empty = field.type === "checkbox" ? !field.checked : !field.value.trim();
        if (empty) missing = field;
      });
      if (missing) {
        say(missing.type === "checkbox"
          ? "Please tick the box so we may contact you about this enquiry."
          : "Please fill in " + labelOf(missing).toLowerCase() + ".", "error");
        missing.focus();
        return;
      }

      var phone = enquiry.phone.value.replace(/\D/g, "");
      if (phone.length < 10) {
        say("That phone number looks short. Please check it.", "error");
        enquiry.phone.focus();
        return;
      }

      var answers = {};
      enquiry.querySelectorAll("input, select, textarea").forEach(function (field) {
        if (field.type === "checkbox") answers[field.name] = field.checked;
        else if (field.value.trim()) answers[field.name] = field.value.trim();
      });

      var endpoint = enquiry.getAttribute("data-endpoint");
      if (endpoint) {
        say("Sending\u2026");
        fetch(endpoint, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(answers)
        }).then(function (response) {
          if (!response.ok) throw new Error(response.status);
          enquiry.reset();
          say("Thank you. A counsellor will come back to you on the number you gave us.");
        }).catch(function () {
          say("That did not go through. Please call +91 90309 75889 instead.", "error");
        });
        return;
      }

      /* No endpoint: write the message out and open WhatsApp. */
      var lines = ["Admission enquiry from the website", ""];
      enquiry.querySelectorAll("input, select, textarea").forEach(function (field) {
        if (field.type === "checkbox" || !field.value.trim()) return;
        lines.push(labelOf(field) + ": " + field.value.trim());
      });

      var number = enquiry.getAttribute("data-whatsapp");
      window.open(
        "https://wa.me/" + number + "?text=" + encodeURIComponent(lines.join("\n")),
        "_blank",
        "noopener"
      );
      say("WhatsApp is open with your details. Press send there and we have it.");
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
