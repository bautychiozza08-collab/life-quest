// ===================================
// LIFE QUEST - V0.2
// Base limpia con misiones dinámicas
// ===================================

const intro = document.getElementById("intro");
const nameScene = document.getElementById("nameScene");
const bedroomScene = document.getElementById("bedroomScene");
const humanScene = document.getElementById("humanScene");

const playerNameInput = document.getElementById("playerName");
const welcomeText = document.getElementById("welcomeText");

const missionNumber = document.getElementById("missionNumber");
const bedImage = document.getElementById("bedImage");
const missionTitle = document.getElementById("missionTitle");
const missionQuote = document.getElementById("missionQuote");
const missionReward = document.getElementById("missionReward");
const missionBg = document.getElementById("missionBg");
const plannerContainer =
document.getElementById("plannerContainer");
const endScene = document.getElementById("endScene");

let currentMission = 0;
let playerName = "";


let xp = 25;
let level = 1;
let completedMissions = 0;


// ===================================
// MISIONES
// ===================================

const missions = [
  {
    number: "MISIÓN 001",
    universe: "🛏️ UNIVERSO DORMITORIO",
    title: "Hacer la cama",
    image: "img/bed-messy.jpg",
    completedImage: "img/bed-clean.jpg",
    quote: "El orden exterior ayuda al orden interior.",
    reward: "+10 Bienestar · +5 Disciplina"
  },
  {
    number: "MISIÓN 002",
    universe: "🪥 UNIVERSO BAÑO",
    title: "Lavarte los dientes",
    image: "img/teeth.jpg",
    completedImage: "img/teeth.jpg",
    quote: "No todo lo importante se ve. Los pequeños hábitos construyen grandes días.",
    reward: "+10 Bienestar · +5 Disciplina · +20 XP"
  },
  {
  number: "MISIÓN 003",
  title: "Cambiarte para el día",
  image: "img/clothes.jpg",
  completedImage: "img/clothes.jpg",
  quote: "Tu mente entiende que el día comenzó cuando vos decidís presentarte para él.",
  reward: "+10 Disciplina · +5 Confianza · +20 XP"
},
{
  number: "MISIÓN 004",
  title: "Organizar tu día",
  image: "img/planner.jpg",
  completedImage: "img/planner.jpg",
  quote: "Las aventuras más grandes empiezan con un plan.",
  reward: "+15 Organización · +10 Disciplina · +30 XP"
}
];

// ===================================
// ESCENAS
// ===================================

function hideAllScenes(){
  document.querySelectorAll(".scene").forEach(scene => {
    scene.classList.remove("active");
  });
}

function showScene(scene){
  hideAllScenes();
  scene.classList.add("active");
}

function goToName(){
  showScene(nameScene);
}

function startJourney(){
  playerName = playerNameInput.value.trim();

  if(!playerName){
    alert("Antes de comenzar tu aventura, decime tu nombre ❤️");
    return;
  }

  welcomeText.innerHTML = `Bienvenido,<br>${playerName}`;

  nameScene.classList.add("zoom-earth");

  setTimeout(() => {
    nameScene.classList.remove("zoom-earth");
    showScene(bedroomScene);
    loadMission(0);
  }, 900);
}

// ===================================
// CARGAR MISIÓN
// ===================================

function loadMission(index){
  const mission = missions[index];

  currentMission = index;

  missionNumber.textContent = mission.number;
  missionTitle.textContent = mission.title;
  missionQuote.textContent = mission.quote;
  missionReward.textContent = mission.reward;

  bedImage.src = mission.image;
  bedImage.alt = mission.title;
  bedImage.classList.remove("completed-bed");

  if(missionBg){
    missionBg.style.backgroundImage = `url("${mission.image}")`;
    missionBg.style.backgroundPosition = "50% 20%";
  }

  if(mission.number === "MISIÓN 004"){
    plannerContainer.style.display = "flex";
  }else{
    plannerContainer.style.display = "none";
  }

  if(mission.number.includes("HUMANA")){
    clearInterval(window.heartInterval);
    window.heartInterval = setInterval(createHearts, 500);
  }else{
    clearInterval(window.heartInterval);
  }
}

// ===================================
// COMPLETAR MISIÓN
// ===================================

