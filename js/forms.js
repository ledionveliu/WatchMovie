document.addEventListener("DOMContentLoaded", function () {
  var loginForm = document.getElementById("login-form");
  var registerForm = document.getElementById("register-form");

  function kontrolloFjalekalimin(input, message) {
    input.addEventListener("input", function () {
      if (input.value.length > 0 && input.value.length < 6) {
        message.textContent = "Fjalëkalimi duhet të ketë së paku 6 karaktere.";
        message.className = "form-message";
      } else {
        message.textContent = "";
        message.className = "form-message";
      }
    });
  }

  if (registerForm !== null) {
    var registerPassword = document.getElementById("password");
    var confirmation = document.getElementById("confirmPassword");
    var terms = document.querySelector("[name='terms']");
    var registerMessage = registerForm.querySelector(".form-message");
    kontrolloFjalekalimin(registerPassword, registerMessage);
    registerForm.addEventListener("submit", function (event) {
      event.preventDefault();
      var password = registerPassword.value;
      var confirmPassword = confirmation.value;
      registerMessage.className = "form-message";
      if (password.length < 6) {
        registerMessage.textContent =
          "Fjalëkalimi duhet të ketë së paku 6 karaktere.";
      } else if (password !== confirmPassword) {
        registerMessage.textContent = "Fjalëkalimet nuk përputhen.";
      } else if (terms.checked === false) {
        registerMessage.textContent = "Duhet të pranoni kushtet.";
      } else {
        registerMessage.textContent =
          "Regjistrimi u plotësua me sukses! Ky është demonstrim front-end.";
        registerMessage.className = "form-message success-message";
      }
    });
  }
});
