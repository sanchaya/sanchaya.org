(() => {
  const script = document.currentScript;
  const base = new URL('./', script?.src || location.href);
  const home = new URL('../', base);
  const load = () => new Promise((resolve, reject) => {
    if (window.SanchayaEcosystem) return resolve(window.SanchayaEcosystem);
    const source = document.createElement('script');
    source.src = new URL('projects.js', base);
    source.onload = () => resolve(window.SanchayaEcosystem);
    source.onerror = reject;
    document.head.append(source);
  });

  class SanchayaNetwork extends HTMLElement {
    connectedCallback() {
      const root = this.attachShadow({ mode: 'open' });
      root.innerHTML = `<style>
        :host{font-family:"Noto Sans Kannada",system-ui,sans-serif;--s:#BE3028;--ink:#18181b}
        button,input{font:inherit}.trigger{position:fixed;right:18px;bottom:18px;z-index:2147483000;border:0;border-radius:999px;padding:11px 16px;background:var(--ink);color:#fff;box-shadow:0 12px 35px #0003;cursor:pointer}.panel{position:fixed;inset:0;z-index:2147483001;background:#0007;display:none;align-items:flex-end;justify-content:center}.panel[open]{display:flex}.sheet{width:min(760px,100%);max-height:min(82vh,760px);overflow:auto;background:#fff;border-radius:24px 24px 0 0;padding:24px;color:var(--ink)}header{display:flex;align-items:center;gap:14px;position:sticky;top:-24px;background:#fff;padding:20px 0 14px}header img{width:120px;height:auto}.close{margin-left:auto;border:0;background:#eee;border-radius:50%;width:38px;height:38px;cursor:pointer}.intro{color:#666;line-height:1.6}.search{width:100%;border:1px solid #ddd;border-radius:14px;padding:13px 15px;margin:8px 0 18px}.list{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:9px}.item{display:block;border:1px solid #e8e8eb;border-radius:14px;padding:13px;text-decoration:none;color:inherit}.item:hover{border-color:var(--s)}.item strong,.item small{display:block}.item small{color:#696970;margin-top:4px}.all{display:inline-block;margin-top:18px;color:var(--s);font-weight:700}@media(max-width:580px){.list{grid-template-columns:1fr}}@media(prefers-reduced-motion:reduce){*{scroll-behavior:auto!important}}
      </style><button class="trigger" type="button" aria-haspopup="dialog">ಸಂಚಯ ಜಾಲ · Network</button><div class="panel" role="dialog" aria-modal="true" aria-label="ಸಂಚಯ ಯೋಜನೆಗಳ ಜಾಲ"><section class="sheet"><header><img src="${new URL('brand/sanchaya-logo.png', home)}" alt="ಸಂಚಯ"><strong>ಯೋಜನೆಗಳ ಜಾಲ</strong><button class="close" type="button" aria-label="ಮುಚ್ಚಿ">×</button></header><p class="intro">ಒಂದು ಜಾಲ, ಸ್ವತಂತ್ರ ಯೋಜನೆಗಳು. ಈ ತಾಣದಿಂದ ಸಂಚಯದ ಇತರ ಮುಕ್ತ ಸಂಪನ್ಮೂಲಗಳಿಗೆ ಹೋಗಿ.</p><input class="search" type="search" placeholder="ಯೋಜನೆ ಅಥವಾ ವಿಷಯ ಹುಡುಕಿ…" aria-label="ಯೋಜನೆ ಹುಡುಕಿ"><div class="list" aria-live="polite"></div><a class="all" href="${new URL('projects/', home)}">ಎಲ್ಲ ಯೋಜನೆಗಳ ಸಾರ್ವಜನಿಕ ಪರಿಚಯ →</a></section></div>`;
      const panel = root.querySelector('.panel');
      const search = root.querySelector('.search');
      const list = root.querySelector('.list');
      let projects = [];
      const render = () => {
        const query = search.value.trim().toLocaleLowerCase('kn');
        const visible = projects.filter((project) => `${project.nameKn} ${project.summaryKn} ${project.category}`.toLocaleLowerCase('kn').includes(query)).slice(0, 40);
        list.innerHTML = visible.map((project) => `<a class="item" href="${new URL(`projects/${project.slug}/`, home)}"><strong>${project.nameKn}</strong><small>${project.category}</small></a>`).join('') || '<p>ಹೊಂದುವ ಯೋಜನೆ ಸಿಗಲಿಲ್ಲ.</p>';
      };
      root.querySelector('.trigger').onclick = async () => { panel.setAttribute('open',''); projects = (await load()).projects || []; render(); search.focus(); };
      root.querySelector('.close').onclick = () => { panel.removeAttribute('open'); root.querySelector('.trigger').focus(); };
      panel.onclick = (event) => { if (event.target === panel) panel.removeAttribute('open'); };
      search.oninput = render;
      root.addEventListener('keydown', (event) => { if (event.key === 'Escape') panel.removeAttribute('open'); });
    }
  }
  if (!customElements.get('sanchaya-network')) customElements.define('sanchaya-network', SanchayaNetwork);
})();
