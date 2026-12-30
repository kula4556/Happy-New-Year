/* ==========================================================
   CONFIG · แก้ชื่อ ปี รูป เพลง ความทรงจำ และจดหมายได้ที่นี่
   ========================================================== */
const CONFIG = {
  sender: "Dala",
  recipient: "Star",
  year: 2027,
  // Set an audio path here to use a local soundtrack; blank uses the YouTube track.
  music: "",
  letterPhotoIndex: 5,
  intro: (year) => "ກ່ອນປີ " + (year - 1) + " ຈະຈົບລົງຂ້ອຍມີຂອງຂວັນເລັກໆນ້ອຍໆຢາກໃຫ້ເຈົ້າຮູ້…",
  memories: [
    {
      photo: "images/1.jpeg", fallback: "images/photo-1.svg",
      date: "26/1/2026", caption: "ມື້ເຮົາຫາພົບກັນ",
      title: "ວັນທີ່ເຮົາໄດ້ພົບກັນ",
      text: "ຮູບນີ້ຄືຕອນເຮົາຫາເຈີກັນແຄ່ຢາກບອກໄຫ້ວ່າເທີແບບຫລໍມາກອີກຢ່າງຍັງນ້າຮັກອີກແດ່ນະ."
    },
    {
      photo: "images/7.jpeg", fallback: "images/photo-2.svg",
      date: "11/10/2026", caption: "ວັນລອຍກະທົງ",
      title: "ວັນລອຍກະທົງ",
      text: "ຮູບນີ້ຄືວັນລອຍກະທົງທີ່ເພີ່ນບໍ່ໄດ້ຈັບຫຍັງເລີຍ, ເພາະແຟນເປັນຄົນຈັບທຸກຢ່າງແລ້ວເພີ່ນຍ່າງແບບສະບາຍ."
    },
    {
      photo: "images/2.jpeg", fallback: "images/photo-3.svg",
      date: "15/10/2026", caption: "ວັນທີ່ຖ່າຍເທີຫຼີ້ນເກມ",
      title: "ວັນທີ່ຖ່າຍເທີຫຼີ້ນເກມ",
      text: "ຮູບນີ້ຄືຕອນເທີໄດ້ຫຼີ້ນເກມແລ້ວກະຍີ້ມຫວານມີຄວາມສຸກເລີຍຍຍຍຍແຕ່ກະນ້າຮັກເດີ."
    },
    {
      photo: "images/5.jpeg", fallback: "images/photo-4.svg",
      date: "08/11/2026", caption: "ວັນທີ່ເທີຟັງຄວາມ",
      title: "ວັນທີ່ເທີຟັງຄວາມ",
      text: "ຮູບນີ້ຄືກະຕູນທີ່ເພີ່ນຊື້ໄຫ້ຕອນວັນແລນໄທນ້າຮັກຄືເທີເລີຍຍ, ແຕ່ເທີຂີ້ຄ້ານເພີ່ນເລີຍໄດ້ບັງຄັບໄຫ້ໂຕເອົາໄປຊັກ."
    },
    {
      photo: "images/4.jpeg", fallback: "images/photo-5.svg",
      date: "08/11/2026", caption: "ວັນທີ່ໄປກິນຂາໄກ່",
      title: "ວັນທີ່ໄປກິນຂາໄກ່",
      text: "ຮູບນີ້ຄືຕອນທີ່ເທີທຳໄຫ້ເພີ່ນຄຽດເທີເລີຍບອກວ່າໄຫ້ເພີ່ນຫາຍຄຽດລະຊີພາໄປກິນຂາໄກ່ແລະນ້ຳຫວານເລີຍຫາຍຄຽດທັນທີ່."
    },
    {
      photo: "images/6.jpeg", fallback: "images/photo-6.svg",
      date: "11/12/2026", caption: "ວັນທີ່ໄປກິນຈຽງ",
      title: "ວັນທິ່ໄປກິນຈຽງ",
      text: "ຮູບນີ້ ຄືຕອນເຮົາໄປກິນຈຽງນຳກັນກະຮູ້ສືກວ່າມີຄວາມສຸກທີ່ສຸດເລີຍທີ່ໄດ້ໄປນຳໄດ້ຍ່າງນຳກັນ"
    }
  ],
  letter: (year) => [
    "ເຖິງຄົນໂປຮດຂອງເພີ່ນ ♡",
    "ສຸກສານວັນເຄົ້າດາວນະ ຂອບໃຈທີ່ພາມາຮອດຈຸດນີ້ໄດ້ກະບໍ່ຄິດວ່າຊີມາໄກຄະໜາດນີ້ແລະກະຂອບໄຈທີ່ຍັງອົດທົນນຳຄົນເອົາແຕ່ໄຈແບບເພີ່ນມາດົນເລີຍຍໄກໆຊີຮອດ1ປີທີ່ເຮາຄົບກັນແລ້ວວກະຂໍໄຫ້ຢູນຳໄປຮອດ1ປີກະດີຫຼາຍໆແລ້ວກະຂອບໄຈທີ່ທຳດີໄຫ້ຕະຫອຼດເລີຍເອົາໄຈໄສ່ກັບເດັກນອ້ຍຄົນນີ້ມາດົນກະຂອບໄຈທີ່ຍັງເປັນອ້າຍຮັກທີ່ດີຢາກກິນຢາກກະຊື້ໄຫ້ຢາກໄດ້ຫຍັງກະຊື້ໄຫ້ຢາກບອກວ່າຂອບໄຈຫຼາຍໆທີ່ອົດທົນນຳເຮາມາດົນເລີຍຍເພີ່ນກະຮູ້ສືກດີທຸກໆເວລາທີ່ໄດ້ຢູນຳເດີ້ມີຄວາມສຸກມາກກທີ່ໄດ້ໄປຍ່າງຫລີ້ນໄປເບິ່ງວິວແທນຍັງພາໄປກິນນັ້ນກິນນີ້ແດ່ນະ ຕອນແລກຮັກແນວໃດຕອນນີ້ຮັກຫຼາຍກວ່າເດີ້ຂໍໄຫ້ຢູນຳເພີ່ນຂ້າງປີນີ້ໄປນະະ",
    "Happy New Year " + year + " ນະ ♡"
  ],
  coupons: [
    { icon: "travel", title: "ຄູປອງທ່ຽວນຳກັນ", detail: "ເລືອກສະຖານທີ່ທີ່ເຈົ້າຢາກໄປ ແລ້ວເຮົາໄປທ່ຽວທີ່ນັ້ນນຳກັນ. ♡" },
    { icon: "food", title: "ຄູປອງໄປກິນຂອງແຊບໆ", detail: "ເລືອກຮ້ານອາຫານທີ່ເຈົ້າມັກທີ່ສຸດມາຮ້ານໜຶ່ງ ແລ້ວພວກເຮົາໄປກິນເຂົ້າຢູ່ຫັ້ນນຳກັນ." },
    { icon: "shop", title: "ຄູປອງໄປຊ໋ອບປີ້ງ", detail: "ເລືອກຮ້ານໄປຊ໋ອດປີ້ງທີ່ເຈົ້າມັກທີ່ສຸດມາຮ້ານໜື່ງ ແລ້ວພວກເຮົາໄປຊື້ຂອງນຳກັນ." },
    { icon: "day", title: "ຄູປອງວັນພິເສດຂອງພວກເຮົາ", detail: "ມື້ພິເສດທີ່ພວກເຮົາໄດ້ວາງແຜນຮ່ວມກັນ ເປັນໄປຕາມແບບທີ່ເຈົ້າຕ້ອງການທຸກຢ່າງ." }
  ]
};

