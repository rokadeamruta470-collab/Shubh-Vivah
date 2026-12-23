
let profiles = [
    {
        name: "Rahul Sharma",
        gender: "Boy",
        age: 27,
        city: "Pune",
        education: "MBA",
        occupation: "Business"
    },
    {
        name: "Amit Patil",
        gender: "Boy",
        age: 28,
        city: "Mumbai",
        education: "B.Tech",
        occupation: "Engineer"
    },
    {
        name: "Priya Joshi",
        gender: "Girl",
        age: 25,
        city: "Nashik",
        education: "MCA",
        occupation: "Software Developer"
    },
    {
        name: "Sneha Deshmukh",
        gender: "Girl",
        age: 26,
        city: "Pune",
        education: "MBA",
        occupation: "Teacher"
    }
];

function displayProfiles(list = profiles) {
    const boys = document.getElementById("boyProfiles");
    const girls = document.getElementById("girlProfiles");

    boys.innerHTML = "";
    girls.innerHTML = "";

    list.forEach(person => {
        const card = document.createElement("div");
        card.className = "card";

        const heading = document.createElement("h3");
        heading.textContent = person.name;
        card.appendChild(heading);

        ["Age", "City", "Education", "Occupation"].forEach(key => {
            const p = document.createElement("p");
            p.textContent = key + ": " +
                (person[key.toLowerCase()] || "Not provided");
            card.appendChild(p);
        });

        if (person.about) {
            const about = document.createElement("p");
            about.textContent = "About: " + person.about;
            card.appendChild(about);
        }

        if (person.gender === "Boy") {
            boys.appendChild(card);
        } else {
            girls.appendChild(card);
        }
    });
}

function searchProfiles() {
    const value = document.getElementById("search")
        .value.toLowerCase();

    const filtered = profiles.filter(person =>
        [person.name, person.city, person.education]
        .some(item => item.toLowerCase().includes(value))
    );

    displayProfiles(filtered);
}

document.getElementById("profileForm")
.addEventListener("submit", function(event) {
    event.preventDefault();

    const newProfile = {
        name: document.getElementById("name").value,
        gender: document.getElementById("gender").value,
        age: Number(document.getElementById("age").value),
        city: document.getElementById("city").value,
        education: document.getElementById("education").value,
        occupation: document.getElementById("occupation").value,
        about: document.getElementById("about").value
    };

    profiles.push(newProfile);
    displayProfiles();

    document.getElementById("message").textContent =
        "Profile added successfully!";

    this.reset();
});

displayProfiles();