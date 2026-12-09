// signUp page handlers

// Selectors
const form = document.querySelector("#signup-form");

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

  // Hides password message on blur
  passIn.addEventListener("blur", (e) => {
    passMsg.style.display = 'none';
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
  if (/[^A-Za-z0-9]/.test(pass)) passState.hasSpecial = true;

  passState.isValid =
    passState.eightChars &&
    passState.upperLower &&
    passState.hasNumbers &&
    passState.hasSpecial;

  return passState
}
