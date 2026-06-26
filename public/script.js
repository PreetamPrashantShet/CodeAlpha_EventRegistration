const API = "http://localhost:5000";

// ===========================
// Add Event
// ===========================
async function addEvent() {

    const name = document.getElementById("eventName").value;
    const date = document.getElementById("eventDate").value;
    const location = document.getElementById("eventLocation").value;

    const response = await fetch(`${API}/events`, {

        method: "POST",

        headers: {
            "Content-Type": "application/json"
        },

        body: JSON.stringify({
            name,
            date,
            location
        })

    });

    const data = await response.json();

    alert(data.message);

    loadEvents();
}

// ===========================
// Load Events
// ===========================
async function loadEvents() {

    const response = await fetch(`${API}/events`);

    const events = await response.json();

    const list = document.getElementById("events");

    list.innerHTML = "";

    events.forEach(event => {

        list.innerHTML += `
        <li>
        ID: ${event.id} |
        ${event.name} |
        ${event.date} |
        ${event.location}
        </li>
        `;

    });

}

// ===========================
// Register Event
// ===========================
async function registerEvent() {

    const studentName = document.getElementById("studentName").value;
    const email = document.getElementById("email").value;
    const eventId = document.getElementById("eventId").value;

    const response = await fetch(`${API}/register`, {

        method: "POST",

        headers: {
            "Content-Type": "application/json"
        },

        body: JSON.stringify({
            studentName,
            email,
            eventId
        })

    });

    const data = await response.json();

    alert(data.message);

    loadRegistrations();

}

// ===========================
// Load Registrations
// ===========================
async function loadRegistrations() {

    const response = await fetch(`${API}/registrations`);

    const registrations = await response.json();

    const list = document.getElementById("registrations");

    list.innerHTML = "";

    registrations.forEach(reg => {

        list.innerHTML += `
        <li>
        ID: ${reg.id} |
        ${reg.studentName} |
        ${reg.email} |
        ${reg.event}

        <button onclick="deleteRegistration(${reg.id})">
        Cancel
        </button>

        </li>
        `;

    });

}

// ===========================
// Delete Registration
// ===========================
async function deleteRegistration(id) {

    await fetch(`${API}/registrations/${id}`, {

        method: "DELETE"

    });

    alert("Registration Cancelled");

    loadRegistrations();

}

// Load Events Automatically
loadEvents();