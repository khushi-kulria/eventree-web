// Dynamic Navbar Auth UI

const authArea = document.getElementById("authArea");

function renderNavbar() {
  const user = authManager.getCurrentUser();

  if (!user) {
    authArea.innerHTML = `
      <a href="login.html" class="btn-outline">Login</a>
    `;
  } else {
    authArea.innerHTML = `
      <span style="margin-right:10px;">${user.email}</span>
      <button class="btn-outline" id="logoutBtn">Logout</button>
    `;

    document
      .getElementById("logoutBtn")
      .addEventListener("click", () => {
        authManager.logoutUser();
        window.location.reload();
      });
  }
}

renderNavbar();
