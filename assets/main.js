(function () {
  const cfg = window.SITE_CONFIG;
  const icons = window.SERVICE_ICONS;
  const $ = (s) => document.querySelector(s);
  const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

  function iconHTML(service) {
    const i = icons[service] || { color: "#888", text: "•" };
    const inner = i.svg || `<span class="icon-text">${esc(i.text)}</span>`;
    return `<span class="icon" style="--brand:${i.color}">${inner}</span>`;
  }

  function linkHTML(l, compact) {
    const ready = !!l.url;
    const tag = ready ? "a" : "div";
    const attrs = ready ? ` href="${esc(l.url)}" target="_blank" rel="noopener"` : ` aria-disabled="true"`;
    if (compact) {
      return `<${tag} class="sns-icon${ready ? "" : " is-pending"}"${attrs} title="${esc(l.label)}${ready ? "" : "（準備中）"}" aria-label="${esc(l.label)}">${iconHTML(l.service)}</${tag}>`;
    }
    const sub = ready ? esc(l.url.replace(/^https?:\/\//, "").replace(/\/$/, "")) : "準備中";
    return `<${tag} class="card${ready ? "" : " is-pending"}"${attrs}>
      ${iconHTML(l.service)}
      <span class="card-body"><span class="card-title">${esc(l.label)}</span><span class="card-sub">${sub}</span></span>
      ${ready ? '<span class="arrow" aria-hidden="true">→</span>' : ""}
    </${tag}>`;
  }

  document.title = `${cfg.name}(${cfg.kana})`;
  $("#name").textContent = cfg.name;
  $("#kana").textContent = cfg.kana;
  $("#tagline").textContent = cfg.tagline;
  $("#avatar").innerHTML = cfg.avatar ? `<img src="${esc(cfg.avatar)}" alt="">` : esc(cfg.name.charAt(0));

  const sns = cfg.categories.find((c) => c.id === "sns");
  if (sns) $("#hero-sns").innerHTML = sns.links.map((l) => linkHTML(l, true)).join("");

  $("#nav").innerHTML = cfg.categories.map((c) => `<a href="#${esc(c.id)}">${esc(c.title)}</a>`).join("");
  $("#sections").innerHTML = cfg.categories.map((c) => `
    <section id="${esc(c.id)}" class="section">
      <h2>${esc(c.title)}</h2>
      ${c.description ? `<p class="section-desc">${esc(c.description)}</p>` : ""}
      <div class="cards">${c.links.map((l) => linkHTML(l, false)).join("")}</div>
    </section>`).join("");

  $("#year").textContent = new Date().getFullYear();
  $("#footer-name").textContent = cfg.name;
})();
