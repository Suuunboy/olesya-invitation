const $ = selector => document.querySelector(selector);
const pages = Array.from(document.querySelectorAll("main section"));
const icon = (name, cls = "") => '<svg aria-hidden="true" class="' + cls + '"><use href="#' + name + '"/></svg>';
const night = theme === "night";
let current = 0;
const reduce = matchMedia("(prefers-reduced-motion: reduce)");

if (!reduce.matches) {
  const count = Math.min(85, Math.ceil(innerWidth / 15));
  for (let i=0; i<count; i++) {
    const flake = document.createElement("i");
    const size = 2 + Math.random() * (night ? 2 : 5);
    flake.style.cssText = `width:${size}px;height:${size}px;left:${Math.random()*106-6}%;animation-duration:${10+Math.random()*18}s;animation-delay:-${Math.random()*28}s`;
    $("#snow").append(flake);
  }
}

if (night) {
  const constellation = $(".sky-heart");
  for (const {x,y} of constellation.firstElementChild.points) {
    constellation.insertAdjacentHTML("beforeend", `<use href="#star" x="${x-10}" y="${y-12}" width="20" height="24" fill="currentColor"/>`);
  }
}
for (const art of document.querySelectorAll(".art")) {
  for (const [x,y,size,heart] of [[-5,25,8,1],[9,9,5],[-10,64,5],[99,52,6,1],[95,18,6],[110,32,3],[2,50,3],[93,74,3]]) {
    const isHeart = heart && !night;
    art.insertAdjacentHTML("beforeend",icon(isHeart?"heart":"star",isHeart?"charm mini":"charm"));
    art.lastElementChild.style.cssText = `left:${x}%;top:${y}%;width:${size}%;height:${size*1.6}%;animation-delay:-${x/25}s`;
  }
}
for (const button of document.querySelectorAll(".primary[data-next]:not(#yes)")) {
  button.insertAdjacentHTML("beforeend",icon("arrow"));
}

const yes = $("#yes");
const no = $("#no");
let escapes = 0;
let lastDodge = -Infinity;
function resetButtons() {
  no.classList.remove("flee");
  no.removeAttribute("style");
  yes.removeAttribute("style");
  escapes = 0;
}
function dodge(e) {
  if (current || performance.now() - lastDodge < 240) return;
  lastDodge = performance.now();
  const rect = no.getBoundingClientRect();
  const home = $(".answers").getBoundingClientRect();
  const scale = 1 + Math.min(++escapes, 6) * .075;
  yes.style.setProperty("--scale",scale);
  const x = home.right - rect.width;
  const y = home.top;
  const left = 16, right = innerWidth - rect.width - 16;
  const top = 84, bottom = innerHeight - rect.height - 65;
  const title = $("#question h1").getBoundingClientRect();
  const yesBox = yes.getBoundingClientRect();
  const slots = [[right,bottom],[left,top],[right,top],[left,bottom],[right,innerHeight*.38],[left,innerHeight*.38],[right,innerHeight*.62],[left,innerHeight*.62]];
  const distance = ([a,b]) => Math.hypot(a+rect.width/2-e.clientX,b+rect.height/2-e.clientY);
  const fits = ([a,b],box,pad) => a+rect.width+pad<box.left || a>box.right+pad || b+rect.height+pad<box.top || b>box.bottom+pad;
  const safe = slots.filter(p=>fits(p,yesBox,24) && fits(p,title,10) && distance(p)>rect.width);
  const [a,b] = safe.length ? safe[Math.floor(Math.random()*safe.length)] : [right,top];
  no.style.setProperty("--x", (a-x)+"px");
  no.style.setProperty("--y", (b-y)+"px");
  no.classList.add("flee");
}
document.addEventListener("pointermove", e=>{
  if (current || e.pointerType !== "mouse") return;
  const r = no.getBoundingClientRect();
  if (e.clientX > r.left-16 && e.clientX < r.right+16 && e.clientY > r.top-16 && e.clientY < r.bottom+16) dodge(e);
});
no.addEventListener("pointerdown",e=>{ e.preventDefault(); dodge(e) });
no.addEventListener("click",e=>{ e.preventDefault(); dodge(e) });
window.addEventListener("resize",resetButtons);

const calendar = $(".calendar");
function markDate(mark) {
  calendar.setAttribute("aria-pressed",mark);
  calendar.disabled = mark;
  $("#date-hint").hidden = mark;
  $("#date [data-next]").hidden = !mark;
}
calendar.addEventListener("click",()=>{
  markDate(true);
  $("#date [data-next]").focus({preventScroll:true});
});

const dialog = $("dialog");
function show(index) {
  if (index < 0 || index >= pages.length) return;
  current = index;
  if (!index) {
    resetButtons();
    markDate(false);
  }
  if (index === pages.length-1) {
    for (const img of document.querySelectorAll(".poster img,dialog img")) {
      img.src = "assets/gift.png";
      img.alt = "Thomas Mraz. Большой сольный концерт, 15 мая, Москва, VK Stadium";
    }
  }
  pages.forEach((section,i)=>section.hidden = i !== index);
  $("#back").hidden = index === 0;
  $("#progress").innerHTML = pages.map((_,i)=>i === index ? icon("heart","heart") : "<i></i>").join("");
  $("#progress").setAttribute("aria-valuenow",index+1);
  document.body.dataset.page = index+1;
  pages[index].querySelector("h1").focus({preventScroll:true});
  window.scrollTo(0,0);
}
document.querySelectorAll("[data-next]").forEach(b=>b.onclick = ()=>show(current+1));
$("#back").onclick = ()=>show(current-1);
$("#restart").onclick = ()=>show(0);
$("#enlarge").onclick = ()=>dialog.showModal();
dialog.onclick = ()=>dialog.close();
document.addEventListener("keydown", e=>{
  if (!dialog.open && e.key === "ArrowLeft") show(current-1);
});
show(0);

const sound = $("#sound");
const music = $("#music");
music.volume = .57;
function soundState() {
  sound.setAttribute("aria-pressed", !music.paused);
  sound.title = music.paused ? "Включить музыку" : "Выключить музыку";
  sound.setAttribute("aria-label",sound.title);
}
music.onplay = music.onpause = soundState;
sound.onclick = async ()=>{
  if (!music.paused) return music.pause();
  try { await music.play() }
  catch { soundState(); sound.title = "Не удалось включить музыку. Попробуй ещё раз" }
};
