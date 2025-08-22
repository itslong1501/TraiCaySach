function showPopup(message) {
  document.getElementById("popup-message").textContent = message;
  document.getElementById("popup-modal").classList.remove("hidden");
}
function closePopup() {
  document.getElementById("popup-modal").classList.add("hidden");
}

const emailFormContainer = document.getElementById("email-form-container");
const otpFormContainer = document.getElementById("otp-form-container");
const emailForm = document.getElementById("email-form");
const otpForm = document.getElementById("otp-form");

emailForm.addEventListener("submit", function (e) {
  e.preventDefault();
  const email = this.querySelector('input[type="email"]').value.trim();
  const users = JSON.parse(localStorage.getItem("users") || "[]");
  const user = users.find(u => u.email === email);

  if (user) {
    // Generate a fake OTP
    const fakeOtp = Math.floor(1000 + Math.random() * 9000).toString();
    showPopup("Mã OTP của bạn là: " + fakeOtp);
    console.log("Fake OTP:", fakeOtp);
    sessionStorage.setItem("fakeOtp", fakeOtp);
    sessionStorage.setItem("emailToReset", email);
    
    // We hide the email form and show the OTP form after the popup is closed
    const originalClosePopup = closePopup;
    window.closePopup = function() {
      originalClosePopup();
      emailFormContainer.classList.add("hidden");
      otpFormContainer.classList.remove("hidden");
      window.closePopup = originalClosePopup; // Restore original function
    }
  } else {
    showPopup("Email không tồn tại trong hệ thống!");
  }
});

otpForm.addEventListener("submit", function (e) {
  e.preventDefault();
  const otp = this.querySelector('input[type="text"]').value.trim();
  const newPassword = this.querySelectorAll('input[type="password"]')[0].value.trim();
  const confirmPassword = this.querySelectorAll('input[type="password"]')[1].value.trim();
  const fakeOtp = sessionStorage.getItem("fakeOtp");
  const emailToReset = sessionStorage.getItem("emailToReset");

  if (otp !== fakeOtp) {
    showPopup("Mã OTP không chính xác!");
    return;
  }

  if (newPassword !== confirmPassword) {
    showPopup("Mật khẩu xác nhận không khớp!");
    return;
  }

  if (newPassword.length < 6) {
      showPopup("Mật khẩu phải có ít nhất 6 ký tự!");
      return;
  }

  let users = JSON.parse(localStorage.getItem("users") || "[]");
  const userIndex = users.findIndex(u => u.email === emailToReset);
  if (userIndex !== -1) {
      users[userIndex].password = newPassword;
      localStorage.setItem("users", JSON.stringify(users));
      showPopup("Đổi mật khẩu thành công!");
      sessionStorage.removeItem("fakeOtp");
      sessionStorage.removeItem("emailToReset");
      setTimeout(() => {
          window.location.href = "login.html";
      }, 1500);
  } else {
      showPopup("Đã có lỗi xảy ra. Vui lòng thử lại.");
  }
});
