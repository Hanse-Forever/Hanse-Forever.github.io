// Screenshot galleries: thumbnails swap the stage, the stage opens a lightbox.
// Lightbox: arrow keys or buttons step through the addon's screenshots, Esc or a click outside closes.
(function () {
  const de = document.documentElement.lang === "de";
  const L = de
    ? { close: "Schließen", prev: "Vorheriges Bild", next: "Nächstes Bild" }
    : { close: "Close", prev: "Previous image", next: "Next image" };

  const box = document.createElement("dialog");
  box.className = "lightbox";
  box.innerHTML =
    '<figure><img alt=""><figcaption></figcaption></figure>' +
    '<button class="lb-btn lb-prev" type="button" aria-label="' + L.prev + '">‹</button>' +
    '<button class="lb-btn lb-next" type="button" aria-label="' + L.next + '">›</button>' +
    '<button class="lb-btn lb-close" type="button" aria-label="' + L.close + '">×</button>' +
    '<span class="lb-count"></span>';
  document.body.appendChild(box);

  const img = box.querySelector("img");
  const cap = box.querySelector("figcaption");
  const count = box.querySelector(".lb-count");
  let items = [];
  let index = 0;

  function show(i) {
    index = (i + items.length) % items.length;
    const t = items[index];
    img.src = t.dataset.src;
    img.width = +t.dataset.w;
    img.height = +t.dataset.h;
    img.alt = t.dataset.caption;
    cap.textContent = t.dataset.caption;
    count.textContent = items.length > 1 ? index + 1 + " / " + items.length : "";
    box.classList.toggle("single", items.length < 2);
  }

  function select(gallery, thumb) {
    const stage = gallery.querySelector(".stage img");
    gallery.querySelectorAll(".thumb").forEach((t) => {
      t.classList.toggle("is-active", t === thumb);
      t.setAttribute("aria-pressed", t === thumb ? "true" : "false");
    });
    stage.src = thumb.dataset.src;
    stage.width = +thumb.dataset.w;
    stage.height = +thumb.dataset.h;
    stage.alt = thumb.dataset.caption;
    gallery.querySelector(".stage-caption").textContent = thumb.dataset.caption;
  }

  document.querySelectorAll(".gallery").forEach((gallery) => {
    const thumbs = [...gallery.querySelectorAll(".thumb")];
    thumbs.forEach((t, i) => {
      t.setAttribute("aria-pressed", i === 0 ? "true" : "false");
      t.addEventListener("click", () => select(gallery, t));
    });
    gallery.querySelector(".stage").addEventListener("click", () => {
      items = thumbs;
      show(Math.max(0, thumbs.findIndex((t) => t.classList.contains("is-active"))));
      box.showModal();
    });
  });

  box.querySelector(".lb-prev").addEventListener("click", () => show(index - 1));
  box.querySelector(".lb-next").addEventListener("click", () => show(index + 1));
  box.querySelector(".lb-close").addEventListener("click", () => box.close());
  box.addEventListener("click", (e) => { if (e.target === box) box.close(); });
  box.addEventListener("keydown", (e) => {
    if (e.key === "ArrowLeft") show(index - 1);
    if (e.key === "ArrowRight") show(index + 1);
  });
})();
