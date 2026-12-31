async function loadStarredRepositories() {
  const list = document.querySelector("#starred");
  const status = document.querySelector("#status");

  try {
    const response = await fetch("events.json");
    if (!response.ok) {
      throw new Error(`Could not load repository data (${response.status}).`);
    }

    const repositories = await response.json();
    if (!Array.isArray(repositories)) {
      throw new Error("Repository data must be a list.");
    }

    repositories.forEach((repository) => {
      const item = document.createElement("li");
      const link = document.createElement("a");
      const starredDate = document.createElement("span");

      link.href = `https://github.com/${repository.name}`;
      link.textContent = repository.name;
      starredDate.textContent = ` — starred ${repository.starred}`;
      item.append(link, starredDate);
      list.append(item);
    });

    status.textContent =
      repositories.length === 0 ? "No starred repositories yet." : "";
  } catch (error) {
    status.textContent = "Could not load starred repositories.";
    console.error(error);
  }
}

loadStarredRepositories();
