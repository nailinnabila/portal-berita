const loginForm = document.getElementById("login-form");

if (loginForm) {
  loginForm.addEventListener("submit", function (e) {
    e.preventDefault();

    const user = document.getElementById("username").value;
    const pass = document.getElementById("password").value;

    // Login admin (username: admin, password: admin123)
    if (user === "admin" && pass === "admin123") {
      localStorage.setItem("isLoggedIn", true);
      alert("Login berhasil!");
      window.location.href = "beranda.html";
    } else {
      alert("Username atau password salah!");
    }
  });
}
