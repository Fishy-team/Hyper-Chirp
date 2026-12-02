const url = () => `https://hyperchirp.vercel.app/api/chirps`;
const rippleContainer = document.querySelector('.ripples')
const button = document.querySelector('.load-data')

// const loader = document.querySelector('.loader')

export async function fetchRipple() { // fetch or get?
    try {
        const response = await fetch(url())
        if (!response.ok) throw new Error("http",response.status)
            const ripples = await response.json();
        // loading(false);
        renderRipples(ripples)
        console.log(ripples);
    }

    catch(error) {
        console.log(error);
    }
}

async function likeRipple(id, btn) {
    try {
        const response = await fetch (`https://hyperchirp.vercel.app/api/chirps/${id}/like`,{
            method:'POST'
        })
        if(!response.ok) throw new Error("http", response.status)
            const ripple = await response.json();
        console.log(ripple)
    } catch (error) {
        console.error(error);
    }
}

function renderRipple(ripple) {
    const {author_name, content, likes, id} = ripple;
    const div = document.createElement('div');
    div.innerHTML = `
    <div class = "ripple">
    <h3>${author_name}</h3>
        <p>${content}</p>
        <button data-id="${id}" class="like-btn">${likes}</button>
        `
        return div;

}

function renderRipples(ripple) {
    ripple.forEach(ripple => {
        rippleContainer.appendChild(renderRipple(ripple))
    });
    document.querySelectorAll('.like-btn').forEach((btn) => {
        btn.addEventListener('click',() => {
           likeRipple(btn.dataset.id, btn);
        })
    })

}

function loading(state) {
    loader.style.opacity = state ? 1 : 0;
    button.disabled = state;
    form.disabled = state;
}


