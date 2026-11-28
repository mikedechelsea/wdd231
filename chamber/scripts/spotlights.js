// Randomly feature gold and silver members from the directory data
const membersUrl = "data/members.json";
const container = document.querySelector("#spotlights");
const levelNames = { 2: "Silver", 3: "Gold" };
const spotlightCount = 3;

async function getSpotlights() {
  try {
    const response = await fetch(membersUrl);
    if (!response.ok) {
      throw new Error(`Request failed with status ${response.status}`);
    }
    const data = await response.json();
    const eligible = data.members.filter((member) => member.membershipLevel in levelNames);
    container.replaceChildren(...shuffle(eligible).slice(0, spotlightCount).map(createCard));
  } catch (error) {
    console.error(error);
    container.replaceChildren(createElement("p", "Member spotlights are unavailable right now."));
  }
}

// Fisher-Yates shuffle gives every member the same chance of being picked.
function shuffle(list) {
  const copy = [...list];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

function createElement(tag, text, className) {
  const element = document.createElement(tag);
  if (text) element.textContent = text;
  if (className) element.className = className;
  return element;
}

function createDetail(label, content, href) {
  const item = createElement("li");
  const value = createElement(href ? "a" : "span", content);
  if (href) value.href = href;
  item.append(createElement("strong", `${label}: `), value);
  return item;
}

function createCard(member) {
  const card = createElement("article", "", `panel member level-${member.membershipLevel}`);

  const heading = createElement("div", "", "member-header");
  heading.append(
    createElement("h3", member.name),
    createElement("p", `${levelNames[member.membershipLevel]} Member`, "tagline")
  );

  const logo = document.createElement("img");
  logo.setAttribute("src", `images/${member.image}`);
  logo.setAttribute("alt", `${member.name} logo`);
  logo.setAttribute("width", "90");
  logo.setAttribute("height", "90");
  logo.setAttribute("loading", "lazy");

  const website = createDetail("URL", member.website.replace("https://www.", ""), member.website);

  const details = createElement("ul", "", "details");
  details.append(
    createDetail("PHONE", member.phone, `tel:${member.phone.replaceAll(" ", "")}`),
    createDetail("ADDRESS", member.address),
    website
  );

  const body = createElement("div", "", "member-body");
  body.append(logo, details);
  card.append(heading, body);
  return card;
}

getSpotlights();
