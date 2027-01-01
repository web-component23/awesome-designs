
const passwordInput = document.getElementById("passwordInput");
const togglePassword = document.getElementById("togglePassword");
const eye = document.getElementById("eye");
const eyeOff = document.getElementById("eyeOff");

togglePassword.addEventListener("click", () => {
    const isPassword = passwordInput.type === "password";

    passwordInput.type = isPassword ? "text" : "password";

    eye.style.display = isPassword ? "block" : "none";
    eyeOff.style.display = isPassword ? "none" : "block";

    togglePassword.setAttribute(
        "aria-label",
        isPassword ? "Hide password" : "Show password"
    );

    togglePassword.setAttribute("aria-pressed", isPassword);
});
