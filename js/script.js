// Feature 1: project cards and group buttons

const projects = [
    { title: "Related Media", group: "year4", label: "4th year · In progress", tech: "Python, Django, Neo4j, PostgreSQL",
      description: "My final year project: a recommendation engine across films, anime, books and music, built on a Neo4j graph." },
    { title: "Tutoring Booking Website", group: "year2", label: "2nd year · 2025", tech: "Python, Django, Stripe, SQL",
      description: "A Django web app for booking maths tutoring, with user accounts, search and card payments through Stripe." },
    { title: "Pressure Ulcer Monitor", group: "hackathon", label: "Hackathon · 2024", tech: "Teamwork, Sensors",
      description: "A patient movement monitor built by a team of three in 24 hours at a healthcare hackathon." },
    { title: "Hospital Translation Tool", group: "hackathon", label: "Hackathon · 2023", tech: "Accessibility, UI design",
      description: "A real-time translation tool in four languages. We were the only first-year team among 12+ groups." },
    { title: "Drama Society Photo & Video", group: "creative", label: "Creative · Ongoing", tech: "Photography, Video editing",
      description: "I record the Drama Society's performances, photograph its productions and edit the results." },
    { title: "Dublin City Life", group: "creative", label: "Creative · Ongoing", tech: "Photography, Video editing",
      description: "A personal photo and video project documenting everyday life in Dublin." }
];

// Shows the cards for one group, "all" shows every project
function showProjectGroup(group) {
    let cards = "";
    let count = 0;

    for (const project of projects) {
        if (group === "all" || project.group === group) {
            cards += `
                <div class="col-md-6 col-lg-4">
                    <div class="card h-100">
                        <div class="card-body">
                            <p class="small text-body-secondary mb-1">${project.label}</p>
                            <h3 class="h5">${project.title}</h3>
                            <p class="small">${project.description}</p>
                            <p class="small mb-0"><strong>Tech:</strong> ${project.tech}</p>
                        </div>
                    </div>
                </div>`;
            count++;
        }
    }

    document.getElementById("projectCards").innerHTML = cards;
    document.getElementById("projectsShown").textContent = count + " of " + projects.length + " projects shown";
}

// Highlights the clicked button and shows its group
const groupButtons = document.querySelectorAll(".group-btn");
for (const button of groupButtons) {
    button.addEventListener("click", function () {
        document.querySelector(".group-btn.active").classList.remove("active");
        button.classList.add("active");
        showProjectGroup(button.dataset.group);
    });
}

showProjectGroup("all");


// Feature 2: dark mode button

const modeButton = document.getElementById("modeButton");

// Bootstrap switches colours with data-bs-theme
modeButton.addEventListener("click", function () {
    const page = document.documentElement;

    if (page.getAttribute("data-bs-theme") === "dark") {
        page.setAttribute("data-bs-theme", "light");
        modeButton.textContent = "Dark mode";
    } else {
        page.setAttribute("data-bs-theme", "dark");
        modeButton.textContent = "Light mode";
    }
});


// Feature 3: greeting by time of day

const hour = new Date().getHours();   // 0 to 23
let partOfDay = "evening";

if (hour < 12) {
    partOfDay = "morning";
} else if (hour < 18) {
    partOfDay = "afternoon";
}

document.getElementById("greeting").textContent = "Good " + partOfDay + ", I'm";
