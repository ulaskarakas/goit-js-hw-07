const nameInput = document.getElementById("name-input");
const nameOutput = document.getElementById("name-output");

nameInput.addEventListener("input", (event) => {
  const trimmedName = event.target.value.trim();

  if (trimmedName === "") {
    nameOutput.textContent = "Anonymous";
  } else {
    nameOutput.textContent = trimmedName;
  }
});
