// auth.js
document.addEventListener("DOMContentLoaded", () => {
    // Redirect if already logged in
    if (DB.getCurrentUser()) {
        window.location.href = "dashboard.html";
        return;
    }

    const loginForm = document.getElementById('loginForm');
    const errorMsg = document.getElementById('errorMsg');

    if (loginForm) {
        loginForm.addEventListener('submit', (e) => {
            e.preventDefault();

            const studentId = document.getElementById('studentId').value;
            const password = document.getElementById('password').value;

            if (DB.login(studentId, password)) {
                // Success
                window.location.href = "dashboard.html";
            } else {
                // Show error message
                errorMsg.textContent = "Invalid Student ID or Password.";
                errorMsg.style.display = "block";
            }
        });
    }
});
