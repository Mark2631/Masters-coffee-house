(() => {
  "use strict";

  const PHONE = "254710125443";
  const LANGUAGE_KEY = "masters-cafe-language";
  const $ = (selector, scope = document) => scope.querySelector(selector);
  const $$ = (selector, scope = document) => [...scope.querySelectorAll(selector)];

  const state = { language: "en", basket: new Map(), toastTimer: null };

  function safeLanguage(value) { return value === "sw" ? "sw" : "en"; }

  function applyLanguage(language) {
    state.language = safeLanguage(language);
    document.documentElement.lang = state.language;
    $$("[data-en][data-sw]").forEach((element) => {
      const value = element.dataset[state.language];
      if (typeof value === "string") element.textContent = value;
    });
    $("#langEn")?.classList.toggle("is-active", state.language === "en");
    $("#langSw")?.classList.toggle("is-active", state.language === "sw");
    const toggle = $("#languageToggle");
    if (toggle) toggle.setAttribute("aria-label", state.language === "en" ? "Switch language to Kiswahili" : "Badilisha lugha iwe Kiingereza");
    try { localStorage.setItem(LANGUAGE_KEY, state.language); } catch { /* Storage is optional. */ }
  }

  function getSavedLanguage() {
    try { return safeLanguage(localStorage.getItem(LANGUAGE_KEY)); } catch { return "en"; }
  }

  function showToast(message) {
    const toast = $("#toast");
    if (!toast) return;
    toast.textContent = message;
    toast.classList.add("is-visible");
    window.clearTimeout(state.toastTimer);
    state.toastTimer = window.setTimeout(() => toast.classList.remove("is-visible"), 2600);
  }

  function setMenuFilter(category) {
    const valid = ["all", "coffee", "bakery", "mains"];
    const selected = valid.includes(category) ? category : "all";
    $$(".filter-chip").forEach((button) => {
      const active = button.dataset.filter === selected;
      button.classList.toggle("is-selected", active);
      button.setAttribute("aria-pressed", String(active));
    });
    $$(".menu-card").forEach((card) => {
      card.hidden = selected !== "all" && card.dataset.category !== selected;
    });
  }

  function basketQuantity() {
    let total = 0;
    state.basket.forEach((quantity) => { total += quantity; });
    return total;
  }

  function updateBasketCount() {
    const count = $("#basketCount");
    if (count) count.textContent = String(basketQuantity());
  }

  function renderBasket() {
    const rows = $("#basketRows");
    const sendButton = $("#sendOrder");
    if (!rows) return;
    rows.replaceChildren();

    if (state.basket.size === 0) {
      const empty = document.createElement("p");
      empty.className = "basket-empty";
      empty.textContent = "Your list is empty. Add something from the menu to get started.";
      rows.append(empty);
      if (sendButton) sendButton.disabled = true;
      updateBasketCount();
      return;
    }

    state.basket.forEach((quantity, item) => {
      const row = document.createElement("div");
      row.className = "basket-row";
      const name = document.createElement("span");
      name.className = "basket-row-name";
      name.textContent = item;
      const controls = document.createElement("div");
      controls.className = "basket-controls";
      controls.setAttribute("aria-label", item + " quantity controls");

      const remove = document.createElement("button");
      remove.type = "button";
      remove.dataset.basketAction = "decrease";
      remove.dataset.item = item;
      remove.setAttribute("aria-label", "Remove one " + item);
      remove.textContent = "−";

      const value = document.createElement("span");
      value.textContent = String(quantity);
      value.setAttribute("aria-live", "polite");

      const add = document.createElement("button");
      add.type = "button";
      add.dataset.basketAction = "increase";
      add.dataset.item = item;
      add.setAttribute("aria-label", "Add one " + item);
      add.textContent = "+";

      controls.append(remove, value, add);
      row.append(name, controls);
      rows.append(row);
    });

    if (sendButton) sendButton.disabled = false;
    updateBasketCount();
  }

  function addToBasket(item) {
    if (!item) return;
    state.basket.set(item, Math.min((state.basket.get(item) || 0) + 1, 30));
    renderBasket();
    showToast(item + " added to your list.");
  }

  function updateBasketItem(item, change) {
    const next = (state.basket.get(item) || 0) + change;
    if (next <= 0) state.basket.delete(item);
    else state.basket.set(item, Math.min(next, 30));
    renderBasket();
  }

  function openDialog(dialog) {
    if (!dialog) return;
    if (typeof dialog.showModal === "function") {
      if (!dialog.open) dialog.showModal();
    } else dialog.setAttribute("open", "");
    document.body.classList.add("dialog-open");
  }

  function closeDialog(dialog) {
    if (!dialog) return;
    if (typeof dialog.close === "function" && dialog.open) dialog.close();
    else dialog.removeAttribute("open");
    if (!$("dialog[open]")) document.body.classList.remove("dialog-open");
  }

  function closeMobileMenu() {
    const toggle = $("#menuToggle");
    const nav = $("#primaryNav");
    if (!toggle || !nav) return;
    toggle.setAttribute("aria-expanded", "false");
    toggle.setAttribute("aria-label", "Open navigation");
    nav.classList.remove("is-open");
  }

  function makeWhatsAppUrl(message) {
    return "https://wa.me/" + PHONE + "?text=" + encodeURIComponent(message);
  }

  function openWhatsApp(message) {
    const url = makeWhatsAppUrl(message);
    const opened = window.open(url, "_blank");
    if (opened) opened.opener = null;
    else window.location.href = url;
  }

  function localDateString(date = new Date()) {
    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, "0");
    const day = String(date.getDate()).padStart(2, "0");
    return year + "-" + month + "-" + day;
  }

  function setupCakeDate() {
    const dateInput = $("#cakeDate");
    if (dateInput) dateInput.min = localDateString();
  }

  function setupFulfilment() {
    const select = $("#fulfilment");
    const wrapper = $("#deliveryLocationWrap");
    const location = $("#deliveryLocation");
    if (!select || !wrapper || !location) return;
    const isDelivery = select.value === "Delivery";
    wrapper.classList.toggle("is-visible", isDelivery);
    location.required = isDelivery;
    if (!isDelivery) location.value = "";
  }

  function setupForms() {
    const cakeForm = $("#cakeEnquiryForm");
    cakeForm?.addEventListener("submit", (event) => {
      event.preventDefault();
      if (!cakeForm.reportValidity()) return;
      const data = new FormData(cakeForm);
      const name = String(data.get("cakeName") || "").trim();
      const date = String(data.get("cakeDate") || "");
      const occasion = String(data.get("cakeOccasion") || "");
      const size = String(data.get("cakeSize") || "").trim();
      const flavour = String(data.get("cakeFlavour") || "").trim();
      const message = String(data.get("cakeMessage") || "").trim();
      const notes = String(data.get("cakeNotes") || "").trim();
      const hasReference = data.get("cakeReference") === "on";

      const lines = [
        "Hello Master's Cafe, I'd like to enquire about a cake.",
        "",
        "Name: " + name,
        "Date needed: " + date,
        "Occasion: " + occasion,
        "Size / servings: " + size,
        "Preferred flavour: " + (flavour || "Please advise"),
        "Message on cake: " + (message || "None specified"),
        "Other details: " + (notes || "None"),
        "Reference photo: " + (hasReference ? "I will attach it in this chat." : "Not at the moment."),
        "",
        "Please confirm availability, options, lead time and pricing. Thank you."
      ];
      const feedback = $("#cakeFeedback");
      if (feedback) feedback.textContent = "Opening WhatsApp with your enquiry…";
      openWhatsApp(lines.join("\n"));
    });

    const orderForm = $("#orderForm");
    orderForm?.addEventListener("submit", (event) => {
      event.preventDefault();
      if (state.basket.size === 0) {
        showToast("Add an item before continuing.");
        return;
      }
      if (!orderForm.reportValidity()) return;
      const data = new FormData(orderForm);
      const name = String(data.get("orderName") || "").trim();
      const fulfilment = String(data.get("fulfilment") || "Pickup");
      const location = String(data.get("deliveryLocation") || "").trim();
      const notes = String(data.get("orderNotes") || "").trim();
      const itemLines = [...state.basket.entries()].map(([item, quantity]) => "- " + item + " x " + quantity);
      const lines = [
        "Hello Master's Cafe, I'd like to place an order.",
        "",
        "Name: " + name,
        "Order type: " + fulfilment,
        ...(fulfilment === "Delivery" ? ["Delivery location: " + location] : []),
        "",
        "My order:",
        ...itemLines,
        "",
        "Additional notes: " + (notes || "None"),
        "",
        "Please confirm availability, delivery or pickup details, and the total. Thank you."
      ];
      openWhatsApp(lines.join("\n"));
    });
  }

  const legalContent = {
    privacy: [
      "<h3>Privacy notice for this demo</h3>",
      "<p>This website concept is designed for Master's Coffee House &amp; Bakery, Meru. It does not submit or store cake enquiries or food orders on a website server. When you use an order or enquiry action, the details you enter are placed into a WhatsApp message addressed to the café's listed contact number. WhatsApp is a separate service with its own privacy terms.</p>",
      "<p>The language preference may be saved in your browser's local storage so the site can remember English or Kiswahili on your next visit. This demo does not include advertising trackers or analytics cookies.</p>",
      "<p>Do not include sensitive personal information in an order or cake enquiry. Before launch, the business owner should review and approve the final privacy notice, contact details, data-handling arrangements and any analytics or third-party services added to the site.</p>",
      "<p>Contact: masterscafemeru@gmail.com · +254 710 125 443.</p>",
      "<h3>Marketing messages</h3>",
      "<p>This demo does not subscribe visitors to marketing messages. Any future promotions or broadcast list must use a clear, optional opt-in and provide a way to stop receiving messages.</p>"
    ].join(""),
    terms: [
      "<h3>Website demo terms</h3>",
      "<p>This is a demonstration website. Menu items are examples drawn from public customer mentions and are not a confirmed live menu. Prices are not displayed. Availability, portions, ingredients, allergens, delivery zones, fees, payment methods, opening hours and cake lead times must be confirmed directly with Master's before an order is accepted.</p>",
      "<p>Submitting an order or cake enquiry opens WhatsApp and does not itself confirm an order, reservation, delivery slot or cake booking. The café must reply and confirm the details and total price.</p>",
      "<p>Illustrative photographs are not photographs of the Meru branch or guaranteed representations of its products. They must be replaced with approved business photography before public launch.</p>",
      "<p>Any offers, discounts or promotional terms must be confirmed by the business and shown with their valid dates and conditions.</p>",
      "<h3>Owner approval</h3>",
      "<p>The final public website, official business name, brand assets, branch details, contact information, content, terms and privacy notice require approval from the business owner.</p>"
    ].join("")
  };

  function setupLegalDialogs() {
    const dialog = $("#legalDialog");
    const title = $("#legalTitle");
    const content = $("#legalCopy");
    $$("[data-legal]").forEach((button) => {
      button.addEventListener("click", () => {
        const type = button.dataset.legal;
        if (!legalContent[type] || !dialog || !title || !content) return;
        title.textContent = type === "privacy" ? "Privacy notice" : "Website terms";
        content.innerHTML = legalContent[type];
        openDialog(dialog);
      });
    });
  }

  function setupDialogControls() {
    $$("[data-close-dialog]").forEach((button) => {
      button.addEventListener("click", () => closeDialog(button.closest("dialog")));
    });
    $$("dialog").forEach((dialog) => {
      dialog.addEventListener("close", () => {
        if (!$("dialog[open]")) document.body.classList.remove("dialog-open");
      });
      dialog.addEventListener("click", (event) => {
        if (event.target === dialog) closeDialog(dialog);
      });
    });
  }

  function setupNavigation() {
    const toggle = $("#menuToggle");
    const nav = $("#primaryNav");
    toggle?.addEventListener("click", () => {
      const isOpen = toggle.getAttribute("aria-expanded") === "true";
      toggle.setAttribute("aria-expanded", String(!isOpen));
      toggle.setAttribute("aria-label", isOpen ? "Open navigation" : "Close navigation");
      nav?.classList.toggle("is-open", !isOpen);
    });
    $$("#primaryNav a").forEach((link) => link.addEventListener("click", closeMobileMenu));
  }

  function setupMenu() {
    $$(".filter-chip").forEach((button) => {
      button.addEventListener("click", () => setMenuFilter(button.dataset.filter));
    });
    $$("[data-filter-link]").forEach((link) => {
      link.addEventListener("click", () => setMenuFilter(link.dataset.filterLink));
    });
    $$(".add-to-order").forEach((button) => {
      button.addEventListener("click", () => addToBasket(button.dataset.item));
    });
    $("#basketRows")?.addEventListener("click", (event) => {
      const button = event.target.closest("button[data-basket-action]");
      if (!button) return;
      updateBasketItem(button.dataset.item, button.dataset.basketAction === "increase" ? 1 : -1);
    });
    $("#openBasket")?.addEventListener("click", () => {
      renderBasket();
      openDialog($("#basketDialog"));
    });
    $("#fulfilment")?.addEventListener("change", setupFulfilment);
  }

  function setupLanguage() {
    applyLanguage(getSavedLanguage());
    $("#languageToggle")?.addEventListener("click", () => {
      applyLanguage(state.language === "en" ? "sw" : "en");
    });
  }

  function init() {
    const year = $("#currentYear");
    if (year) year.textContent = String(new Date().getFullYear());
    setupLanguage();
    setupNavigation();
    setupMenu();
    setupForms();
    setupCakeDate();
    setupFulfilment();
    setupLegalDialogs();
    setupDialogControls();
    renderBasket();
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init, { once: true });
  else init();
})();