// STEP 13B FIXED: Ensure unique ID for every event

const grid = document.getElementById("eventGrid");

let events = JSON.parse(localStorage.getItem("events")) || [];

// 🔑 FIX: ensure every event has an id
events = events.map(event => {
  if (!event.id) {
    return { ...event, id: Date.now() + Math.random() };
  }
  return event;
});

// save back fixed events
localStorage.setItem("events", JSON.stringify(events));

function renderEvents() {
  grid.innerHTML = "";

  if (events.length === 0) {
    grid.innerHTML = "<p>No events yet</p>";
    return;
  }

  events.forEach((event, index) => {
    const card = document.createElement("div");
    card.className = "event-card";

    // 👉 Card click → detail page (now ALWAYS correct)
    card.addEventListener("click", () => {
      window.location.href = `event-detail.html?id=${event.id}`;
    });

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
          <button class="btn-outline edit-btn">Edit</button>
          <button class="btn-outline delete-btn">Delete</button>
        </div>
      </div>
    `;

    // RSVP
    card.querySelector(".rsvp-btn").addEventListener("click", e => {
  e.stopPropagation();

  // 🔒 Gate: require login
  if (!authManager.isLoggedIn()) {
    window.location.href = `login.html?redirect=${encodeURIComponent(window.location.href)}`;
    return;
  }

  event.rsvped = !event.rsvped;
  event.going += event.rsvped ? 1 : -1;

  localStorage.setItem("events", JSON.stringify(events));
  renderEvents();
});


    // DELETE
    card.querySelector(".delete-btn").addEventListener("click", e => {
      e.stopPropagation();
      if (!confirm("Delete this event?")) return;
      events.splice(index, 1);
      localStorage.setItem("events", JSON.stringify(events));
      renderEvents();
    });

    // EDIT
    card.querySelector(".edit-btn").addEventListener("click", e => {
      e.stopPropagation();
      window.location.href = `edit-event.html?id=${event.id}`;
    });

    grid.appendChild(card);
  });
}

renderEvents();
