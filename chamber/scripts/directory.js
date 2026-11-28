const membersUrl = "data/members.json";
const membersContainer = document.querySelector("#members");
const statusMessage = document.querySelector("#directory-status");
const gridButton = document.querySelector("#grid-button");
const listButton = document.querySelector("#list-button");

async function getMembers() {
  try {
    const response = await fetch(membersUrl);
    if (!response.ok) {
      throw new Error(`Request failed with status ${response.status}`);
    }
    const data = await response.json();
    displayMembers(data.members);
    statusMessage.textContent = "";
  } catch (error) {
    console.error(error);
    statusMessage.textContent = "Sorry, the member directory could not be loaded.";
  }
}

function createElement(tag, text, className) {
  const element = document.createElement(tag);
  if (text) element.textContent = text;
  if (className) element.className = className;
  return element;
}

function createDetail(label, text, href) {
  const item = createElement("li");
  const link = createElement("a", text);
  link.href = href;
  item.append(createElement("strong", `${label}: `), link);
  return item;
}

const displayMembers = (members) => {
  members.forEach((member, index) => {
    // The level class gives Silver and Gold members a colored top border.
    const card = createElement("section", "", `member level-${member.membershipLevel}`);

    const heading = createElement("div", "", "member-header");
    heading.append(createElement("h2", member.name), createElement("p", member.tagline, "tagline"));

    const logo = document.createElement("img");
    logo.setAttribute("src", `images/${member.image}`);
    logo.setAttribute("alt", `${member.name} logo`);
    logo.setAttribute("width", "90");
    logo.setAttribute("height", "90");
    // Images near the top load right away; the rest wait until needed.
    logo.setAttribute("loading", index < 3 ? "eager" : "lazy");

    const shortUrl = member.website.replace("https://www.", "");
    const website = createDetail("URL", shortUrl, member.website);
    website.querySelector("a").target = "_blank";
    website.querySelector("a").rel = "noopener";

    const details = createElement("ul", "", "details");
    details.append(
      createDetail("EMAIL", member.email, `mailto:${member.email}`),
      createDetail("PHONE", member.phone, `tel:${member.phone.replaceAll(" ", "")}`),
      website
    );

    const body = createElement("div", "", "member-body");
    body.append(logo, details);

    card.append(heading, body);
    membersContainer.appendChild(card);
  });
};

function setView(view) {
  const isGrid = view === "grid";
  membersContainer.classList.toggle("grid", isGrid);
  membersContainer.classList.toggle("list", !isGrid);
  gridButton.classList.toggle("active", isGrid);
  listButton.classList.toggle("active", !isGrid);
  gridButton.setAttribute("aria-pressed", String(isGrid));
  listButton.setAttribute("aria-pressed", String(!isGrid));
}

gridButton.addEventListener("click", () => setView("grid"));
listButton.addEventListener("click", () => setView("list"));

getMembers();
