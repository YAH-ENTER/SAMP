/* JAKT: mobile menu, footer year, request form. */
(function () {
  "use strict";

  var btn = document.querySelector(".menu-btn");
  var nav = document.getElementById("nav");
  if (btn && nav) {
    btn.addEventListener("click", function () {
      var open = nav.classList.toggle("open");
      btn.setAttribute("aria-expanded", String(open));
      btn.textContent = open ? "Close" : "Menu";
    });
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && nav.classList.contains("open")) { btn.click(); btn.focus(); }
    });
  }

  document.querySelectorAll("[data-year]").forEach(function (el) {
    el.textContent = String(new Date().getFullYear());
  });

  /* Request form.
     With data-endpoint set (Web3Forms, Formspree...), it posts JSON there.
     Without one, it opens the visitor's mail app addressed to data-mailto. */
  var form = document.getElementById("requestForm");
  if (!form) return;
  var err = form.querySelector(".form-error");
  var done = form.querySelector(".form-done");

  form.addEventListener("input", function (e) { e.target.classList.remove("err"); });

  form.addEventListener("submit", function (e) {
    e.preventDefault();
    err.classList.remove("show");
    done.classList.remove("show");
    if (form.company_website.value) return; // honeypot

    var first = null;
    form.querySelectorAll("[required]").forEach(function (f) {
      var bad = !f.value.trim() || (f.type === "email" && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(f.value.trim()));
      f.classList.toggle("err", bad);
      if (bad && !first) first = f;
    });
    if (first) { err.classList.add("show"); first.focus(); return; }

    var d = Object.fromEntries(new FormData(form));
    delete d.company_website;
    var endpoint = form.dataset.endpoint;

    if (endpoint) {
      fetch(endpoint, { method: "POST", headers: { "Content-Type": "application/json", Accept: "application/json" }, body: JSON.stringify(d) })
        .then(function (r) { if (!r.ok) throw new Error(r.status); form.reset(); done.innerHTML = "<b>Request sent.</b> JAKT will contact you to confirm."; done.classList.add("show"); })
        .catch(function () { err.textContent = "The request could not be sent. Please call to schedule."; err.classList.add("show"); });
      return;
    }

    var lines = [
      "Request type: " + d.type,
      "Name: " + d.name,
      d.organization ? "Organization: " + d.organization : "",
      "Phone: " + d.phone,
      "Email: " + d.email,
      d.date ? "Appointment date: " + d.date : "",
      "Mobility needs: " + d.mobility,
      "",
      d.message
    ].filter(function (l, i) { return l !== "" || i === 7; });
    var subject = d.type + " – " + d.name;
    window.location.href = "mailto:" + form.dataset.mailto + "?subject=" + encodeURIComponent(subject) + "&body=" + encodeURIComponent(lines.join("\n"));
    done.classList.add("show");
  });
})();
