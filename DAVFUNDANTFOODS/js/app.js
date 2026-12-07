/**
 * Davfundant Foods - Main Application Controller
 */

document.addEventListener("DOMContentLoaded", () => {
  const config = window.BRAND_CONFIG;
  if (!config) return;

  // 1. STICKY NAVBAR SCROLL STATE
  const header = document.getElementById("mainHeader");
  const navLinks = document.querySelectorAll(".nav-link");
  const sections = document.querySelectorAll("section[id]");

  function handleScroll() {
    const scrollY = window.scrollY;
    if (scrollY > 50) {
      header.classList.add("scrolled");
    } else {
      header.classList.remove("scrolled");
    }

    // Scroll Spy: Highlight active nav link
    let currentSectionId = "";
    sections.forEach(sec => {
      const secTop = sec.offsetTop - 140;
      const secHeight = sec.offsetHeight;
      if (scrollY >= secTop && scrollY < secTop + secHeight) {
        currentSectionId = sec.getAttribute("id");
      }
    });

    navLinks.forEach(link => {
      const href = link.getAttribute("href");
      if (href === `#${currentSectionId}`) {
        link.classList.add("active");
        link.setAttribute("aria-current", "page");
      } else {
        link.classList.remove("active");
        link.removeAttribute("aria-current");
      }
    });

    // Floating WhatsApp Button display toggle
    const floatingBtn = document.getElementById("floatingWhatsapp");
    if (floatingBtn) {
      if (scrollY > 300) {
        floatingBtn.classList.add("visible");
      } else {
        floatingBtn.classList.remove("visible");
      }
    }
  }

  window.addEventListener("scroll", handleScroll, { passive: true });
  handleScroll();

  // 2. MOBILE MENU DRAWER
  const mobileToggle = document.getElementById("mobileToggle");
  const mobileDrawer = document.getElementById("mobileDrawer");
  const mobileDrawerClose = document.getElementById("mobileDrawerClose");
  const mobileNavLinks = document.querySelectorAll(".mobile-nav-link");

  function toggleMobileMenu(open) {
    const isOpen = open !== undefined ? open : !mobileDrawer.classList.contains("open");
    mobileDrawer.classList.toggle("open", isOpen);
    mobileDrawer.setAttribute("aria-hidden", !isOpen);
    mobileToggle.setAttribute("aria-expanded", isOpen);
    document.body.style.overflow = isOpen ? "hidden" : "";
  }

  if (mobileToggle) {
    mobileToggle.addEventListener("click", () => toggleMobileMenu());
  }

  if (mobileDrawerClose) {
    mobileDrawerClose.addEventListener("click", () => toggleMobileMenu(false));
  }

  mobileNavLinks.forEach(link => {
    link.addEventListener("click", () => toggleMobileMenu(false));
  });

  // 3. CONFIGURE ALL WHATSAPP CTAS FROM CONFIG
  const defaultWhatsAppUrl = config.getWhatsAppUrl();

  // Nav WhatsApp CTA
  const navWhatsappBtn = document.getElementById("navWhatsappBtn");
  if (navWhatsappBtn) navWhatsappBtn.href = defaultWhatsAppUrl;

  // Mobile Drawer WhatsApp CTA
  const mobileWhatsappBtn = document.getElementById("mobileWhatsappBtn");
  if (mobileWhatsappBtn) mobileWhatsappBtn.href = defaultWhatsAppUrl;

  // Hero WhatsApp CTA
  const heroWhatsappBtn = document.getElementById("heroWhatsappBtn");
  if (heroWhatsappBtn) heroWhatsappBtn.href = config.getWhatsAppUrl("Hello Davfundant Foods, I would like to place an order from your menu!");

  // Floating WhatsApp CTA
  const floatingWhatsapp = document.getElementById("floatingWhatsapp");
  if (floatingWhatsapp) floatingWhatsapp.href = config.getWhatsAppUrl("Hello Davfundant Foods, I am browsing your website and would like to order.");

  // Footer WhatsApp CTA
  const footerWhatsappBtn = document.getElementById("footerWhatsappBtn");
  if (footerWhatsappBtn) footerWhatsappBtn.href = defaultWhatsAppUrl;

  // Contact Section WhatsApp CTA
  const contactWhatsappBtn = document.getElementById("contactWhatsappBtn");
  if (contactWhatsappBtn) contactWhatsappBtn.href = config.getWhatsAppUrl("Hello Davfundant Foods, I am ready to place an order today.");

  // 4. RENDER WHY CHOOSE US CARDS
  const whyGrid = document.getElementById("whyGrid");
  if (whyGrid && config.whyChooseUs) {
    const iconSvgs = {
      "shield-check": `<svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/><path d="m9 12 2 2 4-4"/></svg>`,
      "heart-handshake": `<svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z"/><path d="m12 5 7 7-7 7"/></svg>`,
      "sparkles": `<svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m12 3-1.9 5.8a2 2 0 0 1-1.3 1.3L3 12l5.8 1.9a2 2 0 0 1 1.3 1.3L12 21l1.9-5.8a2 2 0 0 1 1.3-1.3L21 12l-5.8-1.9a2 2 0 0 1-1.3-1.3Z"/></svg>`,
      "trending-up": `<svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="22 7 13.5 15.5 8.5 10.5 2 17"/><polyline points="16 7 22 7 22 13"/></svg>`
    };

    whyGrid.innerHTML = config.whyChooseUs.map((item, idx) => `
      <div class="why-card" style="animation-delay: ${idx * 0.1}s">
        <div class="why-icon-box">
          ${iconSvgs[item.icon] || iconSvgs["shield-check"]}
        </div>
        <h3 class="why-title">${item.title}</h3>
        <p class="why-desc">${item.description}</p>
      </div>
    `).join("");
  }

  // 5. RENDER BRAND TIMELINE
  const timelineContainer = document.getElementById("timelineContainer");
  if (timelineContainer && config.storyTimeline) {
    timelineContainer.innerHTML = config.storyTimeline.map(item => `
      <div class="timeline-step">
        <div class="step-badge">${item.step}</div>
        <div class="step-content">
          <span class="step-period">${item.period}</span>
          <h4 class="step-title">${item.title}</h4>
          <p class="step-desc">${item.description}</p>
        </div>
      </div>
    `).join("");
  }

  // 6. RENDER TESTIMONIALS
  const testimonialsGrid = document.getElementById("testimonialsGrid");
  if (testimonialsGrid && config.testimonials) {
    testimonialsGrid.innerHTML = config.testimonials.map(item => `
      <div class="testimonial-card">
        <div class="testimonial-stars" aria-label="${item.rating} out of 5 stars">
          ${Array(item.rating).fill(`
            <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
              <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/>
            </svg>
          `).join("")}
        </div>
        <blockquote class="testimonial-quote">
          ${item.comment}
        </blockquote>
        <div class="testimonial-author">
          <div class="author-avatar" aria-hidden="true">
            <span>${item.name.replace(/[^a-zA-Z]/g, "").slice(0, 2) || "DF"}</span>
          </div>
          <div class="author-meta">
            <span class="author-name">${item.name}</span>
            <span class="author-tag">${item.tag} • ${item.dish}</span>
          </div>
        </div>
      </div>
    `).join("");
  }

  // 7. RENDER 7-STEP ORDER GUIDE
  const orderStepsGrid = document.getElementById("orderStepsGrid");
  if (orderStepsGrid && config.orderSteps) {
    orderStepsGrid.innerHTML = config.orderSteps.map(step => `
      <div class="order-step-card">
        <div class="step-num">${step.step}</div>
        <p class="step-text">${step.text}</p>
      </div>
    `).join("");
  }

  // 8. INTERACTIVE WHATSAPP ORDER BUILDER
  const orderDishSelect = document.getElementById("orderDishSelect");
  const orderPortionSelect = document.getElementById("orderPortionSelect");
  const orderDeliveryType = document.getElementById("orderDeliveryType");
  const orderNotes = document.getElementById("orderNotes");
  const submitWhatsAppOrder = document.getElementById("submitWhatsAppOrder");

  // Populate dishes in dropdown from config
  if (orderDishSelect && config.galleryItems) {
    orderDishSelect.innerHTML = `<option value="">-- Choose a dish from our menu --</option>` +
      config.galleryItems.map(dish => `
        <option value="${dish.title}">${dish.title} (${dish.categoryLabel})</option>
      `).join("");

    orderDishSelect.addEventListener("change", () => {
      const selectedTitle = orderDishSelect.value;
      const foundDish = config.galleryItems.find(d => d.title === selectedTitle);
      if (foundDish && foundDish.options) {
        orderPortionSelect.innerHTML = `<option value="">-- Select serving size / portion --</option>` +
          foundDish.options.map(opt => `<option value="${opt}">${opt}</option>`).join("");
        orderPortionSelect.disabled = false;
      } else {
        orderPortionSelect.innerHTML = `<option value="Standard Portion">Standard Portion</option>`;
      }
    });
  }

  if (submitWhatsAppOrder) {
    submitWhatsAppOrder.addEventListener("click", (e) => {
      e.preventDefault();
      const dish = orderDishSelect ? orderDishSelect.value : "";
      const portion = orderPortionSelect ? orderPortionSelect.value : "";
      const delivery = orderDeliveryType ? orderDeliveryType.value : "Delivery";
      const notes = orderNotes ? orderNotes.value.trim() : "";

      let msg = "Hello Davfundant Foods, I would like to place an order:";
      if (dish) {
        msg += `\n• Dish: ${dish}`;
      } else {
        msg += `\n• Dish: [General Menu Order]`;
      }
      if (portion) msg += `\n• Portion: ${portion}`;
      msg += `\n• Preference: ${delivery}`;
      if (notes) msg += `\n• Notes: ${notes}`;
      msg += "\n\nPlease confirm availability and total cost. Thank you!";

      const whatsappUrl = config.getWhatsAppUrl(msg);
      window.open(whatsappUrl, "_blank", "noopener,noreferrer");
    });
  }

  // 9. SMOOTH SCROLL FOR IN-PAGE ANCHORS
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener("click", function(e) {
      const targetId = this.getAttribute("href");
      if (targetId === "#") return;
      const targetElement = document.querySelector(targetId);
      if (targetElement) {
        e.preventDefault();
        const headerOffset = 80;
        const elementPosition = targetElement.getBoundingClientRect().top;
        const offsetPosition = elementPosition + window.pageYOffset - headerOffset;

        window.scrollTo({
          top: offsetPosition,
          behavior: "smooth"
        });
      }
    });
  });

  // 10. DYNAMIC CONTACT DETAILS IN FOOTER & CONTACT SECTION
  const displayEmail = document.querySelectorAll(".brand-email");
  displayEmail.forEach(el => {
    el.textContent = config.contact.email;
    if (el.tagName === "A") el.href = `mailto:${config.contact.email}`;
  });

  const displayPhones = document.querySelectorAll(".brand-phone");
  displayPhones.forEach(el => {
    el.textContent = `${config.contact.phonePrimaryDisplay}, ${config.contact.phoneSecondaryDisplay}`;
  });

  const displayHours = document.querySelectorAll(".brand-hours");
  displayHours.forEach(el => {
    el.textContent = config.contact.operatingHours;
  });

  const displayModel = document.querySelectorAll(".brand-service-model");
  displayModel.forEach(el => {
    el.textContent = config.contact.serviceModel;
  });
});
