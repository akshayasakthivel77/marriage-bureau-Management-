// MARRIAGE BUREAU MANAGEMENT SYSTEM

let clients = JSON.parse(localStorage.getItem("clients")) || [];
let inquiries = JSON.parse(localStorage.getItem("inquiries")) || [];
let messages = JSON.parse(localStorage.getItem("messages")) || [];
let stories = JSON.parse(localStorage.getItem("stories")) || [];
let matches = [];

// SAVE DATA

function saveData() {
    localStorage.setItem("clients", JSON.stringify(clients));
    localStorage.setItem("inquiries", JSON.stringify(inquiries));
    localStorage.setItem("messages", JSON.stringify(messages));
    localStorage.setItem("stories", JSON.stringify(stories));
}

// PAGE NAVIGATION

function showPage(page) {
    document.querySelectorAll(".page").forEach(p => {
        p.classList.remove("active");
    });

    document.getElementById(page).classList.add("active");

    updateDashboard();
}

// CLIENT REGISTRATION

document.getElementById("clientForm").addEventListener("submit", function(e) {
    e.preventDefault();

    let client = {
        id: Date.now(),
        name: document.getElementById("name").value,
        age: Number(document.getElementById("age").value),
        gender: document.getElementById("gender").value,
        phone: document.getElementById("phone").value,
        email: document.getElementById("email").value,
        address: document.getElementById("address").value,
        education: document.getElementById("education").value,
        occupation: document.getElementById("occupation").value,
        preference: document.getElementById("preference").value
    };

    clients.push(client);
    saveData();

    alert("Client Registered Successfully!");

    this.reset();
    displayClients();
    updateDashboard();
});

// DISPLAY CLIENTS

function displayClients() {
    let list = document.getElementById("clientList");
    let search = document.getElementById("search").value.toLowerCase();

    list.innerHTML = "";

    clients.filter(c => c.name.toLowerCase().includes(search))
    .forEach(client => {
        let row = document.createElement("tr");

        row.innerHTML = `
            <td>${client.name}</td>
            <td>${client.age}</td>
            <td>${client.gender}</td>
            <td>${client.phone}</td>
            <td>
                <button onclick="viewProfile(${client.id})">View</button>
                <button onclick="deleteClient(${client.id})">Delete</button>
            </td>
        `;

        list.appendChild(row);
    });

    updateMatchDropdown();
}

// VIEW PROFILE

function viewProfile(id) {
    let c = clients.find(client => client.id === id);

    if (!c) return;

    document.getElementById("profileDetails").innerHTML = `
        <h2>${c.name}</h2>
        <p>Age: ${c.age}</p>
        <p>Gender: ${c.gender}</p>
        <p>Phone: ${c.phone}</p>
        <p>Email: ${c.email}</p>
        <p>Address: ${c.address}</p>
        <p>Education: ${c.education}</p>
        <p>Occupation: ${c.occupation}</p>
        <p>Partner Preference: ${c.preference}</p>
    `;

    showPage("profile");
}

// DELETE CLIENT

function deleteClient(id) {
    if (confirm("Are you sure you want to delete this client?")) {
        clients = clients.filter(c => c.id !== id);
        saveData();
        displayClients();
        updateDashboard();
    }
}

// MATCHMAKING DROPDOWN

function updateMatchDropdown() {
    let select = document.getElementById("matchClient");

    select.innerHTML = '<option value="">Select Client</option>';

    clients.forEach(c => {
        let option = document.createElement("option");
        option.value = c.id;
        option.textContent = c.name;
        select.appendChild(option);
    });
}

// MATCHMAKING ENGINE

