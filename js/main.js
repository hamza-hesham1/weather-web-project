window.addEventListener("load", () => {
  const currentUser = getCurrentUser();
  const page = window.location.pathname.split("/").pop();

  if (currentUser && (page === "index.html" || page === "signup.html")) {
    window.location.href = "home.html";
  }

  if (!currentUser && page !== "index.html" && page !== "" && page !== "signup.html") {
    window.location.href = "index.html";
  }
});


// signUp page handlers

// Selectors
const signupForm = document.querySelector("#signup-form");

const passMsg = document.getElementById("password-message");
const passIn = document.getElementById("password-input");

const reqLength = document.getElementById("req-length");
const reqCase = document.getElementById("req-case");
const reqNumbers = document.getElementById("req-number");
const reqSpecial = document.getElementById("req-special");


// Password input handlers
if (passIn && passMsg) {
  // Shows password message on focus
  passIn.addEventListener("focus", (e) => {
    passMsg.style.display = 'block';
  })

  // Updates password message elements state on input highlighting the missing requirements
  passIn.addEventListener("input", (e) => {
    const passState = verifyPassInput(e.target.value)
    reqLength.style.color = passState.eightChars ? "green" : "red";
    reqCase.style.color = passState.upperLower ? "green" : "red";
    reqNumbers.style.color = passState.hasNumbers ? "green" : "red";
    reqSpecial.style.color = passState.hasSpecial ? "green" : "red";
  })
}

if (signupForm) {
  const signupError = document.getElementById("signup-error");
  const signupSuccess = document.getElementById("signup-success");

  signupForm.addEventListener("submit", (e) => {
    e.preventDefault();
    if (signupError) signupError.textContent = "";
    if (signupSuccess) signupSuccess.textContent = "";

    const username = signupForm.username.value.trim();
    const pass = signupForm.password.value;

    if (!username) {
      if (signupError) signupError.textContent = "Username is required";
      return;
    }

    const users = getCurrentUsers();
    const isUserNameExists = users.some(user => user.username === username);

    if (isUserNameExists) {
      if (signupError) signupError.textContent = "Username already exists";
      return;
    }

    const passState = verifyPassInput(pass);
    if (!passState.isValid) {
      if (signupError) signupError.textContent = "Password does not meet requirements";
      return;
    }

    users.push({ username, pass });
    localStorage.setItem("users", JSON.stringify(users));
    if (signupSuccess) signupSuccess.textContent = "Account created! Redirecting to login...";
    setTimeout(() => {
      window.location.href = "index.html";
    }, 2000);
  })
}


// login Form
const signinForm = document.getElementById("login-form");
if (signinForm) {
  const userError = document.getElementById("user-error");
  const passError = document.getElementById("pass-error");
  const successMsg = document.getElementById("success-msg");

  signinForm.addEventListener("submit", (e) => {
    e.preventDefault();
    if (userError) userError.textContent = "";
    if (passError) passError.textContent = "";
    if (successMsg) successMsg.textContent = "";

    const username = signinForm.username.value.trim();
    const pass = signinForm.password.value;

    if (!username) {
      if (userError) userError.textContent = "Username is required";
    }
    if (!pass) {
      if (passError) passError.textContent = "Password is required";
    }
    if (!username || !pass) return;

    const users = getCurrentUsers();
    const user = users.find(user => user.username === username);
    if (!user) {
      if (userError) userError.textContent = "User not found";
      return;
    }
    if (user.pass !== pass) {
      if (passError) passError.textContent = "Incorrect password";
      return;
    }

    setCurrentUser(username);
    if (successMsg) successMsg.textContent = `Login successful! Redirecting to home in ${3} seconds...`;
    setTimeout(() => {
      window.location.href = "home.html";
    }, 3000);
  })
}

// logout
const logoutLink = document.getElementById("logout-link");
if (logoutLink) {
  logoutLink.addEventListener("click", (e) => {
    e.preventDefault();
    removeCurrentUser();
    window.location.href = "index.html";
  })
}

// Helper functions

/**
 * Verifies the password input and returns the pass state
 * @param {string} pass - The password input
 * @returns {object} - The pass state
 */
function verifyPassInput(pass) {
  const passState = {
    "eightChars": false,
    "upperLower": false,
    "hasNumbers": false,
    "hasSpecial": false,
    "isValid": false
  }

  if (!pass) return passState;
  if (pass.length >= 8) passState.eightChars = true;
  if (/[A-Z]/.test(pass) && /[a-z]/.test(pass)) passState.upperLower = true;
  if (/[0-9]/.test(pass)) passState.hasNumbers = true;
  if (/[!@#$%^&*]/.test(pass)) passState.hasSpecial = true;

  passState.isValid =
    passState.eightChars &&
    passState.upperLower &&
    passState.hasNumbers &&
    passState.hasSpecial;

  return passState
}


function getCurrentUsers() {
  return JSON.parse(localStorage.getItem("users")) || [];
}

function getCurrentUser() {
  return localStorage.getItem(`user`) || null;
}

function setCurrentUser(username) {
  localStorage.setItem(`user`, username);
}

function removeCurrentUser() {
  localStorage.removeItem(`user`);
}
