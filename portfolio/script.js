/* Year Auto */
document.getElementById('year').textContent = new Date().getFullYear();

/* Sticky Navbar + Back To Top */
const nav = document.getElementById('mainNav');
const backTop = document.getElementById('backToTop');

window.addEventListener("scroll",()=>{
  nav.classList.toggle("scrolled",window.scrollY>40);
  backTop.style.display = window.scrollY>350? "flex":"none";
});
backTop.onclick=()=>window.scrollTo({top:0,behavior:"smooth"});
