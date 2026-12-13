document.addEventListener("DOMContentLoaded", function () {
  var menuButton = document.querySelector(".menu-toggle");
  var navigation = document.querySelector("nav");
  if (menuButton !== null && navigation !== null) {
    menuButton.addEventListener("click", function () {
      navigation.classList.toggle("open");
    });
  }
  var passwordButtons = document.querySelectorAll("[data-toggle-password]");
  for (var i = 0; i < passwordButtons.length; i++) {
    passwordButtons[i].addEventListener("click", function () {
      var inputId = this.getAttribute("data-toggle-password");
      var passwordInput = document.getElementById(inputId);
      if (passwordInput.type === "password") {
        passwordInput.type = "text";
        this.textContent = "Hide";
      } else {
        passwordInput.type = "password";
        this.textContent = "Show";
      }
    });
  }
});
