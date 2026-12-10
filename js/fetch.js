const url = () => `https://hyperchirp.vercel.app/api/chirps`;
const postsFeed = document.querySelector('#posts-feed');
 const likeids = new Set();   //for having a tracker of liked posts
const form = document.querySelector(".editor-box");

//fetch ripples from the API
export async function fetchRipples() {
  try {
    const response = await fetch(url());
    if (!response.ok) throw new Error("HTTP",response.status);
    const ripples = await response.json();

    postsFeed.innerHTML = ''; //this will clear the placeholders when the real posts load
    renderRipples(ripples);
    // Let the page update its trending emotion counts after posts load.
    document.dispatchEvent(new Event("postsLoaded"));
  } catch (error) {
    console.error(error);
  }
}

function renderRipple(ripple) {
  const { author_name, content, likes, id, sentiment, tag, is_anonymous, author_avatar } = ripple;

  const article = document.createElement('article');
  article.classList.add('card', 'post-card');
  const isliked = likeids.has(String(id));
  const heartSign = isliked ? '❤️' : '♡';

  //used AI here: anonymous fish was not working after so many tries
  //so now if the post is anonymous,it shows 'Anonymous Fish'.Otherwise shows the author's name and if they don't have one,falls back to 'Anonymous Fish'.
  const displayName = is_anonymous ? "Anonymous Fish" : (author_name || "Anonymous Fish"); 
  const activeTag = tag || sentiment; //if tag is not there, use sentiment
  const tagHTML = activeTag ? `<span class="post-tag">${activeTag}</span>` : ''; // ? is if and : is else
  const avatar = author_avatar || "assets/octopus.png"

  article.innerHTML = `
    <div class="post-header">
      <div class="fish-avatar">
        <img class="post-avatar" alt="profile"/>
      </div>
      <div class="post-meta">
        <span class="post-author"></span>
      </div>
    </div>
    <p class="post-content"></p>
    <div class="post-footer">
      <button type="button" class="like-btn"></button>
    </div>
  `;

  //builds post card with DOM and textcontent instead of innerHTML
  //so any untrusted content like <img> or <script> renders as plain text
  article.querySelector('.post-avatar').src = avatar;
  article.querySelector('.post-author').textContent = displayName;
  article.querySelector('.post-content').textContent = content ?? "";

  if (activeTag) {
    const tagSpan = document.createElement('span');
    tagSpan.className = 'post-tag';
    tagSpan.textContent = activeTag;
    article.querySelector('.post-header').appendChild(tagSpan);
  }

  const likeBtn = article.querySelector('.like-btn');
  likeBtn.dataset.id = id;
  likeBtn.classList.toggle('is-liked', isliked);
  likeBtn.textContent = `${heartSign} ${likes ?? 0}`;


  return article;
}

function renderRipples(ripples) {
  ripples.forEach((ripple) => {
    postsFeed.appendChild(renderRipple(ripple));
  });
}

//create posts function
export async function createPost(payload) {
    try {
        const response = await fetch(url(), {
        method: "POST",
        headers: {
         "Content-Type": "application/json",
        },

        body: JSON.stringify(payload)
        });
      if (response.ok) {
        const data = await response.json();
        console.log(data);
        handleSubmit();
      }

  } catch (error) {
    console.error(error);
  }
}

function handleSubmit() {
  form.reset();
  fetchRipples();
}

export async function getBackendStatus() {
  try {
    const response = await fetch("https://hyperchirp.vercel.app/api/health")
    
    if(response.ok) {
      const data = await response.json();
      return data.ok
    }
    else return false;
  } catch (error) {
    console.log(error)
    return false;
  }
}

export async function likeRipple(id,btn){
  if (btn.disabled) return;
  btn.disabled = true;
  try {
    const response = await fetch(`${url()}/${id}/like`,{method:`POST`});
    if(!response.ok) throw new Error("HTTP",response.status);
    const ripple= await response.json();
    btn.textContent= `❤️${ripple.likes}`;
     likeids.add(String(id));
    btn.classList.add('is-liked');
    

  } catch(error) {
    btn.textContent = `could not like, try again!`;
    console.error(error);
  } finally {
    btn.disabled = false;
  }
}


postsFeed.addEventListener("click", (e) => {
  const likeBtn = e.target.closest(".like-btn");
  if (!likeBtn) return;
  likeRipple(likeBtn.dataset.id, likeBtn);
});