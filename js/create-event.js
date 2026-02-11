// STEP 10: Create Event (LocalStorage only)

const form = document.getElementById("eventForm");

form.addEventListener("submit", function (e) {
  e.preventDefault();

  const newEvent = {
    id: Date.now(), 
    title: document.getElementById("title").value,
    category: document.getElementById("category").value,
    date: document.getElementById("date").value,
    time: document.getElementById("time").value,
    location: document.getElementById("location").value,
    poster: document.getElementById("poster").value,
    going: 0,
    rsvped: false
  };

  const events = JSON.parse(localStorage.getItem("events")) || [];
  events.push(newEvent);

  localStorage.setItem("events", JSON.stringify(events));

  window.location.href = "index.html";
});