function findMatches() {
    let id = Number(document.getElementById("matchClient").value);

    let client = clients.find(c => c.id === id);

    if (!client) {
        alert("Please select a client");
        return;
    }

    let suitable = clients.filter(c =>
        c.id !== client.id &&
        c.gender !== client.gender &&
        Math.abs(c.age - client.age) <= 10
    );

    let result = document.getElementById("matchResults");

    result.innerHTML = "<h3>Matching Results</h3>";

    if (suitable.length === 0) {
        result.innerHTML += "<p>No suitable matches found.</p>";
    }

    suitable.forEach(c => {
        result.innerHTML += `
            <div>
                <h3>${c.name}</h3>
                <p>Age: ${c.age}</p>
                <p>Education: ${c.education}</p>
                <p>Occupation: ${c.occupation}</p>
            </div>
        `;
    });

    matches = suitable;
    updateDashboard();
}

// INQUIRY MANAGEMENT

document.getElementById("inquiryForm").addEventListener("submit", function(e) {
    e.preventDefault();

    inquiries.push({
        name: document.getElementById("inquiryName").value,
        interested: document.getElementById("interestedIn").value,
        message: document.getElementById("inquiryMessage").value
    });

    saveData();
    displayInquiries();

    alert("Inquiry Submitted Successfully!");
    this.reset();
});

function displayInquiries() {
    let list = document.getElementById("inquiryList");

    list.innerHTML = "<h3>Inquiry Details</h3>";

    inquiries.forEach(i => {
        list.innerHTML += `
            <div>
                <h3>${i.name}</h3>
                <p>Interested In: ${i.interested}</p>
                <p>${i.message}</p>
            </div>
        `;
    });
}

// COMMUNICATION SYSTEM

document.getElementById("messageForm").addEventListener("submit", function(e) {
    e.preventDefault();

    messages.push({
        sender: document.getElementById("sender").value,
        message: document.getElementById("messageText").value
    });

    saveData();
    displayMessages();

    alert("Message Sent Successfully!");
    this.reset();
});

function displayMessages() {
    let list = document.getElementById("messageList");

    list.innerHTML = "<h3>Messages</h3>";

    messages.forEach(m => {
        list.innerHTML += `
            <div>
                <h3>${m.sender}</h3>
                <p>${m.message}</p>
            </div>
        `;
    });
}

// SUCCESS STORIES

document.getElementById("storyForm").addEventListener("submit", function(e) {
    e.preventDefault();

    stories.push({
        couple: document.getElementById("coupleName").value,
        story: document.getElementById("storyText").value
    });

    saveData();
    displayStories();

    alert("Success Story Added!");
    this.reset();
});

function displayStories() {
    let list = document.getElementById("storyList");

    list.innerHTML = "<h3>Marriage Success Stories</h3>";

    stories.forEach(s => {
        list.innerHTML += `
            <div>
                <h3>${s.couple}</h3>
                <p>${s.story}</p>
            </div>
        `;
    });
}

// DASHBOARD

function updateDashboard() {
    document.getElementById("totalClients").innerText = clients.length;
    document.getElementById("totalMatches").innerText = matches.length;
    document.getElementById("totalInquiries").innerText = inquiries.length;
    document.getElementById("totalStories").innerText = stories.length;

    let male = clients.filter(c => c.gender === "Male").length;
    let female = clients.filter(c => c.gender === "Female").length;

    document.getElementById("reportClients").innerText =
        "Total Clients: " + clients.length;

    document.getElementById("reportMale").innerText =
        "Male Clients: " + male;

    document.getElementById("reportFemale").innerText =
        "Female Clients: " + female;

    document.getElementById("reportMatches").innerText =
        "Active Matches: " + matches.length;

    document.getElementById("reportInquiries").innerText =
        "Total Inquiries: " + inquiries.length;
}

// LOGIN SYSTEM - DEMO

document.getElementById("loginForm").addEventListener("submit", function(e) {
    e.preventDefault();

    let username = document.getElementById("username").value;
    let password = document.getElementById("password").value;

    if (username === "admin" && password === "1234") {
        document.getElementById("loginResult").innerText =
            "Login Successful! Welcome Admin.";

        showPage("dashboard");
    } else {
        document.getElementById("loginResult").innerText =
            "Invalid Username or Password!";
    }
});

// INITIAL LOAD

displayClients();
displayInquiries();
displayMessages();
displayStories();
updateDashboard();