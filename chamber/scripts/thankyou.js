// Show the required fields that were sent in the URL by the join form
const formData = new URLSearchParams(window.location.search);
const results = document.querySelector("#results");

const fields = [
  ["firstname", "First Name"],
  ["lastname", "Last Name"],
  ["email", "Email"],
  ["phone", "Mobile Phone"],
  ["organization", "Business or Organization"],
  ["timestamp", "Submitted On"]
];

function formatValue(name, value) {
  if (!value) return "Not provided";
  if (name !== "timestamp") return value;

  const date = new Date(value);
  return Number.isNaN(date.getTime())
    ? value
    : date.toLocaleString("en-GB", { dateStyle: "long", timeStyle: "short" });
}

fields.forEach(([name, label]) => {
  const term = document.createElement("dt");
  const detail = document.createElement("dd");
  term.textContent = label;
  // textContent keeps anything typed into the form from being run as HTML
  detail.textContent = formatValue(name, formData.get(name));
  results.append(term, detail);
});