const $ = (selector) => document.querySelector(selector);
const scenes = [...document.querySelectorAll(".scene")];
const sceneNames = ["ທ້ອງຟ້າປີໃໝ່", "Happy New Year", "ປຶ້ມບັນທຶກຄວາມຊົງຈຳ", "ຮູບພາບ", "ຈົດໝາຍຮັກ", "ບັດຂອງຂວັນ", "ສະຫຼອງປີໃໝ່"];
const motionPreference = matchMedia("(prefers-reduced-motion: reduce)");
let reduced = false;
let sceneIndex = 0;
let sceneBusy = false;
let bookBusy = false;
let pageIndex = 0;
let bookOpened = false;
let letterOpened = false;
let galleryIndex = 0;
let savedCoupons = new Set();
let openCoupon = -1;
let typingTimer;

function icon(name, className = "icon") {
  const svg = document.createElementNS("http://www.w3.org/2000/svg", "svg");
  svg.setAttribute("class", className);
  svg.setAttribute("aria-hidden", "true");
  const use = document.createElementNS("http://www.w3.org/2000/svg", "use");
  use.setAttribute("href", "#i-" + name);
  svg.append(use);
  return svg;
}
function setPhoto(image, memory) {
  image.onerror = () => {
    image.onerror = null;
    image.src = memory.fallback;
  };
  image.src = memory.photo || memory.fallback;
  image.alt = memory.caption;
}
function applyMotion() {
  reduced = motionPreference.matches;
  document.documentElement.classList.toggle("motion-reduced", reduced);
  if (reduced) {
    finishTyping();
    particles = []; rockets = []; confetti = []; shooting = [];
    pointer.x = pointer.y = targetPointer.x = targetPointer.y = 0;
    $(".moon-wrap").style.transform = "";
    drawFrame(0, 0);
  } else if (sceneIndex === 0 || sceneIndex === 1 || sceneIndex === 6) {
    launchRocket();
  }
}
if (motionPreference.addEventListener) motionPreference.addEventListener("change", applyMotion);

