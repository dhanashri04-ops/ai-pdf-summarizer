// Change this if your backend runs on a different URL/port
const API_URL = "http://localhost:8000/summarize";

const dropZone = document.getElementById("drop-zone");
const fileInput = document.getElementById("file-input");
const fileInfo = document.getElementById("file-info");
const fileNameEl = document.getElementById("file-name");
const summarizeBtn = document.getElementById("summarize-btn");
const loadingEl = document.getElementById("loading");
const errorEl = document.getElementById("error");
const resultEl = document.getElementById("result");
const summaryTextEl = document.getElementById("summary-text");
const metaTextEl = document.getElementById("meta-text");

let selectedFile = null;

// --- File selection handlers ---

dropZone.addEventListener("click", () => fileInput.click());

dropZone.addEventListener("dragover", (e) => {
  e.preventDefault();
  dropZone.classList.add("drag-over");
});

dropZone.addEventListener("dragleave", () => {
  dropZone.classList.remove("drag-over");
});

dropZone.addEventListener("drop", (e) => {
  e.preventDefault();
  dropZone.classList.remove("drag-over");
  const file = e.dataTransfer.files[0];
  if (file) handleFileSelect(file);
});

fileInput.addEventListener("change", (e) => {
  const file = e.target.files[0];
  if (file) handleFileSelect(file);
});

function handleFileSelect(file) {
  if (file.type !== "application/pdf") {
    showError("Please select a PDF file.");
    return;
  }
  selectedFile = file;
  fileNameEl.textContent = file.name;
  fileInfo.classList.remove("hidden");
  hideError();
  resultEl.classList.add("hidden");
}

// --- Summarize action ---

summarizeBtn.addEventListener("click", async () => {
  if (!selectedFile) return;

  hideError();
  resultEl.classList.add("hidden");
  loadingEl.classList.remove("hidden");
  summarizeBtn.disabled = true;

  const formData = new FormData();
  formData.append("file", selectedFile);

  try {
    const response = await fetch(API_URL, {
      method: "POST",
      body: formData,
    });

    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.detail || "Something went wrong.");
    }

    summaryTextEl.textContent = data.summary;
    metaTextEl.textContent = `Extracted ${data.character_count.toLocaleString()} characters from "${data.filename}"`;
    resultEl.classList.remove("hidden");
  } catch (err) {
    showError(err.message || "Failed to summarize PDF. Is the backend running?");
  } finally {
    loadingEl.classList.add("hidden");
    summarizeBtn.disabled = false;
  }
});

function showError(message) {
  errorEl.textContent = message;
  errorEl.classList.remove("hidden");
}

function hideError() {
  errorEl.classList.add("hidden");
  errorEl.textContent = "";
}
