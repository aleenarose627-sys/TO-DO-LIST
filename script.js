// Show the current year in the footer
document.getElementById("year").textContent = new Date().getFullYear();

// Dark mode toggle
var btn = document.getElementById("themeBtn");

btn.addEventListener("click", function () {
  var isDark = document.body.classList.toggle("dark");
  btn.textContent = isDark ? "Light mode" : "Dark mode";
});
