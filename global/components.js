/* components.js: shared navbar + footer + icons + accordion helper.
   fetch() nahi use kiya, taaki file:// par bhi chale. */
(function () {
  // Saare pages ek folder andar hain (home/, scan/ ...), isliye root = "../"
  var R = "../";
  // <body data-page="..."> se current page pata chalta hai
  var current = document.body.getAttribute("data-page");

  // Feather icon paths (24x24 viewBox). Sprite me ek baar define, har jagah <use> se.
  var P = {
    search: '<circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/>',
    upload: '<path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="17 8 12 3 7 8"/><line x1="12" y1="3" x2="12" y2="15"/>',
    trash: '<polyline points="3 6 5 6 21 6"/><path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6"/><path d="M10 11v6M14 11v6M9 6V4a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2"/>',
    reset: '<polyline points="1 4 1 10 7 10"/><path d="M3.51 15a9 9 0 1 0 2.13-9.36L1 10"/>',
    printer: '<polyline points="6 9 6 2 18 2 18 9"/><path d="M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2"/><rect x="6" y="14" width="12" height="8"/>',
    github: '<path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22"/>',
    mail: '<path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/><polyline points="22,6 12,13 2,6"/>',
    up: '<line x1="12" y1="19" x2="12" y2="5"/><polyline points="5 12 12 5 19 12"/>',
    menu: '<line x1="3" y1="12" x2="21" y2="12"/><line x1="3" y1="6" x2="21" y2="6"/><line x1="3" y1="18" x2="21" y2="18"/>',
    close: '<line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/>',
    chevron: '<polyline points="6 9 12 15 18 9"/>'
  };

  // ic(name): icon markup return karta hai
  function ic(n) {
    return '<svg class="icon" aria-hidden="true"><use href="#i-' + n + '"/></svg>';
  }

  // acc(head, body, meta): ek accordion card ka HTML banata hai (FAQ + Clauses)
  var uid = 0;
  function acc(head, body, meta) {
    var id = "acc-" + uid++;
    return '<article class="acc"><h3 class="acc__title"><button class="acc__btn" type="button" aria-expanded="false" aria-controls="' + id + '"><span>' + head + '</span>' + (meta ? '<span class="acc__meta">' + meta + "</span>" : "") + ic("chevron") + '</button></h3><div class="acc__panel" id="' + id + '"><div class="acc__inner"><div class="acc__body">' + body + "</div></div></div></article>";
  }
  window.FP = { ic: ic, acc: acc };

  // Ek hi click listener se saare accordions toggle hote hain
  document.addEventListener("click", function (e) {
    var b = e.target.closest(".acc__btn");
    if (!b) return;
    var open = b.closest(".acc").classList.toggle("acc--open");
    b.setAttribute("aria-expanded", open);
  });

  // Sprite inject (hidden, par 0x0 size taaki Safari me bhi chale)
  var sp = '<svg width="0" height="0" style="position:absolute" aria-hidden="true">';
  for (var k in P) sp += '<symbol id="i-' + k + '" viewBox="0 0 24 24">' + P[k] + "</symbol>";
  document.body.insertAdjacentHTML("afterbegin", sp + "</svg>");

  // Nav links: [key, label, path]
  var LINKS = [
    ["home", "Home", "home/home.html"],
    ["scan", "Scan", "scan/scan.html"],
    ["clauses", "Clauses", "clauses/clauses.html"],
    ["checklist", "Checklist", "checklist/checklist.html"],
    ["about", "About", "about/about.html"]
  ];
  // linksHTML(): active page par aria-current="page" lagata hai
  function linksHTML() {
    return LINKS.map(function (l) {
      return '<a class="nav__link" href="' + R + l[2] + '"' + (l[0] === current ? ' aria-current="page"' : "") + ">" + l[1] + "</a>";
    }).join("");
  }

  // ---- NAVBAR ----
  var header = document.getElementById("site-header");
  if (header) {
    header.classList.add("site-header");
    header.innerHTML =
      '<div class="container nav">' +
      '<a class="logo" href="' + R + 'home/home.html" aria-label="FinePrint home"><img src="' + R + 'assets/fineprint_logo.jpeg" alt="FinePrint logo: house with fingerprint, Sign smart. Rent safe."></a>' +
      '<nav class="nav__links" aria-label="Main">' + linksHTML() + "</nav>" +
      '<div class="nav__actions">' +
      // PLACEHOLDER: EN/HI toggle abhi sirf visual hai, future me language switching yahin judegi
      '<div class="lang" role="group" aria-label="Language (coming soon)"><button class="lang__opt lang__opt--on" type="button">EN</button><button class="lang__opt" type="button">HI</button></div>' +
      '<button class="nav__burger" id="nav-burger" type="button" aria-label="Open menu" aria-expanded="false" aria-controls="nav-sidebar">' + ic("menu") + "</button>" +
      "</div></div>";
    // Sidebar header ke BAHAR inject: backdrop-filter wale parent ke andar fixed element break ho jata hai
    header.insertAdjacentHTML("afterend",
      '<div class="overlay" id="nav-overlay"></div>' +
      '<aside class="sidebar" id="nav-sidebar" aria-label="Mobile menu"><button class="sidebar__close" id="nav-close" type="button" aria-label="Close menu">' + ic("close") + '</button><nav class="nav__links" aria-label="Mobile">' + linksHTML() + "</nav></aside>");

    var sb = document.getElementById("nav-sidebar");
    var ov = document.getElementById("nav-overlay");
    var bg = document.getElementById("nav-burger");
    // setOpen(): sidebar + overlay open/close
    function setOpen(o) {
      sb.classList.toggle("sidebar--open", o);
      ov.classList.toggle("overlay--open", o);
      bg.setAttribute("aria-expanded", o);
      document.body.style.overflow = o ? "hidden" : "";
    }
    bg.addEventListener("click", function () { setOpen(true); });
    document.getElementById("nav-close").addEventListener("click", function () { setOpen(false); });
    ov.addEventListener("click", function () { setOpen(false); });
    sb.addEventListener("click", function (e) { if (e.target.closest("a")) setOpen(false); });
    document.addEventListener("keydown", function (e) { if (e.key === "Escape") setOpen(false); });
  }

  // ---- FOOTER ----
  var footer = document.getElementById("site-footer");
  if (footer) {
    footer.classList.add("site-footer");
    footer.innerHTML =
      '<div class="container"><div class="footer__grid">' +
      '<div><p class="footer__brand">FinePrint</p><p>Sign smart. Rent safe.</p></div>' +
      '<div><h2 class="footer__title">Pages</h2><ul class="footer__list">' +
      '<li><a href="' + R + 'scan/scan.html">Scan</a></li>' +
      '<li><a href="' + R + 'clauses/clauses.html">Terms</a></li>' +
      '<li><a href="' + R + 'checklist/checklist.html">Checklist</a></li>' +
      '<li><a href="' + R + 'home/home.html#how-it-works">How It Works</a></li>' +
      '<li><a href="' + R + 'about/about.html">About</a></li></ul></div>' +
      '<div><h2 class="footer__title">About the project</h2><ul class="footer__list">' +
      // PLACEHOLDER: GitHub repo link baad me daalna
      '<li><a href="#">' + ic("github") + "Open source on GitHub</a></li>" +
      '<li><a href="' + R + 'about/about.html#team">Made by Team FinePrint</a></li>' +
      // PLACEHOLDER: real feedback email baad me daalna
      '<li><a href="mailto:feedback@example.com">' + ic("mail") + "Send feedback</a></li></ul></div></div>" +
      '<div class="footer__bottom"><div><p>Your agreement never leaves your browser.</p><p>Guidance only, not legal advice.</p></div>' +
      '<div class="footer__right"><span>&copy; 2026 FinePrint &middot; V1</span><button class="footer__top" id="to-top" type="button">' + ic("up") + "Top</button></div></div></div>";
    document.getElementById("to-top").addEventListener("click", function () {
      window.scrollTo({ top: 0, behavior: "smooth" });
    });
  }
})();
