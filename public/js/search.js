document.addEventListener("DOMContentLoaded", () => {
  const searchForm = document.getElementById("search-form");
  const toggleBtn = document.getElementById("mode-toggle");
  const logoImg = document.getElementById("logo-img");
  const clearFiltersBtn = document.getElementById("clear-filters"); // Add this line

  // Clear filters functionality - Add this section
  if (clearFiltersBtn) {
    clearFiltersBtn.addEventListener("click", () => {
      // Clear text inputs
      document.getElementById("keyword").value = "";
      document.getElementById("cost-min").value = "";
      document.getElementById("cost-max").value = "";
      document.getElementById("occupancy").value = "";
      document.getElementById("deposit").value = "";

      // Clear select inputs
      document.getElementById("location").selectedIndex = 0;
      document.getElementById("gender").selectedIndex = 0;

      console.log("All filters cleared");
    });
  }

  // Client-side form validation (optional)
  if (searchForm) {
    searchForm.addEventListener("submit", (event) => {
      const costMin = document.getElementById("cost-min");
      const costMax = document.getElementById("cost-max");

      // Validate cost range
      if (
        costMin.value &&
        costMax.value &&
        parseInt(costMin.value) > parseInt(costMax.value)
      ) {
        event.preventDefault();
        alert("Minimum cost cannot be greater than maximum cost.");
        costMin.focus();
        return;
      }

      // Validate numeric fields
      const numericFields = [
        { element: costMin, name: "Minimum Cost" },
        { element: costMax, name: "Maximum Cost" },
        { element: document.getElementById("occupancy"), name: "Occupancy" },
        { element: document.getElementById("deposit"), name: "Deposit" },
      ];

      for (let field of numericFields) {
        if (
          field.element &&
          field.element.value &&
          !/^\d+$/.test(field.element.value)
        ) {
          event.preventDefault();
          alert(`${field.name} must be a valid number.`);
          field.element.focus();
          return;
        }
      }

      console.log("Form validation passed, submitting to server...");
    });
  }

  // Dark mode functionality
  if (localStorage.getItem("theme") === "dark") {
    document.body.classList.add("dark-mode");
    if (toggleBtn) toggleBtn.textContent = "☀️ Light Mode";
    if (logoImg) logoImg.src = "/images/logo2.png";
  } else {
    if (logoImg) logoImg.src = "/images/logo1.png";
  }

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

  // Add some interactivity to search results
  const resultItems = document.querySelectorAll(".result-item");
  resultItems.forEach((item) => {
    item.addEventListener("click", (e) => {
      if (!e.target.classList.contains("details-link")) {
        const link = item.querySelector(".details-link");
        if (link) {
          // You can add functionality here for expanding result details
          console.log(
            "Clicked on result item:",
            item.querySelector("h3")?.textContent
          );
        }
      }
    });
  });
}); // End DOMContentLoaded
