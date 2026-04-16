const galleryGrid = document.getElementById("galleryGrid");
const loadMoreButton = document.getElementById("loadMoreButton");
const galleryMeta = document.getElementById("galleryMeta");
const modal = document.getElementById("imageModal");
const modalImage = document.getElementById("modalImage");
const modalTitle = document.getElementById("modalTitle");
const modalCloseButton = document.querySelector(".modal-close");
const storyTabs = document.querySelectorAll(".story-tab");
const storyPanels = document.querySelectorAll(".story-panel");
const storyToggles = document.querySelectorAll(".story-toggle");

const galleryTitles = [
  "Night Bloom",
  "Violet Pulse",
  "Silent Spark",
  "Moonlit Glare",
  "Echo of Bomb",
  "Scarlet Haze",
  "Midnight Veil",
  "Velvet Static",
  "Crimson Halo",
  "Phantom Rose",
  "Electric Hush",
  "Neon Reverie",
  "Lethal Charm",
  "Dusk Mirage",
  "Velvet Riot",
  "Starlit Trigger",
  "Afterglow Kiss",
  "Lunar Static",
  "Fatal Lullaby",
  "Last Reverie",
  "Twilight Voltage",
  "Ashen Petals",
  "Glass Heart",
  "Hollow Flame",
  "Velvet Fuse",
  "Radiant Menace",
  "Nocturne Bloom",
  "Dreamshock",
  "Cold Ember",
  "Angelic Ruin",
  "Starless Smile",
  "Rose Detonator",
  "Shiverlight",
  "Dark Serenade",
  "Blinding Echo",
  "Silver Rupture",
  "Wicked Moon",
  "Secret Thunder",
  "Heartbeat Static",
  "Final Bloom"
];

const galleryItemsData = galleryTitles.map((label, index) => ({
  src: `images/reze (${index + 1}).jfif`,
  label,
  title: `Reze - ${label}`,
  alt: `Reze frame ${index + 1}`
}));

const INITIAL_GALLERY_COUNT = 12;
const LOAD_MORE_STEP = 8;
let renderedCount = 0;

function openModal(imageSrc, title, imageAlt) {
  modalImage.src = imageSrc;
  modalImage.alt = imageAlt;
  modalTitle.textContent = title;
  modal.classList.add("is-open");
  modal.setAttribute("aria-hidden", "false");
  document.body.style.overflow = "hidden";
}

function closeModal() {
  modal.classList.remove("is-open");
  modal.setAttribute("aria-hidden", "true");
  modalImage.src = "";
  modalImage.alt = "";
  document.body.style.overflow = "";
}

function createGalleryItem(item, index) {
  const button = document.createElement("button");
  button.className = "gallery-item";
  button.type = "button";
  button.dataset.image = item.src;
  button.dataset.title = item.title;
  button.dataset.alt = item.alt;
  button.style.animationDelay = `${(index % LOAD_MORE_STEP) * 50}ms`;
  button.innerHTML = `
    <img src="${item.src}" alt="${item.alt}" loading="lazy" decoding="async" />
    <span class="gallery-title">${item.label}</span>
  `;
  return button;
}

function updateGalleryState() {
  const totalItems = galleryItemsData.length;
  const allShown = renderedCount >= totalItems;

  galleryMeta.textContent = allShown
    ? `Semua ${totalItems} gambar sudah ditampilkan`
    : `Menampilkan ${renderedCount} dari ${totalItems} gambar`;

  loadMoreButton.hidden = allShown;
  loadMoreButton.disabled = allShown;
}

function renderGalleryBatch(batchSize) {
  const nextItems = galleryItemsData.slice(
    renderedCount,
    renderedCount + batchSize
  );

  if (nextItems.length === 0) {
    updateGalleryState();
    return;
  }

  const fragment = document.createDocumentFragment();
  const newNodes = nextItems.map((item, index) => createGalleryItem(item, index));

  newNodes.forEach((node) => fragment.appendChild(node));
  galleryGrid.appendChild(fragment);

  requestAnimationFrame(() => {
    newNodes.forEach((node) => {
      node.classList.add("is-visible");
    });
  });

  renderedCount += nextItems.length;
  updateGalleryState();
}

function setStoryMoreHeight(panel, expanded) {
  const storyMore = panel.querySelector(".story-more");

  if (!storyMore) {
    return;
  }

  storyMore.style.maxHeight = expanded ? `${storyMore.scrollHeight}px` : "0px";
  storyMore.setAttribute("aria-hidden", expanded ? "false" : "true");
}

function activateStoryTab(targetId) {
  storyTabs.forEach((tab) => {
    const isActive = tab.dataset.tabTarget === targetId;
    tab.classList.toggle("is-active", isActive);
    tab.setAttribute("aria-selected", isActive ? "true" : "false");
  });

  storyPanels.forEach((panel) => {
    const isActive = panel.id === targetId;
    panel.classList.toggle("is-active", isActive);
    panel.hidden = !isActive;

    if (isActive) {
      setStoryMoreHeight(panel, panel.classList.contains("is-expanded"));
    }
  });
}

if (galleryGrid) {
  renderGalleryBatch(INITIAL_GALLERY_COUNT);

  galleryGrid.addEventListener("click", (event) => {
    const item = event.target.closest(".gallery-item");

    if (!item) {
      return;
    }

    openModal(item.dataset.image, item.dataset.title, item.dataset.alt);
  });
}

if (loadMoreButton) {
  loadMoreButton.addEventListener("click", () => {
    renderGalleryBatch(LOAD_MORE_STEP);
  });
}

storyTabs.forEach((tab) => {
  tab.addEventListener("click", () => {
    activateStoryTab(tab.dataset.tabTarget);
  });

  tab.addEventListener("keydown", (event) => {
    const currentIndex = Array.from(storyTabs).indexOf(tab);

    if (event.key === "ArrowRight") {
      event.preventDefault();
      const nextTab = storyTabs[(currentIndex + 1) % storyTabs.length];
      nextTab.focus();
      activateStoryTab(nextTab.dataset.tabTarget);
    }

    if (event.key === "ArrowLeft") {
      event.preventDefault();
      const previousTab =
        storyTabs[(currentIndex - 1 + storyTabs.length) % storyTabs.length];
      previousTab.focus();
      activateStoryTab(previousTab.dataset.tabTarget);
    }
  });
});

storyToggles.forEach((toggle) => {
  toggle.addEventListener("click", () => {
    const panel = toggle.closest(".story-panel");
    const expanded = panel.classList.toggle("is-expanded");

    setStoryMoreHeight(panel, expanded);
    toggle.setAttribute("aria-expanded", expanded ? "true" : "false");
    toggle.textContent = expanded ? "Show Less" : "Read More";
  });
});

modalCloseButton.addEventListener("click", closeModal);

modal.addEventListener("click", (event) => {
  if (event.target.dataset.close === "true") {
    closeModal();
  }
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && modal.classList.contains("is-open")) {
    closeModal();
  }
});

window.addEventListener("resize", () => {
  storyPanels.forEach((panel) => {
    if (panel.classList.contains("is-active")) {
      setStoryMoreHeight(panel, panel.classList.contains("is-expanded"));
    }
  });
});

if (storyTabs.length > 0) {
  activateStoryTab("panel-personality");
}
