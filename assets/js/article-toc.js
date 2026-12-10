(() => {
  const article = document.querySelector('.article-content');
  const desktopToc = document.querySelector('#article-toc');
  const mobileToc = document.querySelector('#mobile-article-toc');

  if (!article || !desktopToc || !mobileToc) return;

  const headings = Array.from(article.querySelectorAll('h2, h3'));
  if (headings.length === 0) {
    const emptyMessage = document.createElement('p');
    emptyMessage.className = 'toc-placeholder';
    emptyMessage.textContent = '本文没有分节标题';
    desktopToc.replaceChildren(emptyMessage);
    mobileToc.replaceChildren(emptyMessage.cloneNode(true));
    return;
  }

  const headingSet = new Set(headings);
  const usedIds = new Set(
    Array.from(document.querySelectorAll('[id]'))
      .filter((element) => !headingSet.has(element))
      .map((element) => element.id)
  );

  headings.forEach((heading, index) => {
    let id = heading.id || `section-${index + 1}`;
    const baseId = id;
    let suffix = 2;

    while (usedIds.has(id)) {
      id = `${baseId}-${suffix}`;
      suffix += 1;
    }

    heading.id = id;
    usedIds.add(id);
  });

  const buildToc = () => {
    const list = document.createElement('ol');
    list.className = 'toc-list';

    headings.forEach((heading) => {
      const item = document.createElement('li');
      item.className = `toc-level-${heading.tagName.slice(1)}`;

      const link = document.createElement('a');
      link.className = 'toc-link';
      link.href = `#${encodeURIComponent(heading.id)}`;
      link.textContent = heading.textContent.trim().replace(/\s+/g, ' ');

      item.appendChild(link);
      list.appendChild(item);
    });

    return list;
  };

  desktopToc.replaceChildren(buildToc());
  mobileToc.replaceChildren(buildToc());

  const links = Array.from(document.querySelectorAll('.toc-link'));
  const setActiveHeading = () => {
    let activeHeading = headings[0];

    for (const heading of headings) {
      if (heading.getBoundingClientRect().top <= 150) {
        activeHeading = heading;
      } else {
        break;
      }
    }

    links.forEach((link) => {
      const isActive = decodeURIComponent(link.hash.slice(1)) === activeHeading.id;
      link.classList.toggle('active', isActive);
      if (isActive) {
        link.setAttribute('aria-current', 'location');
      } else {
        link.removeAttribute('aria-current');
      }
    });
  };

  let ticking = false;
  window.addEventListener('scroll', () => {
    if (ticking) return;
    ticking = true;
    window.requestAnimationFrame(() => {
      setActiveHeading();
      ticking = false;
    });
  }, { passive: true });

  mobileToc.addEventListener('click', (event) => {
    if (event.target.closest('.toc-link')) {
      const details = mobileToc.closest('details');
      if (details) details.open = false;
    }
  });

  setActiveHeading();
})();
