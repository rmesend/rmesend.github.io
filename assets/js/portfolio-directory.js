function normalizeProjectText(value) {
  return value
    .normalize("NFD")
    .replace(/\p{Diacritic}/gu, "")
    .toLocaleLowerCase("es");
}

document.querySelectorAll("[data-portfolio-directory]").forEach((directory) => {
  const filters = directory.querySelector("[data-project-filters]");
  const query = filters.elements.query;
  const category = filters.elements.category;
  const status = filters.elements.status;
  const count = directory.querySelector("[data-project-count]");
  const empty = directory.querySelector("[data-project-empty]");
  const groups = Array.from(directory.querySelectorAll("[data-project-group]"), (group) => ({
    group,
    projects: Array.from(group.querySelectorAll("[data-project]"), (element) => ({
      element,
      text: normalizeProjectText(element.textContent + " " + element.dataset.category),
      category: element.dataset.category,
      status: element.dataset.status,
    })),
  }));

  function updateDirectory() {
    const terms = normalizeProjectText(query.value.trim()).split(/\s+/).filter(Boolean);
    let visible = 0;

    groups.forEach(({ group, projects }) => {
      let matchesInGroup = 0;
      projects.forEach((project) => {
        const matches =
          (!category.value || project.category === category.value) &&
          (!status.value || project.status === status.value) &&
          terms.every((term) => project.text.includes(term));
        project.element.hidden = !matches;
        if (matches) matchesInGroup += 1;
      });
      group.hidden = matchesInGroup === 0;
      visible += matchesInGroup;
    });

    const resultCount = visible === 1 ? "1 proyecto" : `${visible} proyectos`;
    if (count.textContent !== resultCount) count.textContent = resultCount;
    empty.hidden = visible > 0;
  }

  query.addEventListener("input", updateDirectory);
  category.addEventListener("change", updateDirectory);
  status.addEventListener("change", updateDirectory);
  filters.addEventListener("submit", (event) => event.preventDefault());
  filters.addEventListener("reset", () => setTimeout(updateDirectory, 0));
  filters.hidden = false;
  updateDirectory();
});
