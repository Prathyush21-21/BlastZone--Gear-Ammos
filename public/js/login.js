let isSignup = false;

// get users from storage or empty list
let users = JSON.parse(localStorage.getItem("users")) || [];

function toggleMode() {
  isSignup = !isSignup;

  document.getElementById("title").innerText =
    isSignup ? "Sign Up" : "Sign In";

  document.getElementById("mainBtn").innerText =
    isSignup ? "Create Account" : "Sign In";

  document.getElementById("toggleText").innerText =
    isSignup ? "Already have an account?" : "Don't have an account?";
}

document.getElementById("mainBtn").onclick = () => {
  const email = document.getElementById("email").value.trim();
  const password = document.getElementById("password").value.trim();

  if (!email || !password) {
    alert("Fill all fields");
    return;
  }

  if (isSignup) {
    // SIGN UP
    const exists = users.find(u => u.email === email);
    if (exists) {
      alert("Email already registered");
      return;
    }

    users.push({ email, password });
    localStorage.setItem("users", JSON.stringify(users));
    alert("Account created! Now sign in.");
    toggleMode();
  } else {
    // SIGN IN
    const user = users.find(
      u => u.email === email && u.password === password
    );

    if (!user) {
      alert("Invalid login");
      return;
    }

    localStorage.setItem("loggedInUser", email);
    window.location.href = "index.html";
  }
};
