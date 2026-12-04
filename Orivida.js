const theme_toggle = document.getElementById("theme_toggle");

const saved_theme = localStorage.getItem("theme");

if (saved_theme === "dark") {
  document.body.classList.add("dark_mode");
  theme_toggle.checked = true;
}

theme_toggle.addEventListener("change", function () {
  document.body.classList.toggle("dark_mode");

  if (document.body.classList.contains("dark_mode")) {
    localStorage.setItem("theme", "dark");
  } else {
    localStorage.setItem("theme", "light");
  }
});
