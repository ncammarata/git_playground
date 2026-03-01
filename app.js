const AREAS = {
    shinjuku: {
        name: 'Shinjuku',
        jp: '新宿',
        color: '#ff8a65',
        desc: 'The towering skyscraper district and busiest train station in the world. Neon-lit nightlife in Kabukicho meets serene gardens at Shinjuku Gyoen.',
        tags: ['Nightlife', 'Skyscrapers', 'Shopping', 'Food']
    },
    shibuya: {
        name: 'Shibuya',
        jp: '渋谷',
        color: '#f06292',
        desc: 'Home of the iconic scramble crossing and Hachiko statue. A fashion-forward hub buzzing with youth culture, trendy cafes, and live music venues.',
        tags: ['Crossing', 'Fashion', 'Cafes', 'Music']
    },
    harajuku: {
        name: 'Harajuku',
        jp: '原宿',
        color: '#ab47bc',
        desc: 'Takeshita Street\'s kawaii overload! Crepes, colorful fashion, and street style. Nearby Meiji Shrine offers a peaceful forested escape.',
        tags: ['Kawaii', 'Street Fashion', 'Crepes', 'Shrine']
    },
    ikebukuro: {
        name: 'Ikebukuro',
        jp: '池袋',
        color: '#ffa726',
        desc: 'A major commercial hub with Sunshine City, massive department stores, and a thriving anime/manga scene along Otome Road.',
        tags: ['Anime', 'Shopping', 'Entertainment']
    },
    ueno: {
        name: 'Ueno',
        jp: '上野',
        color: '#66bb6a',
        desc: 'A cultural treasure chest with world-class museums, a sprawling park with cherry blossoms, a zoo, and the charming Ameyoko market street.',
        tags: ['Museums', 'Park', 'Cherry Blossoms', 'Zoo']
    },
    akihabara: {
        name: 'Akihabara',
        jp: '秋葉原',
        color: '#42a5f5',
        desc: 'Electric Town! The global capital of anime, manga, electronics, and gaming. Multi-story arcades and maid cafes around every corner.',
        tags: ['Anime', 'Electronics', 'Gaming', 'Maid Cafes']
    },
    'tokyo-station': {
        name: 'Tokyo Station',
        jp: '東京駅',
        color: '#fdd835',
        desc: 'The grand red-brick station anchoring the Marunouchi business district. Incredible ramen street underground and easy shinkansen access.',
        tags: ['Transit', 'Ramen', 'Business', 'Historic']
    },
    ginza: {
        name: 'Ginza',
        jp: '銀座',
        color: '#c0ca33',
        desc: 'Tokyo\'s most upscale shopping district. Flagship luxury boutiques, art galleries, and refined sushi restaurants line the elegant boulevards.',
        tags: ['Luxury', 'Shopping', 'Sushi', 'Art']
    },
    roppongi: {
        name: 'Roppongi',
        jp: '六本木',
        color: '#7e57c2',
        desc: 'Art meets nightlife. Roppongi Hills and the Mori Art Museum by day, vibrant international bar scene by night. Tokyo Tower views nearby.',
        tags: ['Art', 'Nightlife', 'Tokyo Tower', 'International']
    },
    asakusa: {
        name: 'Asakusa',
        jp: '浅草',
        color: '#ef5350',
        desc: 'Old-world Tokyo charm. Walk through the giant Kaminarimon gate to Senso-ji, Tokyo\'s oldest temple. Traditional street food and rickshaw rides.',
        tags: ['Temple', 'Traditional', 'Street Food', 'Historic']
    },
    odaiba: {
        name: 'Odaiba',
        jp: 'お台場',
        color: '#00acc1',
        desc: 'A futuristic waterfront island with the giant Gundam statue, teamLab exhibits, shopping malls, a replica Statue of Liberty, and Rainbow Bridge views.',
        tags: ['Waterfront', 'Gundam', 'teamLab', 'Futuristic']
    },
    shimokitazawa: {
        name: 'Shimokitazawa',
        jp: '下北沢',
        color: '#8bc34a',
        desc: 'Tokyo\'s beloved bohemian village. Vintage clothing shops, tiny live music venues, independent theaters, and cozy curry restaurants.',
        tags: ['Vintage', 'Music', 'Indie', 'Cafes']
    },
    tsukiji: {
        name: 'Tsukiji',
        jp: '築地',
        color: '#ff9800',
        desc: 'The legendary outer market still serves the freshest sushi, tamagoyaki, and street food. A seafood lover\'s paradise any morning of the week.',
        tags: ['Sushi', 'Seafood', 'Market', 'Street Food']
    },
    nakameguro: {
        name: 'Nakameguro',
        jp: '中目黒',
        color: '#e91e63',
        desc: 'A stylish neighborhood along the Meguro River, famous for its stunning cherry blossom canopy in spring, hip boutiques, and cozy bookshop-cafes.',
        tags: ['Cherry Blossoms', 'Stylish', 'River', 'Cafes']
    }
};

