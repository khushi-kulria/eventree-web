import {
  auth,
  signInWithEmailAndPassword,
  createUserWithEmailAndPassword
} from "./firebase.js";

const params = new URLSearchParams(window.location.search);
const redirectTo = params.get("redirect") || "index.html";

const form = document.querySelector(".auth-form");
const toggleLink = document.querySelector(".auth-toggle a");
const title = document.querySelector(".auth-title");
const button = form.querySelector("button");

let isLogin = true;

// Toggle Login / Signup
toggleLink.addEventListener("click", (e) => {
  e.preventDefault();
  isLogin = !isLogin;

  title.textContent = isLogin ? "Welcome Back" : "Create Account";
  button.textContent = isLogin ? "Login" : "Sign Up";
  toggleLink.textContent = isLogin ? "Sign up" : "Login";
});

// Handle form submit
form.addEventListener("submit", async (e) => {
  e.preventDefault();

  const email = form.querySelector("input[type='email']").value;
  const password = form.querySelector("input[type='password']").value;

  try {
    let userCredential;

    if (isLogin) {
      userCredential = await signInWithEmailAndPassword(auth, email, password);
    } else {
      userCredential = await createUserWithEmailAndPassword(auth, email, password);
    }

    const user = userCredential.user;

    // Store user in our local auth manager
    authManager.setCurrentUser({
      uid: user.uid,
      email: user.email,
      role: "student"
    });

    window.location.href = redirectTo;

  } catch (error) {
    alert(error.message);
  }
});
