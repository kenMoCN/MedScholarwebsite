(() => {
  const menuButton = document.querySelector('.menu-toggle');
  const nav = document.querySelector('.main-nav');
  if (menuButton && nav) {
    const closeMenu = () => {
      menuButton.setAttribute('aria-expanded', 'false');
      menuButton.setAttribute('aria-label', '打开导航菜单');
      nav.classList.remove('is-open');
    };
    menuButton.addEventListener('click', () => {
      const expanded = menuButton.getAttribute('aria-expanded') === 'true';
      menuButton.setAttribute('aria-expanded', String(!expanded));
      menuButton.setAttribute('aria-label', expanded ? '打开导航菜单' : '关闭导航菜单');
      nav.classList.toggle('is-open', !expanded);
    });
    nav.querySelectorAll('a').forEach((link) => link.addEventListener('click', closeMenu));
    document.addEventListener('keydown', (event) => {
      if (event.key === 'Escape') closeMenu();
    });
  }

  const gallery = document.querySelector('[data-gallery]');
  if (!gallery) return;

  const items = [
    { key: 'home', title: '从自己的问题开始', copy: '学科和回答模式可以自动选择，也可以由学生手动指定；每个会话保留自己的学习主题。' },
    { key: 'answer', title: '答案可以回到出处', copy: '以三羧酸循环为例，回答附上教材页码与思考提示，让结论有据可查。' },
    { key: 'image', title: '图片题目也能查证', copy: '识别题目图片后，仍会检索课程资料、核验关键结论，再给出解释。' },
    { key: 'video', title: '从答案继续深入', copy: '完成课程证据核验后，可以顺着同一知识点查找辅助理解的视频资源。' },
  ];
  const tabs = [...gallery.querySelectorAll('[role="tab"]')];
  const panels = [...gallery.querySelectorAll('[role="tabpanel"]')];
  const title = gallery.querySelector('[data-gallery-title]');
  const copy = gallery.querySelector('[data-gallery-copy]');
  const counter = gallery.querySelector('.gallery-index');
  const next = gallery.querySelector('.gallery-next');
  let current = 0;

  const select = (index, focus = false) => {
    current = (index + items.length) % items.length;
    const item = items[current];
    tabs.forEach((tab) => {
      const active = tab.dataset.tab === item.key;
      tab.setAttribute('aria-selected', String(active));
      tab.tabIndex = active ? 0 : -1;
      if (active && focus) tab.focus();
    });
    panels.forEach((panel) => {
      const active = panel.dataset.panel === item.key;
      panel.hidden = !active;
      panel.classList.toggle('is-active', active);
    });
    title.textContent = item.title;
    copy.textContent = item.copy;
    counter.textContent = `${String(current + 1).padStart(2, '0')} / ${String(items.length).padStart(2, '0')}`;
  };

  tabs.forEach((tab, index) => {
    tab.addEventListener('click', () => select(index));
    tab.addEventListener('keydown', (event) => {
      if (event.key === 'ArrowRight') { event.preventDefault(); select(index + 1, true); }
      if (event.key === 'ArrowLeft') { event.preventDefault(); select(index - 1, true); }
      if (event.key === 'Home') { event.preventDefault(); select(0, true); }
      if (event.key === 'End') { event.preventDefault(); select(items.length - 1, true); }
    });
  });
  next?.addEventListener('click', () => select(current + 1));
})();
