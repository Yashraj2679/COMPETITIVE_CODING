const dropZone = document.getElementById("dropZone");
const fileInput = document.getElementById("fileInput");
const analyzeBtn = document.getElementById("analyzeBtn");

let files = [];

// Click to open file picker
dropZone.addEventListener("click", () => fileInput.click());

// File select
fileInput.addEventListener("change", (e) => {
  handleFiles(e.target.files);
});

// Drag over
dropZone.addEventListener("dragover", (e) => {
  e.preventDefault();
  dropZone.classList.add("dragover");
});

// Drag leave
dropZone.addEventListener("dragleave", () => {
  dropZone.classList.remove("dragover");
});

// Drop files
dropZone.addEventListener("drop", (e) => {
  e.preventDefault();
  dropZone.classList.remove("dragover");
  handleFiles(e.dataTransfer.files);
});


function handleFiles(selectedFiles) {
  files = Array.from(selectedFiles);

  analyzeBtn.textContent = `Analyze ${files.length} file${files.length !== 1 ? 's' : ''}`;
  
  if (files.length >= 2) {
    analyzeBtn.disabled = false;
  } else {
    analyzeBtn.disabled = true;
  }
}

// Button click
analyzeBtn.addEventListener("click", () => {
  alert("Processing files using Optimal Merge + Huffman...");
});