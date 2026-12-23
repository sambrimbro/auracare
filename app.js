const button = document.getElementById("check-in-btn");
const statusText = document.getElementById("status");

let count = 0;

button.addEventListener("click", () => {
  count += 1;
  const time = new Date().toLocaleTimeString();
  statusText.textContent = `Check-ins: ${count} (last at ${time})`;
});
