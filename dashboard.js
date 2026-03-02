// dashboard.js

document.addEventListener("DOMContentLoaded", () => {
    // 1. Auth check
    const currentUser = DB.getCurrentUser();
    if (!currentUser) {
        window.location.href = "index.html"; // Redirect to login if not logged in
        return;
    }

    // Initialize UI with user data
    document.getElementById("studentName").innerText = currentUser.name;
    document.getElementById("profileImage").src = `https://ui-avatars.com/api/?name=${encodeURIComponent(currentUser.name)}&background=random`;

    // Logout logic
    document.getElementById("logoutBtn").addEventListener("click", () => {
        DB.logout();
        window.location.href = "index.html";
    });

    // 2. Navigation logic
    const navLinks = document.querySelectorAll(".nav-link");
    const viewSections = document.querySelectorAll(".view-section");
    const pageTitle = document.getElementById("pageTitle");

    navLinks.forEach(link => {
        link.addEventListener("click", (e) => {
            e.preventDefault();

            // Remove active from all nav links
            navLinks.forEach(nav => nav.classList.remove("active"));
            link.classList.add("active");

            // Hide all sections
            viewSections.forEach(section => section.classList.remove("active"));

            // Show selected section
            const targetView = link.getAttribute("data-view");
            document.getElementById(`view-${targetView}`).classList.add("active");

            // Update Page Title
            pageTitle.innerText = link.querySelector("span").innerText;

            // Load view-specific data
            loadViewData(targetView);
        });
    });

    // 3. Load Data Functions
    const loadAnnouncements = () => {
        const announcements = DB.getAnnouncements();
        const feedContainer = document.getElementById("announcementsFeed");
        feedContainer.innerHTML = "";

        if (announcements.length === 0) {
            feedContainer.innerHTML = "<p>No recent announcements.</p>";
            return;
        }

        announcements.forEach(ann => {
            const item = document.createElement("div");
            item.className = "news-item";
            item.innerHTML = `
                <div class="news-date">${ann.date} | ${ann.author}</div>
                <div class="news-title">${ann.title}</div>
                <div class="news-desc">${ann.description}</div>
            `;
            feedContainer.appendChild(item);
        });
    };

    const loadResults = () => {
        const results = DB.getResults();
        const tbody = document.getElementById("resultsTableBody");
        tbody.innerHTML = "";

        results.forEach(res => {
            const tr = document.createElement("tr");
            tr.innerHTML = `
                <td>${res.code}</td>
                <td>${res.name}</td>
                <td>${res.credits}</td>
                <td><strong>${res.grade}</strong></td>
                <td>${res.semester}</td>
            `;
            tbody.appendChild(tr);
        });
        document.getElementById("statCourses").innerText = results.length.toString();
    };

    const loadAttendance = () => {
        const attendance = DB.getAttendance();
        const tbody = document.getElementById("attendanceTableBody");
        tbody.innerHTML = "";

        attendance.forEach(att => {
            const tr = document.createElement("tr");
            const statusClass = att.status === "Present" ? "present" : "absent";
            tr.innerHTML = `
                <td>${att.date}</td>
                <td>${att.code}</td>
                <td><span class="status-badge ${statusClass}">${att.status}</span></td>
            `;
            tbody.appendChild(tr);
        });
    };

    const loadCourses = () => {
        const courses = DB.getCourses();
        const grid = document.getElementById("courseGrid");
        grid.innerHTML = "";

        courses.forEach(course => {
            const card = document.createElement("div");
            card.className = "course-card";
            card.innerHTML = `
                <div>
                    <span class="course-code">${course.code}</span>
                    <h4>${course.name}</h4>
                    <p>Credits: ${course.credits} | Seats left: ${course.seats - course.registered}</p>
                </div>
                <button class="btn-secondary" onclick="alert('Course registration limit reached or not available yet.')">Register Course</button>
            `;
            grid.appendChild(card);
        });
    };

    const loadMaterials = () => {
        const materials = DB.getMaterials();
        const tbody = document.getElementById("materialsTableBody");
        tbody.innerHTML = "";

        materials.forEach(mat => {
            const tr = document.createElement("tr");
            tr.innerHTML = `
                <td>${mat.title}</td>
                <td>${mat.course}</td>
                <td>${mat.size}</td>
                <td>${mat.type}</td>
                <td><button class="btn-secondary" style="padding: 5px 10px; font-size: 0.8rem;" onclick="alert('Downloading ${mat.title}...')">Download</button></td>
            `;
            tbody.appendChild(tr);
        });
    };

    const loadViewData = (viewName) => {
        switch (viewName) {
            case "dashboard":
                loadAnnouncements();
                loadResults(); // Just to calc stat
                break;
            case "results":
                loadResults();
                break;
            case "attendance":
                loadAttendance();
                break;
            case "courses":
                loadCourses();
                break;
            case "materials":
                loadMaterials();
                break;
        }
    };

    // Load initial dashboard view
    loadViewData("dashboard");
});
