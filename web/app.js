const $ = (id) => document.getElementById(id);
let activeTarget = null;
let timerHandle = null;

function nextNewYear(now = new Date()) {
  return new Date(now.getFullYear() + 1, 0, 1, 0, 0, 0, 0);
}
function setTarget(date, title) {
  activeTarget = date;
  $("target-title").textContent = title;
  $("target-date").textContent = date.toLocaleString("tr-TR", { dateStyle: "full", timeStyle: "short" });
  updateCountdown();
}
function updateCountdown() {
  if (!activeTarget) return;
  let diff = Math.max(0, activeTarget.getTime() - Date.now());
  const day = 86400000, hour = 3600000, minute = 60000;
  const days = Math.floor(diff / day); diff %= day;
  const hours = Math.floor(diff / hour); diff %= hour;
  const minutes = Math.floor(diff / minute); diff %= minute;
  const seconds = Math.floor(diff / 1000);
  $("days").textContent = String(days);
  $("hours").textContent = String(hours).padStart(2, "0");
  $("minutes").textContent = String(minutes).padStart(2, "0");
  $("seconds").textContent = String(seconds).padStart(2, "0");
}
function renderEvents() {
  const events = (window.GUN_SAYAR_EVENTS || []).map((event) => {
    const now = new Date();
    let date = new Date(now.getFullYear(), event.month - 1, event.day);
    if (date < new Date(now.getFullYear(), now.getMonth(), now.getDate())) date.setFullYear(date.getFullYear() + 1);
    return { ...event, date };
  }).sort((a, b) => a.date - b.date);
  $("events").innerHTML = events.map((event) => {
    const days = Math.ceil((event.date - new Date()) / 86400000);
    return `<article class="event-card"><span class="event-date">${event.date.toLocaleDateString("tr-TR",{day:"numeric",month:"long"})} · ${days} gün</span><h3>${event.name}</h3><p>${event.note}</p><button class="button secondary" data-event="${event.month}-${event.day}" data-name="${event.name}">Geri say</button></article>`;
  }).join("");
  $("events").querySelectorAll("button[data-event]").forEach((button) => button.addEventListener("click", () => {
    const [month, day] = button.dataset.event.split("-").map(Number);
    const now = new Date();
    let date = new Date(now.getFullYear(), month - 1, day);
    if (date <= now) date.setFullYear(date.getFullYear() + 1);
    setTarget(date, button.dataset.name);
    window.scrollTo({ top: 0, behavior: "smooth" });
  }));
}
$("new-year").addEventListener("click", () => setTarget(nextNewYear(), "Yeni Yıla Kalan Süre"));
$("custom-date").addEventListener("change", (event) => {
  if (!event.target.value) return;
  const date = new Date(event.target.value);
  if (!Number.isNaN(date.getTime())) setTarget(date, "Seçtiğin Tarihe Kalan Süre");
});
$("decision").addEventListener("click", () => {
  const choices = ["Film izle", "Kısa bir yürüyüş yap", "Bir oyun oyna", "Yeni bir şey öğren", "Bir arkadaşını ara", "Biraz dinlen"];
  $("decision-result").textContent = choices[Math.floor(Math.random() * choices.length)];
});
const questions = ["Bir süper gücün olsaydı ne olurdu?","Geçmişten bir güne gidebilseydin hangi günü seçerdin?","Bir ay boyunca tek yemek yiyecek olsan ne seçerdin?","Şu an öğrenmek istediğin beceri ne?"];
$("next-question").addEventListener("click", () => {
  const current = questions.indexOf($("question").textContent);
  $("question").textContent = questions[(current + 1 + Math.floor(Math.random() * (questions.length - 1))) % questions.length];
});
$("break-timer").addEventListener("click", () => {
  clearInterval(timerHandle);
  let remaining = 60;
  $("break-result").textContent = "60 saniye";
  timerHandle = setInterval(() => {
    remaining -= 1;
    $("break-result").textContent = remaining > 0 ? remaining + " saniye" : "Mola tamamlandı.";
    if (remaining <= 0) clearInterval(timerHandle);
  }, 1000);
});
setTarget(nextNewYear(), "Yeni Yıla Kalan Süre");
renderEvents();
setInterval(updateCountdown, 1000);

let secretNumber = Math.floor(Math.random() * 20) + 1;
$("guess-button").addEventListener("click", () => {
  const value = Number($("guess-input").value);
  if (!Number.isInteger(value) || value < 1 || value > 20) { $("guess-result").textContent = "1 ile 20 arasında bir sayı gir."; return; }
  if (value === secretNumber) { $("guess-result").textContent = "Bildin! Yeni sayı tuttum."; secretNumber = Math.floor(Math.random() * 20) + 1; }
  else $("guess-result").textContent = value < secretNumber ? "Daha büyük bir sayı dene." : "Daha küçük bir sayı dene.";
});
$("five-minute").addEventListener("click", () => {
  let remaining = 300;
  $("five-result").textContent = "05:00";
  const interval = setInterval(() => {
    remaining--;
    $("five-result").textContent = String(Math.floor(remaining/60)).padStart(2,"0") + ":" + String(remaining%60).padStart(2,"0");
    if (remaining <= 0) { clearInterval(interval); $("five-result").textContent = "Görev süresi tamamlandı!"; }
  },1000);
});
