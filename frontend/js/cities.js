(function () {
  "use strict";

  const scriptUrl = document.currentScript?.src || new URL("js/cities.js", location.href).href;
  const dataUrl = new URL("../data/saudi-cities.json", scriptUrl).href;
  const SELECTOR = 'select[name="city"], select#lawyer-city, select[data-city-filter]';
  const POPULAR = ["الرياض", "جدة", "مكة المكرمة", "المدينة المنورة", "الدمام", "الخبر", "الطائف", "أبها", "تبوك", "حائل", "بريدة"];
  const englishAliases = new Map([["حائل", "Hail"]]);
  let records = null;
  let namesByValue = new Map();
  let loading = null;
  let observer;

  const language = () => window.MOWAKAL_I18N?.language || "ar";
  const normalize = (value) => String(value || "").normalize("NFD").replace(/[\u064B-\u065F\u0670\u0640]/g, "").toLocaleLowerCase().replace(/\s+/g, " ").trim();
  const englishName = (city) => englishAliases.get(city.name_ar) || city.name_en || city.name_ar;
  const displayName = (city) => language() === "en" ? englishName(city) : city.name_ar;
  const uiText = (ar, en) => language() === "en" ? en : ar;

  async function load() {
    if (records) return records;
    if (loading) return loading;
    loading = fetch(dataUrl, { headers: { Accept: "application/json" }, cache: "force-cache" })
      .then((response) => {
        if (!response.ok) throw new Error("Could not load the city directory");
        return response.json();
      })
      .then((rows) => {
        const seen = new Set();
        records = rows.filter((row) => row && row.name_ar).filter((row) => {
          const key = normalize(row.name_ar);
          if (seen.has(key)) return false;
          seen.add(key);
          return true;
        });
        records.sort((a, b) => normalize(a.name_ar).localeCompare(normalize(b.name_ar), "ar"));
        namesByValue = new Map();
        records.forEach((city) => { namesByValue.set(normalize(city.name_ar), city.name_ar); if (city.name_en) namesByValue.set(normalize(city.name_en), city.name_ar); namesByValue.set(normalize(englishName(city)), city.name_ar); });
        document.querySelectorAll("[data-city-picker]").forEach(syncDisplay);
        return records;
      })
      .catch((error) => { loading = null; throw error; });
    return loading;
  }

  function option(select, value, label, selected) {
    const item = new Option(label, value, selected, selected);
    select.add(item);
  }

  function setSelected(select, input, city, fireChange = true) {
    const placeholder = select.dataset.cityPlaceholder || "";
    select.replaceChildren(new Option(placeholder, "", true, false));
    option(select, city.name_ar, displayName(city), true);
    select.value = city.name_ar;
    input.value = displayName(city);
    input.dataset.citySelected = city.name_ar;
    input.setCustomValidity("");
    closeList(input.closest("[data-city-picker]"));
    if (fireChange) select.dispatchEvent(new Event("change", { bubbles: true }));
    if (fireChange) input.dispatchEvent(new Event("change", { bubbles: true }));
  }

  function syncDisplay(picker) {
    const input = picker.querySelector("[data-city-input]");
    const select = picker.querySelector("select");
    if (!input || !select) return;
    const value = select.value;
    if (!value) { input.value = ""; delete input.dataset.citySelected; return; }
    const city = records?.find((item) => normalize(item.name_ar) === normalize(value) || normalize(item.name_en) === normalize(value));
    if (city) setSelected(select, input, city, false);
    else { input.value = select.selectedOptions[0]?.textContent || value; input.dataset.citySelected = value; }
  }

  function closeList(picker) {
    if (!picker) return;
    const list = picker.querySelector("[data-city-options]");
    const input = picker.querySelector("[data-city-input]");
    list?.replaceChildren();
    list?.setAttribute("hidden", "");
    input?.setAttribute("aria-expanded", "false");
    picker.dataset.activeIndex = "-1";
  }

  function renderList(picker, query) {
    const list = picker.querySelector("[data-city-options]");
    const input = picker.querySelector("[data-city-input]");
    const norm = normalize(query);
    const matches = !records ? [] : norm.length < 1
      ? POPULAR.map((name) => records.find((city) => city.name_ar === name)).filter(Boolean)
      : records.filter((city) => normalize(city.name_ar).includes(norm) || normalize(city.name_en).includes(norm) || normalize(englishName(city)).includes(norm)).slice(0, 12);
    list.replaceChildren();
    if (!matches.length) {
      const empty = document.createElement("div");
      empty.className = "city-picker__empty";
      empty.textContent = records ? uiText("لم نعثر على مدينة مطابقة", "No matching city found") : uiText("جارٍ تحميل المدن…", "Loading cities…");
      list.append(empty);
    } else {
      matches.forEach((city, index) => {
        const button = document.createElement("button");
        button.type = "button";
        button.className = "city-picker__option";
        button.setAttribute("role", "option");
        button.setAttribute("aria-selected", "false");
        button.dataset.cityIndex = String(index);
        button.dataset.cityName = city.name_ar;
        button.textContent = displayName(city);
        button.addEventListener("click", () => setSelected(picker.querySelector("select"), input, city));
        list.append(button);
      });
    }
    list.removeAttribute("hidden");
    input.setAttribute("aria-expanded", "true");
    picker.dataset.activeIndex = "-1";
  }

  function enhance(select) {
    if (!(select instanceof HTMLSelectElement) || select.dataset.cityEnhanced === "true" || !select.parentElement) return;
    const parent = select.parentNode;
    select.dataset.cityEnhanced = "true";
    const originalId = select.id;
    const placeholder = select.querySelector('option[value=""]')?.textContent || select.options[0]?.textContent || uiText("اختر المدينة", "Choose a city");
    select.dataset.cityPlaceholder = placeholder;
    const selectedValue = select.value;
    const selectedLabel = select.selectedOptions[0]?.textContent || "";
    const picker = document.createElement("div");
    picker.className = "city-picker";
    picker.dataset.cityPicker = "";
    picker.dataset.activeIndex = "-1";
    const input = document.createElement("input");
    input.type = "search";
    input.className = "input city-picker__input";
    input.dataset.cityInput = "";
    input.autocomplete = "off";
    input.spellcheck = false;
    input.placeholder = placeholder;
    input.setAttribute("role", "combobox");
    input.setAttribute("aria-autocomplete", "list");
    input.setAttribute("aria-expanded", "false");
    input.setAttribute("aria-haspopup", "listbox");
    input.required = select.required;
    if (originalId) {
      input.id = originalId;
      select.removeAttribute("id");
    }
    const ownerLabel = select.closest("label") || document.querySelector('label[for="' + CSS.escape(originalId || "") + '"]');
    const labelText = ownerLabel?.querySelector(".sr-only")?.textContent || ownerLabel?.childNodes?.[0]?.textContent?.trim() || select.getAttribute("aria-label");
    if (labelText) input.setAttribute("aria-label", labelText);
    const list = document.createElement("div");
    list.className = "city-picker__options";
    list.dataset.cityOptions = "";
    list.id = (originalId || "city") + "-options";
    list.setAttribute("role", "listbox");
    list.hidden = true;
    input.setAttribute("aria-controls", list.id);
    parent.replaceChild(picker, select);
    picker.append(input, list, select);
    select.classList.add("city-picker__value");
    select.setAttribute("aria-hidden", "true");
    select.tabIndex = -1;
    select.required = false;
    select.replaceChildren(new Option(placeholder, "", true, false));
    if (selectedValue) {
      const existing = new Option(selectedLabel, selectedValue, true, true);
      select.add(existing);
      select.value = selectedValue;
      input.value = selectedLabel;
      input.dataset.citySelected = selectedValue;
    }

    input.addEventListener("focus", () => {
      load().then(() => { syncDisplay(picker); renderList(picker, input.value); }).catch(() => renderList(picker, input.value));
    });
    input.addEventListener("input", () => {
      input.setCustomValidity("");
      delete input.dataset.citySelected;
      select.value = "";
      select.dispatchEvent(new Event("change", { bubbles: true }));
      load().then(() => renderList(picker, input.value)).catch(() => renderList(picker, input.value));
    });
    input.addEventListener("keydown", (event) => {
      const choices = [...list.querySelectorAll("[data-city-index]")];
      let index = Number(picker.dataset.activeIndex || -1);
      if (event.key === "ArrowDown" && choices.length) { event.preventDefault(); index = Math.min(index + 1, choices.length - 1); }
      else if (event.key === "ArrowUp" && choices.length) { event.preventDefault(); index = Math.max(index - 1, 0); }
      else if (event.key === "Enter" && index >= 0 && choices[index]) { event.preventDefault(); choices[index].click(); return; }
      else if (event.key === "Escape") { closeList(picker); return; }
      else return;
      picker.dataset.activeIndex = String(index);
      choices.forEach((item, itemIndex) => {
        item.setAttribute("aria-selected", String(itemIndex === index));
        if (itemIndex === index) item.scrollIntoView({ block: "nearest" });
      });
    });
    const form = select.form;
    form?.addEventListener("submit", (event) => {
      if (input.value.trim() && !select.value) {
        input.setCustomValidity(uiText("اختر مدينة من القائمة المقترحة.", "Choose a city from the suggestions."));
        input.reportValidity();
        event.preventDefault();
      }
    }, true);
    form?.addEventListener("reset", () => setTimeout(() => { input.value = ""; select.value = ""; delete input.dataset.citySelected; closeList(picker); }, 0));
    if (selectedValue) load().then(() => syncDisplay(picker)).catch(() => {});
  }

  function init(root = document) {
    root.querySelectorAll?.(SELECTOR).forEach(enhance);
  }

  async function select(selectOrInput, value, fireChange = true) {
    const rows = await load();
    const picker = selectOrInput.closest("[data-city-picker]");
    const selectElement = picker?.querySelector("select") || selectOrInput;
    const input = picker?.querySelector("[data-city-input]");
    const city = rows.find((item) => normalize(item.name_ar) === normalize(value) || normalize(item.name_en) === normalize(value));
    if (!city || !input) return false;
    setSelected(selectElement, input, city, fireChange);
    return true;
  }

  document.addEventListener("click", (event) => {
    document.querySelectorAll("[data-city-picker]").forEach((picker) => { if (!picker.contains(event.target)) closeList(picker); });
  });
  window.addEventListener("mowakal:languagechange", () => {
    if (language() === "en") load().catch(() => {});
    document.querySelectorAll("[data-city-picker]").forEach(syncDisplay);
  });

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", () => init(), { once: true });
  else init();
  observer = new MutationObserver((items) => items.forEach((item) => item.addedNodes.forEach((node) => {
    if (node.nodeType !== Node.ELEMENT_NODE) return;
    if (node.matches?.(SELECTOR)) enhance(node);
    else init(node);
  })));
  observer.observe(document.documentElement, { childList: true, subtree: true });
  window.MOWAKAL_CITIES = { load, init, select, canonical: (value) => namesByValue.get(normalize(value)) || "", get records() { return records || []; } };
})();
