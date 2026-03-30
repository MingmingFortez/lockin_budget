const explainBtn = document.getElementById("explainBtn");
const codeInput = document.getElementById("codeInput");
const levelSelect = document.getElementById("levelSelect");
const output = document.getElementById("output");

explainBtn.addEventListener("click", async () => {
  const code = codeInput.value;
  const level = levelSelect.value;

  output.textContent = "Loading...";

  try {
    const response = await fetch("/explain", {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({ code, level })
    });

    const data = await response.json();

    if (data.error) {
      output.textContent = data.error;
      return;
    }

    output.textContent = data.explanation;
  } catch (error) {
    output.textContent = "Failed to get explanation.";
  }
});

const toggle = document.getElementById("themeToggle");
const toggleIcon = toggle.querySelector(".toggle-icon");
const toggleText = toggle.querySelector(".toggle-text");

function updateThemeUI() {
  const isDark = document.body.classList.contains("dark");

  if (isDark) {
    toggleIcon.textContent = "☀️";
    toggleText.textContent = "Lights On";
  } else {
    toggleIcon.textContent = "🌙";
    toggleText.textContent = "Lights Off";
  }
}

if (localStorage.getItem("theme") === "dark") {
  document.body.classList.add("dark");
}

updateThemeUI();

toggle.addEventListener("click", () => {
  document.body.classList.toggle("dark");

  const isDark = document.body.classList.contains("dark");
  localStorage.setItem("theme", isDark ? "dark" : "light");

  updateThemeUI();
});