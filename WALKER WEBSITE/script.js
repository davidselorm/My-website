document.getElementById("admissionForm").addEventListener("submit", function (e) {
  e.preventDefault(); // prevent real submission

  // Optionally gather values here
  const formStatus = document.getElementById("formStatus");
  formStatus.textContent = "Application submitted successfully!";

  // Reset form fields
  this.reset();
});