function finishTyping() {
  clearTimeout(typingTimer);
  $("#type-line").textContent = CONFIG.intro(CONFIG.year);
  $("#type-line").classList.remove("typing");
}
function typeIntro() {
  clearTimeout(typingTimer);
  if (reduced) { finishTyping(); return; }
  const text = CONFIG.intro(CONFIG.year);
  const letters = typeof Intl.Segmenter === "function"
    ? [...new Intl.Segmenter("th", { granularity: "grapheme" }).segment(text)].map((x) => x.segment)
    : Array.from(text);
  let index = 0;
  const line = $("#type-line");
  line.textContent = "";
  line.classList.add("typing");
  function tick() {
    line.textContent += letters[index++] || "";
    if (index < letters.length) typingTimer = setTimeout(tick, 48);
    else line.classList.remove("typing");
  }
  typingTimer = setTimeout(tick, 350);
}
function updateJourney() {
  $("#journey-name").textContent = sceneNames[sceneIndex];
  $("#journey-count").textContent = String(sceneIndex + 1).padStart(2, "0") + " / 07";
  [...$("#journey-dots").children].forEach((dot, index) => {
    dot.classList.toggle("current", index === sceneIndex);
    dot.classList.toggle("complete", index < sceneIndex);
  });
  $("#announcer").textContent = "ຊາກທີ່ " + (sceneIndex + 1) + " ຈາກ 7 · " + sceneNames[sceneIndex];
  document.body.dataset.scene = String(sceneIndex);
}
function goTo(next) {
  if (sceneBusy || next < 0 || next >= scenes.length || next === sceneIndex) return;
  sceneBusy = true;
  clearTimeout(typingTimer);
  const old = scenes[sceneIndex];
  old.classList.add("is-leaving");
  const change = () => {
    old.hidden = true;
    old.classList.remove("is-active", "is-leaving");
    sceneIndex = next;
    const current = scenes[next];
    current.hidden = false;
    current.classList.add("is-active");
    sceneBusy = false;
    updateJourney();
    if (next === 0) { resetBook(); resetLetter(); resetCoupons(); typeIntro(); }
    if (next === 2) resetBook();
    if (next === 4) resetLetter();
    if (next === 5) resetCoupons();
    if (next === 1 || next === 6) startCelebration();
    const heading = current.querySelector("h1, h2");
    heading.setAttribute("tabindex", "-1");
    heading.focus({ preventScroll: true });
    window.scrollTo({ top: 0, behavior: "instant" });
  };
  if (reduced) change();
  else setTimeout(change, 200);
}
document.querySelectorAll("[data-next]").forEach((button) => {
  button.addEventListener("click", () => goTo(Number(button.dataset.next)));
});
$("#open-gift").addEventListener("click", () => {
  if (sceneBusy) return;
  if (!reduced) {
    fireBurst(innerWidth * .25, innerHeight * .25);
    fireBurst(innerWidth * .75, innerHeight * .3);
    scatter(innerWidth / 2, innerHeight * .45, 32);
  }
  goTo(1);
});
$("#replay").addEventListener("click", () => {
  particles = []; rockets = []; confetti = []; shooting = [];
  goTo(0);
});

/* สมุด 3 มิติ */
function renderPage() {
  const memory = CONFIG.memories[pageIndex];
  setPhoto($("#book-image"), memory);
  $("#book-date").textContent = memory.date;
  $("#book-title").textContent = memory.title;
  $("#book-text").textContent = memory.text;
  $("#book-count").textContent = (pageIndex + 1) + " / " + CONFIG.memories.length;
  $("#book-prev").disabled = pageIndex === 0;
  const next = $("#book-next");
  next.replaceChildren(document.createTextNode(pageIndex === CONFIG.memories.length - 1 ? "ໄປທີ່ຮູບພາບ " : "ຖັດໄປ "));
  next.append(icon("arrow", "icon arrow"));
}
function resetBook() {
  pageIndex = 0; bookOpened = false; bookBusy = false;
  $("#book-cover").classList.remove("is-opening");
  $("#book-cover-area").hidden = false;
  $("#book-open").hidden = true;
  $("#turn-sheet").hidden = true;
  $("#turn-sheet").className = "turn-sheet";
}
$("#book-cover").addEventListener("click", () => {
  if (bookBusy || bookOpened) return;
  bookBusy = true;
  $("#book-cover").classList.add("is-opening");
  const open = () => {
    bookOpened = true; bookBusy = false;
    $("#book-cover-area").hidden = true;
    $("#book-open").hidden = false;
    renderPage();
    $("#book-next").focus({ preventScroll: true });
  };
  if (reduced) open(); else setTimeout(open, 460);
});
function turnPage(direction) {
  if (bookBusy || !bookOpened) return;
  const next = pageIndex + direction;
  if (next < 0 || next >= CONFIG.memories.length) return;
  if (reduced) { pageIndex = next; renderPage(); return; }
  bookBusy = true;
  const sheet = $("#turn-sheet");
  sheet.hidden = false;
  sheet.className = "turn-sheet " + (direction > 0 ? "forward" : "backward");
  setTimeout(() => { pageIndex = next; renderPage(); }, 230);
  setTimeout(() => {
    sheet.hidden = true;
    sheet.className = "turn-sheet";
    bookBusy = false;
  }, 530);
}
$("#book-prev").addEventListener("click", () => turnPage(-1));
$("#book-next").addEventListener("click", () => {
  if (bookBusy) return;
  if (pageIndex === CONFIG.memories.length - 1) goTo(3);
  else turnPage(1);
});
$("#book-close").addEventListener("click", () => {
  if (bookBusy) return;
  resetBook();
  $("#book-cover").focus({ preventScroll: true });
});

