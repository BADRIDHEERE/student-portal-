// db.js
// This script acts as our mockup database system using localStorage.
// It initializes default data if none exists, to simulate a real database.

const initDB = () => {
    if (!localStorage.getItem('portal_users')) {
        const users = [
            { id: "STU12345", password: "password123", name: "John Doe", major: "Software Engineering" }
        ];
        localStorage.setItem('portal_users', JSON.stringify(users));
    }

    if (!localStorage.getItem('portal_results')) {
        const results = [
            { code: "CS101", name: "Introduction to Programming", grade: "A", credits: 3, semester: "Fall 2025" },
            { code: "SWE201", name: "Software Design", grade: "B+", credits: 4, semester: "Fall 2025" },
            { code: "DB301", name: "Database Systems", grade: "A-", credits: 3, semester: "Fall 2025" }
        ];
        localStorage.setItem('portal_results', JSON.stringify(results));
    }

    if (!localStorage.getItem('portal_attendance')) {
        const attendance = [
            { code: "CS101", date: "2026-03-01", status: "Present" },
            { code: "SWE201", date: "2026-03-01", status: "Absent" },
            { code: "DB301", date: "2026-03-02", status: "Present" }
        ];
        localStorage.setItem('portal_attendance', JSON.stringify(attendance));
    }

    if (!localStorage.getItem('portal_courses')) {
        const courses = [
            { code: "AI401", name: "Artificial Intelligence", credits: 4, seats: 30, registered: 15 },
            { code: "NET302", name: "Computer Networks", credits: 3, seats: 40, registered: 40 },
            { code: "WEB202", name: "Web Development II", credits: 3, seats: 25, registered: 10 }
        ];
        localStorage.setItem('portal_courses', JSON.stringify(courses));
    }

    if (!localStorage.getItem('portal_materials')) {
        const materials = [
            { title: "Software Design Patterns Lecture 4", course: "SWE201", size: "2.4 MB", type: "PDF" },
            { title: "Relational Algebra Notes", course: "DB301", size: "1.1 MB", type: "PDF" },
            { title: "Intro to Trees and Graphs", course: "CS101", size: "3.5 MB", type: "PPTX" }
        ];
        localStorage.setItem('portal_materials', JSON.stringify(materials));
    }

    if (!localStorage.getItem('portal_announcements')) {
        const announcements = [
            { id: 1, title: "Midterm Exams Schedule Released", date: "2026-03-02", description: "The midterm examinations will commence next week. Please check your personalized schedule under the exams tab.", author: "Registrar Office" },
            { id: 2, title: "Database Assignment 2 Deadline Extended", date: "2026-02-28", description: "Due to the server maintenance, the deadline for Assignment 2 has been extended by 48 hours. Please ensure timely submission.", author: "Dr. Smith (DB301)" }
        ];
        localStorage.setItem('portal_announcements', JSON.stringify(announcements));
    }
};

// Start initialization
initDB();

// Helper functions for our DB logic
const DB = {
    getUsers: () => JSON.parse(localStorage.getItem('portal_users')),
    getResults: () => JSON.parse(localStorage.getItem('portal_results')),
    getAttendance: () => JSON.parse(localStorage.getItem('portal_attendance')),
    getCourses: () => JSON.parse(localStorage.getItem('portal_courses')),
    getMaterials: () => JSON.parse(localStorage.getItem('portal_materials')),
    getAnnouncements: () => JSON.parse(localStorage.getItem('portal_announcements')),
    login: (id, password) => {
        const users = DB.getUsers();
        const user = users.find(u => u.id === id && u.password === password);
        if (user) {
            sessionStorage.setItem('current_user', JSON.stringify(user));
            return true;
        }
        return false;
    },
    logout: () => {
        sessionStorage.removeItem('current_user');
    },
    getCurrentUser: () => {
        const user = sessionStorage.getItem('current_user');
        return user ? JSON.parse(user) : null;
    }
};
