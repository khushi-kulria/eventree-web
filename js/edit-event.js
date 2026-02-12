// STEP 12: Edit Event Logic

const params = new URLSearchParams(window.location.search);
const eventId = Number(params.get("id"));

let events = JSON.parse(localStorage.getItem("events")) || [];
const event = events.find(e => e.id === eventId);

if (!event) {
  alert("Event not found");
  window.location.href = "index.html";
}

const currentUser = authManager.getCurrentUser();

if (
  !currentUser ||
  (currentUser.uid !== event.createdBy && currentUser.role !== "admin")
) {
  alert("You are not allowed to edit this event.");
  window.location.href = "index.html";
}

// Prefill form
document.getElementById("title").value = event.title;
document.getElementById("category").value = event.category;
document.getElementById("date").value = event.date;
document.getElementById("time").value = event.time;
document.getElementById("location").value = event.location;
document.getElementById("poster").value = event.poster;

// Update
document.getElementById("editForm").addEventListener("submit", e => {
  e.preventDefault();

  event.title = document.getElementById("title").value;
  event.category = document.getElementById("category").value;
  event.date = document.getElementById("date").value;
  event.time = document.getElementById("time").value;
  event.location = document.getElementById("location").value;
  event.poster = document.getElementById("poster").value;

  localStorage.setItem("events", JSON.stringify(events));
  window.location.href = "index.html";
});
