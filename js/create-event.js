// STEP 15: Create Event (Per-User RSVP Model)

// 🔒 Ensure user is logged in
if (!authManager.isLoggedIn()) {
  window.location.href = "login.html?redirect=create-event.html";
}

const form = document.getElementById("eventForm");

form.addEventListener("submit", function (e) {
  e.preventDefault();

  const currentUser = authManager.getCurrentUser();

  if (!currentUser) {
    window.location.href = "login.html?redirect=create-event.html";
    return;
  }

  const newEvent = {
    id: Date.now(),
    title: document.getElementById("title").value,
    category: document.getElementById("category").value,
    date: document.getElementById("date").value,
    time: document.getElementById("time").value,
    location: document.getElementById("location").value,
    poster: document.getElementById("poster").value,
    attendees: [],            // ✅ Per-user RSVP system
    createdBy: currentUser.uid
  };

  const events = JSON.parse(localStorage.getItem("events")) || [];
  events.push(newEvent);

  localStorage.setItem("events", JSON.stringify(events));

  window.location.href = "index.html";
});
