const url = () => `https://hyperchirp.vercel.app/api/chirps`;
const postsFeed = document.querySelector('#posts-feed');
 const likeids = new Set();   //for having a tracker of liked posts

//fetch ripples from the API
export async function fetchRipples() {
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
  const isliked = likeids.has(String(id));
  const heartSign = isliked ? '❤️' : '♡';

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
      <button type="button" data-id="${id}" class="like-btn ${isliked ? 'is-liked' : ''}">${heartSign} ${likes ?? 0}</button>
    </div>
  `;

  return article;
}

function renderRipples(ripples) {
  ripples.forEach((ripple) => {
    postsFeed.appendChild(renderRipple(ripple));
  });
}

async function Likeripples(id,btn){
  if(btn.disabled) return;
  btn.disabled = true;
  try{
    const response = await fetch(`${url()}/${id}/like`,{method:`POST`});
    if(!response.ok) throw new Error("HTTP",response.status);
    const ripple= await response.json();
    btn.textContent= `❤️${ripple.likes}`;
     likeids.add(String(id));
    btn.classList.add('is-liked');

  }catch(error){
    btn.textContent=`could not like, try again!`;
    console.error(error);
  }finally{
    btn.disabled=false;
  }
}
postsFeed.addEventListener('click',(e)=>{
  const Likebtn= e.target.closest('.like-btn');
  if(!Likebtn) return;
  Likeripples(Likebtn.dataset.id,Likebtn);
})