/* ── State ── */

let scale = 1;
let panX = 0;
let panY = 0;
let isPanning = false;
let startX, startY;
let activeArea = null;

const viewport = document.getElementById('map-viewport');
const container = document.getElementById('map-container');
const popup = document.getElementById('info-popup');
const areaList = document.getElementById('area-list');
const searchInput = document.getElementById('search');
const coordsEl = document.getElementById('coords');

/* ── Render sidebar ── */

function buildSidebar() {
    areaList.innerHTML = '';
    Object.entries(AREAS).forEach(([id, area]) => {
        const li = document.createElement('li');
        li.dataset.id = id;
        li.innerHTML = `
            <span class="dot" style="background:${area.color}"></span>
            <span class="name">${area.name}</span>
            <span class="jp">${area.jp}</span>
        `;
        li.addEventListener('click', () => selectArea(id));
        areaList.appendChild(li);
    });
}

/* ── Search ── */

searchInput.addEventListener('input', () => {
    const q = searchInput.value.toLowerCase();
    document.querySelectorAll('#area-list li').forEach(li => {
        const area = AREAS[li.dataset.id];
        const match = area.name.toLowerCase().includes(q)
            || area.jp.includes(q)
            || area.tags.some(t => t.toLowerCase().includes(q));
        li.classList.toggle('hidden-item', !match);
    });
});

/* ── Select area ── */

function selectArea(id) {
    const area = AREAS[id];
    if (!area) return;

    activeArea = id;

    document.querySelectorAll('.area').forEach(g => g.classList.remove('highlighted'));
    const svgArea = document.querySelector(`.area[data-id="${id}"]`);
    if (svgArea) svgArea.classList.add('highlighted');

    document.querySelectorAll('#area-list li').forEach(li => {
        li.classList.toggle('active', li.dataset.id === id);
    });

    document.getElementById('popup-title').textContent = `${area.name}  ${area.jp}`;
    document.getElementById('popup-subtitle').textContent = area.jp;
    document.getElementById('popup-desc').textContent = area.desc;

    const tagsEl = document.getElementById('popup-tags');
    tagsEl.innerHTML = '';
    area.tags.forEach(tag => {
        const span = document.createElement('span');
        span.textContent = tag;
        span.style.background = area.color + '25';
        span.style.color = area.color;
        tagsEl.appendChild(span);
    });

    popup.classList.remove('hidden');

    if (svgArea) {
        const bbox = svgArea.getBBox();
        const cx = bbox.x + bbox.width / 2;
        const cy = bbox.y + bbox.height / 2;
        animatePanTo(cx, cy, 1.8);
    }
}

/* ── Close popup ── */

document.getElementById('popup-close').addEventListener('click', () => {
    popup.classList.add('hidden');
    activeArea = null;
    document.querySelectorAll('.area').forEach(g => g.classList.remove('highlighted'));
    document.querySelectorAll('#area-list li').forEach(li => li.classList.remove('active'));
});

