const papersList = document.querySelector("#papers-list");
const filterBar = document.querySelector("#paper-filters");
const paperCount = document.querySelector("#paper-count");

const koreanPaperAliases = {
  "웨이퍼": "wafer",
  "웨이퍼제조": "wafer",
  "산화": "oxidation",
  "산화공정": "oxidation",
  "포토": "photolithography",
  "포토공정": "photolithography",
  "식각": "etching",
  "식각공정": "etching",
  "증착": "deposition",
  "증착이온주입": "deposition",
  "증착·이온주입": "deposition",
  "증착및이온주입": "deposition",
  "금속배선": "metallization",
  "eds": "eds",
  "eds검사": "eds",
  "패키징": "packaging",
  "패키지": "packaging"
};

function resolvePaperSlug(rawHash) {
  if (!rawHash) return null;
  let value = String(rawHash).replace(/^#/, "");
  try {
    value = decodeURIComponent(value);
  } catch (error) {
    /* keep raw value */
  }
  value = value.trim().toLowerCase();
  if (!value) return null;

  for (const key of paperOrder) {
    const slug = paperSlugs[key];
    const keyLower = key.toLowerCase();
    const keyDash = keyLower.replace(/[^a-z0-9]+/g, "-");
    const keyFlat = keyLower.replace(/[^a-z0-9]+/g, "");
    if (value === slug || value === keyLower || value === keyDash || value === keyFlat) {
      return slug;
    }
  }

  return koreanPaperAliases[value.replace(/\s+/g, "")] || null;
}

function renderPaperFilters() {
  if (!filterBar) return;

  const filters = [
    { slug: "all", label: `전체 (${paperOrder.length})` },
    ...paperOrder.map((key) => ({
      slug: paperSlugs[key],
      label: paperProcessMeta[key].short
    }))
  ];

  filterBar.innerHTML = filters.map(({ slug, label }) => `
    <button type="button" class="paper-filter ${slug === "all" ? "is-active" : ""}" data-filter="${slug}" aria-pressed="${slug === "all" ? "true" : "false"}">${label}</button>
  `).join("");
}

function renderPaperCards() {
  if (!papersList) return;

  papersList.innerHTML = paperOrder.map((key) => {
    const slug = paperSlugs[key];
    const meta = paperProcessMeta[key];
    const dive = topicDeepDive[key];
    if (!dive) return "";

    const metricItems = dive.metrics.map(({ label, value }) => `
      <div class="paper-metric">
        <span>${label}</span>
        <strong>${value}</strong>
      </div>
    `).join("");

    const links = dive.paper.links.map(({ label, url }) => {
      const linkLabel = label.includes("↗") ? label : `${label} ↗`;
      return `
      <a href="${url}" target="_blank" rel="noopener noreferrer">${linkLabel}</a>
    `;
    }).join("");

    return `
      <article class="paper-card" id="paper-${slug}" data-slug="${slug}" data-process="${key}">
        <header class="paper-card-header">
          <span class="paper-badge">${meta.badge}</span>
          <span class="paper-process-name">${meta.short}</span>
          <h2 class="paper-subtitle">${dive.subtitle}</h2>
        </header>
        <div class="paper-figure">
          ${dive.svg}
        </div>
        <div class="paper-metrics">
          ${metricItems}
        </div>
        <div class="paper-tradeoff">
          <strong>트레이드오프</strong>
          <p>${dive.tradeoff}</p>
        </div>
        <div class="paper-summary">
          <strong>논문 핵심 요약</strong>
          <p>${dive.paperNote}</p>
        </div>
        <footer class="paper-source">
          <p class="paper-source-kicker">출처 &amp; 원문 보기</p>
          <p class="paper-title">${dive.paper.title}</p>
          <p class="paper-meta">${dive.paper.meta}</p>
          <div class="paper-links">
            ${links}
          </div>
        </footer>
      </article>
    `;
  }).join("");
}

let activePaperFilter = "all";

function applyPaperFilter(slug, options = {}) {
  const validSlugs = Object.values(paperSlugs);
  const nextFilter = slug === "all" || validSlugs.includes(slug) ? slug : "all";
  activePaperFilter = nextFilter;

  if (filterBar) {
    filterBar.querySelectorAll(".paper-filter").forEach((button) => {
      const isActive = button.dataset.filter === nextFilter;
      button.classList.toggle("is-active", isActive);
      button.setAttribute("aria-pressed", String(isActive));
    });
  }

  let visibleCount = 0;
  if (papersList) {
    papersList.querySelectorAll(".paper-card").forEach((card) => {
      const isVisible = nextFilter === "all" || card.dataset.slug === nextFilter;
      card.hidden = !isVisible;
      if (isVisible) visibleCount += 1;
    });
  }

  if (paperCount) {
    if (nextFilter === "all") {
      paperCount.textContent = `전체 ${paperOrder.length}편의 논문 카드를 표시 중입니다.`;
    } else {
      const key = paperOrder.find((item) => paperSlugs[item] === nextFilter);
      const label = key ? paperProcessMeta[key].short : nextFilter;
      paperCount.textContent = `${label} 논문 카드 ${visibleCount}편을 표시 중입니다. (전체 보기는 '전체' 선택)`;
    }
  }

  if (options.updateHash !== false) {
    const nextHash = nextFilter === "all" ? "" : `#${nextFilter}`;
    const nextUrl = `${window.location.pathname}${window.location.search}${nextHash}`;
    if (window.location.hash !== nextHash) {
      window.history.replaceState(null, "", nextUrl);
    }
  }

  if (options.scroll) {
    if (nextFilter === "all") {
      window.scrollTo({ top: 0, behavior: "smooth" });
    } else {
      const target = document.getElementById(`paper-${nextFilter}`);
      if (target) target.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  }
}

if (filterBar) {
  filterBar.addEventListener("click", (event) => {
    const button = event.target.closest(".paper-filter");
    if (!button) return;
    applyPaperFilter(button.dataset.filter, { scroll: true });
  });
}

window.addEventListener("hashchange", () => {
  const slug = resolvePaperSlug(window.location.hash);
  applyPaperFilter(slug || "all", { updateHash: false, scroll: Boolean(slug) });
});

renderPaperFilters();
renderPaperCards();

const initialSlug = resolvePaperSlug(window.location.hash);
applyPaperFilter(initialSlug || "all", { updateHash: false, scroll: Boolean(initialSlug) });
