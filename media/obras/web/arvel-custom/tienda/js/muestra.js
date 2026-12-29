// Muestra dentro del portfolio: nada se envía a la tienda real y los enlaces de afuera abren aparte
window.fetch = () => Promise.reject(new Error("Versión de muestra: sin conexión con la tienda"));
document.addEventListener("click", (event) => {
  const link = event.target.closest("a[href]");
  if (link && link.origin !== location.origin) {
    link.target = "_blank";
    link.rel = "noopener";
  }
}, true);
