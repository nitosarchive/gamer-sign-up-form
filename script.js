const checklist = document.querySelector(".checklist");
const checkCount = document.getElementById("currentCheck");
const concurrentName = document.getElementById("name");
const userInput = document.getElementById("userInput");
let checkTally = 0;
let userTally = false;
let emailTally = false;
let passwordTally = false;
let retypeTally = false;
let checkboxTally = false;
const allInputs = document.querySelectorAll("input");
const userInvalid = document.getElementById("userInvalid");
const userDirections = document.getElementById("userDirections");
const emailInvalid = document.getElementById("emailInvalid");
const passInvalid = document.getElementById("passInvalid");
const passDirections = document.getElementById("passDirections");
const retypeInvalid = document.getElementById("retypeInvalid");
const termsInvalid = document.getElementById("termsInvalid");
const emailInput = document.getElementById("emailInput");
const passInput = document.getElementById("passInput");
const retypeInput = document.getElementById("retypeInput");
const checkbox = document.getElementById("termsCheck");
const strength = document.getElementById("strength");
const strengthBar = strength.querySelectorAll("span");
let bars = 0;
const passStrength = document.getElementById("passStrength");
passStrength.style.textTransform = "uppercase";
const signBtn = document.getElementById("signBtn");
const form = document.querySelector("form");
const opId = document.getElementById("op-id");
const validated = document.getElementById("validated");
const userStatus = document.getElementById("user-status");
const emailStatus = document.getElementById("email-status");
const passStatus = document.getElementById("pass-status");
const retypeStatus = document.getElementById("retype-status");
const termsStatus = document.getElementById("terms-status");

function concealment(x) {
  if (x.type === "password") {
    x.type = "text";
  } else {
    x.type = "password";
  }
}

function tickMark(elm, elmTally) {
  const tick = elm.closest("div").querySelector(".tick");

  if (elmTally === true) {
    tick.classList.remove("hidden");
  } else {
    tick.classList.add("hidden");
  }
}

function strengthAssess() {
  let barProgression = 0;
  strengthBar.forEach((bar) => {
    if (bars <= barProgression) {
      bar.style.background = "rgb(48, 61, 75)";
      return;
    } else if (bars === 1) {
      passStrength.innerText = "weak";
      bar.style.background = "rgb(255, 131, 122)";
      passStrength.style.color = "rgb(255, 131, 122)";
    } else if (bars === 2) {
      bar.style.background = "rgb(255, 195, 77)";
      passStrength.innerText = "fair";
      passStrength.style.color = "rgb(255, 195, 77)";
    } else if (bars === 3) {
      bar.style.background = "rgb(128, 166, 33)";
      passStrength.innerText = "good";
      passStrength.style.color = "rgb(128, 166, 33)";
    } else if (bars === 4) {
      bar.style.background = "rgb(191, 245, 56)";
      passStrength.innerText = "strong";
      passStrength.style.color = "rgb(191, 245, 56)";
    }

    barProgression++;
  });
}

function statusFalse(status) {
  if (status.classList.contains("true")) {
    status.classList.remove("true");
  }
  status.classList.add("false");
  if (status === userStatus) {
    status.innerText = "too short";
  } else if (status === emailStatus) {
    status.innerText = "malformed";
  } else if (status === passStatus) {
    status.innerText = "too short";
  } else if (status === retypeStatus) {
    status.innerText = "mismatch";
  } else {
    status.innerText = "required";
  }
}

function statusTrue(status) {
  if (status.classList.contains("false")) {
    status.classList.remove("false");
  }
  status.classList.add("true");
  status.innerText = "ok";
}

document.addEventListener("click", (e) => {
  if (
    e.target.classList.contains("concealed") ||
    e.target.classList.contains("unconcealed")
  ) {
    e.preventDefault();
  } else return;

  if (e.target.classList.contains("concealed")) {
    const elm = e.target.previousSibling.previousSibling;
    e.target.classList.remove("concealed");
    e.target.classList.add("unconcealed");
    concealment(elm);
  } else if (e.target.classList.contains("unconcealed")) {
    const elm = e.target.previousSibling.previousSibling;
    e.target.classList.remove("unconcealed");
    e.target.classList.add("concealed");
    concealment(elm);
  } else return "Error";
});

function completeness() {
  if (checkTally === 5) {
    checklist.classList.remove("incomplete");
    checklist.classList.add("complete");
  } else if (checklist.classList.contains("complete") && checkTally != 5) {
    checklist.classList.remove("complete");
    checklist.classList.add("incomplete");
  }
}

function userInputEvent() {
  if (userInput.value === "") {
    concurrentName.innerText = "unassigned";
    concurrentName.classList.remove("writing");
  } else {
    concurrentName.innerText = userInput.value;
    concurrentName.classList.add("writing");
  }

  if (userInput.checkValidity() && userTally === false) {
    userTally = true;
    checkTally++;

    if (!userInvalid.classList.contains("hidden")) {
      userInvalid.classList.add("hidden");
      userDirections.classList.remove("hidden");
    }
    statusTrue(userStatus);
  } else if (userInput.checkValidity() === false && userTally === true) {
    userTally = false;
    checkTally--;
    statusFalse(userStatus);
  }
  checkCount.innerText = checkTally;

  completeness();
  tickMark(userInput, userTally);
}

