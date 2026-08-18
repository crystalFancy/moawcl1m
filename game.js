const inv=[], state={};
const $=s=>document.querySelector(s);
const message=(html,cb)=>{$("#message").innerHTML=`${html}<div class="row"><button class="primary" id="msgbtn">Continue</button></div>`;$("#message").classList.add("show");$("#msgbtn").onclick=()=>{$("#message").classList.remove("show");cb&&cb()}};
const inspect=(title,html,buttons="")=>{$("#inspect").innerHTML=`<h2>${title}</h2><div>${html}</div><div class="row">${buttons}<button class="close" onclick="closeInspect()">Close</button></div>`;$("#inspect").classList.add("show")};
window.closeInspect=()=>$("#inspect").classList.remove("show");
function addItem(x){if(!inv.includes(x)){inv.push(x);$("#inventory").innerHTML=inv.map(i=>`<span class="item">${i}</span>`).join("")}}
function showEnding(){
 $("#ending").innerHTML=`<div class="inner"><p>A memory is not meant to remain in the place where it was made.</p>
 <p class="small">Go where the sea carries people away.<br>Find the place where the journey begins.</p>
 <p><strong>MEETING POINT</strong></p><p class="small">Kadıköy OR Bostancı Ferry Station</p>
 <p><strong>MEETING TIME</strong></p><p class="small">Tomorrow or After tomorrow</p>
 <p><strong>THE CHOICE IS YOURS</strong></p></div>`;
 $("#ending").classList.add("show");
}
document.querySelectorAll(".hotspot").forEach(b=>b.onclick=()=>{
 const o=b.dataset.o;
 if(o==="calendar")inspect("The Calendar",`Several days are circled.<br><br><em>"Some days disappear. But the moments we keep remain."</em><br><br><span class="small">Scattered letters have been written beneath the page: I, E, R, S</span>`);
 if(o==="photo")inspect("The Photograph",`A moment frozen in time.<br><br><em>"What remains when the moment is gone?"</em>`);
 if(o==="clock")inspect("The Clock",`It stopped at <strong>8:21</strong>.<br><br><em>"Perhaps some moments don't want to move."</em><br><br><span class="small">Behind it: E, M, O, M</span>`);
 if(o==="notebook")inspect("The Notebook",`Page 1: <em>"Moments pass."</em><br><br>Page 2: <em>"Pictures fade."</em><br><br>Page 3: <em>"What remains?"</em><br><br><strong>M</strong>`);
 if(o==="window"){inspect("The Window",`A single white cloud hangs in the sky.`);$("#cloud").classList.add("move")}
 if(o==="drawer")inspect("Locked Drawer",`It seems to be waiting for a word.`, `<button class="primary" onclick="password()">Enter password</button>`);
});
window.password=()=>inspect("The Locked Drawer",`<p>Enter the word you discovered.</p><input id="code" class="code" autocomplete="off" placeholder="PASSWORD">`,
`<button class="primary" onclick="check()">Unlock</button>`);
window.check=()=>{let v=$("#code").value.trim().toLowerCase();if(v==="memories"){closeInspect();addItem("📷 Camera");message(`<p><strong>You remembered.</strong></p>`,showEnding)}else{$("#code").value="";$("#code").placeholder="Try again";}};

// The game begins only after the player presses Start.
document.addEventListener("DOMContentLoaded",()=>{
  const startScreen=$("#startScreen"), startButton=$("#startButton");
  startButton.addEventListener("click",()=>{
    startScreen.classList.add("start-hidden");
    setTimeout(()=>startScreen.remove(),700);
  });
});
