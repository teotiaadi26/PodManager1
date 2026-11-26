
// 1. ARRAY OF PODCAST OBJECTS

let podcasts = [
    {id:1, title:"Learning Hub", host:"Rahul", category:"Education", episodes:12, description:"Learning new things", views:1200},
    {id:2, title:"Tech Talks", host:"Aman", category:"Technology", episodes:8, description:"Latest technology", views:950},
    {id:3, title:"Music Vibes", host:"Priya", category:"Music", episodes:15, description:"Music and entertainment", views:1500}
];

let nextId = 4;


// 2. DISPLAY PODCASTS

function displayPodcasts(list) {

    let output = "";

    if (list.length == 0) {
        output = "No podcasts found!";
    }

    for (let i = 0; i < list.length; i++) {

        let p = list[i];

        output += `
        <div class="podcast-card">
            <div class="podcast-icon">🎙️</div>
            <h3>${p.title}</h3>
            <p>Host: ${p.host}</p>
            <span class="category-tag">${p.category}</span>
            <p>${p.description}</p>
            <p>Episodes: ${p.episodes}</p>
            <p>Views: ${p.views}</p>
            <button class="delete-btn" onclick="deletePodcast(${p.id})">
                Delete
            </button>
        </div>`;
    }

    document.getElementById("podcastList").innerHTML = output;
}


// 3. ADD PODCAST

function addPodcast(event) {

    event.preventDefault();

    let title = document.getElementById("title").value.trim();
    let host = document.getElementById("host").value.trim();
    let category = document.getElementById("category").value;
    let episodes = Number(document.getElementById("episodes").value);
    let description = document.getElementById("description").value.trim();

    if (title == "" || host == "" || category == "" ||
        description == "" || episodes < 1 || episodes % 1 != 0) {

        alert("Please enter valid details!");
        return;
    }

    let newPodcast = {
        id: nextId,
        title: title,
        host: host,
        category: category,
        episodes: episodes,
        description: description,
        views: 0
    };

    podcasts.push(newPodcast);
    nextId++;

    displayPodcasts(podcasts);
    updateStatistics();

    document.getElementById("podcastForm").reset();

    alert("Podcast added successfully!");
}


// 4. DELETE PODCAST

function deletePodcast(id) {

    if (confirm("Do you want to delete this podcast?")) {

        for (let i = 0; i < podcasts.length; i++) {

            if (podcasts[i].id == id) {
                podcasts.splice(i, 1);
                break;
            }
        }

        displayPodcasts(podcasts);
        updateStatistics();
    }
}


// 5. SEARCH AND CATEGORY FILTER

function searchAndFilter() {

    let search = document.getElementById("searchInput").value.toLowerCase();
    let category = document.getElementById("filterCategory").value;

    let result = [];

    for (let i = 0; i < podcasts.length; i++) {

        let p = podcasts[i];

        if (
            (p.title.toLowerCase().includes(search) ||
             p.host.toLowerCase().includes(search) ||
             p.description.toLowerCase().includes(search))
            &&
            (category == "All" || p.category == category)
        ) {
            result.push(p);
        }
    }

    displayPodcasts(result);
}


// 6. UPDATE STATISTICS

function updateStatistics() {

    let episodes = 0;
    let views = 0;
    let categories = [];

    for (let i = 0; i < podcasts.length; i++) {

        episodes += podcasts[i].episodes;
        views += podcasts[i].views;

        if (!categories.includes(podcasts[i].category)) {
            categories.push(podcasts[i].category);
        }
    }

    document.getElementById("totalPodcasts").textContent = podcasts.length;
    document.getElementById("totalEpisodes").textContent = episodes;
    document.getElementById("totalViews").textContent = views;
    document.getElementById("totalCategories").textContent = categories.length;
}


// 7. CONNECTING BUTTONS AND INPUTS

document.getElementById("podcastForm").addEventListener("submit", addPodcast);

document.getElementById("searchInput").addEventListener("input", searchAndFilter);

document.getElementById("filterCategory").addEventListener("change", searchAndFilter);


// 8. DISPLAY WEBSITE INITIALLY

displayPodcasts(podcasts);
updateStatistics();
