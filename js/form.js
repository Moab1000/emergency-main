const webform = document.querySelector("#webform");
const summary = document.querySelector("#form-summary .placeholder");

if (webform && summary) {
  webform.addEventListener("submit", (event) => {
    event.preventDefault();

    const data = new FormData(webform);
    const name = data.get("name") || "Ukendt navn";
    const location = data.get("location") || "Ukendt placering";
    const food = data.get("food") || "Ikke valgt";
    const type = data.get("type") || "Ikke valgt";
    const extras = data.getAll("extras");
    const message = data.get("message") || "Ingen ekstra besked";
    const extrasText = extras.length ? extras.join(", ") : "Ingen ekstra valg";

    summary.textContent = `Navn: ${name}
Placering: ${location}
Valgt mad: ${food}
Type: ${type}
Ekstra valg: ${extrasText}
Besked: ${message}`;
  });
}
