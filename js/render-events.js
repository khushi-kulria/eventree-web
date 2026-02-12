// Render Events with Ownership + Login Gating

const grid = document.getElementById("eventGrid");

let events = JSON.parse(localStorage.getItem("events")) || [];

function renderEvents() {
  grid.innerHTML = "";

  if (events.length === 0) {
    grid.innerHTML = "<p>No events yet</p>";
    return;
  }

  events.forEach((event, index) => {
    const card = document.createElement("div");
    card.className = "event-card";

    card.addEventListener("click", () => {
      window.location.href = `event-detail.html?id=${event.id}`;
    });

    const currentUser = authManager.getCurrentUser();

    let actionButtons = "";

    if (
      currentUser &&
      (currentUser.uid === event.createdBy ||
        currentUser.role === "admin")
    ) {
      actionButtons = `
        <button class="btn-outline edit-btn">Edit</button>
        <button class="btn-outline delete-btn">Delete</button>
      `;
    }

    card.innerHTML = `
      <img src="${event.poster}" class="event-poster" />

      <span class="event-tag">${event.category}</span>
      <h3 class="event-title">${event.title}</h3>

      <div class="event-meta">
        <span>📅 ${event.date} · ${event.time}</span>
        <span>📍 ${event.location}</span>
      </div>

      <div class="event-footer">
        <span class="event-going">👥 ${event.going} Going</span>

        <div style="display:flex; gap:0.5rem;">
          <button class="btn-primary rsvp-btn ${event.rsvped ? "going" : ""}">
            ${event.rsvped ? "Going" : "RSVP"}
          </button>
          ${actionButtons}
        </div>
      </div>
    `;

    // RSVP
    card.querySelector(".rsvp-btn").addEventListener("click", (e) => {
      e.stopPropagation();

      if (!authManager.isLoggedIn()) {
        window.location.href =
          `login.html?redirect=${encodeURIComponent(window.location.href)}`;
        return;
      }

      event.rsvped = !event.rsvped;
      event.going += event.rsvped ? 1 : -1;

      localStorage.setItem("events", JSON.stringify(events));
      renderEvents();
    });

    // DELETE
    const deleteBtn = card.querySelector(".delete-btn");
    if (deleteBtn) {
      deleteBtn.addEventListener("click", (e) => {
        e.stopPropagation();

        if (!confirm("Delete this event?")) return;

        events.splice(index, 1);
        localStorage.setItem("events", JSON.stringify(events));
        renderEvents();
      });
    }

    // EDIT
    const editBtn = card.querySelector(".edit-btn");
    if (editBtn) {
      editBtn.addEventListener("click", (e) => {
        e.stopPropagation();
        window.location.href = `edit-event.html?id=${event.id}`;
      });
    }

    grid.appendChild(card);
  });
}

renderEvents();
