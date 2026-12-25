const textInput = document.getElementById("text-input");
const wordCountEl = document.getElementById("word-count");
const charWithSpacesEl = document.getElementById("char-with-spaces");
const charWithoutSpacesEl = document.getElementById("char-without-spaces");
const sentenceCountEl = document.getElementById("sentence-count");
const readingTimeEl = document.getElementById("reading-time");
const clearBtn = document.getElementById("clear-btn");

const WORDS_PER_MINUTE = 200;

function countWords(text) {
  const trimmed = text.trim();
  if (!trimmed) return 0;
  return trimmed.split(/\s+/).length;
}

function countSentences(text) {
  const trimmed = text.trim();
  if (!trimmed) return 0;
  const matches = trimmed.match(/[^.!?]+[.!?]+(\s|$)|[^.!?]+$/g);
  return matches ? matches.filter((s) => s.trim().length > 0).length : 0;
}

function formatReadingTime(wordCount) {
  if (wordCount === 0) return "0 min";
  const minutes = Math.ceil(wordCount / WORDS_PER_MINUTE);
  return `${minutes} min`;
}

function updateStats() {
  const text = textInput.value;

  const words = countWords(text);
  const charsWithSpaces = text.length;
  const charsWithoutSpaces = text.replace(/\s/g, "").length;
  const sentences = countSentences(text);

  wordCountEl.textContent = words.toLocaleString();
  charWithSpacesEl.textContent = charsWithSpaces.toLocaleString();
  charWithoutSpacesEl.textContent = charsWithoutSpaces.toLocaleString();
  sentenceCountEl.textContent = sentences.toLocaleString();
  readingTimeEl.textContent = formatReadingTime(words);

  clearBtn.disabled = text.length === 0;
}

textInput.addEventListener("input", updateStats);

clearBtn.addEventListener("click", () => {
  textInput.value = "";
  updateStats();
  textInput.focus();
});

updateStats();
