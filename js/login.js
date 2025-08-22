function showPopup(message) {
  document.getElementById("popup-message").textContent = message;
  document.getElementById("popup-modal").classList.remove("hidden");
}
function closePopup() {
  document.getElementById("popup-modal").classList.add("hidden");
}

document.addEventListener("DOMContentLoaded", function () {
  const loginTab = document.getElementById("login-tab");
  const registerTab = document.getElementById("register-tab");
  const loginForm = document.getElementById("login-form");
  const registerForm = document.getElementById("register-form");

  loginTab.addEventListener("click", function () {
    loginTab.classList.add("bg-primary", "text-white");
    loginTab.classList.remove("text-gray-600");
    registerTab.classList.remove("bg-primary", "text-white");
    registerTab.classList.add("text-gray-600");
    loginForm.classList.remove("hidden");
    registerForm.classList.add("hidden");
  });

  registerTab.addEventListener("click", function () {
    registerTab.classList.add("bg-primary", "text-white");
    registerTab.classList.remove("text-gray-600");
    loginTab.classList.remove("bg-primary", "text-white");
    loginTab.classList.add("text-gray-600");
    registerForm.classList.remove("hidden");
    loginForm.classList.add("hidden");
  });

  // Handle login and register with localStorage
  const loginFormEl = document.querySelector("#login-form form");
  const registerFormEl = document.querySelector("#register-form form");

  loginFormEl.addEventListener("submit", function (e) {
    e.preventDefault();
    const username = this.querySelector('input[type="text"]').value.trim();
    const password = this.querySelector('input[type="password"]').value.trim();

    const users = JSON.parse(localStorage.getItem("users") || "[]");
    const found = users.find(
      (u) => (u.email === username || u.phone === username) && u.password === password
    );
    if (found) {
      localStorage.setItem("currentUser", JSON.stringify(found));
      showPopup("Đăng nhập thành công!");
      setTimeout(function () {
        window.location.href = "index.html";
      }, 1200); // Đợi 1.2 giây để popup hiển thị rồi chuyển trang
    } else {
      showPopup("Sai thông tin đăng nhập!");
    }
  });

  registerFormEl.addEventListener("submit", function (e) {
    e.preventDefault();
    const name = this.querySelector('input[type="text"]').value.trim();
    const email = this.querySelector('input[type="email"]').value.trim();
    const phone = this.querySelector('input[type="tel"]').value.trim();
    const password = this.querySelector("#register-password").value.trim();
    const confirmPassword = this.querySelector("#confirm-password").value.trim();
    const checkbox = this.querySelector('input[type="checkbox"]');

    if (!name || !email || !phone || !password || !confirmPassword || !checkbox.checked) {
      showPopup("Vui lòng điền đầy đủ thông tin và đồng ý điều khoản!");
      return;
    }
    if (password !== confirmPassword) {
      showPopup("Mật khẩu xác nhận không đúng!");
      return;
    }

    const users = JSON.parse(localStorage.getItem("users") || "[]");
    if (users.find((u) => u.email === email || u.phone === phone)) {
      showPopup("Email hoặc số điện thoại đã được đăng ký!");
      return;
    }

    users.push({ name, email, phone, password });
    localStorage.setItem("users", JSON.stringify(users));
    showPopup("Đăng ký thành công! Bạn có thể đăng nhập.");
    this.reset(); // Reset form fields
    loginTab.click();
  });

  if (window.location.hash === "#register") {
    document.getElementById("register-tab").click();
  }

});

function togglePassword(inputId, button) {
  const input = document.getElementById(inputId);
  const showEye = button.querySelector(".show-eye");
  const hideEye = button.querySelector(".hide-eye");
  if (input.type === "password") {
    input.type = "text";
    showEye.classList.add("hidden");
    hideEye.classList.remove("hidden");
  } else {
    input.type = "password";
    showEye.classList.remove("hidden");
    hideEye.classList.add("hidden");
  }
}

function toggleCheckbox(checkbox) {
  const input = checkbox.parentElement.querySelector('input[type="checkbox"]');
  const icon = checkbox.querySelector("svg");
  if (input.checked) {
    input.checked = false;
    checkbox.classList.remove("bg-primary", "border-primary");
    checkbox.classList.add("border-gray-300");
    icon.classList.add("hidden");
  } else {
    input.checked = true;
    checkbox.classList.add("bg-primary", "border-primary");
    checkbox.classList.remove("border-gray-300");
    icon.classList.remove("hidden");
  }
}
