const openLoginBtn = document.getElementById("openLoginBtn");
const loginModal = document.getElementById("loginModal");
const closeModalBtn = document.getElementById("closeModalBtn");
const loginForm = document.getElementById("loginForm");
const message = document.getElementById("message");
const gallery = document.getElementById("photoGallery");
const loginHint = document.getElementById("loginHint");

// Admin Elements
const adminPanel = document.getElementById("adminPanel");
const addPhotoForm = document.getElementById("addPhotoForm");
const adminMsg = document.getElementById("adminMsg");

// Admin Credentials
const ADMIN_USER = "admin";
const ADMIN_PASS = "admin123";
let isAdmin = false;

// Load saved custom photos from localStorage on page load
function loadSavedPhotos() {
    const savedPhotos = JSON.parse(localStorage.getItem("customPhotos")) || [];
    savedPhotos.forEach((photo, index) => {
        appendPhotoToGallery(photo.src, photo.alt, index);
    });
}

// Create and append a photo card to the gallery
function appendPhotoToGallery(src, alt, storageIndex = null) {
    const card = document.createElement("div");
    card.className = "photo-card";

    const img = document.createElement("img");
    img.src = src;
    img.alt = alt;
    img.loading = "lazy";

    const delBtn = document.createElement("button");
    delBtn.className = "delete-btn";
    delBtn.textContent = "Delete";
    delBtn.addEventListener("click", () => {
        card.remove();
        if (storageIndex !== null) {
            const savedPhotos = JSON.parse(localStorage.getItem("customPhotos")) || [];
            savedPhotos.splice(storageIndex, 1);
            localStorage.setItem("customPhotos", JSON.stringify(savedPhotos));
        }
    });

    card.appendChild(img);
    card.appendChild(delBtn);
    gallery.appendChild(card);
}

// Open Modal or Logout
openLoginBtn.addEventListener("click", () => {
    if (openLoginBtn.textContent.startsWith("Logout")) {
        openLoginBtn.textContent = "Login";
        gallery.classList.remove("show", "admin-mode");
        adminPanel.classList.remove("show");
        loginHint.style.display = "block";
        isAdmin = false;
        alert("You have been logged out!");
        return;
    }
    loginModal.style.display = "flex";
    message.textContent = "";
});

// Close Modal via 'X' button
closeModalBtn.addEventListener("click", () => {
    loginModal.style.display = "none";
});

// Close Modal when clicking outside the box
window.addEventListener("click", (e) => {
    if (e.target === loginModal) {
        loginModal.style.display = "none";
    }
});

// Handle Login Form Submission
loginForm.addEventListener("submit", (e) => {
    e.preventDefault();

    const username = document.getElementById("username").value.trim();
    const password = document.getElementById("password").value.trim();

    if (password.length < 4) {
        message.style.color = "red";
        message.textContent = "Password must be at least 4 characters!";
        return;
    }

    // Check if Admin
    if (username.toLowerCase() === ADMIN_USER && password === ADMIN_PASS) {
        isAdmin = true;
        message.style.color = "green";
        message.textContent = "Admin Login successful!";
    } else if (username.toLowerCase() === ADMIN_USER && password !== ADMIN_PASS) {
        message.style.color = "red";
        message.textContent = "Wrong Admin password! (Hint: admin123)";
        return;
    } else {
        isAdmin = false;
        message.style.color = "green";
        message.textContent = "Member Login successful!";
    }

    setTimeout(() => {
        loginModal.style.display = "none";
        openLoginBtn.textContent = isAdmin ? "Logout (Admin)" : `Logout (${username})`;
        gallery.classList.add("show");
        loginHint.style.display = "none";

        if (isAdmin) {
            adminPanel.classList.add("show");
            gallery.classList.add("admin-mode");
        } else {
            adminPanel.classList.remove("show");
            gallery.classList.remove("admin-mode");
        }

        loginForm.reset();
    }, 700);
});

// Handle Admin Adding New Photo
addPhotoForm.addEventListener("submit", (e) => {
    e.preventDefault();

    const imageUrl = document.getElementById("imageUrl").value.trim();
    const imageFile = document.getElementById("imageFile").files[0];
    const imageAlt = document.getElementById("imageAlt").value.trim();

    if (!imageUrl && !imageFile) {
        adminMsg.style.color = "red";
        adminMsg.textContent = "Please provide an Image URL or select a file!";
        return;
    }

    const saveAndDisplay = (finalSrc) => {
        const savedPhotos = JSON.parse(localStorage.getItem("customPhotos")) || [];
        savedPhotos.push({ src: finalSrc, alt: imageAlt });
        localStorage.setItem("customPhotos", JSON.stringify(savedPhotos));

        appendPhotoToGallery(finalSrc, imageAlt, savedPhotos.length - 1);
        adminMsg.style.color = "green";
        adminMsg.textContent = "Photo added successfully!";
        addPhotoForm.reset();

        setTimeout(() => {
            adminMsg.textContent = "";
        }, 2500);
    };

    if (imageFile) {
        const reader = new FileReader();
        reader.onload = (event) => {
            saveAndDisplay(event.target.result);
        };
        reader.readAsDataURL(imageFile);
    } else {
        saveAndDisplay(imageUrl);
    }
});

// Initialize saved photos
loadSavedPhotos();
