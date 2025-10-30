const characters = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789!@#$%^&*()_+";
const btn = document.getElementById("generate-btn");
const pass1 = document.getElementById("password1");
const pass2 = document.getElementById("password2");
const input = document.getElementById("password-input");

function generatePassword(length = 15) {
  let result = "";
  for (let i = 0; i < length; i++) {
    const rand = Math.floor(Math.random() * characters.length);
    result += characters[rand];
  }
  return result;
}

btn.addEventListener("click", function() {
  pass1.textContent = generatePassword();
  pass2.textContent = generatePassword();
  input.value = ""; // clear previous password
});

pass1.addEventListener("click", function() {
  input.value = pass1.textContent;
});

pass2.addEventListener("click", function() {
  input.value = pass2.textContent;
});
