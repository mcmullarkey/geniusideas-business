// Renders ideas.js into the page. You shouldn't need to touch this file.
(function () {
  const ideas = window.IDEAS || [];
  const [current, ...past] = ideas;
  const $ = (id) => document.getElementById(id);

  const embed = (videoId) => {
    const iframe = document.createElement("iframe");
    iframe.src = `https://www.youtube-nocookie.com/embed/${encodeURIComponent(videoId)}`;
    iframe.title = "YouTube video";
    iframe.allow = "accelerometer; clipboard-write; encrypted-media; gyroscope; picture-in-picture";
    iframe.allowFullscreen = true;
    iframe.loading = "lazy";
    return iframe;
  };

  const cell = (text, className) => {
    const td = document.createElement("td");
    td.textContent = text;
    if (className) td.className = className;
    return td;
  };

  // Idea of the week
  if (current) {
    $("idea-title").textContent = current.title;
    $("idea-pitch").textContent = current.pitch;
    if (current.youtube) $("idea-video").appendChild(embed(current.youtube));
    $("updated").textContent = current.date;
  } else {
    $("idea-title").textContent = "No ideas yet. Thinking very hard.";
  }

  // Archive table
  past.forEach((idea) => {
    const tr = document.createElement("tr");
    const titleCell = cell("");
    const b = document.createElement("b");
    b.textContent = idea.title;
    titleCell.appendChild(b);
    if (idea.youtube) {
      const a = document.createElement("a");
      a.href = `https://www.youtube.com/watch?v=${encodeURIComponent(idea.youtube)}`;
      a.target = "_blank";
      a.rel = "noopener";
      a.textContent = " [watch]";
      titleCell.appendChild(a);
    }
    tr.append(cell(idea.date, "date"), titleCell, cell(idea.pitch));
    $("archive-list").appendChild(tr);
  });
  if (!past.length) {
    const tr = document.createElement("tr");
    const td = cell("The vault is empty. For now.");
    td.colSpan = 3;
    tr.appendChild(td);
    $("archive-list").appendChild(tr);
  }

  // Merch
  $("merch-link").href = window.MERCH_URL || "#";

  // Guestbook: authentically broken
  $("guestbook").addEventListener("click", (e) => {
    e.preventDefault();
    alert("Guestbook is UNDER CONSTRUCTION. Please check back in 1997.");
  });

  // Hit counter: counts this browser's visits only (no server, it's 1996)
  const visits = Number(localStorage.getItem("genius-visits") || 0) + 1;
  localStorage.setItem("genius-visits", visits);
  $("counter").textContent = String(visits).padStart(6, "0");

  $("year").textContent = new Date().getFullYear();
})();
