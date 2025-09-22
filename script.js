const menuT = document.querySelector(".menu-toggle");
const navLI = document.querySelector(".nav-links");
const nav = document.querySelector(".navbar");

const themebtn = document.getElementById("themeToggle");
const dark = document.getElementById("dark");
const light = document.getElementById("light");
const body = document.body;

// Load saved theme
if (localStorage.getItem('theme') === 'light') {
    enableLightMode();
}

themebtn.addEventListener('click', () => {
    if (body.classList.contains('light-mode')) {
        disableLightMode();
    } else {
        enableLightMode();
    }
});

function enableLightMode() {
    body.classList.add('light-mode');
    dark.classList.add('active');
    light.classList.remove('active');
    localStorage.setItem('theme', 'light');
}

function disableLightMode() {
    body.classList.remove('light-mode');
    light.classList.add('active');
    dark.classList.remove('active');
    localStorage.setItem('theme', 'dark');
}


menuT.addEventListener('click', () =>{
    navLI.classList.toggle('active');
});

//handle scroll effects

window.addEventListener('scroll', () =>{
    if(window.scrollY > 50){
        nav.classList.add('scrolled')
    }
    else{
        nav.classList.remove('scrolled') 
    }
});





const adminBtn = document.getElementById("admin-Btn");
const adminForm = document.getElementById("admin-form");

adminBtn.addEventListener("click", ()=>{
    adminForm.style.display = "flex";
})



// ===== Admin Login =====
const adminLoginBtn = document.getElementById("admin-login-btn");
const adminUsername = document.getElementById("admin-username");
const adminPassword = document.getElementById("admin-password");
const adminMsg = document.getElementById("admin-login-msg");
const adminContent = document.getElementById("admin-content");

// Store submissions here
let submissions = [];

adminLoginBtn.addEventListener("click", () => {
    const user = adminUsername.value.trim();
    const pass = adminPassword.value.trim();

    if (user === "varun" && pass === "saini") {
        adminMsg.textContent = "Login successful!";
        adminMsg.style.color = "green";
        adminContent.classList.remove("admin-hidden");
        renderSubmissions();
        adminForm.style.display = "none";
    } else {
        adminMsg.textContent = "Invalid username or password.";
        adminMsg.style.color = "red";
        adminForm.style.display = "none";
    }
});

// ===== Form Submission Handling =====
const contactForm = document.querySelector(".c-form");

contactForm.addEventListener("submit", (e) => {
    e.preventDefault();

    const firstName = document.getElementById("first_name").value.trim();
    const lastName = contactForm.querySelector("input[name='second_name']").value.trim();
    const email = contactForm.querySelector("input[name='email_id']").value.trim();
    const message = contactForm.querySelector("textarea[name='message']").value.trim();

    // Save submission
    submissions.push({ firstName, lastName, email, message });

    alert("Form submitted successfully!");
    contactForm.reset();
});

// ===== Show Submissions in Admin Panel =====
function renderSubmissions() {
    const submissionsContainer = document.createElement("div");
    submissionsContainer.innerHTML = "<h3>Form Submissions:</h3>";

    if (submissions.length === 0) {
        submissionsContainer.innerHTML += "<p>No submissions yet.</p>";
    } else {
        const list = document.createElement("ul");
        submissions.forEach((sub, index) => {
            const item = document.createElement("li");
            item.textContent = `${index + 1}. ${sub.firstName} ${sub.lastName} - ${sub.email} | Message: ${sub.message}`;
            list.appendChild(item);
        });
        submissionsContainer.appendChild(list);
    }

    // Clear old content & append
    adminContent.innerHTML = "<h2>Protected Admin Content</h2>";
    adminContent.appendChild(submissionsContainer);
}