/* แกลเลอรีและหน้าต่างรูปใหญ่ */
const photoDialog = $("#photo-dialog");
function renderGallery() {
  const grid = $("#gallery-grid");
  grid.replaceChildren();
  const tilts = [-3, 2, -2, 3, -2, 2];
  CONFIG.memories.forEach((memory, index) => {
    const button = document.createElement("button");
    button.type = "button";
    button.className = "polaroid polaroid-button";
    button.style.setProperty("--i", index);
    button.style.setProperty("--tilt", tilts[index % tilts.length] + "deg");
    button.setAttribute("aria-label", "ดูรูป " + memory.caption);
    const image = document.createElement("img");
    image.loading = "lazy";
    setPhoto(image, memory);
    const caption = document.createElement("span");
    caption.className = "photo-caption";
    caption.textContent = memory.caption;
    button.append(image, caption);
    button.addEventListener("click", () => {
      galleryIndex = index;
      renderPhotoDialog();
      photoDialog.showModal();
    });
    grid.append(button);
  });
}
function renderPhotoDialog() {
  const memory = CONFIG.memories[galleryIndex];
  setPhoto($("#dialog-image"), memory);
  $("#photo-dialog-title").textContent = memory.caption;
  $("#dialog-date").textContent = memory.date + " · " + memory.title;
  $("#photo-prev").disabled = galleryIndex === 0;
  $("#photo-next").disabled = galleryIndex === CONFIG.memories.length - 1;
}
function movePhoto(direction) {
  const next = galleryIndex + direction;
  if (next < 0 || next >= CONFIG.memories.length) return;
  galleryIndex = next;
  renderPhotoDialog();
}
$("#photo-close").addEventListener("click", () => photoDialog.close());
$("#photo-prev").addEventListener("click", () => movePhoto(-1));
$("#photo-next").addEventListener("click", () => movePhoto(1));
photoDialog.addEventListener("keydown", (event) => {
  if (event.key === "ArrowLeft") movePhoto(-1);
  if (event.key === "ArrowRight") movePhoto(1);
});
photoDialog.addEventListener("click", (event) => {
  if (event.target === photoDialog) {
    const rect = photoDialog.getBoundingClientRect();
    if (event.clientX < rect.left || event.clientX > rect.right || event.clientY < rect.top || event.clientY > rect.bottom) photoDialog.close();
  }
});

/* ซองจดหมาย */
function resetLetter() {
  letterOpened = false;
  $("#envelope").classList.remove("is-open");
  $("#envelope").setAttribute("aria-expanded", "false");
  $("#envelope").setAttribute("aria-disabled", "false");
  $("#envelope-label").textContent = "ກົດເປີດຊ່ອງຈົດໝາຍ ♡";
  $("#letter-layout").classList.remove("is-open");
  $("#letter-paper").hidden = true;
  $("#letter-paragraphs").replaceChildren();
}
$("#envelope").addEventListener("click", () => {
  if (letterOpened) return;
  letterOpened = true;
  $("#envelope").classList.add("is-open");
  $("#envelope").setAttribute("aria-expanded", "true");
  $("#envelope").setAttribute("aria-disabled", "true");
  $("#envelope-label").textContent = "ຈົດໝາຍຂອງເພີ່ນ ♡";
  const reveal = () => {
    if (sceneIndex !== 4) return;
    CONFIG.letter(CONFIG.year).forEach((text, index) => {
      const paragraph = document.createElement("p");
      paragraph.textContent = text;
      paragraph.style.setProperty("--delay", (120 + index * 170) + "ms");
      $("#letter-paragraphs").append(paragraph);
    });
    setPhoto($("#letter-image"), CONFIG.memories[CONFIG.letterPhotoIndex] || CONFIG.memories[0]);
    $("#letter-layout").classList.add("is-open");
    $("#letter-paper").hidden = false;
    $("#letter-paper").focus({ preventScroll: true });
    if (innerWidth <= 760) $("#letter-paper").scrollIntoView({ block: "nearest", behavior: reduced ? "instant" : "smooth" });
  };
  if (reduced) reveal(); else setTimeout(reveal, 400);
});

