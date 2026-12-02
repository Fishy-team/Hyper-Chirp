const url = () => `https://hyperchirp.vercel.app/api/chirps`;

async function fetchRipple() {
    try {
        const response = await fetch(url())
        if (!response.ok) throw new Error("http",response.status)
            const ripple = await response.json();
        loading(false);
        renderRipples(ripple)
        console.log(ripple);
    }

    catch(error) {
        console.log(error);
    }
}

function renderRipples(ripple) {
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

