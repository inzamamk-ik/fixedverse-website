/* =====================================================================
   FIXEDVERSE: SITE SETTINGS
   Edit ONLY this block to update contact details and links.
   Every page reads from here, so you change things in one place.
   ===================================================================== */
var SITE = {
  phoneDisplay: "+91 9061635028",           // how the number is shown on the site
  phone:        "+919061635028",           // same number, no spaces (for tap-to-call)
  whatsapp:     "919061635028",            // 91 + 10-digit number, digits only
  whatsappText: "Hello FIXEDVERSE, I would like to know more.",
  email:        "hello@fixedverse.in",
  address:      "[Building, Street], [Town], Kerala [PIN]",
  hours:        "Monday to Saturday, 9 am to 7 pm",
  mapSearch:    "Kerala, India",          // what Google Maps should show on the Contact page
  youtube:      "https://www.youtube.com/@FixEducation",
  instagram:    "",                       // full link, e.g. "https://instagram.com/fixedverse"
  facebook:     "",
  linkedin:     "",
  enquiryForm:  ""                        // optional Google Form link; leave "" to use the Contact page form
};
/* ===================== END OF SETTINGS ===================== */


/* Menu: add, remove or rename pages here and every page updates. */
var MENU = [
  ["home",    "Home",          "index.html"],
  ["about",   "About",         "about.html"],
  ["fixed",   "FixEd",         "fixed.html"],
  ["bized",   "BizEd",         "bized.html"],
  ["edfix",   "EdFix Academy", "edfix-academy.html"],
  ["learn",   "Learn",         "learn.html"],
  ["contact", "Contact",       "contact.html"]
];

