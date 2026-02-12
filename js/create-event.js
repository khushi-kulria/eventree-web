// STEP 14E: Create Event with Ownership

// 🔒 Gate page access (extra safety, in case HTML check is removed)
if (!authManager.isLoggedIn()) {
  window.location.href = "login.html?redirect=create-event.html";
}

const form = document.getElementById("eventForm");

form.addEventListener("submit", function (e) {
  e.preventDefault();

  const currentUser = authManager.getCurrentUser();

  // Safety check (should never fail if gating works)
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
    going: 0,
    rsvped: false,
    createdBy: currentUser.uid   // 🔑 Ownership stored here
  };

  const events = JSON.parse(localStorage.getItem("events")) || [];

  events.push(newEvent);

  localStorage.setItem("events", JSON.stringify(events));

  window.location.href = "index.html";
});