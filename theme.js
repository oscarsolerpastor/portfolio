(function () {
  var boton = document.querySelector(".theme-toggle");
  if (!boton) return;

  function sincronizar() {
    var claro = document.documentElement.getAttribute("data-theme") === "light";
    boton.setAttribute("aria-pressed", String(claro));
  }

  boton.addEventListener("click", function () {
    var siguiente = document.documentElement.getAttribute("data-theme") === "light" ? "dark" : "light";
    document.documentElement.setAttribute("data-theme", siguiente);
    localStorage.setItem("tema", siguiente);
    sincronizar();
  });

  sincronizar();
})();
