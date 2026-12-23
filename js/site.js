(() => {
  // 1. 侧边栏抽屉控制（移动端）
  const toggleBtn = document.getElementById('drawer-toggle');
  const sidebar = document.getElementById('app-sidebar');
  const backdrop = document.getElementById('sidebar-backdrop');

  function setDrawer(open) {
    if (!sidebar || !backdrop || !toggleBtn) return;
    sidebar.classList.toggle('is-open', open);
    backdrop.classList.toggle('is-open', open);
    toggleBtn.setAttribute('aria-expanded', String(open));
  }

  if (toggleBtn && sidebar && backdrop) {
    toggleBtn.addEventListener('click', () => {
      setDrawer(!sidebar.classList.contains('is-open'));
    });
    backdrop.addEventListener('click', () => setDrawer(false));
  }

  // 2. 排行页与教程页分类筛选
  const filterBtns = document.querySelectorAll('.filter-chip[data-filter]');
  const rows = document.querySelectorAll('#ranking-table-body tr[data-category]');
  const cards = document.querySelectorAll('#ranking-cards article[data-category]');
  if (filterBtns.length && (rows.length || cards.length)) {
    filterBtns.forEach((chip) => {
      chip.addEventListener('click', () => {
        const filter = chip.getAttribute('data-filter');
        filterBtns.forEach((b) => b.classList.remove('is-active'));
        chip.classList.add('is-active');
        const toggle = (el) => {
          const cat = el.getAttribute('data-category');
          el.style.display = filter === 'all' || cat === filter ? '' : 'none';
        };
        rows.forEach(toggle);
        cards.forEach(toggle);
      });
    });
  }

  // 3. 顶部工具条「联络我们」按钮与专业弹窗（Gmail + Telegram）
  function copyText(text, btn) {
    const done = () => {
      const old = btn.textContent;
      btn.textContent = '已复制 ✓';
      setTimeout(() => {
        btn.textContent = old;
      }, 1600);
    };
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(done).catch(() => fallbackCopy(text, done));
    } else {
      fallbackCopy(text, done);
    }
  }

  function fallbackCopy(text, cb) {
    const ta = document.createElement('textarea');
    ta.value = text;
    ta.style.position = 'fixed';
    ta.style.opacity = '0';
    document.body.appendChild(ta);
    ta.select();
    try { document.execCommand('copy'); } catch (_) {}
    document.body.removeChild(ta);
    cb();
  }

  const topbarRight = document.querySelector('.topbar-right');
  let modalWrap = null;

  function openContactModal() {
    if (!modalWrap) return;
    modalWrap.classList.add('is-open');
    modalWrap.setAttribute('aria-hidden', 'false');
  }

  function closeContactModal() {
    if (!modalWrap) return;
    modalWrap.classList.remove('is-open');
    modalWrap.setAttribute('aria-hidden', 'true');
  }

  if (topbarRight) {
    const contactBtn = document.createElement('button');
    contactBtn.type = 'button';
    contactBtn.className = 'topbar-contact-btn';
    contactBtn.id = 'open-contact-modal';
    contactBtn.setAttribute('aria-haspopup', 'dialog');
    contactBtn.innerHTML = '<span aria-hidden="true">✉</span><span>联络我们</span>';
    topbarRight.insertBefore(contactBtn, topbarRight.firstChild);

    modalWrap = document.createElement('div');
    modalWrap.className = 'contact-modal-backdrop';
    modalWrap.id = 'contact-modal-backdrop';
    modalWrap.setAttribute('aria-hidden', 'true');
    modalWrap.innerHTML = `
      <div class="contact-modal" role="dialog" aria-modal="true" aria-labelledby="contact-modal-title">
        <button type="button" class="contact-modal-close" id="close-contact-modal" aria-label="关闭弹窗">×</button>
        <span class="badge badge-primary">OFFICIAL CONTACT · JICHANGTUI.TOP</span>
        <h2 id="contact-modal-title">联络我们 · 商务与读者服务</h2>
        <p class="contact-modal-lead">欢迎品牌入驻评测、商务合作、资费勘误或节点选型咨询。以下为本站唯一官方联络渠道，我们通常会在 24 小时内回复：</p>

        <div class="contact-channels">
          <div class="contact-channel-card">
            <div class="contact-channel-head">
              <span class="contact-channel-title">Gmail 官方邮箱</span>
              <span class="badge badge-neutral">商务 / 勘误</span>
            </div>
            <div class="contact-channel-val">xintangtang888@gmail.com</div>
            <div class="contact-channel-actions">
              <a class="btn btn-sm btn-gmail" href="mailto:xintangtang888@gmail.com?subject=%E6%9D%A5%E8%87%AA%20jichangtui.top%20%E7%9A%84%E5%92%A8%E8%AF%A2">发送 Gmail 邮件 →</a>
              <button type="button" class="btn btn-sm btn-secondary" data-copy="xintangtang888@gmail.com">复制邮箱地址</button>
            </div>
          </div>

          <div class="contact-channel-card">
            <div class="contact-channel-head">
              <span class="contact-channel-title">Telegram 官方直连</span>
              <span class="badge badge-success">响应更快 · 推荐</span>
            </div>
            <div class="contact-channel-val">@xintangtang</div>
            <div class="contact-channel-actions">
              <a class="btn btn-sm btn-tg" href="https://t.me/xintangtang" target="_blank" rel="noopener noreferrer">前往 Telegram 联系 →</a>
              <button type="button" class="btn btn-sm btn-secondary" data-copy="@xintangtang">复制 Telegram ID</button>
            </div>
          </div>
        </div>

        <div class="contact-scope">
          <span class="tag-pill">品牌测评合作</span>
          <span class="tag-pill">套餐价格与状态勘误</span>
          <span class="tag-pill">新手选型与配置咨询</span>
        </div>
        <p class="contact-modal-note">沟通提示：来信或私信时请简要说明咨询主题（如涉及品牌名称、合作需求或报错截图），有助于我们第一时间高效处理。</p>
      </div>
    `;
    document.body.appendChild(modalWrap);

    contactBtn.addEventListener('click', openContactModal);
    modalWrap.querySelector('#close-contact-modal').addEventListener('click', closeContactModal);
    modalWrap.addEventListener('click', (e) => {
      if (e.target === modalWrap) closeContactModal();
    });
  }

  // 支持页面内任何带 data-copy 属性的复制按钮（含 contact/index.html 与弹窗）
  document.addEventListener('click', (e) => {
    const btn = e.target.closest('button[data-copy]');
    if (!btn) return;
    copyText(btn.getAttribute('data-copy') || '', btn);
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      setDrawer(false);
      closeContactModal();
    }
  });

  // 4. 顶部阅读进度条与返回顶部按钮
  const bar = document.createElement('div');
  bar.className = 'reading-progress';
  bar.setAttribute('aria-hidden', 'true');
  document.body.appendChild(bar);

  const topBtn = document.createElement('button');
  topBtn.type = 'button';
  topBtn.className = 'back-to-top';
  topBtn.setAttribute('aria-label', '返回顶部');
  topBtn.title = '返回顶部';
  topBtn.textContent = '↑';
  document.body.appendChild(topBtn);

  topBtn.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });

  function onScroll() {
    const doc = document.documentElement;
    const scrollTop = window.scrollY || doc.scrollTop;
    const maxScroll = Math.max(1, doc.scrollHeight - doc.clientHeight);
    bar.style.width = Math.min(100, (scrollTop / maxScroll) * 100) + '%';
    topBtn.classList.toggle('is-visible', scrollTop > 360);
  }

  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();
})();
