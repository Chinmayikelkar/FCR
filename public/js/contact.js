document.addEventListener("DOMContentLoaded", () => {
  const contactForm = document.getElementById("contact-form");
  const messageTypeRadios = document.querySelectorAll(
    'input[name="contact_type"]'
  );
  const generalFieldsDiv = document.getElementById("general-inquiry-fields");
  const newHostelFieldsDiv = document.getElementById("new-hostel-fields");
  const messageArea = document.getElementById("form-message-area");

  // Function to show/hide relevant form fields based on radio selection
  function toggleFormFields() {
    const selectedType = document.querySelector(
      'input[name="contact_type"]:checked'
    ).value;

    if (selectedType === "general") {
      generalFieldsDiv.style.display = "block";
      newHostelFieldsDiv.style.display = "none";
      // Make general fields required
      setRequired(generalFieldsDiv, true);
      setRequired(newHostelFieldsDiv, false);
    } else if (selectedType === "new_hostel") {
      generalFieldsDiv.style.display = "none";
      newHostelFieldsDiv.style.display = "block";
      // Make hostel fields required
      setRequired(generalFieldsDiv, false);
      setRequired(newHostelFieldsDiv, true);
    }
  }

  // Helper function to set/remove required attribute
  function setRequired(container, isRequired) {
    const inputs = container.querySelectorAll("input, textarea, select");
    inputs.forEach((input) => {
      const name = input.getAttribute("name");
      const isIntentionallyOptional = [
        "submitter_name",
        "submitter_email",
        "hostel_notes",
        "hostel_type",
        "hostel_gender",
        "hostel_rent",
      ].includes(name);

      if (!isIntentionallyOptional) {
        if (isRequired) {
          input.setAttribute("required", "");
        } else {
          input.removeAttribute("required");
        }
      }
    });
  }

  // Add event listeners to radio buttons
  if (messageTypeRadios) {
    messageTypeRadios.forEach((radio) => {
      radio.addEventListener("change", toggleFormFields);
    });
  }

  // Form validation
  if (contactForm) {
    contactForm.addEventListener("submit", (event) => {
      const selectedType = document.querySelector(
        'input[name="contact_type"]:checked'
      ).value;
      let isValid = true;

      // Clear previous messages
      if (messageArea) {
        messageArea.textContent = "";
        messageArea.className = "form-message";
      }

      if (selectedType === "new_hostel") {
        const hostelRent = document.getElementById("hostel-rent");
        if (hostelRent.value && hostelRent.value < 0) {
          isValid = false;
          showMessage("Rent cannot be negative.", "error");
        }
      }

      if (!isValid) {
        event.preventDefault();
      } else {
        console.log("Contact form submitted to server...");
      }
    });
  }

  function showMessage(text, type) {
    if (messageArea) {
      messageArea.textContent = text;
      messageArea.className = `form-message ${type}`;
    }
  }

  // Initial setup on page load
  toggleFormFields();

  // Dark mode functionality
  const toggleBtn = document.getElementById("mode-toggle");
  const logoImg = document.getElementById("logo-img");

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
});
