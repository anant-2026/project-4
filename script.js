document.addEventListener("DOMContentLoaded", function () {

  const form = document.getElementById("contactForm");

  if (!form) return;

  form.addEventListener("submit", function (event) {

    let valid = true;

    const name = document.getElementById("name").value.trim();
    const phone = document.getElementById("phone").value.trim();
    const email = document.getElementById("email").value.trim();

    const phoneRegex = /^\d{10}$/;
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    // Name validation
    if (name === "") {
      alert("Name is required");
      valid = false;
    }

    // Phone validation
    if (!phoneRegex.test(phone)) {
      alert("Phone must be exactly 10 digits");
      valid = false;
    }

    // Email validation
    if (!emailRegex.test(email)) {
      alert("Enter a valid email");
      valid = false;
    }

    // FINAL decision
    if (!valid) {
      event.preventDefault(); 
    }
  });

});