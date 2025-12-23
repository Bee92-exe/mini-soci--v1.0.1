class Post {
    constructor(content) {
        this.content = content;
        this.likes = 0;
        this.time = new Date().toLocaleString();
    }
}

const postForm = document.getElementById("postForm");
const postInput = document.getElementById("postInput");
const feed = document.getElementById("feed");

let posts = JSON.parse(localStorage.getItem("posts")) || [];

postForm.addEventListener("submit", e => {
    e.preventDefault();
    const newPost = new Post(postInput.value);
    posts.unshift(newPost);
    saveAndRender();
    postInput.value = "";
});

function saveAndRender() {
    localStorage.setItem("posts", JSON.stringify(posts));
    renderPosts();
}

function renderPosts() {
    feed.innerHTML = "";
    posts.forEach((post, index) => {
        feed.innerHTML += `
            <div class="post">
                <p>${post.content}</p>
                <small>${post.time}</small>
                <div class="actions">
                    <span onclick="likePost(${index})">❤️ ${post.likes}</span>
                    <span onclick="deletePost(${index})">🗑️ Delete</span>
                </div>
            </div>
        `;
    });
}

function likePost(index) {
    posts[index].likes++;
    saveAndRender();
}

function deletePost(index) {
    posts.splice(index, 1);
    saveAndRender();
}

renderPosts();
