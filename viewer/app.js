const state = {
  pages: [],
  graph: { nodes: [], edges: [] },
  activeSlug: "",
  query: ""
};

const els = {
  search: document.querySelector("#searchInput"),
  pageList: document.querySelector("#pageList"),
  pageTitle: document.querySelector("#pageTitle"),
  pageTags: document.querySelector("#pageTags"),
  pageContent: document.querySelector("#pageContent"),
  copySlug: document.querySelector("#copySlug"),
  canvas: document.querySelector("#graphCanvas"),
  graphStats: document.querySelector("#graphStats"),
  graphLegend: document.querySelector("#graphLegend")
};

function markdownToHtml(markdown) {
  const lines = markdown
    .replace(/^---[\s\S]*?---\n/, "")
    .split("\n");
  const html = [];
  let inList = false;
  let inTable = false;
  let tableRows = [];

  const closeList = () => {
    if (inList) {
      html.push("</ul>");
      inList = false;
    }
  };

  const flushTable = () => {
    if (!inTable) return;
    const rows = tableRows
      .filter((row) => !/^\|\s*-+/.test(row))
      .map((row, index) => {
        const cells = row
          .split("|")
          .slice(1, -1)
          .map((cell) => cell.trim());
        const tag = index === 0 ? "th" : "td";
        return `<tr>${cells.map((cell) => `<${tag}>${inline(cell)}</${tag}>`).join("")}</tr>`;
      });
    html.push(`<table>${rows.join("")}</table>`);
    tableRows = [];
    inTable = false;
  };

  for (const rawLine of lines) {
    const line = rawLine.trim();
    if (line.startsWith("|") && line.endsWith("|")) {
      closeList();
      inTable = true;
      tableRows.push(line);
      continue;
    }
    flushTable();

    if (!line) {
      closeList();
      continue;
    }
    if (line.startsWith("# ")) {
      closeList();
      html.push(`<h1>${inline(line.slice(2))}</h1>`);
    } else if (line.startsWith("## ")) {
      closeList();
      html.push(`<h2>${inline(line.slice(3))}</h2>`);
    } else if (line.startsWith("### ")) {
      closeList();
      html.push(`<h3>${inline(line.slice(4))}</h3>`);
    } else if (line.startsWith("- ")) {
      if (!inList) {
        html.push("<ul>");
        inList = true;
      }
      html.push(`<li>${inline(line.slice(2))}</li>`);
    } else if (/^\d+\.\s/.test(line)) {
      closeList();
      html.push(`<p>${inline(line.replace(/^\d+\.\s/, ""))}</p>`);
    } else {
      closeList();
      html.push(`<p>${inline(line)}</p>`);
    }
  }

  closeList();
  flushTable();
  return html.join("");
}

function escapeHtml(value) {
  return String(value)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#039;");
}

function inline(value) {
  return escapeHtml(value)
    .replace(/`([^`]+)`/g, "<code>$1</code>")
    .replace(/\[([^\]]+)\]\(([^)]+)\)/g, '<a href="#" data-page-link="$2">$1</a>');
}

function filteredPages() {
  const query = state.query.trim().toLowerCase();
  if (!query) return state.pages;
  return state.pages.filter((page) =>
    [page.title, page.summary, page.tags.join(" ")]
      .join(" ")
      .toLowerCase()
      .includes(query)
  );
}

function renderList() {
  const pages = filteredPages();
  els.pageList.innerHTML = pages
    .map((page) => `
      <button class="page-card ${page.slug === state.activeSlug ? "active" : ""}" data-slug="${page.slug}">
        <strong>${escapeHtml(page.title)}</strong>
        <span>${escapeHtml(page.summary)}</span>
      </button>
    `)
    .join("");
}

async function selectPage(slug) {
  state.activeSlug = slug;
  const page = state.pages.find((item) => item.slug === slug);
  if (!page) return;

  const response = await fetch(`/api/page/${encodeURIComponent(slug)}`);
  const payload = await response.json();
  els.pageTitle.textContent = page.title;
  els.pageTags.innerHTML = page.tags.map((tag) => `<span class="tag">${escapeHtml(tag)}</span>`).join(" ");
  els.pageContent.innerHTML = markdownToHtml(payload.markdown);
  renderList();
  drawGraph();
}

function drawGraph() {
  const canvas = els.canvas;
  const rect = canvas.getBoundingClientRect();
  const scale = window.devicePixelRatio || 1;
  canvas.width = Math.max(320, Math.floor(rect.width * scale));
  canvas.height = Math.max(240, Math.floor(rect.height * scale));
  const ctx = canvas.getContext("2d");
  ctx.scale(scale, scale);
  const width = canvas.width / scale;
  const height = canvas.height / scale;
  ctx.clearRect(0, 0, width, height);

  const nodes = state.graph.nodes;
  const radius = Math.min(width, height) * 0.32;
  const center = { x: width / 2, y: height / 2 };
  const positions = new Map();
  nodes.forEach((node, index) => {
    const angle = (Math.PI * 2 * index) / Math.max(nodes.length, 1) - Math.PI / 2;
    positions.set(node.id, {
      x: center.x + Math.cos(angle) * radius,
      y: center.y + Math.sin(angle) * radius
    });
  });

  ctx.lineWidth = 1.5;
  ctx.strokeStyle = "#aeb8b0";
  state.graph.edges.forEach((edge) => {
    const source = positions.get(edge.source);
    const target = positions.get(edge.target);
    if (!source || !target) return;
    ctx.beginPath();
    ctx.moveTo(source.x, source.y);
    ctx.lineTo(target.x, target.y);
    ctx.stroke();
  });

  nodes.forEach((node) => {
    const point = positions.get(node.id);
    const active = node.id === state.activeSlug;
    ctx.beginPath();
    ctx.fillStyle = active ? "#c45b36" : "#2c7a58";
    ctx.arc(point.x, point.y, active ? 11 : 8, 0, Math.PI * 2);
    ctx.fill();
    ctx.font = "12px system-ui, sans-serif";
    ctx.fillStyle = "#1c241f";
    ctx.textAlign = "center";
    ctx.fillText(node.title.slice(0, 14), point.x, point.y + 24);
  });

  els.graphStats.textContent = `${nodes.length} nodes, ${state.graph.edges.length} links`;
}

async function boot() {
  const [pagesResponse, graphResponse] = await Promise.all([
    fetch("/api/pages"),
    fetch("/api/graph")
  ]);
  state.pages = await pagesResponse.json();
  state.graph = await graphResponse.json();
  renderList();
  els.graphLegend.innerHTML = [...new Set(state.pages.flatMap((page) => page.tags))]
    .map((tag) => `<span class="tag">${escapeHtml(tag)}</span>`)
    .join("");
  if (state.pages[0]) {
    await selectPage(state.pages[0].slug);
  }
}

els.search.addEventListener("input", () => {
  state.query = els.search.value;
  renderList();
});

els.pageList.addEventListener("click", (event) => {
  const button = event.target.closest("[data-slug]");
  if (button) selectPage(button.dataset.slug);
});

els.pageContent.addEventListener("click", (event) => {
  const link = event.target.closest("[data-page-link]");
  if (!link) return;
  event.preventDefault();
  const slug = link.dataset.pageLink.replace(/\.md$/, "");
  selectPage(slug);
});

els.copySlug.addEventListener("click", async () => {
  if (state.activeSlug) {
    await navigator.clipboard.writeText(state.activeSlug);
    els.copySlug.textContent = "Copied";
    setTimeout(() => {
      els.copySlug.textContent = "Slug";
    }, 900);
  }
});

window.addEventListener("resize", drawGraph);

boot();
