const PRESETS = {
  success: {
    title: "Success",
    message: "Modifications saved successfully",
    duration: 4500,
  },
  waiting: {
    title: "Waiting",
    message: "Updates done successfully.",
    duration: 4500,
  },
  failed: {
    title: "Failed",
    message: "Save failed. Give it another try.",
    duration: 4500,
  },
};

const ICONS = {
  success:
    '<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M3.5 8.5L6.5 11.5L12.5 4.5"/></svg>',
  waiting:
    '<svg viewBox="0 0 16 16" aria-hidden="true"><circle cx="8" cy="8" r="5"/><path d="M8 5v3.2l2.2 1.3"/></svg>',
  failed:
    '<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M4.5 4.5L11.5 11.5M11.5 4.5L4.5 11.5"/></svg>',
  close:
    '<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M4 4L12 12M12 4L4 12"/></svg>',
};

const container = document.getElementById("toast-container");
const activeToasts = new Set();

function renderIcon(name) {
  const template = document.createElement("template");
  template.innerHTML = (ICONS[name] || ICONS.success).trim();
  return template.content.firstElementChild;
}

function showToast(type = "success", overrides = {}) {
  const preset = PRESETS[type] || PRESETS.success;
  const title = overrides.title ?? preset.title;
  const message = overrides.message ?? preset.message;
  const duration = overrides.duration ?? preset.duration;

  const toastKey = `${type}|${title}|${message}`;
  if (activeToasts.has(toastKey)) {
    return null;
  }
  activeToasts.add(toastKey);

  const toast = document.createElement("div");
  toast.className = `toast toast--${type}`;
  toast.setAttribute("role", type === "failed" ? "alert" : "status");

  const iconWrap = document.createElement("span");
  iconWrap.className = "toast__icon";
  iconWrap.appendChild(renderIcon(type));

  const content = document.createElement("div");
  content.className = "toast__content";

  const titleEl = document.createElement("div");
  titleEl.className = "toast__title";
  titleEl.textContent = title;

  const msgEl = document.createElement("div");
  msgEl.className = "toast__message";
  msgEl.textContent = message;

  content.append(titleEl, msgEl);

  const closeBtn = document.createElement("button");
  closeBtn.type = "button";
  closeBtn.className = "toast__close";
  closeBtn.setAttribute("aria-label", "Dismiss notification");
  closeBtn.appendChild(renderIcon("close"));

  toast.append(iconWrap, content, closeBtn);
  container.appendChild(toast);

  let dismissed = false;
  let timerId = null;

  const dismiss = () => {
    if (dismissed) return;
    dismissed = true;
    clearTimeout(timerId);
    activeToasts.delete(toastKey);
    toast.classList.add("is-leaving");

    const cleanup = () => toast.remove();
    toast.addEventListener("animationend", cleanup, { once: true });
    setTimeout(cleanup, 500);
  };

  closeBtn.addEventListener("click", dismiss);

  if (duration > 0) {
    timerId = setTimeout(dismiss, duration);
  }

  return toast;
}

document.querySelectorAll("[data-toast]").forEach((btn) => {
  btn.addEventListener("click", () => showToast(btn.dataset.toast));
});
