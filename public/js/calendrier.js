const TEST_DATE = "2026-12-10"

const calendarEl = document.getElementById("calendar");
const modal = document.getElementById("surpriseModal");
const titleEl = document.getElementById("surpriseTitle");
const bodyEl = document.getElementById("surpriseBody");
const closeBtn = document.getElementById("closeModal");

function getToday() {
  return TEST_DATE ? new Date(TEST_DATE) : new Date();
}

// Dernière case ouvrable : le jour du mois en décembre, aucune sinon
function getUnlockedDay() {
  const now = getToday();
  return now.getMonth() === 11 ? now.getDate() : 0;
}

function renderCalendar() {
  const unlocked = getUnlockedDay();
  calendarEl.innerHTML = "";

  for (let day = 1; day <= 24; day++) {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "door";
    btn.textContent = day;

    if (day > unlocked) {
      btn.classList.add("door-locked");
      btn.disabled = true;
      btn.setAttribute("aria-label", "Case " + day + ", pas encore disponible");
    } else {
      btn.addEventListener("click", () => openDoor(day, btn));
    }

    calendarEl.appendChild(btn);
  }
}

function openDoor(day, btn) {
  const surprise = SURPRISES.find((s) => s.day === day);
  titleEl.textContent = "Jour " + day;
  bodyEl.innerHTML = "";

  if (!surprise) {
    bodyEl.textContent = "Pas de surprise pour ce jour.";
  } else if (surprise.type === "text") {
    bodyEl.textContent = surprise.content;
  } else if (surprise.type === "image") {
    const img = document.createElement("img");
    img.src = surprise.url;
    img.alt = surprise.alt || "";
    bodyEl.appendChild(img);
  } else if (surprise.type === "video") {
    const video = document.createElement("video");
    video.src = surprise.url;
    video.controls = true;
    bodyEl.appendChild(video);
  }

  btn.classList.add("door-opened");
  modal.showModal();
}

// Fermeture : bouton ×, ou clic en dehors de la fenêtre
closeBtn.addEventListener("click", () => modal.close());
modal.addEventListener("click", (event) => {
  if (event.target === modal) modal.close();
});

renderCalendar();