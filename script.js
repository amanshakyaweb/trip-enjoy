

 const menuIcon = document.getElementById("menu-icon");
    const navbar = document.getElementById("navbar");

    menuIcon.addEventListener("click", () => {
        navbar.classList.toggle("show");
    });


    let lastScroll = 0;
    const nav = document.querySelector("#navbar");
    window.addEventListener("scroll", () => {
        let currentScroll = window.pageYOffset;
        
        if (currentScroll > lastScroll){
            nav.style.top = "-80px";
        } else{
            nav.style.top ="0";
        }
        lastScroll = currentScroll;
    });






const hero = document.getElementById("hero");
const title = document.getElementById("heroTitle");
const desc = document.getElementById("heroDesc");
const thumbs = document.querySelectorAll(".thumb");

thumbs.forEach(thumb => {
  thumb.addEventListener("click", () => {

    // remove active
    thumbs.forEach(t => t.classList.remove("active"));
    thumb.classList.add("active");

    // change background
    const bg = thumb.getAttribute("data-bg");
    hero.style.backgroundImage = `url(${bg})`;

    // change text
    title.textContent = thumb.getAttribute("data-title");
    desc.textContent = thumb.getAttribute("data-desc");
  });
});