var FV = (function () {
  var WA_ICON = '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2zm0 18.2a8.2 8.2 0 0 1-4.2-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2zm4.5-6.1c-.2-.1-1.5-.7-1.7-.8-.2-.1-.4-.1-.6.1l-.8 1c-.1.2-.3.2-.5.1a6.7 6.7 0 0 1-3.3-2.9c-.3-.4.2-.4.7-1.4.1-.2 0-.3 0-.4l-.8-1.8c-.2-.5-.4-.4-.6-.4h-.5a1 1 0 0 0-.7.3 2.9 2.9 0 0 0-.9 2.2 5 5 0 0 0 1.1 2.7 11.5 11.5 0 0 0 4.4 3.9c1.6.7 2.3.8 3.1.6.5-.1 1.5-.6 1.7-1.2.2-.6.2-1.1.2-1.2-.1-.1-.3-.2-.5-.3z"/></svg>';
  var MARK = '<svg viewBox="0 0 32 32" aria-hidden="true"><defs><linearGradient id="fvg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#2F6FD0"/><stop offset="1" stop-color="#0B4EA8"/></linearGradient></defs><rect width="32" height="32" rx="9" fill="url(#fvg)"/><circle cx="16" cy="10.5" r="3.6" fill="#fff"/><circle cx="10" cy="20.5" r="3.6" fill="#fff" opacity=".8"/><circle cx="22" cy="20.5" r="3.6" fill="#fff" opacity=".6"/></svg>';
  var LOGO = '<a class="fv" href="index.html" aria-label="FIXEDVERSE home">' + MARK +
             '<span class="fv-word"><b>FIXED</b><i>VERSE</i><small>by FixEd Solutions</small></span></a>';

  function wa(text) {
    return "https://wa.me/" + SITE.whatsapp + "?text=" + encodeURIComponent(text || SITE.whatsappText);
  }
  function enquiryUrl() { return SITE.enquiryForm || "contact.html#enquiry"; }

  function header(current) {
    var items = MENU.map(function (m) {
      var cur = m[0] === current ? ' aria-current="page"' : "";
      return '<a href="' + m[2] + '"' + cur + '>' + m[1] + '</a>';
    });
    document.write(
      '<header class="site-header" id="top">' +
        '<div class="wrap nav">' + LOGO +
          '<nav aria-label="Main"><ul class="menu">' + items.map(function (i) { return "<li>" + i + "</li>"; }).join("") + '</ul></nav>' +
          '<a class="btn btn-primary" href="' + enquiryUrl() + '">Enquire now</a>' +
          '<button class="burger" type="button" aria-label="Open menu" aria-expanded="false"><span></span></button>' +
        '</div>' +
        '<nav class="drawer" aria-label="Mobile">' + items.join("") +
          '<a class="btn btn-primary" href="' + enquiryUrl() + '">Enquire now</a></nav>' +
      '</header>'
    );
  }

  function footer() {
    var social = [["YouTube", SITE.youtube], ["Instagram", SITE.instagram], ["Facebook", SITE.facebook], ["LinkedIn", SITE.linkedin]]
      .filter(function (s) { return s[1]; })
      .map(function (s) { return '<li><a href="' + s[1] + '" target="_blank" rel="noopener">' + s[0] + '</a></li>'; }).join("");
    document.write(
      '<footer class="site-footer"><div class="wrap">' +
        '<div class="foot-grid">' +
          '<div>' + LOGO + '<p class="foot-about">Tuition, science foundation and business guidance from one team in Kerala.</p></div>' +
          '<div><h4>Services</h4><ul>' +
            '<li><a href="fixed.html">FixEd</a></li><li><a href="bized.html">BizEd</a></li>' +
            '<li><a href="edfix-academy.html">EdFix Academy</a></li><li><a href="learn.html">Free lessons</a></li></ul></div>' +
          '<div><h4>Company</h4><ul><li><a href="about.html">About us</a></li><li><a href="contact.html">Contact</a></li>' + social + '</ul></div>' +
          '<div><h4>Get in touch</h4><ul>' +
            '<li><a href="tel:' + SITE.phone + '">' + SITE.phoneDisplay + '</a></li>' +
            '<li><a href="' + wa() + '" target="_blank" rel="noopener">WhatsApp us</a></li>' +
            '<li><a href="mailto:' + SITE.email + '"><span class="ph">' + SITE.email + '</span></a></li>' +
            '<li><span class="ph">' + SITE.address + '</span></li>' +
            '<li>' + SITE.hours + '</li></ul></div>' +
        '</div>' +
        '<p class="disclaimer">BizEd provides business guidance, documentation and facilitation only. We do not guarantee the sanction of any loan, subsidy, grant, licence or registration; those decisions rest with the banks, departments and authorities concerned.</p>' +
        '<div class="foot-base"><span>© ' + new Date().getFullYear() + ' FixEd Solutions, Kerala</span>' +
          '<nav aria-label="Policies"><a href="privacy.html">Privacy policy</a><a href="terms.html">Terms and conditions</a><a href="refund.html">Refund policy</a></nav></div>' +
      '</div></footer>' +
      '<a class="wa-float" href="' + wa() + '" target="_blank" rel="noopener" aria-label="Chat with us on WhatsApp">' + WA_ICON + '</a>'
    );
  }

  function init() {
    // Fill contact details anywhere on a page: <span data-fill="phoneDisplay"></span>
    document.querySelectorAll("[data-fill]").forEach(function (el) { el.textContent = SITE[el.getAttribute("data-fill")] || ""; });
    // Smart links: <a data-link="whatsapp" data-text="Optional message">
    document.querySelectorAll("[data-link]").forEach(function (a) {
      var k = a.getAttribute("data-link"), url = "#";
      if (k === "whatsapp") { url = wa(a.getAttribute("data-text")); a.target = "_blank"; a.rel = "noopener"; }
      if (k === "phone") url = "tel:" + SITE.phone;
      if (k === "email") url = "mailto:" + SITE.email;
      if (k === "enquiry") url = enquiryUrl();
      if (k === "youtube") { url = SITE.youtube; a.target = "_blank"; a.rel = "noopener"; }
      a.href = url;
    });
    document.querySelectorAll("[data-icon=wa]").forEach(function (el) { el.insertAdjacentHTML("afterbegin", WA_ICON); });

    // Mobile menu
    var h = document.querySelector(".site-header"), b = document.querySelector(".burger");
    if (b) b.addEventListener("click", function () {
      var o = h.classList.toggle("open");
      b.setAttribute("aria-expanded", o);
      b.setAttribute("aria-label", o ? "Close menu" : "Open menu");
    });

    // Map on the contact page
    var map = document.getElementById("map");
    if (map) map.src = "https://www.google.com/maps?q=" + encodeURIComponent(SITE.mapSearch) + "&output=embed";

    // Contact form: builds a WhatsApp message (no server needed)
    var f = document.getElementById("enquiry-form");
    if (f) {
      var who = f.querySelector("#who"), cls = f.querySelector(".class-field");
      var sync = function () { cls.style.display = (who.value === "Parent" || who.value === "Student") ? "" : "none"; };
      who.addEventListener("change", sync); sync();
      // Pre-select a service from links like contact.html?service=EdFix%20Academy
      var q = new URLSearchParams(location.search).get("service");
      if (q) { var s = f.querySelector("#service"); for (var i = 0; i < s.options.length; i++) if (s.options[i].value === q) s.selectedIndex = i; }

      f.addEventListener("submit", function (e) {
        e.preventDefault();
        var err = f.querySelector(".form-error"), v = function (id) { var el = f.querySelector("#" + id); return el ? el.value.trim() : ""; };
        var missing = [];
        if (!v("name")) missing.push("your name");
        if (!/^[0-9+\s-]{10,15}$/.test(v("phone"))) missing.push("a 10-digit phone number");
        if (!f.querySelector("#consent").checked) missing.push("your consent");
        if (missing.length) { err.textContent = "Please add " + missing.join(", ") + "."; err.classList.add("show"); return; }
        err.classList.remove("show");
        var lines = ["Hello FIXEDVERSE, I have an enquiry.", "", "Name: " + v("name"), "I am a: " + v("who"), "Interested in: " + v("service")];
        if (cls.style.display !== "none" && v("class")) lines.push("Class: " + v("class"));
        lines.push("Phone: " + v("phone"));
        if (v("place")) lines.push("Place: " + v("place"));
        if (v("message")) lines.push("", v("message"));
        window.open(wa(lines.join("\n")), "_blank", "noopener");
      });
    }
  }

  return { header: header, footer: footer, init: init, wa: wa };
})();

document.addEventListener("DOMContentLoaded", FV.init);
