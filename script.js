const $ = (s) => document.querySelector(s);
const $$ = (s) => [...document.querySelectorAll(s)];
const R = document.documentElement;
const themeBtn = $("#th");

// ---------- Theme toggle (remembers your choice) ----------
const syncIcon = () =>
  (themeBtn.textContent = R.dataset.theme === "dark" ? "☾" : "☀");
try {
  const saved = localStorage.getItem("ta-theme");
  if (saved) R.dataset.theme = saved;
} catch (e) {}
syncIcon();

themeBtn.onclick = () => {
  const next = R.dataset.theme === "dark" ? "light" : "dark";
  R.dataset.theme = next;
  try {
    localStorage.setItem("ta-theme", next);
  } catch (e) {}
  syncIcon();
};

// ---------- Footer year ----------
$("#y").textContent = new Date().getFullYear();

// ---------- Ticker: duplicate content so the loop is seamless ----------
const ticker = $(".mq div");
ticker.innerHTML += ticker.innerHTML;

// ---------- Reveal on scroll + process line fill ----------
const io = new IntersectionObserver(
  (entries) =>
    entries.forEach((x) => {
      if (x.isIntersecting) {
        x.target.classList.add("v");
        io.unobserve(x.target);
      }
    }),
  { threshold: 0.15 }
);
$$(".rv, .st").forEach((el) => io.observe(el));

// ---------- Service cards: glow follows the cursor ----------
$$(".sv").forEach((card) => {
  card.onmousemove = (e) => {
    const r = card.getBoundingClientRect();
    card.style.setProperty("--mx", e.clientX - r.left + "px");
    card.style.setProperty("--my", e.clientY - r.top + "px");
  };
});

// ---------- Hero terminal typing effect ----------
const lines = [
  ["$ ta init ", "your-project"],
  ["✓ ", "scope defined"],
  ["✓ ", "design approved"],
  ["✓ ", "shipped to production"],
];
const term = $("#term");
const wait = (ms) => new Promise((r) => setTimeout(r, ms));

(async () => {
  for (;;) {
    term.innerHTML = "";
    for (const [prefix, text] of lines) {
      const row = document.createElement("div");
      const mark = document.createElement("b");
      mark.textContent = prefix;
      row.append(mark);
      term.append(row);
      for (const ch of text) {
        row.append(ch);
        await wait(45);
      }
      await wait(450);
    }
    await wait(3200);
  }
})();

// ---------- Contact form (opens the visitor's email app) ----------
$("#f").onsubmit = (e) => {
  e.preventDefault();
  const subject = encodeURIComponent("Project inquiry from " + $("#n").value);
  const body = encodeURIComponent(
    $("#m").value +
      "\n\nType: " +
      $("#t").value +
      "\nFrom: " +
      $("#n").value +
      " (" +
      $("#e").value +
      ")"
  );
  location.href =
    "mailto:YOUR-EMAIL@example.com?subject=" + subject + "&body=" + body;
  $("#fn").textContent = "Opening your email app…";
};
