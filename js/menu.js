// Open/sluit de sidebar op mobiel
document.addEventListener("DOMContentLoaded", function () {
  var toggle = document.querySelector(".menu-toggle");
  if (!toggle) return;

  toggle.addEventListener("click", function () {
    document.body.classList.toggle("nav-open");
  });

  // Sluit de sidebar na het klikken op een link (mobiel)
  document.querySelectorAll(".sidebar a").forEach(function (link) {
    link.addEventListener("click", function () {
      document.body.classList.remove("nav-open");
    });
  });
});