/* คูปองพลิกหน้าและเก็บไว้ */
function resetCoupons() {
  savedCoupons = new Set();
  openCoupon = -1;
  renderCoupons();
}
function renderCoupons() {
  const grid = $("#coupon-grid");
  grid.replaceChildren();
  CONFIG.coupons.forEach((coupon, index) => {
    const card = document.createElement("div");
    card.className = "coupon-card" + (openCoupon === index ? " is-flipped" : "");
    const inner = document.createElement("div");
    inner.className = "coupon-inner";
    const front = document.createElement("button");
    front.type = "button";
    front.className = "coupon-face coupon-front";
    front.setAttribute("aria-label", "ເປີດ " + coupon.title);
    front.tabIndex = openCoupon === index ? -1 : 0;
    const art = document.createElement("span");
    art.className = "coupon-art";
    art.append(icon(coupon.icon, "coupon-icon"));
    const name = document.createElement("span");
    name.className = "coupon-name";
    name.textContent = coupon.title;
    const small = document.createElement("span");
    small.className = "coupon-small";
    small.textContent = savedCoupons.has(index) ? "ເກັບແລ້ວ ♡" : "ກົດເພື່ອເປີດ ✧";
    front.append(art, name, small);
    front.addEventListener("click", () => {
      openCoupon = index;
      const rect = front.getBoundingClientRect();
      if (!reduced) scatter(rect.left + rect.width / 2, rect.top + rect.height / 2, 35);
      updateCouponStates();
      grid.children[index].querySelector(".coupon-keep").focus({ preventScroll: true });
    });
    const back = document.createElement("div");
    back.className = "coupon-face coupon-back";
    const backTitle = document.createElement("span");
    backTitle.className = "coupon-name";
    backTitle.textContent = coupon.title;
    const detail = document.createElement("span");
    detail.className = "coupon-detail";
    detail.textContent = coupon.detail;
    const keep = document.createElement("button");
    keep.type = "button";
    keep.className = "coupon-keep";
    keep.textContent = "ເກັບຄູປອງ ♡";
    keep.tabIndex = openCoupon === index ? 0 : -1;
    back.setAttribute("aria-hidden", String(openCoupon !== index));
    keep.addEventListener("click", () => {
      savedCoupons.add(index);
      openCoupon = -1;
      updateCouponStates();
      grid.children[index].querySelector(".coupon-front").focus({ preventScroll: true });
    });
    back.append(backTitle, detail, keep);
    inner.append(front, back);
    card.append(inner);
    grid.append(card);
  });
  updateCouponStates();
}
function updateCouponStates() {
  [...$("#coupon-grid").children].forEach((card, index) => {
    const flipped = openCoupon === index;
    card.classList.toggle("is-flipped", flipped);
    const front = card.querySelector(".coupon-front");
    front.tabIndex = flipped ? -1 : 0;
    front.setAttribute("aria-hidden", String(flipped));
    front.querySelector(".coupon-small").textContent = savedCoupons.has(index) ? "ເກັບແລ້ວ ♡" : "ກົດເພື່ອເປີດ ✧";
    card.querySelector(".coupon-back").setAttribute("aria-hidden", String(!flipped));
    card.querySelector(".coupon-keep").tabIndex = flipped ? 0 : -1;
  });
  $("#coupon-status").textContent = savedCoupons.size
    ? "ເກັບຄູປອງ " + savedCoupons.size + " / " + CONFIG.coupons.length + " ໃບ ♡"
    : "ເປີດບັດທີ່ຊອບ ແລ້ວກົດເພື່ອຮັບຄູປອງ.";
  $("#coupon-finish").hidden = savedCoupons.size === 0;
}

/* พยายามเล่นเพลง YouTube อัตโนมัติเมื่อเปิดเว็บไซต์ */
const audio = $("#soundtrack");
const youtubePlayer = $("#youtube-player");
const youtubePlayerContainer = $("#youtube-player-container");
let audioSource = CONFIG.music;
let youtubeActive = false;
let youtubePlayerInstance = null;

if (audio) {
  audio.volume = .55;
}

function updateMusicButton() {
  if (!audio) return;
  const toggle = $("#music-toggle");
  if (!toggle) return;

  const playing = audioSource ? !audio.paused : youtubeActive;
  const label = playing ? "ປີດເພລງ" : "ເປີດເພລງ";
  toggle.setAttribute("aria-pressed", String(playing));
  toggle.setAttribute("aria-label", label);

  const labelElement = $("#music-label");
  if (labelElement) labelElement.textContent = label;

  const soundIcon = $("#sound-icon");
  if (soundIcon) soundIcon.setAttribute("href", playing ? "#i-sound" : "#i-mute");
}

function toggleYouTubeMusic() {
  if (!youtubePlayerInstance) return;
  if (youtubeActive) {
    youtubePlayerInstance.pauseVideo();
  } else {
    youtubePlayerInstance.playVideo();
  }
}

async function playMusic() {
  if (!audio) return;
  if (!audioSource) { toggleYouTubeMusic(); return; }
  if (audio.getAttribute("src") !== audioSource) audio.src = audioSource;
  try { await audio.play(); }
  catch (_) { $("#announcer").textContent = "ບໍ່ສາມາດຫຼິ້ນເພງໄດ້ ກະລຸນາກວດສອບໄຟລ໌ສຽງ."; }
  updateMusicButton();
}

const musicToggle = $("#music-toggle");
if (audio && musicToggle) {
  musicToggle.addEventListener("click", () => {
    if (!audioSource) {
      toggleYouTubeMusic();
    } else if (audio.paused) {
      playMusic();
    } else {
      audio.pause();
      updateMusicButton();
    }
  });
  audio.addEventListener("play", updateMusicButton);
  audio.addEventListener("pause", updateMusicButton);
}

