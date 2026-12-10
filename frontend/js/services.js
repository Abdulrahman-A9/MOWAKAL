(function () {
  const data = window.MOWAKAL_DATA;
  const ui = window.MOWAKAL_UI;

  function escape(value) { return ui.escapeHtml(String(value ?? "")); }
  function label(value) {
    return document.documentElement.lang === "en" ? (window.MOWAKAL_I18N?.toEnglish(value) || value) : value;
  }

  function init() {
    const search = document.querySelector("[data-public-service-search]");
    const category = document.querySelector("[data-public-service-category]");
    const count = document.querySelector("[data-public-service-count]");
    const target = document.querySelector("[data-public-service-grid]");
    if (!search || !category || !count || !target) return;

    const activeServices = () => (data.services || []).filter((service) => service.active !== false);
    const categories = [...new Set(activeServices().map((service) => service.category).filter(Boolean))];
    category.insertAdjacentHTML("beforeend", categories.map((value) => '<option value="' + escape(value) + '">' + escape(value) + '</option>').join(""));

    const render = () => {
      const query = search.value.trim().toLocaleLowerCase();
      const selectedCategory = category.value;
      const results = activeServices().filter((service) => {
        const matchesCategory = !selectedCategory || service.category === selectedCategory;
        const searchValues = [service.name, service.description, service.category];
        if (document.documentElement.lang === "en") searchValues.push(...searchValues.map(label));
        const matchesSearch = !query || searchValues.join(" ").toLocaleLowerCase().includes(query);
        return matchesCategory && matchesSearch;
      });
      const english = document.documentElement.lang === "en";
      count.textContent = english ? `${results.length} ${results.length === 1 ? "service" : "services"}` : `${results.length} خدمة`;
      target.innerHTML = results.length ? results.map((service) => '<article class="card service-card"><span class="service-card__icon" aria-hidden="true">' + escape(service.icon || "⚖") + '</span><span class="badge badge--neutral">' + escape(service.category) + '</span><h2>' + escape(service.name) + '</h2><p>' + escape(service.description) + '</p><div class="service-card__footer"><span>' + escape(service.type || "خدمة قانونية") + '</span><a class="button button--primary button--small" href="service-request.html?service=' + encodeURIComponent(service.id) + '">طلب الخدمة</a></div></article>').join("") : '<div class="empty-state public-service-empty"><h2>لا توجد خدمات مطابقة</h2><p>جرّب تعديل البحث أو المجال.</p></div>';
    };

    search.addEventListener("input", render);
    category.addEventListener("change", render);
    window.addEventListener("mowakal:languagechange", render);
    render();
  }

  window.MOWAKAL_PUBLIC_SERVICES = { init, label };
})();
