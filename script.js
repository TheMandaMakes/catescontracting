window.addEventListener("DOMContentLoaded", function () {
  const headerTarget = document.getElementById("site-header");
  const footerTarget = document.getElementById("site-footer");

  Promise.all([
      fetch("includes/header.html").then(response => response.text()),
      fetch("includes/footer.html").then(response => response.text())
  ]).then(([headerHTML, footerHTML]) => {
      if (headerTarget) headerTarget.innerHTML = headerHTML;
      if (footerTarget) footerTarget.innerHTML = footerHTML;
  });
});