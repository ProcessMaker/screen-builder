/** Hover popover shim compatible with bootstrap-vue v-b-popover */
function resolveContent(value) {
  if (!value) return "";
  if (typeof value === "string") return value;
  return value.title || value.content || "";
}

function resolveCustomClass(value) {
  if (!value || typeof value === "string") return "";
  return value.customClass || "";
}

function hidePopover(el) {
  if (el.__bPopoverEl && el.__bPopoverEl.parentNode) {
    el.__bPopoverEl.parentNode.removeChild(el.__bPopoverEl);
  }
  el.__bPopoverEl = null;
}

function showPopover(el, binding) {
  const content = resolveContent(binding.value);
  if (!content) return;
  hidePopover(el);
  const tip = document.createElement("div");
  tip.className = ["popover", "b-popover", "fade", "show", resolveCustomClass(binding.value)]
    .filter(Boolean)
    .join(" ");
  tip.setAttribute("role", "tooltip");
  tip.innerHTML = `<div class="popover-body">${content}</div>`;
  const rect = el.getBoundingClientRect();
  tip.style.position = "fixed";
  tip.style.zIndex = "1080";
  tip.style.maxWidth = "240px";
  tip.style.left = `${Math.round(rect.right + 8)}px`;
  tip.style.top = `${Math.round(rect.top)}px`;
  tip.style.pointerEvents = "none";
  document.body.appendChild(tip);
  el.__bPopoverEl = tip;
}

function bind(el, binding) {
  const content = resolveContent(binding.value);
  if (content) {
    el.setAttribute("title", content);
  }
  el.__bPopoverShow = () => showPopover(el, binding);
  el.__bPopoverHide = () => hidePopover(el);
  el.addEventListener("mouseenter", el.__bPopoverShow);
  el.addEventListener("mouseleave", el.__bPopoverHide);
  el.addEventListener("focus", el.__bPopoverShow);
  el.addEventListener("blur", el.__bPopoverHide);
}

function unbind(el) {
  hidePopover(el);
  if (el.__bPopoverShow) el.removeEventListener("mouseenter", el.__bPopoverShow);
  if (el.__bPopoverHide) el.removeEventListener("mouseleave", el.__bPopoverHide);
  if (el.__bPopoverShow) el.removeEventListener("focus", el.__bPopoverShow);
  if (el.__bPopoverHide) el.removeEventListener("blur", el.__bPopoverHide);
  delete el.__bPopoverShow;
  delete el.__bPopoverHide;
}

export default {
  mounted(el, binding) {
    bind(el, binding);
  },
  updated(el, binding) {
    unbind(el);
    bind(el, binding);
  },
  beforeUnmount(el) {
    unbind(el);
  },
  // Vue 2 compat name
  unmounted(el) {
    unbind(el);
  }
};
