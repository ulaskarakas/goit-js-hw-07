const loginForm = document.querySelector(".login-form");

loginForm.addEventListener("submit", (event) => {
  event.preventDefault();

  const { email, password } = event.currentTarget.elements;

  // Cleaned values
  const emailValue = email.value.trim();
  const passwordValue = password.value.trim();

  // Validation
  if (emailValue === "" || passwordValue === "") {
    alert("All form fields must be filled in");
    return;
  }

  // Collect data into an object
  const formData = {
    email: emailValue,
    password: passwordValue,
  };

  // Log the form data to the console
  console.log(formData);

  // Reset the form
  event.currentTarget.reset();
});
