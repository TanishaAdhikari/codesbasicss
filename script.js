const searchBtn = document.getElementById("searchBtn");
const searchInput = document.getElementById("searchInput");

const profile = document.getElementById("profile");
const avatar = document.getElementById("avatar");
const nameEl = document.getElementById("name");
const username = document.getElementById("username");
const bio = document.getElementById("bio");

const repos = document.getElementById("repos");
const followers = document.getElementById("followers");
const following = document.getElementById("following");

const profileLink = document.getElementById("profileLink");
const repoContainer = document.getElementById("repoContainer");

searchBtn.addEventListener("click", getProfile);

searchInput.addEventListener("keypress", function (e) {
    if (e.key === "Enter") {
        getProfile();
    }
});

async function getProfile() {

    const user = searchInput.value.trim();

    if (user === "") {
        alert("Please enter a GitHub username.");
        return;
    }

    repoContainer.innerHTML = "";

    try {

        const response = await fetch(`https://api.github.com/users/${user}`);

        if (!response.ok) {
            throw new Error("User not found");
        }

        const data = await response.json();

        profile.classList.remove("hidden");

        avatar.src = data.avatar_url;
        nameEl.textContent = data.name || "No Name";
        username.textContent = "@" + data.login;
        bio.textContent = data.bio || "No bio available";

        repos.textContent = data.public_repos;
        followers.textContent = data.followers;
        following.textContent = data.following;

        profileLink.href = data.html_url;

        getRepos(user);

    } catch (error) {

        profile.classList.add("hidden");

        repoContainer.innerHTML = `
            <h2 style="text-align:center;color:red;">
                User Not Found
            </h2>
        `;
    }
}

async function getRepos(user) {

    const response = await fetch(
        `https://api.github.com/users/${user}/repos?sort=updated`
    );

    const repoData = await response.json();

    repoContainer.innerHTML = "<h2>Latest Repositories</h2>";

    repoData.slice(0, 5).forEach(repo => {

        repoContainer.innerHTML += `
            <div class="repo">
                <a href="${repo.html_url}" target="_blank">
                    ${repo.name}
                </a>

                <p>
                    ${repo.description || "No description available."}
                </p>
            </div>
        `;

    });

}