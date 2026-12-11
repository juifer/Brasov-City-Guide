document.getElementById("today").innerText = new Date().toDateString();
const burger = document.getElementById("burger");
const nav = document.getElementById("nav");
let menuOpen = false;
burger.addEventListener("click", function () {
  if (menuOpen) { nav.classList.remove("open"); menuOpen = false; }
  else { nav.classList.add("open"); menuOpen = true; }
});
function showDetails(i) {
  const details = document.getElementById("detail" + i);
  const button = document.getElementById("detailBtn" + i);
  if (button.innerText === "View details") {
    details.setAttribute("class", "details"); button.innerText = "Hide details";
  } else { details.setAttribute("class", "details closed"); button.innerText = "View details"; }
}
let count = 0;
function toggleFavourite(i) {
  const button = document.getElementById("save" + i);
  if (button.innerText === "Add to favourites") {
    button.innerText = "Remove from favourites"; count++;
  } else { button.innerText = "Add to favourites"; count--; }
  document.getElementById("total").innerText = count;
}
function filterCard(i, name, type) {
  const card = document.getElementById("card" + i);
  const search = document.getElementById("search");
  const category = document.getElementById("category");
  if ((search.value === "All" || search.value === name) && (category.value === "All" || category.value === type)) {
    card.setAttribute("class", "card"); return 1;
  } else { card.setAttribute("class", "card closed"); return 0; }
}
function filterAttractions() {
  let results = 0;
  results = results + filterCard(1, "Black Church", "Landmark");
  results = results + filterCard(2, "Council Square", "Culture");
  results = results + filterCard(3, "Catherine’s Gate", "Landmark");
  results = results + filterCard(4, "White Tower", "History");
  results = results + filterCard(5, "Black Tower", "History");
  results = results + filterCard(6, "Mount Tâmpa", "Nature");
  results = results + filterCard(7, "First Romanian School", "Museum");
  results = results + filterCard(8, "Weavers’ Bastion", "Museum");
  results = results + filterCard(9, "Solomon’s Rocks", "Nature");
  document.getElementById("results").innerText = results + " attractions found";
}
// Week 4 Steps 13–15: array, next/previous, timer.
let imageAr = ["media/images/place1.jpg","media/images/place2.jpg","media/images/place3.jpg","media/images/place4.jpg","media/images/place5.jpg","media/images/place6.jpg","media/images/place7.jpg","media/images/place8.jpg","media/images/place9.jpg"];
let names = ["Black Church","Council Square","Catherine’s Gate","White Tower","Black Tower","Mount Tâmpa","First Romanian School","Weavers’ Bastion","Solomon’s Rocks"];
let currentIndex = 0;
const myImages = document.getElementById("myImages");
const caption = document.getElementById("caption");
function showImage() {
  myImages.setAttribute("src", imageAr[currentIndex]);
  myImages.setAttribute("alt", "Photograph of " + names[currentIndex]);
  caption.innerText = "Photo " + (currentIndex + 1) + " of " + imageAr.length + " — " + names[currentIndex];
}
function chgImage() { currentIndex++; if (currentIndex >= imageAr.length) { currentIndex = 0; } showImage(); }
function prevImage() { currentIndex--; if (currentIndex < 0) { currentIndex = imageAr.length - 1; } showImage(); }
if (myImages) {
  document.getElementById("nextBtn").addEventListener("click", chgImage);
  document.getElementById("prevBtn").addEventListener("click", prevImage);
  setInterval(chgImage, 2000);
  document.querySelector(".green").addEventListener("click", function () { document.body.setAttribute("class", "greenBack"); });
  document.querySelector(".blue").addEventListener("click", function () { document.body.setAttribute("class", "blueBack"); });
  document.querySelector(".reset").addEventListener("click", function () { document.body.removeAttribute("class"); });
}
// Week 4 Steps 17–18: live temperature, adapted coordinates.
const tempText = document.getElementById("temp");
const updatedText = document.getElementById("updated");
const url = "https://api.open-meteo.com/v1/forecast" + "?latitude=45.65&longitude=25.61&current=temperature_2m";
async function getTemperature() {
  tempText.innerText = "Loading...";
  updatedText.innerText = "";
  document.getElementById("weatherMsg").innerText = "";
  try {
    const response = await fetch(url);
    const data = await response.json();
    const temperature = data.current.temperature_2m;
    tempText.innerText = temperature + " °C";
    if (temperature < 10) { document.getElementById("weatherMsg").innerText = "It's cold today. Take a coat!"; }
    else { document.getElementById("weatherMsg").innerText = "Enjoy exploring Brașov!"; }
    updatedText.innerText = "Updated at " + new Date().toLocaleTimeString();
  } catch (error) { tempText.innerText = "No connection. Try again."; updatedText.innerText = ""; document.getElementById("weatherMsg").innerText = ""; }
}
if (tempText) { getTemperature(); document.getElementById("refreshBtn").addEventListener("click", getTemperature); setInterval(getTemperature, 600000); }
