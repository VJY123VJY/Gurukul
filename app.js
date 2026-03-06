const demoData = {
    student: {
        email: "student@demo.com",
        name: "Aradhya",
        pill: "persona-student",
        sidebar: ["Dashboard", "My Lessons", "AI Tutor", "Holistic Card", "Quizzes"],
        welcome: "Welcome Back, Aradhya!",
        sub: "Continue your journey in Vedic Mathematics and Digital Literacy.",
        insight: "Your holistic progress card shows a peak in 'Critical Thinking'. We recommend the 'Advanced Logic' module for your next session.",
        items: [
            { h: "Mathematics", s: "Algebra & Logic", b: "88% Complete" },
            { h: "Digital Literacy", s: "Intro to Python", b: "92% Complete" },
            { h: "Sanskrit", s: "Basic Grammar", b: "Next Lesson: 2 PM" },
            { h: "Physical Education", s: "Yoga & Wellness", b: "Daily Streak: 5" }
        ]
    },
    teacher: {
        email: "teacher@demo.com",
        name: "Mrs. Sharma",
        pill: "persona-teacher",
        sidebar: ["Dashboard", "Class Analytics", "Gradebook", "Lesson Planner", "Attendance"],
        welcome: "Good Morning, Mrs. Sharma!",
        sub: "Reviewing Grade 10-A performance and lesson readiness.",
        insight: "Class average in History has increased by 10% after the interactive quiz. 3 students need attention in 'Ancient Civilizations'.",
        items: [
            { h: "Class 10-A", s: "32 Students", b: "Attendance: 98%" },
            { h: "Lesson Ready", s: "Modern Physics", b: "Status: Validated" },
            { h: "Submissions", s: "12 Pending Gradings", b: "Due Today" },
            { h: "Parent Connect", s: "5 Messages", b: "New Responses" }
        ]
    },
    parent: {
        email: "parent@demo.com",
        name: "Mr. Gupta",
        pill: "persona-parent",
        sidebar: ["Dashboard", "Child's Progress", "Fees", "Announcements", "Teacher Chat"],
        welcome: "Hello, Mr. Gupta!",
        sub: "Aradhya's recent performance and school updates.",
        insight: "Aradhya has shown exceptional growth in 'Collaboration' during the Science project. Review the Holistic Progress report for details.",
        items: [
            { h: "Child: Aradhya", s: "Grade 10-A", b: "Progress: Excellent" },
            { h: "Fee Status", s: "Term 2 Paid", b: "Invoice #1023" },
            { h: "Next Event", s: "Parent-Teacher Meet", b: "Mar 12, 10 AM" },
            { h: "Health Report", s: "Annual Checkup", b: "Status: Fit" }
        ]
    },
    admin: {
        email: "admin@demo.com",
        name: "Director V. Rao",
        pill: "persona-admin",
        sidebar: ["Dashboard", "Institutional Analytics", "Tenant Settings", "Resource Usage", "Compliance"],
        welcome: "Dashboard Executive View",
        sub: "Global oversight of Gurukul Multi-tenant Ecosystem.",
        insight: "System resource usage across 12 institutional nodes is optimal. NEP 2020 Compliance Audit score is currently 98.4%.",
        items: [
            { h: "Total Students", s: "12,450", b: "Across 4 Branches" },
            { h: "System Health", s: "99.9% Uptime", b: "Nodes Active" },
            { h: "Compliance", s: "NEP 2020 Ready", b: "Audit Success" },
            { h: "Staff Capacity", s: "480 Teachers", b: "Active Sessions" }
        ]
    }
};

// Add alias for institution
demoData.institution = demoData.admin;

function showNotification(msg, type = 'primary') {
    const notify = document.createElement('div');
    notify.className = `glass fade-in`;
    notify.style.position = 'fixed';
    notify.style.bottom = '30px';
    notify.style.right = '30px';
    notify.style.padding = '16px 24px';
    notify.style.zIndex = '1000';
    notify.style.borderLeft = `4px solid var(--${type})`;
    notify.style.pointerEvents = 'none';
    notify.innerHTML = `<strong>System Alert:</strong> ${msg}`;
    document.body.appendChild(notify);
    setTimeout(() => {
        notify.classList.add('fade-out'); // Optional transition
        setTimeout(() => notify.remove(), 500);
    }, 3500);
}

function handleCardAction(title) {
    showNotification(`Opening detailed report for <strong>${title}</strong>...`, 'primary');
}

function init() {
    console.log("Gurukul Demo: Initializing Ecosystem...");

    // Safety check for non-dashboard pages
    const welcomeEl = document.getElementById('welcome-msg');
    if (!welcomeEl) return;

    try {
        const urlParams = new URLSearchParams(window.location.search);
        const roleQuery = urlParams.get('role');
        const role = roleQuery ? roleQuery.toLowerCase() : 'student';
        const data = demoData[role] || demoData['student']; // Fallback to student if role invalid

        console.log(`Gurukul Demo: Loading Persona [${role.toUpperCase()}]`);

        // Update Header & Identity
        const personaTextEl = document.getElementById('current-persona-text');
        if (personaTextEl) personaTextEl.innerText = (role.toUpperCase() + " VIEW");

        const pill = document.getElementById('persona-pill');
        if (pill) {
            pill.innerText = role.toUpperCase() + " ROLE";
            pill.className = "persona-indicator " + data.pill;
        }

        const emailEl = document.getElementById('user-email');
        if (emailEl) emailEl.innerText = data.email;

        const subMsgEl = document.getElementById('sub-msg');
        if (subMsgEl) subMsgEl.innerText = data.sub;

        welcomeEl.innerText = data.welcome;

        const insightEl = document.getElementById('ai-insight-text');
        if (insightEl) insightEl.innerHTML = data.insight;

        // Populate Sidebar
        const sideMenu = document.getElementById('side-menu');
        if (sideMenu) {
            sideMenu.innerHTML = '';
            data.sidebar.forEach((item, idx) => {
                const div = document.createElement('div');
                div.className = "menu-item" + (idx === 0 ? " active" : "");
                div.innerHTML = `<span>${item}</span>`;
                div.onclick = (e) => {
                    document.querySelectorAll('.menu-item').forEach(m => m.classList.remove('active'));
                    div.classList.add('active');
                    showNotification(`Navigated to <strong>${item}</strong> sector.`, 'secondary');
                };
                sideMenu.appendChild(div);
            });
        }

        // Populate Dashboard Items
        const itemsContainer = document.getElementById('dashboard-items');
        if (itemsContainer) {
            itemsContainer.innerHTML = '';
            data.items.forEach(item => {
                const div = document.createElement('div');
                div.className = "glass card";
                div.innerHTML = `
                    <h3>${item.h}</h3>
                    <div class="stat">${item.s}</div>
                    <div class="badge">${item.b}</div>
                    <button class="btn btn-primary" style="margin-top: auto; padding: 10px; font-size: 0.8rem;" onclick="handleCardAction('${item.h.replace(/'/g, "\\'")}')">
                        Open Analysis
                    </button>
                `;
                itemsContainer.appendChild(div);
            });
        }
    } catch (err) {
        console.error("Gurukul Demo Critical Error:", err);
        showNotification("An error occurred during persona initialization. View console for details.", "danger");
    }
}

// Ensure the page is fully loaded before init
if (document.readyState === 'complete') {
    init();
} else {
    window.addEventListener('load', init);
}
