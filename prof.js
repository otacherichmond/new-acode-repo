

// Check login status when page loads
window.onload = checkLogin;

function checkLogin() {
  const isLoggedIn = localStorage.getItem("isLoggedIn");
  
  if (isLoggedIn === "true") {
    document.getElementById("loginBox").style.display = "none";
    document.getElementById("videoBox").style.display = "block";
    document.getElementById("myVideo").play(); // Auto-play only if logged in
  } else {
    document.getElementById("loginBox").style.display = "block";
    document.getElementById("videoBox").style.display = "none";
  }
}

function login() {
  // In real apps, this happens after checking username/password with a server
  localStorage.setItem("isLoggedIn", "true");
  checkLogin();
}

function logout() {
  localStorage.removeItem("isLoggedIn");
  document.getElementById("myVideo").pause();
  checkLogin();
}