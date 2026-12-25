const $=s=>document.querySelector(s),h=$("header"),m=$(".menu"),n=$("nav");
const set=o=>{n.classList.toggle("open",o);m.setAttribute("aria-expanded",o)};
m.onclick=()=>set(!n.classList.contains("open"));n.onclick=e=>e.target.closest("a")&&set(false);addEventListener("keydown",e=>e.key==="Escape"&&set(false));
addEventListener("scroll",()=>{h.classList.toggle("on",scrollY>8);h.style.setProperty("--p",scrollY/(document.body.scrollHeight-innerHeight)*100+"%")},{passive:true});
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add("in");io.unobserve(e.target)}}));document.querySelectorAll("[data-r]").forEach(e=>io.observe(e));
document.querySelectorAll("form[data-wa]").forEach(f=>f.onsubmit=e=>{e.preventDefault();const t=[f.dataset.wa,...[...new FormData(f)].map(([k,v])=>k+": "+v)].join("\n");open("https://wa.me/919876543210?text="+encodeURIComponent(t),"_blank","noopener")});