// faq.js — FAQ section features.

// ===== R4 · Question form validation (Member 5) =====
// On submit the page does not reload (preventDefault). Empty fields and
// wrong formats show a message next to the field. When everything is
// correct, a success message appears and the form is cleared.
const questionForm = document.querySelector("#question-form");
const nameInput = document.querySelector("#q-name");
const emailInput = document.querySelector("#q-email");
const dateInput = document.querySelector("#q-date");
const messageInput = document.querySelector("#q-message");
const formSuccess = document.querySelector("#form-success");

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const formFields = [nameInput, emailInput, dateInput, messageInput];

function showError(input, message) {
  const errorElement = document.querySelector(`#${input.id}-error`);
  errorElement.textContent = message;
  input.classList.add("invalid");
  input.setAttribute("aria-invalid", "true");
}

function clearError(input) {
  const errorElement = document.querySelector(`#${input.id}-error`);
  errorElement.textContent = "";
  input.classList.remove("invalid");
  input.removeAttribute("aria-invalid");
}

function isDateInPast(dateValue) {
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  const chosenDate = new Date(`${dateValue}T00:00:00`);
  return chosenDate < today;
}

function validateForm() {
  let isValid = true;
  formFields.forEach(clearError);

  const name = nameInput.value.trim();
  if (name === "") {
    showError(nameInput, "Please enter your name.");
    isValid = false;
  } else if (name.length < 2) {
    showError(nameInput, "The name must have at least 2 letters.");
    isValid = false;
  }

  const email = emailInput.value.trim();
  if (email === "") {
    showError(emailInput, "Please enter your email.");
    isValid = false;
  } else if (!EMAIL_PATTERN.test(email)) {
    showError(emailInput, "Enter an email like name@mail.kz.");
    isValid = false;
  }

  // Topic check: a consultation cannot be booked in the past
  if (dateInput.value === "") {
    showError(dateInput, "Please choose a date for the consultation.");
    isValid = false;
  } else if (isDateInPast(dateInput.value)) {
    showError(dateInput, "Choose a date from today on.");
    isValid = false;
  }

  const message = messageInput.value.trim();
  if (message === "") {
    showError(messageInput, "Please write your question.");
    isValid = false;
  } else if (message.length < 10) {
    showError(messageInput, "The question is too short (at least 10 characters).");
    isValid = false;
  }

  return isValid;
}

questionForm.addEventListener("submit", (event) => {
  event.preventDefault();
  formSuccess.classList.remove("show");

  if (!validateForm()) {
    questionForm.querySelector(".invalid").focus();
    return;
  }

  // textContent: the name typed by the visitor is shown as plain text
  formSuccess.textContent = `Thank you, ${nameInput.value.trim()}! Your question has been received.`;
  formSuccess.classList.add("show");
  questionForm.reset();
  updateCounter();
});

// remove the error message as soon as the visitor starts fixing the field
formFields.forEach((input) => {
  input.addEventListener("input", () => clearError(input));
});


// ===== Extra · Character counter for the question field (Member 5) =====
// Shows "35 / 300" while typing and turns red near the limit.
const messageCounter = document.querySelector("#message-counter");
const MAX_LENGTH = Number(messageInput.getAttribute("maxlength"));
const WARN_LENGTH = 270;

function updateCounter() {
  const length = messageInput.value.length;
  messageCounter.textContent = `${length} / ${MAX_LENGTH}`;
  messageCounter.classList.toggle("warn", length >= WARN_LENGTH);
}

messageInput.addEventListener("input", updateCounter);
updateCounter();
