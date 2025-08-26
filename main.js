const apiKey = "8440089f35f940d91fbb2ed89f48e1f5"; // API key
const appLang = "uz";

const searchBtn = document.getElementById("searchBtn");
const cityInput = document.getElementById("cityInput");

searchBtn.addEventListener("click", onSearch);
cityInput.addEventListener("keydown", (e) => {
  if (e.key === "Enter") onSearch();
});