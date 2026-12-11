(() => {
  const root = document.querySelector("[data-coffee]");
  const filters = root.querySelector("[data-filters]");
  const grid = root.querySelector("[data-grid]");
  const order = root.querySelector("[data-order]");
  const dialog = root.querySelector("[data-dialog]");
  const cards = [...grid.querySelectorAll("[data-recipe]")];
  const facets = ["category", "orientation", "filter"];
  const votesKey = "rmesend-coffee-votes";
  const nameKey = "rmesend-coffee-name";
  function read(key, fallback) {
    try { return JSON.parse(localStorage.getItem(key)) ?? fallback; }
    catch { return fallback; }
  }
  function save(key, value) {
    try { localStorage.setItem(key, JSON.stringify(value)); }
    catch { /* The current session still works. */ }
  }
  const stored = read(votesKey, []);
  const votes = new Set(Array.isArray(stored) ? stored : []);
  const score = (card) => Number(card.dataset.votes) + Number(votes.has(card.dataset.id));
  function render() {
    const selected = new FormData(filters);
    let visible = 0;
    const sorted = [...cards].sort((a, b) => order.value === "name"
      ? a.dataset.title.localeCompare(b.dataset.title, "es")
      : score(b) - score(a));
    sorted.forEach((card) => {
      const voted = votes.has(card.dataset.id);
      card.hidden = (selected.has("mine") && !voted) || facets.some((facet) => selected.get(facet) && selected.get(facet) !== card.dataset[facet]);
      if (!card.hidden) visible += 1;
      card.querySelector(".coffee-vote").setAttribute("aria-pressed", String(voted));
      card.querySelector("[data-vote-count]").textContent = score(card);
    });
    if (sorted.some((card, index) => grid.children[index] !== card)) {
      const focused = grid.contains(document.activeElement) ? document.activeElement : null;
      grid.append(...sorted);
      focused?.focus();
    }
    root.querySelector("[data-count]").textContent = visible === 1 ? "1 receta" : `${visible} recetas`;
    root.querySelector("[data-empty]").hidden = visible !== 0;
  }
  filters.addEventListener("change", render);
  filters.addEventListener("reset", () => setTimeout(render, 0));
  order.addEventListener("change", render);
  grid.addEventListener("click", (event) => {
    const button = event.target.closest(".coffee-vote");
    if (!button) return;
    const id = button.closest("[data-recipe]").dataset.id;
    if (votes.has(id)) votes.delete(id);
    else votes.add(id);
    save(votesKey, [...votes]);
    render();
  });
  root.querySelectorAll("[data-pick]").forEach((button) => button.addEventListener("click", () => {
    filters.elements.category.value = button.dataset.pick;
    render();
    root.querySelector(".coffee-body").scrollIntoView({ block: "start" });
  }));
  root.querySelector("[data-next]")?.addEventListener("click", () => {
    const banners = root.querySelector("[data-banners]");
    banners.append(banners.firstElementChild);
    banners.scrollLeft = 0;
  });
  let reader = read(nameKey, "");
  const greeting = dialog.querySelector("[data-greeting]");
  function join() {
    if (dialog.open) return;
    dialog.querySelector("input").value = reader;
    greeting.hidden = !reader;
    greeting.textContent = reader ? `Hola, ${reader}.` : "";
    dialog.showModal();
  }
  root.querySelector("[data-join]")?.addEventListener("click", join);
  function openJoinLink() {
    if (location.hash === "#join") {
      history.replaceState(null, "", location.pathname + location.search);
      join();
    }
  }
  addEventListener("hashchange", openJoinLink);
  dialog.querySelector("form").addEventListener("submit", (event) => {
    if (event.submitter?.value !== "join") return;
    reader = dialog.querySelector("input").value.trim();
    save(nameKey, reader);
  });
  render();
  openJoinLink();
})();
