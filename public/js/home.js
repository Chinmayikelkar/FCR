document.addEventListener("DOMContentLoaded", () => {
  console.log("Home page loaded.");

  const toggleBtn = document.getElementById("mode-toggle");
  const logoImg = document.getElementById("logo-img");

  // Apply saved mode on page load
  if (localStorage.getItem("theme") === "dark") {
    document.body.classList.add("dark-mode");
    if (toggleBtn) toggleBtn.textContent = "☀️ Light Mode";
    if (logoImg) logoImg.src = "/images/logo2.png";
  } else {
    if (logoImg) logoImg.src = "/images/logo1.png";
  }

  // Toggle and save preference
  if (toggleBtn) {
    toggleBtn.addEventListener("click", () => {
      document.body.classList.toggle("dark-mode");
      const isDark = document.body.classList.contains("dark-mode");
      localStorage.setItem("theme", isDark ? "dark" : "light");
      toggleBtn.textContent = isDark ? "☀️ Light Mode" : "🌙 Dark Mode";
      if (logoImg)
        logoImg.src = isDark ? "/images/logo2.png" : "/images/logo1.png";
    });
  }
});
