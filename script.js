// ==========================
// PAGE NAVIGATION
// ==========================

function showPage(pageNumber) {
  const pages = document.querySelectorAll(".page");
  const targetPage = document.getElementById(`page${pageNumber}`);

  if (!targetPage) {
    console.error(`Unable to show page ${pageNumber}: page not found.`);
    return;
  }

  pages.forEach((page) => {
    page.classList.remove("active");
  });

  targetPage.classList.add("active");

  window.scrollTo({
    top: 0,
    behavior: "smooth",
  });
}

// ==========================
// QUESTIONS PAGE
// ==========================

function selectAnswer(questionNumber) {
  const nav = document.getElementById(`nav${questionNumber}`);

  nav.style.display = "block";

  let oldMsg = document.querySelector(`#q${questionNumber} .selected-msg`);

  if (oldMsg) {
    oldMsg.remove();
  }

  const msg = document.createElement("p");

  msg.className = "selected-msg";

  const messages = [
    "Interesting choice 👀",
    "Noted.",
    "A bold decision.",
    "That says a lot about you 😄",
    "We'll pretend that matters.",
  ];

  msg.innerText = messages[Math.floor(Math.random() * messages.length)];

  document.getElementById(`q${questionNumber}`).appendChild(msg);
}

function nextQuestion(current, next) {
  document.getElementById(`q${current}`).classList.add("hidden");

  document.getElementById(`q${next}`).classList.remove("hidden");
}

function prevQuestion(current, prev) {
  document.getElementById(`q${current}`).classList.add("hidden");

  document.getElementById(`q${prev}`).classList.remove("hidden");
}

// ==========================
// HINT SYSTEM
// ==========================

let hintCount = 0;

function showHint() {
  const hint = document.getElementById("hintText");

  hintCount++;

  if (hintCount === 1) {
    hint.innerText = "Hint #1: Maybe you've already seen it.";
  } else if (hintCount === 2) {
    hint.innerText = "Hint #2: The code was hidden on the previous page.";
  } else if (hintCount === 3) {
    hint.innerText = "Hint #3: Ok Fine! The code is TOGETHERFOREVER.";
  }
}

// ==========================
// CODE CHECK
// ==========================

function checkCode() {
  const code = document.getElementById("codeInput").value.trim().toUpperCase();

  const result = document.getElementById("codeResult");

  if (!result) {
    console.error("Missing #codeResult element.");
    return;
  }

  const validCodes = ["FOREVERTOGETHER", "TOGETHERFOREVER"];

  if (validCodes.includes(code)) {
    result.style.color = "#bbf7d0";

    result.innerText = "✅ Correct!";

    setTimeout(() => {
      showPage(4);
    }, 1000);
  } else {
    result.style.color = "#fecaca";

    result.innerText = "❌ That's not the code.";
  }
}

// ENTER KEY SUPPORT

const input = document.getElementById("codeInput");

if (input) {
  input.addEventListener("keypress", function (e) {
    if (e.key === "Enter") {
      checkCode();
    }
  });
}

// ==========================
// PRANK BUTTON
// ==========================

const fakeNext = document.getElementById("fakeNext");

const prankMessage = document.getElementById("prankMessage");

function moveButton() {
  const area = document.querySelector(".prank-area");

  const maxX = area.clientWidth - fakeNext.offsetWidth;

  const maxY = area.clientHeight - fakeNext.offsetHeight;

  const x = Math.random() * maxX;

  const y = Math.random() * maxY;

  fakeNext.style.left = x + "px";

  fakeNext.style.top = y + "px";

  fakeNext.style.transform = "none";

  const messages = [
    "Wrong button 😏",
    "Nope 😂",
    "Try the other one 👀",
    "Still wrong 🤣",
    "You're very determined.",
    "That one doesn't work.",
  ];

  prankMessage.innerText =
    messages[Math.floor(Math.random() * messages.length)];
}

if (fakeNext) {
  fakeNext.addEventListener("mouseenter", moveButton);

  fakeNext.addEventListener("click", moveButton);
}

// Mobile Support

document.addEventListener("touchstart", function (e) {
  if (e.target && e.target.id === "fakeNext") {
    moveButton();
  }
});

// ==========================
// FUN CONSOLE MESSAGE
// ==========================

console.log("%c👀 Looking for clues?", "font-size:18px;color:#fff;");

console.log(
  "%cThe code isn't here anymore 😉",
  "font-size:14px;color:#ffd166;",
);

function backToClues() {
  showPage(2);

  document
    .querySelectorAll(".question-box")
    .forEach((q) => q.classList.add("hidden"));

  document.getElementById("q2").classList.remove("hidden");
}
