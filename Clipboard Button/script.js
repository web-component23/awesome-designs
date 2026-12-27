const card = document.getElementById("snippetCard");
const copyBtn = document.getElementById("copyBtn");
const copyLabel = document.getElementById("copyLabel");
const targetText = document.getElementById("targetText");

let resetTimer = null;

async function writeToClipboard(text) {
  if (navigator.clipboard && window.isSecureContext) {
    await navigator.clipboard.writeText(text);
    return;
  }

  // Fallback for local file:// testing
  const helper = document.createElement("textarea");
  helper.value = text;
  helper.setAttribute("readonly", "");
  helper.style.position = "fixed";
  helper.style.left = "-9999px";
  document.body.appendChild(helper);
  helper.select();

  const ok = document.execCommand("copy");
  document.body.removeChild(helper);

  if (!ok) {
    throw new Error("Fallback copy failed");
  }
}

function setFeedbackState(state, labelText) {
  card.classList.remove("is-copied", "is-error");
  if (state) {
    card.classList.add(state);
  }
  copyLabel.textContent = labelText;
}

// Keep the command single-line and strip pasted HTML formatting
targetText.addEventListener("keydown", (event) => {
  if (event.key === "Enter") {
    event.preventDefault();
    targetText.blur();
  }
});

targetText.addEventListener("paste", (event) => {
  event.preventDefault();
  const plainText = (event.clipboardData || window.clipboardData)
    .getData("text/plain")
    .replace(/\r?\n/g, " ");
  document.execCommand("insertText", false, plainText);
});

copyBtn.addEventListener("click", async () => {
  const textToCopy = targetText.innerText.trim();
  clearTimeout(resetTimer);

  if (!textToCopy) {
    setFeedbackState("is-error", "Empty");
    resetTimer = setTimeout(() => {
      setFeedbackState(null, "Copy");
    }, 1500);
    return;
  }

  try {
    await writeToClipboard(textToCopy);
    setFeedbackState("is-copied", "Copied");
  } catch {
    setFeedbackState("is-error", "Retry");
  }

  resetTimer = setTimeout(() => {
    setFeedbackState(null, "Copy");
  }, 1800);
});
