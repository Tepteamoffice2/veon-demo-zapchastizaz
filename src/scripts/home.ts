// Homepage behaviour: mobile menu, model selection (signature), copy message, mobile call bar, model groups.
// Everything degrades: without JS the page is complete, anchors work and the message shows its default model.

const root = document.documentElement;

/* ---------- Mobile menu ---------- */
const toggle = document.querySelector<HTMLButtonElement>("[data-menu-toggle]");
const menu = document.querySelector<HTMLElement>("[data-menu]");
const menuLabel = document.querySelector<HTMLElement>("[data-menu-label]");

function setMenu(open: boolean, returnFocus = false): void {
  if (!toggle || !menu) return;
  toggle.setAttribute("aria-expanded", String(open));
  menu.hidden = !open;
  root.classList.toggle("menu-open", open);
  if (menuLabel) menuLabel.textContent = open ? "Закрити меню" : "Відкрити меню";
  if (open) menu.querySelector<HTMLElement>("a")?.focus();
  else if (returnFocus) toggle.focus();
}

toggle?.addEventListener("click", () => setMenu(toggle.getAttribute("aria-expanded") !== "true"));
menu?.querySelectorAll("a").forEach((a) => a.addEventListener("click", () => setMenu(false)));
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape" && toggle?.getAttribute("aria-expanded") === "true") setMenu(false, true);
});
window.matchMedia("(min-width: 1180px)").addEventListener("change", (e) => { if (e.matches) setMenu(false); });

/* ---------- Model selection: board → index highlight → message ---------- */
const msgModel = document.querySelector<HTMLElement>("[data-msg-model]");
const select = document.querySelector<HTMLSelectElement>("[data-model-select]");
const reduce = window.matchMedia("(prefers-reduced-motion: reduce)");

function pickModel(model: string): void {
  document.querySelectorAll<HTMLElement>("[data-pick]").forEach((el) => {
    if (el.dataset.pick === model) el.setAttribute("aria-current", "true");
    else el.removeAttribute("aria-current");
  });
  document.querySelectorAll<HTMLElement>("[data-model-item]").forEach((el) => {
    el.classList.toggle("is-selected", el.dataset.modelItem === model);
  });
  if (select && select.value !== model) select.value = model;
  if (msgModel && msgModel.textContent !== model) {
    if (reduce.matches) {
      msgModel.textContent = model;
    } else {
      msgModel.classList.add("is-swapping");
      window.setTimeout(() => {
        msgModel.textContent = model;
        msgModel.classList.remove("is-swapping");
      }, 125);
    }
  }
}

document.querySelectorAll<HTMLAnchorElement>("[data-pick]").forEach((a) => {
  a.addEventListener("click", () => pickModel(a.dataset.pick ?? ""));
});
select?.addEventListener("change", () => pickModel(select.value));

/* ---------- Copy message ---------- */
const copyBtn = document.querySelector<HTMLButtonElement>("[data-copy]");
const copySource = document.querySelector<HTMLElement>("[data-copy-source]");
const copyStatus = document.querySelector<HTMLElement>("[data-copy-status]");

copyBtn?.addEventListener("click", async () => {
  if (!copySource || !copyStatus) return;
  const text = (copySource.textContent ?? "").replace(/\s+/g, " ").trim();
  try {
    await navigator.clipboard.writeText(text);
    copyStatus.textContent = "Текст скопійовано — вставте його в Viber або Telegram.";
  } catch {
    const range = document.createRange();
    range.selectNodeContents(copySource);
    const sel = window.getSelection();
    sel?.removeAllRanges();
    sel?.addRange(range);
    copyStatus.textContent = "Текст виділено — скопіюйте його вручну.";
  }
});

/* ---------- Model groups: on wide screens every group stays open ---------- */
const groups = document.querySelectorAll<HTMLDetailsElement>("[data-group]");
const wide = window.matchMedia("(min-width: 768px)");

function syncGroups(): void {
  groups.forEach((g, i) => {
    const summary = g.querySelector("summary");
    if (wide.matches) {
      g.open = true;
      summary?.setAttribute("tabindex", "-1");
    } else {
      summary?.removeAttribute("tabindex");
      if (!g.dataset.touched) g.open = i === 0;
    }
  });
}
groups.forEach((g) => {
  const summary = g.querySelector("summary");
  summary?.addEventListener("click", (e) => {
    if (wide.matches) e.preventDefault();
    else g.dataset.touched = "1";
  });
});
syncGroups();
wide.addEventListener("change", syncGroups);

/* ---------- Mobile call bar after the hero leaves the screen ---------- */
const bar = document.querySelector<HTMLElement>("[data-callbar]");
const hero = document.getElementById("hero");
const contacts = document.getElementById("contacts");
if (bar && hero && "IntersectionObserver" in window) {
  let heroVisible = true;
  let contactsVisible = false;
  const update = () => bar.classList.toggle("is-shown", !heroVisible && !contactsVisible);
  new IntersectionObserver(([e]) => { heroVisible = e.isIntersecting; update(); }, { threshold: 0 }).observe(hero);
  if (contacts) new IntersectionObserver(([e]) => { contactsVisible = e.isIntersecting; update(); }, { threshold: 0.25 }).observe(contacts);
  root.classList.add("has-callbar");
}