/* ── SVG area clicks ── */

document.querySelectorAll('.area').forEach(g => {
    g.addEventListener('click', (e) => {
        e.stopPropagation();
        selectArea(g.dataset.id);
    });
});

/* ── Pan & Zoom ── */

function applyTransform() {
    viewport.style.transform = `translate(${panX}px, ${panY}px) scale(${scale})`;
}

function centerMap() {
    const rect = container.getBoundingClientRect();
    panX = (rect.width - 1200) / 2;
    panY = (rect.height - 900) / 2;
    scale = 1;
    applyTransform();
}

function animatePanTo(svgX, svgY, targetScale) {
    const rect = container.getBoundingClientRect();
    const newScale = targetScale || scale;
    const targetPanX = rect.width / 2 - svgX * newScale;
    const targetPanY = rect.height / 2 - svgY * newScale;

    const startPanX = panX, startPanY = panY, startScale = scale;
    const duration = 400;
    const startTime = performance.now();

    function step(now) {
        const t = Math.min((now - startTime) / duration, 1);
        const ease = t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2;
        panX = startPanX + (targetPanX - startPanX) * ease;
        panY = startPanY + (targetPanY - startPanY) * ease;
        scale = startScale + (newScale - startScale) * ease;
        applyTransform();
        if (t < 1) requestAnimationFrame(step);
    }
    requestAnimationFrame(step);
}

container.addEventListener('mousedown', (e) => {
    if (e.button !== 0) return;
    isPanning = true;
    startX = e.clientX - panX;
    startY = e.clientY - panY;
    container.classList.add('grabbing');
});

window.addEventListener('mousemove', (e) => {
    if (!isPanning) return;
    panX = e.clientX - startX;
    panY = e.clientY - startY;
    applyTransform();
});

window.addEventListener('mouseup', () => {
    isPanning = false;
    container.classList.remove('grabbing');
});

container.addEventListener('wheel', (e) => {
    e.preventDefault();
    const rect = container.getBoundingClientRect();
    const mouseX = e.clientX - rect.left;
    const mouseY = e.clientY - rect.top;

    const oldScale = scale;
    const delta = e.deltaY > 0 ? 0.9 : 1.1;
    scale = Math.min(Math.max(scale * delta, 0.4), 5);

    panX = mouseX - (mouseX - panX) * (scale / oldScale);
    panY = mouseY - (mouseY - panY) * (scale / oldScale);
    applyTransform();
}, { passive: false });

document.getElementById('zoom-in').addEventListener('click', () => {
    const rect = container.getBoundingClientRect();
    const cx = rect.width / 2, cy = rect.height / 2;
    const oldScale = scale;
    scale = Math.min(scale * 1.3, 5);
    panX = cx - (cx - panX) * (scale / oldScale);
    panY = cy - (cy - panY) * (scale / oldScale);
    applyTransform();
});

document.getElementById('zoom-out').addEventListener('click', () => {
    const rect = container.getBoundingClientRect();
    const cx = rect.width / 2, cy = rect.height / 2;
    const oldScale = scale;
    scale = Math.max(scale / 1.3, 0.4);
    panX = cx - (cx - panX) * (scale / oldScale);
    panY = cy - (cy - panY) * (scale / oldScale);
    applyTransform();
});

document.getElementById('zoom-reset').addEventListener('click', () => {
    animatePanTo(600, 450, 1);
});

/* ── Coords display ── */

container.addEventListener('mousemove', (e) => {
    const rect = container.getBoundingClientRect();
    const svgX = ((e.clientX - rect.left - panX) / scale).toFixed(0);
    const svgY = ((e.clientY - rect.top - panY) / scale).toFixed(0);
    coordsEl.textContent = `${svgX}, ${svgY}`;
});

/* ── Init ── */

buildSidebar();
centerMap();
