// --- التسجيل ---
function register() {
    let name = document.getElementById("registerName").value.trim();
    let email = document.getElementById("registerEmail").value.trim();
    let password = document.getElementById("registerPassword").value.trim();
    let msg = document.getElementById("registerMsg");
  
    if (!name || !email || !password) {
      msg.innerText = "Please fill all fields!";
      return;
    }
  
    // تحقق من صلاحية الإيميل
    let emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailPattern.test(email)) {
      msg.innerText = "Invalid email format!";
      return;
    }
  
    let users = JSON.parse(localStorage.getItem("users")) || [];
  
    // هل الإيميل موجود قبل كده؟
    if (users.find(u => u.email === email)) {
      msg.innerText = "Email already exists! Try another one 🤓";
      return;
    }
  
    users.push({ name, email, password });
    localStorage.setItem("users", JSON.stringify(users));
    msg.style.color = "lightgreen";
    msg.innerText = "Registration successful! Redirecting...";
  
    setTimeout(() => {
      window.location.href = "index.html";
    }, 1500);
  }
  
  // --- تسجيل الدخول ---
  function login() {
    let email = document.getElementById("loginEmail").value.trim();
    let password = document.getElementById("loginPassword").value.trim();
    let msg = document.getElementById("loginMsg");
  
    let users = JSON.parse(localStorage.getItem("users")) || [];
    let validUser = users.find(u => u.email === email && u.password === password);
  
    if (!email || !password) {
      msg.innerText = "Please fill all fields!";
      return;
    }
  
    if (!validUser) {
      msg.innerText = "Email or password is incorrect!";
      return;
    }
  
    localStorage.setItem("loggedUser", JSON.stringify(validUser));
    window.location.href = "home.html";
  }
  
  // --- حماية صفحة الـ Home ---
  window.addEventListener("load", () => {
    let path = window.location.pathname;
    if (path.includes("home.html")) {
      let user = JSON.parse(localStorage.getItem("loggedUser"));
      if (!user) {
        window.location.href = "index.html";
      } else {
        document.getElementById("userName").innerText = user.name;
      }
    }
  });
  
  // --- تسجيل الخروج ---
  function logout() {
    localStorage.removeItem("loggedUser");
    window.location.href = "index.html";
  }
  