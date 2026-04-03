function readMore() {
  alert("Open full blog here!");
}

function loadMore() {
  let container = document.getElementById("posts");

  let div = document.createElement("div");
  div.className = "post";

  div.innerHTML = `
    <img src="https://images.unsplash.com/photo-1506806732259-39c2d0268443?w=400">
    <h3>Healthy Life</h3>
    <p>Stay fit with good habits.</p>
    <button onclick="readMore()">Read More</button>
  `;

  container.appendChild(div);
}

/* SEARCH */
document.getElementById("search").addEventListener("keyup", function() {
  let value = this.value.toLowerCase();
  let posts = document.querySelectorAll(".post");

  posts.forEach(post => {
    post.style.display = post.innerText.toLowerCase().includes(value)
      ? "block"
      : "none";
  });
});