if (!audioSource && youtubePlayer && youtubePlayerContainer) {
  youtubePlayerContainer.hidden = false;
  if (musicToggle) musicToggle.disabled = true;
  const youtubeApi = document.createElement("script");
  youtubeApi.src = "https://www.youtube.com/iframe_api";
  window.onYouTubeIframeAPIReady = () => {
    const playerVars = {
      autoplay: 1,
      controls: 0,
      loop: 1,
      playlist: "3mYVyVY-lU4",
      playsinline: 1
    };
    if (window.location.origin !== "null") {
      playerVars.origin = window.location.origin;
    }

    youtubePlayerInstance = new window.YT.Player("youtube-player", {
      videoId: "3mYVyVY-lU4",
      playerVars,
      events: {
        onReady: (event) => {
          if (musicToggle) musicToggle.disabled = false;
          event.target.playVideo();
        },
        onStateChange: (event) => {
          youtubeActive = event.data === window.YT.PlayerState.PLAYING;
          updateMusicButton();
        },
        onError: () => {
          $("#announcer").textContent = "ไม่สามารถเล่นเพลง YouTube ได้ กรุณาตรวจสอบการเชื่อมต่อ";
          youtubeActive = false;
          updateMusicButton();
        }
      }
    });
  };
  youtubeApi.addEventListener("error", () => {
    $("#announcer").textContent = "ไม่สามารถโหลดเครื่องเล่นเพลง YouTube ได้ กรุณาตรวจสอบการเชื่อมต่อ";
  });
  document.head.append(youtubeApi);
}

