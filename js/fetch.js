const url = () => `https://hyperchirp.vercel.app/api/chirps`;
const postsFeed = document.querySelector('#posts-feed');

//fetch ripples from the API
async function fetchRipples() {
  try {
    const response = await fetch(url());
    if (!response.ok) throw new Error("HTTP",response.status);
    const ripples = await response.json();

    postsFeed.innerHTML = ''; //this will clear the placeholders when the real posts load
    renderRipples(ripples);
  } catch (error) {
    console.error(error);
  }
}

function renderRipple(ripple) {
  const { author_name, content, likes, id, sentiment } = ripple;

  const article = document.createElement('article');
  article.classList.add('card', 'post-card');

  const displayName = author_name || 'Anonymous Fish';
  const tagHTML = sentiment ? `<span class="post-tag">${sentiment}</span>` : ''; // ? is if and : is else

  article.innerHTML = `
    <div class="post-header">
      <div class="post-meta">
        <span class="post-author">${displayName}</span>
      </div>
      ${tagHTML}
    </div>
    <p class="post-content">${content}</p>
    <div class="post-footer">
      <button type="button" data-id="${id}" class="like-btn">♥ ${likes ?? 0}</button>
    </div>
  `;

  return article;
}

function renderRipples(ripples) {
  ripples.forEach((ripple) => {
    postsFeed.appendChild(renderRipple(ripple));
  });
}

//will run when the page is refreshed to show new posts
fetchRipples();