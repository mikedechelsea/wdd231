import { places } from "../data/places.mjs";

const gallery = document.querySelector("#places");
const credits = document.querySelector("#photo-credits");
const dialog = document.querySelector("#place-dialog");
const visitMessage = document.querySelector("#visit-message");

const visitKey = "chamber-discover-last-visit";
const millisecondsPerDay = 1000 * 60 * 60 * 24;

function createElement(tag, text, className) {
  const element = document.createElement(tag);
  if (text) element.textContent = text;
  if (className) element.className = className;
  return element;
}

function createLink(text, href) {
  const link = createElement("a", text);
  link.href = href;
  link.target = "_blank";
  link.rel = "noopener";
  return link;
}

function createCard(place, index) {
  const card = createElement("article", "", "place");

  const image = document.createElement("img");
  image.setAttribute("src", `images/places/${place.image}`);
  image.setAttribute("alt", place.alt);
  image.setAttribute("width", "300");
  image.setAttribute("height", "200");
  // The first photos are visible right away; the rest load as the visitor scrolls.
  image.setAttribute("loading", index < 2 ? "eager" : "lazy");

  const figure = createElement("figure");
  figure.append(image);

  const button = createElement("button", "Learn More");
  button.type = "button";
  button.setAttribute("aria-label", `Learn More about ${place.name}`);
  button.setAttribute("aria-haspopup", "dialog");
  button.addEventListener("click", () => showDetails(place));

  card.append(
    createElement("h2", place.name),
    figure,
    createElement("address", place.address),
    createElement("p", place.description),
    button
  );
  return card;
}

function showDetails(place) {
  dialog.querySelector("h2").textContent = place.name;
  dialog.querySelector("#place-more").textContent = place.more;
  dialog.showModal();
}

function createCredit(place) {
  const item = createElement("li");
  item.append(
    createLink(`${place.name} photo`, place.credit.source),
    ` by ${place.credit.author}, ${place.credit.license}, resized`
  );
  return item;
}

// Work out which message matches the time since the last visit.
function getVisitMessage(lastVisit, now) {
  if (!lastVisit) {
    return "Welcome! Let us know if you have any questions.";
  }
  const days = Math.floor((now - lastVisit) / millisecondsPerDay);
  if (days < 1) {
    return "Back so soon! Awesome!";
  }
  return `You last visited ${days} ${days === 1 ? "day" : "days"} ago.`;
}

function showVisitMessage() {
  const now = Date.now();
  let lastVisit = 0;

  // Storage can be unavailable (for example in private windows), so guard it.
  try {
    lastVisit = Number(localStorage.getItem(visitKey));
    localStorage.setItem(visitKey, String(now));
  } catch (error) {
    console.warn("The visit date could not be saved.", error);
  }

  visitMessage.querySelector("p").textContent = getVisitMessage(lastVisit, now);
  visitMessage.hidden = false;
}

visitMessage.querySelector("button").addEventListener("click", () => {
  visitMessage.hidden = true;
});

dialog.querySelector("button").addEventListener("click", () => dialog.close());

// The content fills the dialog, so a click on the dialog itself landed on the backdrop.
dialog.addEventListener("click", (event) => {
  if (event.target === dialog) {
    dialog.close();
  }
});

gallery.append(...places.map(createCard));
credits.append(...places.map(createCredit));
showVisitMessage();
