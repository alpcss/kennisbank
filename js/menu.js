// Mobiel menu, kopieerknoppen op codeblokken en sidebar-filter
document.addEventListener("DOMContentLoaded", function () {
  var toggle = document.querySelector(".menu-toggle");
  if (toggle) {
    toggle.addEventListener("click", function () {
      document.body.classList.toggle("nav-open");
    });

    // Sluit de sidebar na het klikken op een link (mobiel)
    document.querySelectorAll(".sidebar a").forEach(function (link) {
      link.addEventListener("click", function () {
        document.body.classList.remove("nav-open");
      });
    });
  }

  // Kopieerknoppen toevoegen aan codeblokken
  document.querySelectorAll("pre").forEach(function (pre) {
    if (pre.parentElement && pre.parentElement.classList.contains("code-block")) return;

    var wrapper = document.createElement("div");
    wrapper.className = "code-block";
    pre.parentNode.insertBefore(wrapper, pre);
    wrapper.appendChild(pre);

    var btn = document.createElement("button");
    btn.type = "button";
    btn.className = "copy-btn";
    btn.textContent = "Kopieer";
    wrapper.appendChild(btn);

    btn.addEventListener("click", function () {
      var text = pre.textContent;
      var done = function () {
        btn.textContent = "Gekopieerd";
        setTimeout(function () { btn.textContent = "Kopieer"; }, 1500);
      };

      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(text).then(done).catch(function () {
          fallbackCopy(text, done);
        });
      } else {
        fallbackCopy(text, done);
      }
    });
  });

  function fallbackCopy(text, onDone) {
    try {
      var ta = document.createElement("textarea");
      ta.value = text;
      ta.style.position = "fixed";
      ta.style.opacity = "0";
      document.body.appendChild(ta);
      ta.select();
      document.execCommand("copy");
      document.body.removeChild(ta);
      onDone();
    } catch (e) {
      // Negeer als klembord niet beschikbaar is
    }
  }

  // Filter voor onderwerpen in de sidebar
  var filter = document.querySelector(".sidebar-filter");
  if (filter) {
    var items = document.querySelectorAll(".sidebar .subnav > li");
    filter.addEventListener("input", function () {
      var query = filter.value.trim().toLowerCase();
      items.forEach(function (li) {
        var match = !query || li.textContent.toLowerCase().indexOf(query) !== -1;
        li.style.display = match ? "" : "none";
      });
    });
  }
});
