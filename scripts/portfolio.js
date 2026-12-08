(() => {
    'use strict';
    const data = window.PORTFOLIO_DATA;
    if (!data) return;

    const el = (tag, className, text) => {
        const node = document.createElement(tag);
        if (className) node.className = className;
        if (text !== undefined) node.textContent = text;
        return node;
    };
    const setText = (id, text) => { document.getElementById(id).textContent = text; };
    const profile = data.profile;
    setText('profile-name', profile.name);
    setText('profile-headline', profile.headline);
    setText('profile-intro', profile.intro);
    setText('profile-learning', profile.learning);
    setText('profile-skill-note', profile.skillNote);
    setText('animated-title', profile.alias);
    document.getElementById('contact-email').href = 'mailto:' + profile.email;
    document.getElementById('contact-github').href = profile.github;
    document.getElementById('contact-facebook').href = profile.facebook;
    profile.skills.forEach(skill => document.getElementById('profile-skills').append(el('span', 'skill-chip', skill)));
    data.highlights.forEach(item => {
        const box = el('div', 'highlight');
        box.append(el('strong', 'highlight-value', item.value), el('span', '', item.label));
        document.getElementById('profile-highlights').append(box);
    });

    const dialog = document.getElementById('project-dialog');
    const dialogBody = document.getElementById('project-dialog-body');
    let returnFocus;
    let previousOverflow;

    function stopMedia() {
        dialog.querySelectorAll('video').forEach(video => video.pause());
    }
    dialog.addEventListener('close', () => {
        stopMedia();
        document.body.style.overflow = previousOverflow || '';
        if (returnFocus && returnFocus.isConnected) returnFocus.focus();
    });
    document.getElementById('project-dialog-close').addEventListener('click', () => dialog.close());
    dialog.addEventListener('click', event => {
        if (event.target !== dialog) return;
        const rect = dialog.getBoundingClientRect();
        if (event.clientX < rect.left || event.clientX > rect.right || event.clientY < rect.top || event.clientY > rect.bottom) dialog.close();
    });

    function mediaFigure(item) {
        const figure = el('figure', 'media-figure');
        let media;
        if (item.type === 'video') {
            media = el('video');
            media.controls = true;
            media.preload = 'none';
            media.playsInline = true;
            media.setAttribute('aria-label', item.title);
            if (item.poster) media.poster = item.poster;
        } else {
            media = el('img');
            media.alt = item.alt || item.title;
            media.loading = 'lazy';
        }
        media.src = item.src;
        const unavailable = el('p', 'media-unavailable', 'Chưa tải được tệp này.');
        unavailable.hidden = true;
        media.addEventListener('error', () => { media.hidden = true; unavailable.hidden = false; });
        const caption = el('figcaption');
        caption.append(el('strong', '', item.title));
        if (item.caption) caption.append(el('span', '', item.caption));
        if (item.type === 'image') {
            const original = el('a', 'media-original', 'Mở ảnh đầy đủ');
            original.href = item.src;
            original.target = '_blank';
            original.rel = 'noopener noreferrer';
            caption.append(original);
        }
        figure.append(media, unavailable, caption);
        return figure;
    }

    function addSection(title, body) {
        if (!body) return;
        const section = el('section', 'detail-section');
        section.append(el('h3', '', title));
        if (Array.isArray(body)) {
            const list = el('ul');
            body.forEach(text => list.append(el('li', '', text)));
            section.append(list);
        } else section.append(el('p', '', body));
        dialogBody.append(section);
    }

    function openProject(project, trigger) {
        returnFocus = trigger;
        dialogBody.replaceChildren();
        setText('project-dialog-title', project.title);
        setText('project-dialog-status', project.status);
        addSection('Bối cảnh', project.context);
        addSection('Vai trò của mình', project.role);
        addSection('Phần mình thực hiện', project.contributions);
        addSection('Tiến độ & kết quả', project.progress);
        addSection('Bước tiếp theo', project.next);
        if (project.media.length) {
            const section = el('section', 'detail-section');
            section.append(el('h3', '', 'Sản phẩm & tư liệu'));
            project.media.forEach(item => section.append(mediaFigure(item)));
            dialogBody.append(section);
        }
        if (project.url) {
            const link = el('a', 'project-button', 'Mở sản phẩm');
            link.href = project.url;
            link.target = '_blank';
            link.rel = 'noopener noreferrer';
            dialogBody.append(link);
        }
        previousOverflow = document.body.style.overflow;
        dialog.showModal();
        dialog.scrollTop = 0;
        document.body.style.overflow = 'hidden';
    }

    data.projects.forEach(project => {
        const card = el('article', 'project-card');
        if (project.cover) {
            const cover = el('img', 'project-cover-image');
            cover.src = project.cover;
            cover.alt = project.coverAlt || project.title;
            cover.loading = 'lazy';
            card.append(cover);
        } else {
            const cover = el('div', 'project-cover project-cover-' + project.tone);
            cover.append(el('span', 'project-cover-label', project.coverLabel), el('span', 'project-cover-name', project.title));
            card.append(cover);
        }
        const body = el('div', 'project-card-body');
        body.append(el('p', 'project-category', project.category), el('h3', 'project-title', project.title));
        body.append(el('span', 'project-status', project.status), el('p', 'project-summary', project.summary));
        const tags = el('div', 'project-tags');
        project.tags.forEach(tag => tags.append(el('span', '', tag)));
        const button = el('button', 'project-button', 'Xem chi tiết');
        button.type = 'button';
        button.setAttribute('aria-label', 'Xem chi tiết: ' + project.title);
        button.setAttribute('aria-haspopup', 'dialog');
        button.addEventListener('click', () => openProject(project, button));
        body.append(tags, button);
        card.append(body);
        document.getElementById('project-grid').append(card);
    });

    // Chỉ hiện thư viện PAYT khi có tư liệu thật trong dữ liệu.
    const payt = data.projects.find(project => project.id === 'payt');
    if (payt && payt.media.length) {
        const gallery = document.getElementById('payt-gallery');
        gallery.hidden = false;
        payt.media.forEach(item => document.getElementById('payt-media').append(mediaFigure(item)));
    }
})();
