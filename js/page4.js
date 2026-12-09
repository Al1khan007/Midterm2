// Form validation (R4): checks the fields without reloading, shows errors next to them, then a success message
const requestForm = document.querySelector("#request-form");
const successMessage = document.querySelector("#form-success");

const nameInput = document.querySelector("#full-name");
const studentIdInput = document.querySelector("#student-id");
const emailInput = document.querySelector("#email");
const typeSelect = document.querySelector("#request-type");
const dateInput = document.querySelector("#preferred-date");
const messageInput = document.querySelector("#message");

const allFields = [nameInput, studentIdInput, emailInput, typeSelect, dateInput, messageInput];

const namePattern = /^[\p{L}\s'-]+$/u;
const studentIdPattern = /^\d{9}$/;
const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

function isEmpty(value) {
  return value.trim() === "";
}

function getTodayString() {
  const today = new Date();
  const month = String(today.getMonth() + 1).padStart(2, "0");
  const day = String(today.getDate()).padStart(2, "0");
  return `${today.getFullYear()}-${month}-${day}`;
}

function isWeekend(dateString) {
  const day = new Date(`${dateString}T00:00:00`).getDay();
  return day === 0 || day === 6;
}

function getFieldError(field) {
  const value = field.value.trim();

  if (field === nameInput) {
    if (isEmpty(value)) {
      return "Please enter your full name.";
    }
    if (value.length < 3 || !namePattern.test(value)) {
      return "Use at least 3 letters, without numbers.";
    }
  }

  if (field === studentIdInput) {
    if (isEmpty(value)) {
      return "Please enter your student ID.";
    }
    if (!studentIdPattern.test(value)) {
      return "Student ID must contain exactly 9 digits.";
    }
  }

  if (field === emailInput) {
    if (isEmpty(value)) {
      return "Please enter your email.";
    }
    if (!emailPattern.test(value)) {
      return "Enter an email like name@mail.kz.";
    }
  }

  if (field === typeSelect && value === "") {
    return "Please choose a request type.";
  }

  if (field === dateInput) {
    if (value === "") {
      return "Please choose a date.";
    }
    if (value < getTodayString()) {
      return "Choose a date from today on.";
    }
    if (isWeekend(value)) {
      return "The dean's office is closed on weekends.";
    }
  }

  if (field === messageInput) {
    if (isEmpty(value)) {
      return "Please describe your request.";
    }
    if (value.length < 20) {
      return "Write at least 20 characters.";
    }
  }

  return "";
}

function showError(field, message) {
  const errorBox = document.querySelector(`#${field.id}-error`);
  errorBox.textContent = message;
  field.classList.remove("valid");
  field.classList.add("invalid");
  field.setAttribute("aria-invalid", "true");
}

function showValid(field) {
  const errorBox = document.querySelector(`#${field.id}-error`);
  errorBox.textContent = "";
  field.classList.remove("invalid");
  field.classList.add("valid");
  field.removeAttribute("aria-invalid");
}

function resetFieldState(field) {
  const errorBox = document.querySelector(`#${field.id}-error`);
  errorBox.textContent = "";
  field.classList.remove("invalid", "valid");
  field.removeAttribute("aria-invalid");
}

function checkField(field) {
  const message = getFieldError(field);
  if (message === "") {
    showValid(field);
    return true;
  }
  showError(field, message);
  return false;
}

function validateForm() {
  let isValid = true;
  allFields.forEach((field) => {
    if (!checkField(field)) {
      isValid = false;
    }
  });
  return isValid;
}

function handleFormSubmit(event) {
  event.preventDefault();
  successMessage.classList.add("hidden");

  if (!validateForm()) {
    return;
  }

  const firstName = nameInput.value.trim().split(" ")[0];
  const requestType = typeSelect.options[typeSelect.selectedIndex].text;
  successMessage.textContent = `Thank you, ${firstName}! Your request "${requestType}" was sent. The dean's office will answer within 3 working days.`;
  successMessage.classList.remove("hidden");

  requestForm.reset();
  allFields.forEach(resetFieldState);
  updateCharCounter();
}

requestForm.addEventListener("submit", handleFormSubmit);

allFields.forEach((field) => {
  field.addEventListener("blur", () => checkField(field));

  field.addEventListener("input", () => {
    const wasChecked = field.classList.contains("valid") || field.classList.contains("invalid");
    if (wasChecked) {
      checkField(field);
    }
  });
});

dateInput.setAttribute("min", getTodayString());

// Character counter: shows "35 / 300" while typing and warns near the limit
const charCounter = document.querySelector("#char-counter");
const MAX_CHARS = Number(messageInput.getAttribute("maxlength"));
const WARNING_LEFT = 50;

function updateCharCounter() {
  const length = messageInput.value.length;
  const left = MAX_CHARS - length;

  if (left === 0) {
    charCounter.textContent = `${length} / ${MAX_CHARS} · limit reached`;
  } else if (left <= WARNING_LEFT) {
    charCounter.textContent = `${length} / ${MAX_CHARS} · ${left} left`;
  } else {
    charCounter.textContent = `${length} / ${MAX_CHARS}`;
  }

  charCounter.classList.toggle("warning", left <= WARNING_LEFT && left > 0);
  charCounter.classList.toggle("limit", left === 0);
}

messageInput.addEventListener("input", updateCharCounter);
updateCharCounter();
