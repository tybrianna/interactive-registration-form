const form = document.getElementById("registrationForm");

const username = document.getElementById("username");
const email = document.getElementById("email");
const password = document.getElementById("password");
const confirmPassword = document.getElementById("confirmPassword");

const usernameError = document.getElementById("usernameError");
const emailError = document.getElementById("emailError");
const passwordError = document.getElementById("passwordError");
const confirmPasswordError = document.getElementById("confirmPasswordError");

window.addEventListener("DOMContentLoaded", () => {
    const savedUsername = localStorage.getItem("savedUsername");
    if (savedUsername) {
        username.value = savedUsername;
    }
});

function validateField(input, errorElement) {
    let message = "";

    if (input === username) {
        if (input.value.trim() === "") {
            message = "Username is required.";
        }
    }

    if (input === email) {
        if (input.validity.valueMissing) {
            message = "Email is required.";
        } else if (input.validity.typeMismatch) {
            message = "Please enter a valid email address.";
        }
    }

    if (input === password) {
        if (input.value.trim() === "") {
            message = "Password is required.";
        } else if (input.value.length < 8) {
            message = "Password must be at least 8 characters long.";
        } else if (!/[A-Z]/.test(input.value)) {
            message = "Password must include an uppercase letter.";
        } else if (!/[a-z]/.test(input.value)) {
            message = "Password must include a lowercase letter.";
        } else if (!/[0-9]/.test(input.value)) {
            message = "Password must include a number.";
        }
    }

    if (input === confirmPassword) {
        if (input.value.trim() === "") {
            message = "Please confirm your password.";
        } else if (input.value !== password.value) {
            message = "Passwords do not match.";
        }
    }

    errorElement.textContent = message;

    return message === "";
}

username.addEventListener("input", () => validateField(username, usernameError));
email.addEventListener("input", () => validateField(email, emailError));
password.addEventListener("input", () => {
    validateField(password, passwordError);
    validateField(confirmPassword, confirmPasswordError);
});
confirmPassword.addEventListener("input", () => validateField(confirmPassword, confirmPasswordError));

form.addEventListener("submit", (event) => {
    event.preventDefault();

    const isUsernameValid = validateField(username, usernameError);
    const isEmailValid = validateField(email, emailError);
    const isPasswordValid = validateField(password, passwordError);
    const isConfirmValid = validateField(confirmPassword, confirmPasswordError);

    if (isUsernameValid && isEmailValid && isPasswordValid && isConfirmValid) {
        alert("Registration successful! 🎉");

        // Save username
        localStorage.setItem("savedUsername", username.value);
    }
});

