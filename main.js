const yearNode = document.getElementById("year");
if (yearNode) {
  yearNode.textContent = String(new Date().getFullYear());
}

const downloadLink = document.getElementById("download-link");
if (downloadLink) {
  downloadLink.addEventListener("click", () => {
    // future analytics hook
  });
}
