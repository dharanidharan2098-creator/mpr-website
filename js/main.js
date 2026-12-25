/* =====================================================================
   MPR SOLID BRICKS — Main Interactive Script (Vanilla JS)
   Solid Concrete Blocks & Direct Transport Delivery
   ===================================================================== */
(function () {
  "use strict";

  const CONFIG = window.MPR_CONFIG || {
    businessName: "MPR SOLID BRICKS",
    ownerName: "P. Diwakar",
    location:
      "Near Mariamman Temple, Gundureddiyur Village, Mittur Post, Tirupattur Taluk & District - 635710, Tamil Nadu, India",
    locationTamil:
      "மாரியம்மன் கோவில் அருகில், குண்டுரெட்டியூர் கிராமம், மிட்டூர் அஞ்சல், திருப்பத்தூர் தாலுக்கா & மாவட்டம் - 635710",
    transportVehicle: "Deutz-Fahr Tractor & Trailer (TN-83 B-7011)",
    whatsappNumber: "918220721106",
    phoneDisplay: "+91 82207 21106",
    phoneHref: "tel:+918220721106",
    defaultWhatsAppMessage:
      "Hello P. Diwakar (MPR Solid Bricks), I would like to enquire about solid concrete blocks and transport delivery.",
    googleMapsUrl:
      "https://www.google.com/maps?q=12.549460857954928,78.69920294232882",
    googleDirectionsUrl:
      "https://www.google.com/maps/dir/?api=1&destination=12.549460857954928,78.69920294232882",
    googleMapsEmbedUrl:
      "https://maps.google.com/maps?q=12.549460857954928,78.69920294232882&t=k&z=18&ie=UTF8&iwloc=&output=embed"
  };

  /* -------------------------------------------------------------------
     Product & Transport Details (Strictly accurate — Solid Blocks Only)
     ------------------------------------------------------------------- */
  const PRODUCTS = {
    "solid-blocks": {
      index: "PRODUCT 01",
      name: "Solid Concrete Blocks",
      image: "assets/images/real-solid-block.jpg",
      alt: "Real close-up photograph of MPR solid concrete block",
      description:
        "We manufacture and sell high-strength solid bricks and concrete blocks — and we provide direct transportation to your site. Focused on dependable masonry construction for homes, walls, and building projects in Gundureddiyur and nearby areas.",
      highlights: [
        "Actual product photographed directly at our yard",
        "Suitable for houses, compound walls, and construction works",
        "Available for yard pickup or direct tractor transport delivery"
      ]
    },
    "heavy-duty-solid": {
      index: "PRODUCT 02",
      name: "Heavy-Duty Solid Masonry",
      image: "assets/images/product-solid-blocks.jpg",
      alt: "Stacked solid concrete masonry blocks on dark matte surface",
      description:
        "Dependable solid concrete masonry blocks focused on structural strength, neat alignment, and reliable everyday construction performance.",
      highlights: [
        "100% solid concrete block construction",
        "Focused on builders, contractors, and homeowners",
        "Contact P. Diwakar for current rates and availability"
      ]
    },
    "bulk-solid-orders": {
      index: "PRODUCT 03",
      name: "Bulk Solid Block Orders",
      image: "assets/images/real-solid-bricks-load.jpg",
      alt: "Large ready-to-load stack of MPR solid concrete bricks",
      description:
        "Direct bulk supply of solid concrete blocks from our Gundureddiyur curing yard for builders, contractors, and larger construction projects.",
      highlights: [
        "Coordinated yard stock prepared for volume enquiries",
        "Straightforward pricing for bulk requirements",
        "Pair with our tractor & trailer transport for site delivery"
      ]
    },
    "transport-service": {
      index: "SERVICE 04",
      name: "Solid Blocks + Transport Delivery",
      image: "assets/images/real-transport-tractor.jpg",
      alt: "MPR Deutz-Fahr tractor and trailer TN-83 B-7011",
      description:
        "We provide transportation also! We deliver solid bricks directly to your construction site using our own Deutz-Fahr tractor and trailer (TN-83 B-7011).",
      highlights: [
        "Own vehicle: Deutz-Fahr Tractor & Trailer (TN-83 B-7011)",
        "Direct delivery from Gundureddiyur yard to your site",
        "Share your village / site location for delivery quotation"
      ]
    }
  };

  function buildWhatsAppUrl(message) {
    const cleanNum = String(CONFIG.whatsappNumber || "").replace(/\D/g, "");
    const text = encodeURIComponent(message || CONFIG.defaultWhatsAppMessage);
    return "https://wa.me/" + cleanNum + "?text=" + text;
  }

  /* -------------------------------------------------------------------
     1. Preloader & Entrance Reveal
     ------------------------------------------------------------------- */
  const preloader = document.getElementById("preloader");
  function dismissPreloader() {
    document.body.classList.add("loaded");
    if (preloader) preloader.classList.add("hidden");
  }
  window.addEventListener("load", function () {
    setTimeout(dismissPreloader, 300);
  });
  setTimeout(dismissPreloader, 2200);

  /* -------------------------------------------------------------------
     2. Inject Config-Driven Links & Contact Info
     ------------------------------------------------------------------- */
  const defaultWaUrl = buildWhatsAppUrl(CONFIG.defaultWhatsAppMessage);
  document.querySelectorAll(".js-whatsapp-link").forEach(function (el) {
    el.setAttribute("href", defaultWaUrl);
  });

  document.querySelectorAll(".js-phone-link").forEach(function (el) {
    el.setAttribute("href", CONFIG.phoneHref);
    el.textContent = CONFIG.phoneDisplay;
  });

  document.querySelectorAll(".js-phone-link-btn").forEach(function (el) {
    el.setAttribute("href", CONFIG.phoneHref);
  });

  document.querySelectorAll(".js-phone-text").forEach(function (el) {
    el.textContent = CONFIG.phoneDisplay;
  });

  document.querySelectorAll(".js-owner-name").forEach(function (el) {
    el.textContent = CONFIG.ownerName;
  });

  document.querySelectorAll(".js-business-location").forEach(function (el) {
    el.textContent = CONFIG.location;
  });

  document.querySelectorAll(".js-business-location-tamil").forEach(function (el) {
    el.textContent = CONFIG.locationTamil;
  });

  document.querySelectorAll(".js-transport-vehicle").forEach(function (el) {
    el.textContent = CONFIG.transportVehicle;
  });

  document.querySelectorAll(".js-maps-link").forEach(function (el) {
    el.setAttribute("href", CONFIG.googleMapsUrl);
  });

  document.querySelectorAll(".js-directions-link").forEach(function (el) {
    if (CONFIG.googleDirectionsUrl) el.setAttribute("href", CONFIG.googleDirectionsUrl);
  });

  document.querySelectorAll(".js-coordinates").forEach(function (el) {
    if (CONFIG.coordinatesShort) el.textContent = CONFIG.coordinatesShort;
  });

  document.querySelectorAll(".js-maps-iframe").forEach(function (iframe) {
    iframe.setAttribute("src", CONFIG.googleMapsEmbedUrl);
  });

  const yearEl = document.getElementById("currentYear");
  if (yearEl) {
    yearEl.textContent = String(new Date().getFullYear());
  }

  /* -------------------------------------------------------------------
     3. Sticky Header, Scroll Progress, Scroll-Spy & Back-to-Top
     ------------------------------------------------------------------- */
  const siteHeader = document.getElementById("siteHeader");
  const scrollProgress = document.getElementById("scrollProgress");
  const backToTop = document.getElementById("backToTop");
  const navLinks = Array.from(document.querySelectorAll(".nav-desktop .nav-link"));
  const sections = navLinks
    .map(function (link) {
      const id = link.getAttribute("href");
      return id && id.startsWith("#") ? document.querySelector(id) : null;
    })
    .filter(Boolean);

  function onScroll() {
    const scrollY = window.scrollY || window.pageYOffset;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;

    if (siteHeader) siteHeader.classList.toggle("scrolled", scrollY > 40);

    if (scrollProgress && docHeight > 0) {
      const pct = Math.min(100, Math.max(0, (scrollY / docHeight) * 100));
      scrollProgress.style.width = pct.toFixed(2) + "%";
    }

    if (backToTop) backToTop.classList.toggle("visible", scrollY > 520);

    let currentId = sections.length ? sections[0].id : "";
    const offset = 150;
    sections.forEach(function (section) {
      if (scrollY >= section.offsetTop - offset) {
        currentId = section.id;
      }
    });

    navLinks.forEach(function (link) {
      link.classList.toggle("active", link.getAttribute("href") === "#" + currentId);
    });
  }

  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  if (backToTop) {
    backToTop.addEventListener("click", function () {
      window.scrollTo({ top: 0, behavior: "smooth" });
    });
  }

  /* -------------------------------------------------------------------
     4. Mobile Navigation Drawer
     ------------------------------------------------------------------- */
  const mobileMenuBtn = document.getElementById("mobileMenuBtn");
  const mobileCloseBtn = document.getElementById("mobileCloseBtn");
  const mobileNav = document.getElementById("mobileNav");
  const mobileNavBackdrop = document.getElementById("mobileNavBackdrop");

  function openMobileNav() {
    if (!mobileNav || !mobileNavBackdrop) return;
    mobileNav.classList.add("open");
    mobileNavBackdrop.classList.add("open");
    mobileNav.setAttribute("aria-hidden", "false");
    mobileNavBackdrop.setAttribute("aria-hidden", "false");
    if (mobileMenuBtn) mobileMenuBtn.setAttribute("aria-expanded", "true");
    document.body.classList.add("no-scroll");
  }

  function closeMobileNav() {
    if (!mobileNav || !mobileNavBackdrop) return;
    mobileNav.classList.remove("open");
    mobileNavBackdrop.classList.remove("open");
    mobileNav.setAttribute("aria-hidden", "true");
    mobileNavBackdrop.setAttribute("aria-hidden", "true");
    if (mobileMenuBtn) mobileMenuBtn.setAttribute("aria-expanded", "false");
    document.body.classList.remove("no-scroll");
  }

  if (mobileMenuBtn) mobileMenuBtn.addEventListener("click", openMobileNav);
  if (mobileCloseBtn) mobileCloseBtn.addEventListener("click", closeMobileNav);
  if (mobileNavBackdrop) mobileNavBackdrop.addEventListener("click", closeMobileNav);

  document.querySelectorAll(".mobile-nav-link").forEach(function (link) {
    link.addEventListener("click", closeMobileNav);
  });

  /* -------------------------------------------------------------------
     5. Intersection Observer Scroll Reveals
     ------------------------------------------------------------------- */
  const revealEls = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window) {
    const observer = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add("in-view");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.14, rootMargin: "0px 0px -40px 0px" }
    );
    revealEls.forEach(function (el) {
      observer.observe(el);
    });
  } else {
    revealEls.forEach(function (el) {
      el.classList.add("in-view");
    });
  }

  /* -------------------------------------------------------------------
     6. Product Enquiry Jump & Details Modal
     ------------------------------------------------------------------- */
  const productSelect = document.getElementById("requiredProduct");
  const nameInput = document.getElementById("customerName");
  const enquirySection = document.getElementById("enquiry");

  function jumpToEnquiryWithProduct(productName) {
    if (productSelect && productName) {
      const options = Array.from(productSelect.options);
      const match = options.find(function (opt) {
        return opt.value === productName;
      });
      if (match) productSelect.value = match.value;
    }
    if (enquirySection) {
      enquirySection.scrollIntoView({ behavior: "smooth", block: "start" });
      setTimeout(function () {
        if (nameInput) nameInput.focus({ preventScroll: true });
      }, 600);
    }
  }

  document.querySelectorAll(".js-enquire-product").forEach(function (btn) {
    btn.addEventListener("click", function () {
      jumpToEnquiryWithProduct(btn.getAttribute("data-product-name"));
    });
  });

  const productModal = document.getElementById("productModal");
  const modalCloseBtn = document.getElementById("modalCloseBtn");
  const modalImage = document.getElementById("modalImage");
  const modalIndex = document.getElementById("modalIndex");
  const modalTitle = document.getElementById("modalTitle");
  const modalDesc = document.getElementById("modalDesc");
  const modalHighlights = document.getElementById("modalHighlights");
  const modalEnquireBtn = document.getElementById("modalEnquireBtn");
  const modalWaBtn = document.querySelector(".js-modal-wa-btn");
  let activeProductName = "";

  function openProductModal(productId) {
    const product = PRODUCTS[productId];
    if (!product || !productModal) return;

    activeProductName =
      productId === "heavy-duty-solid" ? "Solid Concrete Blocks" : product.name;
    modalIndex.textContent = product.index;
    modalTitle.textContent = product.name;
    modalDesc.textContent = product.description;
    modalImage.src = product.image;
    modalImage.alt = product.alt;
    modalImage.style.objectPosition =
      productId === "transport-service" ? "center 45%" : "center";

    modalHighlights.innerHTML = "";
    product.highlights.forEach(function (text) {
      const li = document.createElement("li");
      li.textContent = text;
      modalHighlights.appendChild(li);
    });

    if (modalWaBtn) {
      modalWaBtn.setAttribute(
        "href",
        buildWhatsAppUrl(
          "Hello " +
            CONFIG.ownerName +
            " (" +
            CONFIG.businessName +
            "), I would like details and pricing for " +
            product.name +
            "."
        )
      );
    }

    productModal.classList.add("open");
    productModal.setAttribute("aria-hidden", "false");
    document.body.classList.add("no-scroll");
  }

  function closeProductModal() {
    if (!productModal) return;
    productModal.classList.remove("open");
    productModal.setAttribute("aria-hidden", "true");
    document.body.classList.remove("no-scroll");
  }

  document.querySelectorAll(".js-view-product").forEach(function (btn) {
    btn.addEventListener("click", function () {
      openProductModal(btn.getAttribute("data-product-id"));
    });
  });

  if (modalCloseBtn) modalCloseBtn.addEventListener("click", closeProductModal);
  if (productModal) {
    productModal.addEventListener("click", function (e) {
      if (e.target === productModal) closeProductModal();
    });
  }
  if (modalEnquireBtn) {
    modalEnquireBtn.addEventListener("click", function () {
      closeProductModal();
      jumpToEnquiryWithProduct(activeProductName);
    });
  }

  /* -------------------------------------------------------------------
     7. Gallery Filtering & Lightbox
     ------------------------------------------------------------------- */
  const filterButtons = Array.from(document.querySelectorAll(".filter-btn"));
  const galleryItems = Array.from(document.querySelectorAll(".gallery-item"));

  function getVisibleGalleryItems() {
    return galleryItems.filter(function (item) {
      return !item.classList.contains("hidden-item");
    });
  }

  filterButtons.forEach(function (btn) {
    btn.addEventListener("click", function () {
      const filter = btn.getAttribute("data-filter");
      filterButtons.forEach(function (b) {
        const active = b === btn;
        b.classList.toggle("active", active);
        b.setAttribute("aria-selected", active ? "true" : "false");
      });

      galleryItems.forEach(function (item) {
        const category = item.getAttribute("data-category");
        const shouldShow = filter === "all" || category === filter;
        item.classList.toggle("hidden-item", !shouldShow);
        if (shouldShow) item.classList.add("in-view");
      });
    });
  });

  const lightbox = document.getElementById("lightbox");
  const lightboxImg = document.getElementById("lightboxImg");
  const lightboxTitle = document.getElementById("lightboxTitle");
  const lightboxDesc = document.getElementById("lightboxDesc");
  const lightboxCounter = document.getElementById("lightboxCounter");
  const lightboxClose = document.getElementById("lightboxClose");
  const lightboxPrev = document.getElementById("lightboxPrev");
  const lightboxNext = document.getElementById("lightboxNext");
  let lightboxList = [];
  let lightboxIndex = 0;

  function renderLightboxItem() {
    const item = lightboxList[lightboxIndex];
    if (!item) return;
    lightboxImg.src = item.getAttribute("data-src");
    const imgEl = item.querySelector("img");
    lightboxImg.alt = imgEl ? imgEl.alt : item.getAttribute("data-title") || "";
    lightboxTitle.textContent = item.getAttribute("data-title") || "";
    lightboxDesc.textContent = item.getAttribute("data-desc") || "";
    lightboxCounter.textContent =
      lightboxIndex + 1 + " / " + lightboxList.length;
  }

  function openLightbox(clickedItem) {
    lightboxList = getVisibleGalleryItems();
    lightboxIndex = Math.max(0, lightboxList.indexOf(clickedItem));
    renderLightboxItem();
    lightbox.classList.add("open");
    lightbox.setAttribute("aria-hidden", "false");
    document.body.classList.add("no-scroll");
  }

  function closeLightbox() {
    if (!lightbox) return;
    lightbox.classList.remove("open");
    lightbox.setAttribute("aria-hidden", "true");
    document.body.classList.remove("no-scroll");
  }

  function showPrevImage() {
    if (!lightboxList.length) return;
    lightboxIndex = (lightboxIndex - 1 + lightboxList.length) % lightboxList.length;
    renderLightboxItem();
  }

  function showNextImage() {
    if (!lightboxList.length) return;
    lightboxIndex = (lightboxIndex + 1) % lightboxList.length;
    renderLightboxItem();
  }

  galleryItems.forEach(function (item) {
    item.addEventListener("click", function () {
      openLightbox(item);
    });
  });

  if (lightboxClose) lightboxClose.addEventListener("click", closeLightbox);
  if (lightboxPrev) lightboxPrev.addEventListener("click", showPrevImage);
  if (lightboxNext) lightboxNext.addEventListener("click", showNextImage);
  if (lightbox) {
    lightbox.addEventListener("click", function (e) {
      if (e.target === lightbox) closeLightbox();
    });
  }

  let touchStartX = 0;
  if (lightbox) {
    lightbox.addEventListener(
      "touchstart",
      function (e) {
        touchStartX = e.changedTouches[0].screenX;
      },
      { passive: true }
    );
    lightbox.addEventListener(
      "touchend",
      function (e) {
        const delta = e.changedTouches[0].screenX - touchStartX;
        if (Math.abs(delta) > 50) {
          if (delta > 0) showPrevImage();
          else showNextImage();
        }
      },
      { passive: true }
    );
  }

  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape") {
      if (lightbox && lightbox.classList.contains("open")) closeLightbox();
      else if (productModal && productModal.classList.contains("open")) closeProductModal();
      else if (mobileNav && mobileNav.classList.contains("open")) closeMobileNav();
    } else if (lightbox && lightbox.classList.contains("open")) {
      if (e.key === "ArrowLeft") showPrevImage();
      if (e.key === "ArrowRight") showNextImage();
    }
  });

  /* -------------------------------------------------------------------
     8. Customer Enquiry Form → WhatsApp (+91 82207 21106)
     ------------------------------------------------------------------- */
  const enquiryForm = document.getElementById("enquiryForm");
  const formFeedback = document.getElementById("formFeedback");

  function setError(inputId, errorId, message) {
    const input = document.getElementById(inputId);
    const err = document.getElementById(errorId);
    if (input) input.classList.toggle("invalid", Boolean(message));
    if (err) err.textContent = message || "";
  }

  function showFeedback(message, isError) {
    if (!formFeedback) return;
    formFeedback.textContent = message;
    formFeedback.classList.toggle("error", Boolean(isError));
    formFeedback.hidden = false;
  }

  if (enquiryForm) {
    enquiryForm.addEventListener("submit", function (e) {
      e.preventDefault();

      const customerName = document.getElementById("customerName").value.trim();
      const customerPhone = document.getElementById("customerPhone").value.trim();
      const requiredProduct = document.getElementById("requiredProduct").value.trim();
      const requiredQuantity = document.getElementById("requiredQuantity").value.trim();
      const deliveryLocationEl = document.getElementById("deliveryLocation");
      const deliveryLocation = deliveryLocationEl ? deliveryLocationEl.value.trim() : "";
      const customerMessage = document.getElementById("customerMessage").value.trim();

      let hasError = false;

      if (customerName.length < 2) {
        setError("customerName", "errorName", "Please enter your name.");
        hasError = true;
      } else {
        setError("customerName", "errorName", "");
      }

      const digits = customerPhone.replace(/\D/g, "");
      if (digits.length < 7) {
        setError("customerPhone", "errorPhone", "Please enter a valid phone number.");
        hasError = true;
      } else {
        setError("customerPhone", "errorPhone", "");
      }

      if (!requiredProduct) {
        setError("requiredProduct", "errorProduct", "Please select a product or service.");
        hasError = true;
      } else {
        setError("requiredProduct", "errorProduct", "");
      }

      if (!requiredQuantity) {
        setError("requiredQuantity", "errorQuantity", "Please enter your required quantity.");
        hasError = true;
      } else {
        setError("requiredQuantity", "errorQuantity", "");
      }

      if (hasError) {
        showFeedback("Please complete the highlighted required fields before sending your enquiry.", true);
        return;
      }

      const lines = [
        "*New Enquiry — " + CONFIG.businessName + "*",
        "*Requirement:* " + requiredProduct,
        "",
        "*Customer Name:* " + customerName,
        "*Phone Number:* " + customerPhone,
        "*Quantity:* " + requiredQuantity
      ];

      if (deliveryLocation) {
        lines.push("*Delivery Location:* " + deliveryLocation);
      }

      if (customerMessage) {
        lines.push("*Message:* " + customerMessage);
      }

      lines.push("", "Sent via MPR Solid Bricks website");

      const waUrl = buildWhatsAppUrl(lines.join("\n"));

      showFeedback(
        "Opening WhatsApp to " +
          CONFIG.ownerName +
          " (" +
          CONFIG.phoneDisplay +
          ") with your enquiry details ready to send!",
        false
      );

      window.open(waUrl, "_blank", "noopener,noreferrer");
    });

    ["customerName", "customerPhone", "requiredProduct", "requiredQuantity"].forEach(function (id) {
      const el = document.getElementById(id);
      if (!el) return;
      const errMap = {
        customerName: "errorName",
        customerPhone: "errorPhone",
        requiredProduct: "errorProduct",
        requiredQuantity: "errorQuantity"
      };
      el.addEventListener("input", function () {
        setError(id, errMap[id], "");
      });
      el.addEventListener("change", function () {
        setError(id, errMap[id], "");
      });
    });
  }
})();
