// STEP 13C: Event Detail Logic

const params = new URLSearchParams(window.location.search);
const eventId = Number(params.get("id"));

let events = JSON.parse(localStorage.getItem("events")) || [];
const event = events.find(e => e.id === eventId);

if (!event) {
  alert("Event not found");
  window.location.href = "index.html";
}

const container = document.getElementById("eventDetail");

function renderDetail() {
  container.innerHTML = `
    <img src="${event.poster}" class="event-detail-poster" />

    <div class="event-detail-content">
      <span class="event-tag">${event.category}</span>

      <h1 class="event-detail-title">${event.title}</h1>

      <div class="event-detail-meta">
        <p>📅 ${event.date} · ${event.time}</p>
        <p>📍 ${event.location}</p>
      </div>

      <p class="event-detail-description">
        Join us for an exciting event at your campus.
      </p>

      <div class="event-detail-actions">
        <span class="event-going">👥 ${event.going} Going</span>

        <button class="btn-primary rsvp-btn ${event.rsvped ? "going" : ""}">
          ${event.rsvped ? "Going" : "RSVP"}
        </button>
      </div>
    </div>
  `;

  const rsvpBtn = container.querySelector(".rsvp-btn");

  rsvpBtn.addEventListener("click", () => {

  // 🔒 Gate login
  if (!authManager.isLoggedIn()) {
    window.location.href = `login.html?redirect=${encodeURIComponent(window.location.href)}`;
    return;
  }

  event.rsvped = !event.rsvped;
  event.going += event.rsvped ? 1 : -1;

  localStorage.setItem("events", JSON.stringify(events));
  renderDetail();
});

}

renderDetail();