/* Canvas · ดาว ดาวตก พลุ และกระดาษโปรย */
const canvas = $("#effects");
const ctx = canvas.getContext("2d");
const palette = ["#ffd494", "#ff9bc7", "#bc9aff", "#86d9ff", "#ffe6bc"];
let width = 0, height = 0, stars = [], particles = [], rockets = [], confetti = [], shooting = [], glows = [];
let lastTime = 0, clock = 0, launchDelay = 500, shootDelay = 2600;
let staticTap = null, staticTapTimer;
const pointer = { x: 0, y: 0 };
const targetPointer = { x: 0, y: 0 };
const random = (a, b) => a + Math.random() * (b - a);
const choose = (list) => list[Math.floor(Math.random() * list.length)];
function resize() {
  width = innerWidth; height = innerHeight;
  const ratio = Math.min(devicePixelRatio || 1, 2);
  canvas.width = Math.round(width * ratio);
  canvas.height = Math.round(height * ratio);
  ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
  stars = Array.from({ length: Math.min(300, Math.round(width * height / 4400)) }, () => ({
    x: random(0, width), y: random(0, height * .89), r: random(.55, 1.65),
    phase: random(0, 6.28), glint: Math.random() > .93
  }));
  if (reduced) drawFrame(0, 0);
}
function starShape(x, y, r) {
  ctx.beginPath(); ctx.moveTo(x, y-r);
  ctx.quadraticCurveTo(x+r*.2, y-r*.2, x+r, y);
  ctx.quadraticCurveTo(x+r*.2, y+r*.2, x, y+r);
  ctx.quadraticCurveTo(x-r*.2, y+r*.2, x-r, y);
  ctx.quadraticCurveTo(x-r*.2, y-r*.2, x, y-r); ctx.fill();
}
function heartShape(size) {
  ctx.beginPath(); ctx.moveTo(0, size*.65);
  ctx.bezierCurveTo(-size*1.4, -size*.25, -size*.55, -size*1.2, 0, -size*.45);
  ctx.bezierCurveTo(size*.55, -size*1.2, size*1.4, -size*.25, 0, size*.65); ctx.fill();
}
function fireBurst(x, y) {
  const color = choose(palette);
  const count = width < 600 ? 90 : 155;
  const scale = Math.min(1, width / 750 + .35);
  glows.push({ x, y, color, life: 1 });
  for (let i = 0; i < count; i++) {
    const angle = Math.PI * 2 * i / count + random(-.035, .035);
    const outer = i % 3 !== 0;
    const speed = (outer ? random(4.1, 6.8) : random(1.5, 3.9)) * scale;
    particles.push({
      x, y, vx: Math.cos(angle)*speed, vy: Math.sin(angle)*speed,
      life: 1, decay: random(.008, .015), color: outer ? color : "#ffe0a5",
      trail: [], glitter: Math.random() > .78, phase: random(0, 6.28)
    });
  }
}
function launchRocket() {
  const cityHeight = Math.min(340, Math.max(155, height*.27));
  const origin = width < 761 ? height - 95 : height - cityHeight*.12;
  rockets.push({ x: random(width*.06, width*.94), y: origin, target: random(height*.13, height*.52),
    speed: random(6, 9), color: choose(palette) });
}
function scatter(x, y, count) {
  for (let i = 0; i < count; i++) {
    confetti.push({ x, y, vx: random(-3.5, 3.5), vy: random(-5, -1),
      life: 1, size: random(4, 10), color: choose(palette), heart: Math.random() > .45, angle: random(0, 6.28) });
  }
}
function startCelebration() {
  if (reduced) return;
  fireBurst(width*.19, height*.26);
  fireBurst(width*.81, height*.22);
  launchDelay = 500;
  if (sceneIndex === 1 || sceneIndex === 6) {
    for (let i = 0; i < 90; i++) confetti.push({
      x: random(0, width), y: random(-height, 0), vx: random(-.7, .7), vy: random(1.2, 3),
      life: 2, size: random(5, 11), color: choose(palette), heart: Math.random() > .45, angle: random(0, 6.28)
    });
  }
}
function drawStaticBursts() {
  if (![0, 1, 6].includes(sceneIndex)) return;
  [.15, .78].forEach((fraction, side) => {
    const x = width*fraction, y = height*(side ? .25 : .34);
    const radius = Math.min(width*.13, 100);
    ctx.strokeStyle = palette[side]; ctx.lineWidth = 1.3;
    for (let i = 0; i < 76; i++) {
      const a = i*Math.PI*2/76;
      const r = radius * (.72 + .24 * Math.sin(i*4.7));
      const endX = x + Math.cos(a)*r, endY = y + Math.sin(a)*r + r*.08;
      ctx.globalAlpha = .48;
      ctx.beginPath(); ctx.moveTo(x+Math.cos(a)*r*.45, y+Math.sin(a)*r*.45);
      ctx.quadraticCurveTo(x+Math.cos(a)*r*.8, y+Math.sin(a)*r*.8, endX, endY); ctx.stroke();
      ctx.globalAlpha = .8; ctx.fillStyle = "#ffe6bf";
      ctx.beginPath(); ctx.arc(endX, endY, 1.1, 0, Math.PI*2); ctx.fill();
    }
  });
  if (staticTap) {
    ctx.strokeStyle = "#ffc6dd"; ctx.globalAlpha = .8;
    for (let i = 0; i < 28; i++) {
      const a = i*Math.PI*2/28;
      ctx.beginPath(); ctx.moveTo(staticTap.x+Math.cos(a)*18, staticTap.y+Math.sin(a)*18);
      ctx.lineTo(staticTap.x+Math.cos(a)*42, staticTap.y+Math.sin(a)*42); ctx.stroke();
    }
  }
  if (sceneIndex === 1 || sceneIndex === 6) {
    for (let i = 0; i < 38; i++) {
      const x = ((i*73+13)%100)/100*width, y = ((i*37+7)%100)/100*height;
      if (x > width*.23 && x < width*.77 && y > height*.24 && y < height*.76) continue;
      ctx.save(); ctx.translate(x,y); ctx.rotate(i*.7);
      ctx.globalAlpha = .65; ctx.fillStyle = palette[i%palette.length];
      if (i%2) heartShape(7); else starShape(0,0,6);
      ctx.restore();
    }
  }
  ctx.globalAlpha = 1;
}
function drawFrame(delta, time) {
  if (!width || !height) return;
  const step = delta / 16.67;
  ctx.clearRect(0, 0, width, height);
  stars.forEach((star) => {
    const opacity = reduced ? .65 : .48 + .30*Math.sin(time*.0013 + star.phase);
    const x = star.x + pointer.x*5, y = star.y + pointer.y*4;
    ctx.fillStyle = "rgba(255, 222, 186, " + opacity + ")";
    if (star.glint) starShape(x, y, star.r*3);
    else { ctx.beginPath(); ctx.arc(x, y, star.r, 0, Math.PI*2); ctx.fill(); }
  });
  if (reduced) { drawStaticBursts(); return; }
  if ([0, 1, 6].includes(sceneIndex)) {
    launchDelay -= delta;
    if (launchDelay <= 0) {
      launchRocket();
      launchDelay = sceneIndex === 0 ? random(1400, 2400) : random(480, 850);
    }
  }
  shootDelay -= delta;
  if (shootDelay <= 0) {
    shooting.push({ x: random(width*.2, width), y: random(0, height*.35), life: 1 });
    shootDelay = random(3500, 6500);
  }
  shooting = shooting.filter((s) => {
    s.x -= 9*step; s.y += 4*step; s.life -= .026*step;
    const gradient = ctx.createLinearGradient(s.x, s.y, s.x+65, s.y-29);
    gradient.addColorStop(0, "rgba(255,236,201," + s.life + ")"); gradient.addColorStop(1, "transparent");
    ctx.strokeStyle = gradient; ctx.lineWidth = 2;
    ctx.beginPath(); ctx.moveTo(s.x, s.y); ctx.lineTo(s.x+65, s.y-29); ctx.stroke();
    return s.life > 0;
  });
  rockets = rockets.filter((r) => {
    r.y -= r.speed*step;
    ctx.strokeStyle = r.color; ctx.lineWidth = 2;
    ctx.beginPath(); ctx.moveTo(r.x, r.y); ctx.lineTo(r.x, r.y+18); ctx.stroke();
    if (r.y <= r.target) { fireBurst(r.x, r.y); return false; }
    return true;
  });
  glows = glows.filter((g) => {
    g.life -= .035*step;
    if (g.life <= 0) return false;
    const radius = 10 + (1-g.life)*42;
    const gradient = ctx.createRadialGradient(g.x, g.y, 0, g.x, g.y, radius);
    gradient.addColorStop(0, g.color); gradient.addColorStop(1, "transparent");
    ctx.globalAlpha = g.life*.4; ctx.fillStyle = gradient;
    ctx.beginPath(); ctx.arc(g.x, g.y, radius, 0, Math.PI*2); ctx.fill();
    ctx.globalAlpha = 1;
    return true;
  });
  particles = particles.filter((p) => {
    p.trail.push([p.x, p.y]);
    if (p.trail.length > 6) p.trail.shift();
    p.x += p.vx*step; p.y += p.vy*step;
    p.vx *= Math.pow(.985, step); p.vy = p.vy*Math.pow(.985, step)+.035*step;
    p.life -= p.decay*step;
    if (p.life <= 0) return false;
    const flicker = p.glitter ? .72 + .28*Math.sin(time*.018 + p.phase) : 1;
    ctx.globalAlpha = p.life*flicker; ctx.strokeStyle = p.color; ctx.lineWidth = 1.45;
    ctx.lineCap = "round";
    ctx.beginPath(); ctx.moveTo(p.trail[0][0], p.trail[0][1]);
    p.trail.forEach((point) => ctx.lineTo(point[0], point[1]));
    ctx.lineTo(p.x, p.y); ctx.stroke();
    ctx.fillStyle = "#fff0d2"; ctx.beginPath(); ctx.arc(p.x,p.y,.85,0,Math.PI*2); ctx.fill();
    if (p.glitter && p.life < .7 && flicker > .9) {
      ctx.fillStyle = p.color;
      starShape(p.x, p.y, 2.1*p.life + .7);
    }
    return true;
  });
  ctx.globalAlpha = 1;
  confetti = confetti.filter((p) => {
    p.x += (p.vx + Math.sin(time*.002+p.angle)*.35)*step;
    p.y += p.vy*step; p.vy = Math.min(3.1, p.vy+.04*step);
    p.angle += .025*step;
    if (p.life <= 1) p.life -= .007*step;
    if (p.y > height+20 && p.life > 1 && (sceneIndex === 1 || sceneIndex === 6)) {
      p.y = -20; p.x = random(0,width);
    } else if (p.y > height+20 || p.life <= 0 || (p.life > 1 && sceneIndex !== 1 && sceneIndex !== 6)) return false;
    ctx.save(); ctx.translate(p.x,p.y); ctx.rotate(p.angle); ctx.fillStyle = p.color; ctx.globalAlpha = Math.min(.85,p.life);
    if (p.heart) heartShape(p.size); else starShape(0,0,p.size*.8);
    ctx.restore(); return true;
  });
}
function frame(time) {
  if (!document.hidden && !reduced) {
    const delta = lastTime ? Math.min(35, time-lastTime) : 16.67;
    clock += delta;
    pointer.x += (targetPointer.x-pointer.x)*.045;
    pointer.y += (targetPointer.y-pointer.y)*.045;
    $(".moon-wrap").style.transform = "translate(" + pointer.x*9 + "px," + pointer.y*7 + "px)";
    drawFrame(delta, clock);
  }
  lastTime = time;
  requestAnimationFrame(frame);
}
document.addEventListener("pointermove", (event) => {
  if (reduced || event.pointerType === "touch") return;
  targetPointer.x = (event.clientX/width-.5)*2;
  targetPointer.y = (event.clientY/height-.5)*2;
}, { passive: true });
document.addEventListener("pointerdown", (event) => {
  if (sceneIndex !== 0 || event.target.closest("button, dialog, .intro-card, .topbar")) return;
  if (reduced) {
    staticTap = { x: event.clientX, y: event.clientY };
    drawFrame(0, 0);
    clearTimeout(staticTapTimer);
    staticTapTimer = setTimeout(() => { staticTap = null; drawFrame(0, 0); }, 1400);
    return;
  }
  fireBurst(event.clientX, event.clientY);
});
window.addEventListener("resize", resize);
document.addEventListener("visibilitychange", () => { lastTime = 0; });
function floatingHearts() {
  for (let i = 0; i < 12; i++) {
    const heart = document.createElement("span");
    heart.className = "float-heart";
    heart.textContent = i % 3 ? "♡" : "♥";
    heart.style.left = random(2, 98) + "%"; heart.style.bottom = "-25px";
    heart.style.fontSize = random(10, 21) + "px";
    heart.style.setProperty("--duration", random(18, 32) + "s");
    heart.style.setProperty("--delay", random(-30, 0) + "s");
    $(".world").append(heart);
  }
}

/* เริ่มต้น */
document.querySelectorAll("[data-year]").forEach((el) => { el.textContent = CONFIG.year; });
document.title = "Midnight Gift · Happy New Year " + CONFIG.year;
$("#story-year").textContent = CONFIG.year - 1;
$("#couple-names").textContent = CONFIG.sender + " ♡ " + CONFIG.recipient;
$("#intro-reader").textContent = CONFIG.intro(CONFIG.year);
for (let i = 0; i < scenes.length; i++) $("#journey-dots").append(document.createElement("span"));
renderGallery();
resetBook();
resetLetter();
resetCoupons();
resize();
applyMotion();
floatingHearts();
updateJourney();
typeIntro();
if (!reduced) {
  fireBurst(width*.17, height*.3);
  fireBurst(width*.84, height*.43);
  launchRocket();
}
requestAnimationFrame(frame);
