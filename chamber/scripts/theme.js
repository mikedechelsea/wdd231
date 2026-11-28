const themeButton = document.querySelector("#theme-button");

function setTheme(dark) {
  document.documentElement.classList.toggle("dark", dark);
  themeButton.setAttribute("aria-pressed", String(dark));
}

// Storage can be unavailable (for example in private windows), so guard it.
try {
  setTheme(localStorage.getItem("chamber-theme") === "dark");
} catch (error) {
  console.warn("Theme preference could not be read.", error);
}

themeButton.addEventListener("click", () => {
  const dark = !document.documentElement.classList.contains("dark");
  setTheme(dark);
  try {
    localStorage.setItem("chamber-theme", dark ? "dark" : "light");
  } catch (error) {
    console.warn("Theme preference could not be saved.", error);
  }
});
