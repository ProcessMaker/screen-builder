const modals = new Map();

export function registerModal(id, instance) {
  if (id) {
    modals.set(id, instance);
  }
}

export function unregisterModal(id) {
  if (id) {
    modals.delete(id);
  }
}

export function showModal(id) {
  const modal = modals.get(id);
  if (modal) {
    modal.open();
  }
}

export function hideModal(id) {
  const modal = modals.get(id);
  if (modal) {
    modal.close();
  }
}

/**
 * bootstrap-vue compatible confirm dialog.
 * @param {string} message
 * @param {object} [options]
 * @returns {Promise<boolean>}
 */
export function msgBoxConfirm(message, options = {}) {
  if (typeof document === "undefined") {
    return Promise.resolve(false);
  }
  const {
    title = "Confirm",
    okTitle = "OK",
    cancelTitle = "Cancel",
    okVariant = "primary",
    cancelVariant = "secondary",
    centered = true,
    size = "md",
    hideHeaderClose = false
  } = options;

  return new Promise((resolve) => {
    const root = document.createElement("div");
    root.className = "b-modal-root";
    root.innerHTML = `
      <div class="modal-backdrop fade show"></div>
      <div class="modal fade show d-block" role="dialog" tabindex="-1">
        <div class="modal-dialog modal-${size}${centered ? " modal-dialog-centered" : ""}" role="document">
          <div class="modal-content">
            <div class="modal-header">
              <h5 class="modal-title"></h5>
              ${
                hideHeaderClose
                  ? ""
                  : '<button type="button" class="close" data-bv="cancel" aria-label="Close"><span aria-hidden="true">&times;</span></button>'
              }
            </div>
            <div class="modal-body"></div>
            <div class="modal-footer ${options.footerClass || ""}">
              <button type="button" class="btn btn-${cancelVariant}" data-bv="cancel"></button>
              <button type="button" class="btn btn-${okVariant}" data-bv="ok"></button>
            </div>
          </div>
        </div>
      </div>`;
    root.querySelector(".modal-title").textContent = title;
    root.querySelector(".modal-body").textContent = message;
    root.querySelector('[data-bv="cancel"].btn').textContent = cancelTitle;
    root.querySelector('[data-bv="ok"]').textContent = okTitle;

    const finish = (value) => {
      if (root.parentNode) {
        root.parentNode.removeChild(root);
      }
      document.body.classList.remove("modal-open");
      resolve(value);
    };

    root.querySelectorAll('[data-bv="cancel"]').forEach((el) => {
      el.addEventListener("click", () => finish(false));
    });
    root.querySelector('[data-bv="ok"]').addEventListener("click", () => finish(true));
    root.querySelector(".modal-backdrop")?.addEventListener("click", () => finish(false));

    document.body.classList.add("modal-open");
    document.body.appendChild(root);
  });
}

export const bvModal = {
  show: showModal,
  hide: hideModal,
  msgBoxConfirm
};
