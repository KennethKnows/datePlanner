/* HEARTS */
function createHeart(){
    const h=document.createElement("div");
    h.className="heart";
    h.innerHTML="💖";

    h.style.left=Math.random()*window.innerWidth+"px";
    h.style.fontSize=(20+Math.random()*20)+"px";
    h.style.animationDuration=(5+Math.random()*5)+"s";

    document.body.appendChild(h);
    setTimeout(()=>h.remove(),10000);
}
setInterval(createHeart,300);

/* SET MIN DATE (BLOCK PAST DATE) */
function setMinDate(){
    const today = new Date().toISOString().split("T")[0];
    document.getElementById("dateInput").setAttribute("min", today);
}
setMinDate();

function login(){

    const name = document.getElementById("name").value.trim().toLowerCase();
    const bday = document.getElementById("birthday").value.trim();

    if(name === "karla l gesoyot" && bday === "070801"){

        loginPage.classList.add("hidden");
        askPage.classList.remove("hidden");

        const music = document.getElementById("bgMusic");
        music.currentTime = 0;
        music.volume = 0.5;
        music.play().catch(()=>{});

    } else {

        alert(`I don't fucking know you!

Correct format example:
👉 Kenneth D Abenoja`);
    }
}

/* NO BUTTON MOVE */
const noBtn=document.getElementById("noBtn");
noBtn.addEventListener("mouseover",()=>{
    noBtn.style.left=Math.random()*300+"px";
    noBtn.style.top=Math.random()*100+"px";
});

/* FLOW */
let foodSelected="";

function showFood(){
    askPage.classList.add("hidden");
    foodPage.classList.remove("hidden");
}

function selectFood(food){
    foodSelected=food;
    foodPage.classList.add("hidden");
    calendarPage.classList.remove("hidden");
}

/* CONFIRM DATE (FULL SAFETY) */
function confirmDate(){

    const d=document.getElementById("dateInput").value;
    const t=document.getElementById("timeInput").value;

    if(!d || !t) return alert("Pick date & time 💖");

    const selected = new Date(`${d}T${t}`);
    const now = new Date();

    // BLOCK PAST DATE + TIME
    if(selected.getTime() < now.getTime()){
        return alert("No past date or time 💔");
    }

    calendarPage.classList.add("hidden");
    ticketPage.classList.remove("hidden");

    document.getElementById("ticketFood").innerHTML=`🍽️ Food: <b>${foodSelected}</b>`;
    document.getElementById("ticketDate").innerHTML=`📅 Date: <b>${d}</b>`;
    document.getElementById("ticketTime").innerHTML=`⏰ Time: <b>${t}</b>`;
}

/* DOWNLOAD */
function downloadReceipt(){

    html2canvas(document.getElementById("ticket"),{
        backgroundColor:"#ffffff",
        scale:2
    }).then(canvas=>{

        const link=document.createElement("a");
        link.download="date-receipt.png";
        link.href=canvas.toDataURL("image/png");
        link.click();
    });
}

/* MUSIC */
function toggleMusic(){
    const music=document.getElementById("bgMusic");
    music.paused ? music.play() : music.pause();
}