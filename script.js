// On page load
window.onload = function() {
    alert("Welcome to the Skills Test!");
    updateStudentCount();
    loadStoredSubmissions();
};

// Update student count
function updateStudentCount() {
    const count = document.querySelectorAll("#student-table tbody tr").length;
    document.getElementById("student-count").textContent = count;
}

// Add student functionality
document.getElementById("add-student-form").addEventListener("submit", function(e) {
    e.preventDefault();

    const name = document.getElementById("new-name").value.trim();
    const age = document.getElementById("new-age").value.trim();
    const skill = document.getElementById("new-skill").value.trim();

    if (name && age && skill) {
        const tableBody = document.querySelector("#student-table tbody");
        const newRow = document.createElement("tr");
        newRow.innerHTML = `<td>${name}</td><td>${age}</td><td>${skill}</td>`;
        tableBody.appendChild(newRow);
        updateStudentCount();
        this.reset();
    }
});

// Contact form validation
document.getElementById("contact-form").addEventListener("submit", function(e) {
    e.preventDefault();
    const name = document.getElementById("name").value.trim();
    const email = document.getElementById("email").value.trim();
    const message = document.getElementById("message").value.trim();
    const formMessage = document.getElementById("form-message");

    if (!name || !email || !message) {
        formMessage.style.color = "red";
        formMessage.textContent = "Please fill out all fields.";
        return;
    }

    formMessage.style.color = "green";
    formMessage.textContent = "Form submitted successfully!";

    // Store data in localStorage
    let submissions = JSON.parse(localStorage.getItem("submissions")) || [];
    submissions.push({ name, email, message });
    localStorage.setItem("submissions", JSON.stringify(submissions));

    this.reset();
    loadStoredSubmissions();
});

// Load stored form submissions
function loadStoredSubmissions() {
    const submissions = JSON.parse(localStorage.getItem("submissions")) || [];
    const list = document.getElementById("submission-list");
    list.innerHTML = "";
    submissions.forEach(sub => {
        const li = document.createElement("li");
        li.textContent = `${sub.name} (${sub.email}): ${sub.message}`;
        list.appendChild(li);
    });
}

// Theme toggle
document.getElementById("theme-toggle").addEventListener("click", function() {
    document.body.classList.toggle("dark-mode");
});

// Smooth scrolling
document.querySelectorAll('nav a').forEach(link => {
    link.addEventListener("click", function(e) {
        e.preventDefault();
        document.querySelector(this.getAttribute("href")).scrollIntoView({
            behavior: "smooth"
        });
    });
});