function completeMission(){
  const mission = missions[currentMission];

  if(mission.number === "MISIÓN 004"){
    generateDayMissions();
    return;
  }

  bedImage.src = mission.completedImage;
  bedImage.classList.add("completed-bed");

  if(missionBg){
    missionBg.style.backgroundImage = `url("${mission.completedImage}")`;
  }

  createCelebration();
  

  setTimeout(() => {
    if(currentMission < missions.length - 1){
      loadMission(currentMission + 1);
    }else{
  showScene(endScene);
    }
  }, 1800);
}

xp += 20;
completedMissions++;

if(xp >= 100){
  level++;
  xp = xp - 100;
}

saveProgress();

function generateDayMissions(){
  const inputs = document.querySelectorAll(".day-task");

  const tasks = [];

  inputs.forEach(input => {
    const value = input.value.trim();

    if(value){
      tasks.push(value);
    }
  });

  if(tasks.length === 0){
    alert("Agregá al menos una actividad para crear tu aventura de hoy 🌎");
    return;
  }

const humanMissions = [
{
  number: "❤️ MISIÓN HUMANA",
  title: "La vida pasa rápido",
  image: "img/humanity.jpg",
  completedImage: "img/humanity.jpg",
  quote: `No dejes para mañana
esa conversación que te gustaría tener hoy.`,
  reward: "+20 Humanidad"
},

{
  number: "❤️ MISIÓN HUMANA",
  title: "Acordate de ese ser querido",
  image: "img/humanity.jpg",
  completedImage: "img/humanity.jpg",
  quote: `Acordate de ese ser querido
con el que hace tiempo no hablás.

A veces un mensaje puede significar
más de lo que imaginás.`,
  reward: "+20 Humanidad"
}
];

  tasks.forEach((task) => {
  missions.push({
    number: `MISIÓN ${String(missions.length + 1).padStart(3, "0")}`,
    title: task,
    image: "img/life-bg.jpg",
    completedImage: "img/life-bg.jpg",
    quote: "Cada paso que completás hace visible tu progreso.",
    reward: "+10 Progreso · +10 XP"
  });
});

const randomHumanMission =
  humanMissions[
    Math.floor(Math.random() * humanMissions.length)
  ];

missions.push(randomHumanMission);

createCelebration();

setTimeout(() => {
  loadMission(currentMission + 1);
}, 1200);
}
// ===================================
// CELEBRACIÓN
// ===================================

function createCelebration(){
  for(let i = 0; i < 50; i++){
    const particle = document.createElement("div");

    particle.classList.add("particle");
    particle.style.left = Math.random() * 100 + "vw";
    particle.style.top = Math.random() * 100 + "vh";
    particle.style.animationDuration = (Math.random() * 2 + 1) + "s";

    document.body.appendChild(particle);

    setTimeout(() => {
      particle.remove();
    }, 3000);
  }
}

function createHearts(){

  const heart =
    document.createElement("div");

  heart.className = "heart";
  heart.innerHTML = "❤️";

  heart.style.left =
    Math.random()*100 + "vw";

  heart.style.animationDuration =
    (Math.random()*4 + 4) + "s";

  document.body.appendChild(heart);

  setTimeout(()=>{
    heart.remove();
  },8000);

}

function saveProgress(){
  const progress = {
    playerName,
    xp,
    level,
    completedMissions
  };

  localStorage.setItem("lifeQuestProgress", JSON.stringify(progress));
}

function loadProgress(){
  const saved = localStorage.getItem("lifeQuestProgress");

  if(!saved) return;

  const progress = JSON.parse(saved);

  playerName = progress.playerName || "";
  xp = progress.xp || 25;
  level = progress.level || 1;
  completedMissions = progress.completedMissions || 0;
}


// ===================================
// SIGUIENTE UNIVERSO
// ===================================

function nextUniverse(){
  alert(
`👕 UNIVERSO VESTIMENTA

Misión 003

Cambiarte para el día
+10 Disciplina
+5 Confianza

(Continuará...)`
  );
}

// ===================================
// ENTER PARA EMPEZAR
// ===================================

playerNameInput.addEventListener("keydown", (e) => {
  if(e.key === "Enter"){
    startJourney();
  }
});
loadProgress();