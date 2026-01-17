let title = document.querySelector(".login");
let subtitle = document.querySelector(".subtitle");
let nameGroup = document.querySelector("#name-group");
let signup = document.querySelector(".insign");
let btnText = document.querySelector(".btn-text");
let togglePassword = document.querySelector(".toggle-password");
let passwordInput = document.querySelector("#password");

let isSignUp = false;

signup.addEventListener("click", () => {
  isSignUp = !isSignUp;

  if (isSignUp) {
    title.innerHTML = "Create Account";
    subtitle.innerHTML = "Sign up to get started";
    nameGroup.style.display = "flex";
    btnText.innerHTML = "Sign Up";
    signup.innerHTML = "Sign In";
    document.querySelector(".signup").firstChild.textContent =
      "Already have an account? ";
  } else {
    title.innerHTML = "Welcome Back";
    subtitle.innerHTML = "Sign in to continue";
    nameGroup.style.display = "none";
    btnText.innerHTML = "Sign In";
    signup.innerHTML = "Sign Up";
    document.querySelector(".signup").firstChild.textContent =
      "Don't have an account? ";
  }
});

togglePassword.addEventListener("click", () => {
  if (passwordInput.type === "password") {
    passwordInput.type = "text";
    togglePassword.classList.remove("fa-eye");
    togglePassword.classList.add("fa-eye-slash");
  } else {
    passwordInput.type = "password";
    togglePassword.classList.remove("fa-eye-slash");
    togglePassword.classList.add("fa-eye");
  }
});