function emailValidation(email) {
  const pattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return pattern.test(email);
}

function emailInputEvent() {
  if (emailValidation(emailInput.value) && emailTally === false) {
    emailTally = true;
    checkTally++;

    if (!emailInput.classList.contains("hidden")) {
      emailInvalid.classList.add("hidden");
    }
    statusTrue(emailStatus);
  } else if (emailTally === true && !emailValidation(emailInput.value)) {
    emailTally = false;
    checkTally--;
    statusFalse(emailStatus);
  }

  checkCount.innerText = checkTally;
  tickMark(emailInput, emailTally);
  completeness();
}

function passwordInputEvent() {
  bars = Math.floor(passInput.value.length / 2);
  if (bars > 4) bars = 4;

  if (passInput.checkValidity() && passwordTally === false) {
    passwordTally = true;
    checkTally++;

    if (!passInvalid.classList.contains("hidden")) {
      passInvalid.classList.add("hidden");
    }
    statusTrue(passStatus);
  } else if (passwordTally === true && passInput.checkValidity() === false) {
    passwordTally = false;
    checkTally--;
    statusFalse(passStatus);
  }

  retypeInputEvent();
  checkCount.innerText = checkTally;
  strengthAssess();
  completeness();
  tickMark(passInput, passwordTally);
}

function retypeInputEvent() {
  if (
    passInput.checkValidity() &&
    passInput.value === retypeInput.value &&
    retypeTally === false
  ) {
    if (!retypeInvalid.classList.contains("hidden")) {
      retypeInvalid.classList.add("hidden");
    }
    retypeTally = true;
    checkTally++;
    statusTrue(retypeStatus);
  } else if (
    (passInput.checkValidity() === false && retypeTally === true) ||
    (passInput.value != retypeInput.value && retypeTally === true)
  ) {
    retypeTally = false;
    checkTally--;
    statusFalse(retypeStatus);
  }

  checkCount.innerText = checkTally;
  validatePassword();
  completeness();
  tickMark(retypeInput, retypeTally);
}

function validatePassword() {
  if (passInput.value !== retypeInput.value) {
    retypeInput.setCustomValidity("Passwords do not match");
  } else {
    retypeInput.setCustomValidity("");
  }
}

function checkboxEvent() {
  if (checkbox.checked && checkboxTally === false) {
    checkboxTally = true;
    checkTally++;
    if (!termsInvalid.classList.contains("hidden")) {
      termsInvalid.classList.add("hidden");
    }

    statusTrue(termsStatus);
  } else {
    checkboxTally = false;
    checkTally--;
    statusFalse(termsStatus);
  }
  checkCount.innerText = checkTally;

  completeness();
}

checkbox.addEventListener("click", checkboxEvent);

retypeInput.addEventListener("input", retypeInputEvent);

passInput.addEventListener("input", passwordInputEvent);

emailInput.addEventListener("input", emailInputEvent);

userInput.addEventListener("input", userInputEvent);

signBtn.addEventListener("click", () => {
  signBtn.style.background = "none";
  signBtn.style.border = "";
  signBtn.style.color = "var(--Lime-500)";
  signBtn.value = "Transmitting_";
});

form.addEventListener("submit", (event) => {
  event.preventDefault();
  if (checkTally != 5) {
    signBtn.style.background = "var(--Lime-500)";
    signBtn.style.border = "";
    signBtn.style.color = "var(--Neutral-950)";
    signBtn.value = "initialize account";
  } else {
    form.classList.add("hidden");
    validated.classList.remove("hidden");
    opId.innerText = userInput.value;
  }

  if (!userInput.checkValidity()) {
    if (userInvalid.classList.contains("hidden")) {
      userInvalid.classList.remove("hidden");
      userDirections.classList.add("hidden");
    }

    statusFalse(userStatus);
  }

  if (!emailInput.checkValidity()) {
    if (emailInvalid.classList.contains("hidden")) {
      emailInvalid.classList.remove("hidden");
    }
    statusFalse(emailStatus);
  }

  if (!passInput.checkValidity()) {
    if (passInvalid.classList.contains("hidden")) {
      passInvalid.classList.remove("hidden");
      passDirections.classList.add("hidden");
    }

    statusFalse(passStatus);
  }

  if (!retypeInput.checkValidity()) {
    if (retypeInvalid.classList.contains("hidden")) {
      retypeInvalid.classList.remove("hidden");
    }
    statusFalse(retypeStatus);
  }

  if (!checkbox.checkValidity()) {
    if (termsInvalid.classList.contains("hidden")) {
      termsInvalid.classList.remove("hidden");
    }

    statusFalse(termsStatus);
  }

  checklist.innerHTML = "<span> Provisioned</span>";
});
