const openLoginBtn = document.getElementById("openLoginBtn");
const loginModal = document.getElementById("loginModal");
const closeModalBtn = document.getElementById("closeModalBtn");
const loginForm = document.getElementById("loginForm");
const message = document.getElementById("message");
const gallery = document.querySelector(".gallery");
const loginHint = document.getElementById("loginHint");

openLoginBtn.addEventListener("click", () => {
    if (openLoginBtn.textContent.startsWith("Logout")) {
        openLoginBtn.textContent = "Login";
        gallery.classList.remove("show");   
        loginHint.style.display = "block";  
        alert("You have been logged out!");
        return;
    }
    loginModal.style.display = "flex";
    message.textContent = "";
});


closeModalBtn.addEventListener("click", () => {
    loginModal.style.display = "none";
});


window.addEventListener("click", (e) => {
    if (e.target === loginModal) {
        loginModal.style.display = "none";
    }
});

loginForm.addEventListener("submit", (e) => {
    e.preventDefault();

    const username = document.getElementById("username").value.trim();
    const password = document.getElementById("password").value.trim();

    if (!username) {
        message.style.color = "red";
        message.textContent = "Please enter your username or email!";
        return;
    }

    if (password.length < 4) {
        message.style.color = "red";
        message.textContent = "Password must be at least 4 characters!";
        return;
    }

    message.style.color = "green";
    message.textContent = "Login successful!";

    setTimeout(() => {
        loginModal.style.display = "none";
        openLoginBtn.textContent = `Logout (${username})`;
        gallery.classList.add("show");      
        loginHint.style.display = "none";   
        loginForm.reset();
    }, 800);
});
