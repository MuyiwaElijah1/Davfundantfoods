/**
 * Davfundant Foods - Interactive Gallery & Lightbox Modal
 */

document.addEventListener("DOMContentLoaded", () => {
  const config = window.BRAND_CONFIG;
  if (!config) return;

  const galleryGrid = document.getElementById("galleryGrid");
  const filterContainer = document.getElementById("galleryFilters");
  const modal = document.getElementById("dishModal");
  const modalClose = document.getElementById("modalClose");
  const modalImage = document.getElementById("modalImage");
  const modalTag = document.getElementById("modalTag");
  const modalCategory = document.getElementById("modalCategory");
  const modalTitle = document.getElementById("modalTitle");
  const modalDesc = document.getElementById("modalDesc");
  const modalOptions = document.getElementById("modalOptions");
  const modalWhatsappBtn = document.getElementById("modalWhatsappBtn");

  let activeFilter = "all";

  // Render Filter Buttons
  function renderFilters() {
    if (!filterContainer) return;
    filterContainer.innerHTML = "";
    config.galleryCategories.forEach(cat => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = `filter-btn ${cat.id === activeFilter ? "active" : ""}`;
      btn.textContent = cat.label;
      btn.setAttribute("data-filter", cat.id);
      btn.setAttribute("aria-pressed", cat.id === activeFilter ? "true" : "false");
      btn.addEventListener("click", () => {
        activeFilter = cat.id;
        document.querySelectorAll(".filter-btn").forEach(b => {
          b.classList.toggle("active", b === btn);
          b.setAttribute("aria-pressed", b === btn ? "true" : "false");
        });
        renderGalleryItems();
      });
      filterContainer.appendChild(btn);
    });
  }

  // Render Gallery Cards
  function renderGalleryItems() {
    if (!galleryGrid) return;
    galleryGrid.innerHTML = "";

    const items = activeFilter === "all" 
      ? config.galleryItems 
      : config.galleryItems.filter(item => item.category === activeFilter);

    if (items.length === 0) {
      galleryGrid.innerHTML = `
        <div class="gallery-empty">
          <p>No dishes found in this category.</p>
        </div>
      `;
      return;
    }

    items.forEach((item, index) => {
      const card = document.createElement("article");
      card.className = "gallery-card";
      card.setAttribute("tabindex", "0");
      card.setAttribute("role", "button");
      card.setAttribute("aria-label", `View details for ${item.title}`);
      card.style.animationDelay = `${index * 0.08}s`;

      card.innerHTML = `
        <div class="card-media">
          <img src="${item.image}" alt="${item.title}" loading="lazy" />
          <div class="card-overlay">
            <span class="overlay-badge">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <circle cx="11" cy="11" r="8"></circle>
                <line x1="21" y1="21" x2="16.65" y2="16.65"></line>
                <line x1="11" y1="8" x2="11" y2="14"></line>
                <line x1="8" y1="11" x2="14" y2="11"></line>
              </svg>
              View Dish Details
            </span>
          </div>
          ${item.tag ? `<span class="dish-tag">${item.tag}</span>` : ""}
        </div>
        <div class="card-content">
          <div class="card-meta">
            <span class="card-category">${item.categoryLabel}</span>
          </div>
          <h3 class="card-title">${item.title}</h3>
          <p class="card-desc">${item.shortDesc}</p>
          <div class="card-actions">
            <button type="button" class="btn-card-details">
              <span>View Details</span>
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <path d="M5 12h14M12 5l7 7-7 7"/>
              </svg>
            </button>
            <a href="${config.getWhatsAppUrl(`Hello Davfundant Foods, I would like to order: ${item.title}`)}" target="_blank" rel="noopener noreferrer" class="btn-card-order" aria-label="Order ${item.title} on WhatsApp">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
                <path d="M12.031 6.172c-3.181 0-5.767 2.586-5.768 5.766-.001 1.298.38 2.27 1.019 3.287l-.582 2.128 2.182-.573c.878.479 1.848.732 2.849.733h.001c3.18 0 5.767-2.586 5.768-5.766 0-1.54-.599-2.989-1.688-4.078-1.09-1.09-2.538-1.69-4.08-1.697zm6.758 10.457c-.282.793-1.396 1.455-2.28 1.646-.607.13-1.4.233-4.07-1.116-3.414-1.722-5.61-5.187-5.782-5.414-.167-.228-1.385-1.844-1.385-3.518 0-1.674.877-2.497 1.189-2.84.312-.344.68-.43.907-.43.227 0 .454.002.653.012.211.01.493-.08.771.587.283.687.964 2.355 1.05 2.527.085.172.142.373.028.6-.114.228-.171.372-.341.572-.17.2-.358.446-.511.6-.171.171-.349.358-.15.701.199.343.884 1.458 1.896 2.361 1.302 1.162 2.4 1.523 2.743 1.694.343.172.544.143.744-.086.2-.229.856-.998 1.085-1.341.228-.344.457-.286.77-.171.314.114 1.996.942 2.339 1.114.342.171.57.257.656.4.085.143.085.83-.198 1.623z"/>
              </svg>
              <span>Order</span>
            </a>
          </div>
        </div>
      `;

      // Open Modal on Card Click (excluding direct click on WhatsApp order link)
      card.addEventListener("click", (e) => {
        if (e.target.closest(".btn-card-order")) return;
        openModal(item);
      });

      card.addEventListener("keydown", (e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          openModal(item);
        }
      });

      galleryGrid.appendChild(card);
    });
  }

  // Open Lightbox Modal
  function openModal(item) {
    if (!modal) return;
    modalImage.src = item.image;
    modalImage.alt = item.title;
    modalTag.textContent = item.tag || item.categoryLabel;
    modalCategory.textContent = item.categoryLabel;
    modalTitle.textContent = item.title;
    modalDesc.textContent = item.detailedDesc || item.shortDesc;

    // Render Portion / Serving Options
    modalOptions.innerHTML = "";
    if (item.options && item.options.length > 0) {
      item.options.forEach(opt => {
        const span = document.createElement("span");
        span.className = "portion-pill";
        span.textContent = opt;
        modalOptions.appendChild(span);
      });
    }

    // Configure WhatsApp Button for this specific dish
    const orderMsg = `Hello Davfundant Foods, I would like to order "${item.title}". Please let me know the available portions and delivery/pickup schedule.`;
    modalWhatsappBtn.href = config.getWhatsAppUrl(orderMsg);

    modal.classList.add("open");
    modal.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
    modalClose.focus();
  }

  // Close Lightbox Modal
  function closeModal() {
    if (!modal) return;
    modal.classList.remove("open");
    modal.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
  }

  if (modalClose) {
    modalClose.addEventListener("click", closeModal);
  }

  if (modal) {
    modal.addEventListener("click", (e) => {
      if (e.target === modal || e.target.classList.contains("modal-backdrop")) {
        closeModal();
      }
    });

    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && modal.classList.contains("open")) {
        closeModal();
      }
    });
  }

  // Initialize
  renderFilters();
  renderGalleryItems();
});
