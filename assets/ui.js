function sidebarLayout({ title, subtitle, content, active }) {
  const links = [
    { href: "dashboard.html", label: "Dashboard", key: "dashboard" },
    { href: "offices.html", label: "Oficinas", key: "offices" },
  ];

  const user = JSON.parse(localStorage.getItem("user") || "null");

  document.body.innerHTML = `
    <div id="toastContainer" class="toast-container"></div>

    <div class="page">
      <aside class="sidebar">
        <div class="brand">Super<span>Admin</span></div>
        <nav class="nav">
          ${links
            .map(
              (link) =>
                `<a href="${link.href}" class="${active === link.key ? "active" : ""}">${link.label}</a>`,
            )
            .join("")}
          <button onclick="logout()" class="btn-muted">Cerrar sesión</button>
        </nav>
      </aside>

      <main class="main">
        <div class="topbar">
          <div class="title">
            <h1>${title}</h1>
            <p>${subtitle}</p>
          </div>
          <div class="user-badge">
            ${user?.name || "Usuario"} · ${user?.role || ""}
          </div>
        </div>

        ${content}
      </main>
    </div>
  `;
}

function showToast(message, type = "success") {
  const container = document.getElementById("toastContainer") || document.body;
  const toast = document.createElement("div");
  toast.className = `toast toast-${type}`;
  toast.textContent = message;
  container.appendChild(toast);

  setTimeout(() => {
    toast.classList.add("toast-hide");
  }, 2600);

  setTimeout(() => {
    toast.remove();
  }, 3200);
}
