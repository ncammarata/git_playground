/* ====================================================
   Tokyo Builder
   ==================================================== */

const COLS = 20, ROWS = 14;
const T_GRASS = 0, T_ROAD = 1, T_WATER = 2, T_PARK = 3;

const AREAS = {
    shinjuku:      { name:'Shinjuku',      jp:'\u65B0\u5BBF',  color:'#ff8a65', layout:'grid-a' },
    shibuya:       { name:'Shibuya',       jp:'\u6E0B\u8C37',  color:'#f06292', layout:'grid-b' },
    harajuku:      { name:'Harajuku',      jp:'\u539F\u5BBF',  color:'#ab47bc', layout:'park'   },
    ikebukuro:     { name:'Ikebukuro',     jp:'\u6C60\u888B',  color:'#ffa726', layout:'grid-a' },
    ueno:          { name:'Ueno',          jp:'\u4E0A\u91CE',  color:'#66bb6a', layout:'park'   },
    akihabara:     { name:'Akihabara',     jp:'\u79CB\u8449\u539F', color:'#42a5f5', layout:'dense'  },
    'tokyo-station':{ name:'Tokyo Station', jp:'\u6771\u4EAC\u99C5', color:'#fdd835', layout:'grid-b' },
    ginza:         { name:'Ginza',         jp:'\u9280\u5EA7',  color:'#c0ca33', layout:'grid-b' },
    roppongi:      { name:'Roppongi',      jp:'\u516D\u672C\u6728', color:'#7e57c2', layout:'village' },
    asakusa:       { name:'Asakusa',       jp:'\u6D45\u8349',  color:'#ef5350', layout:'water'  },
    odaiba:        { name:'Odaiba',        jp:'\u304A\u53F0\u5834', color:'#00acc1', layout:'water'  },
    shimokitazawa: { name:'Shimokitazawa', jp:'\u4E0B\u5317\u6CA2', color:'#8bc34a', layout:'village' },
    tsukiji:       { name:'Tsukiji',       jp:'\u7BC9\u5730',  color:'#ff9800', layout:'river'  },
    nakameguro:    { name:'Nakameguro',    jp:'\u4E2D\u76EE\u9ED2', color:'#e91e63', layout:'river'  },
};

const BUILDINGS = {
    house:     { name:'House',     cost:50,  pop:4  },
    apartment: { name:'Apartment', cost:120, pop:12 },
    shop:      { name:'Shop',      cost:80,  pop:2  },
    tree:      { name:'Tree',      cost:20,  pop:0  },
    shrine:    { name:'Shrine',    cost:200, pop:0  },
};

const BSVG = {
    house: '<svg viewBox="0 0 40 40"><rect x="8" y="20" width="24" height="16" rx="2" fill="#ffcc80"/><polygon points="4,21 20,8 36,21" fill="#ff7043"/><rect x="16" y="26" width="8" height="10" rx="1" fill="#8d6e63"/><rect x="10" y="24" width="5" height="5" rx="1" fill="#fff3e0"/><rect x="25" y="24" width="5" height="5" rx="1" fill="#fff3e0"/></svg>',
    apartment: '<svg viewBox="0 0 40 40"><rect x="10" y="6" width="20" height="30" rx="2" fill="#bbdefb"/><rect x="10" y="6" width="20" height="5" rx="2" fill="#64b5f6"/><rect x="14" y="14" width="4" height="4" rx="1" fill="#e3f2fd"/><rect x="22" y="14" width="4" height="4" rx="1" fill="#e3f2fd"/><rect x="14" y="22" width="4" height="4" rx="1" fill="#e3f2fd"/><rect x="22" y="22" width="4" height="4" rx="1" fill="#e3f2fd"/><rect x="17" y="30" width="6" height="6" rx="1" fill="#90caf9"/></svg>',
    shop: '<svg viewBox="0 0 40 40"><rect x="6" y="18" width="28" height="18" rx="2" fill="#fff9c4"/><path d="M4,18 Q20,10 36,18Z" fill="#ef5350"/><rect x="12" y="24" width="16" height="8" rx="1" fill="#ffe082"/><line x1="20" y1="24" x2="20" y2="32" stroke="#ffd54f" stroke-width="1"/></svg>',
    tree: '<svg viewBox="0 0 40 40"><rect x="18" y="26" width="4" height="10" rx="1" fill="#8d6e63"/><circle cx="20" cy="18" r="12" fill="#81c784"/><circle cx="14" cy="20" r="8" fill="#66bb6a"/><circle cx="26" cy="20" r="8" fill="#66bb6a"/></svg>',
    shrine: '<svg viewBox="0 0 40 40"><line x1="8" y1="12" x2="32" y2="12" stroke="#ef5350" stroke-width="3" stroke-linecap="round"/><line x1="6" y1="12" x2="10" y2="6" stroke="#ef5350" stroke-width="2"/><line x1="34" y1="12" x2="30" y2="6" stroke="#ef5350" stroke-width="2"/><line x1="14" y1="12" x2="14" y2="36" stroke="#ef5350" stroke-width="2.5"/><line x1="26" y1="12" x2="26" y2="36" stroke="#ef5350" stroke-width="2.5"/><line x1="11" y1="18" x2="29" y2="18" stroke="#ef5350" stroke-width="2"/></svg>',
};

/* -- Layout generators -- */

function makeGrid() {
    return Array.from({length: ROWS}, function() { return Array(COLS).fill(T_GRASS); });
}

function addRoads(g, hRows, vCols) {
    hRows.forEach(function(r) { for (var c = 0; c < COLS; c++) if (g[r]) g[r][c] = T_ROAD; });
    vCols.forEach(function(c) { for (var r = 0; r < ROWS; r++) if (g[r]) g[r][c] = T_ROAD; });
}

function generateLayout(type) {
    var g = makeGrid();
    switch (type) {
        case 'grid-a':
            addRoads(g, [3, 7, 11], [4, 10, 15]);
            break;
        case 'grid-b':
            addRoads(g, [4, 9], [5, 12, 18]);
            break;
        case 'dense':
            addRoads(g, [2, 5, 8, 11], [3, 7, 11, 15, 19]);
            break;
        case 'park':
            addRoads(g, [3, 10], [4, 15]);
            for (var pr = 5; pr <= 8; pr++)
                for (var pc = 7; pc <= 12; pc++) g[pr][pc] = T_PARK;
            break;
        case 'water':
            addRoads(g, [3, 7], [5, 10, 15]);
            for (var wc = 0; wc < COLS; wc++) { g[12][wc] = T_WATER; g[13][wc] = T_WATER; }
            break;
        case 'river':
            addRoads(g, [3, 10], [5, 14]);
            for (var rc = 0; rc < COLS; rc++) { g[6][rc] = T_WATER; g[7][rc] = T_WATER; }
            break;
        case 'village':
            addRoads(g, [6, 2, 11], [9, 3, 16]);
            break;
    }
    return g;
}

function roadDir(layout, r, c) {
    if (layout[r][c] !== T_ROAD) return '';
    var up = r > 0 && layout[r-1][c] === T_ROAD;
    var dn = r < ROWS-1 && layout[r+1][c] === T_ROAD;
    var lt = c > 0 && layout[r][c-1] === T_ROAD;
    var rt = c < COLS-1 && layout[r][c+1] === T_ROAD;
    var v = up || dn, h = lt || rt;
    if (v && h) return 'road-x';
    if (v) return 'road-v';
    if (h) return 'road-h';
    return '';
}

/* ====================================================
   State
   ==================================================== */

var mode = 'overview';
var currentArea = null;
var selectedTool = 'house';
var currentLayout = null;
var gameState = loadState();

function defaultAreaState() { return { buildings: {}, coins: 1000 }; }
function loadState() {
    try { return JSON.parse(localStorage.getItem('tokyoBuilder')) || {}; }
    catch (e) { return {}; }
}
function saveState() { localStorage.setItem('tokyoBuilder', JSON.stringify(gameState)); }
function areaState(id) {
    if (!gameState[id]) gameState[id] = defaultAreaState();
    return gameState[id];
}
function areaBuildingCount(id) {
    return gameState[id] ? Object.keys(gameState[id].buildings).length : 0;
}
function areaPopulation(id) {
    if (!gameState[id]) return 0;
    var bs = gameState[id].buildings;
    var sum = 0;
    for (var k in bs) { if (BUILDINGS[bs[k]]) sum += BUILDINGS[bs[k]].pop; }
    return sum;
}
function totalCoins() {
    var s = 0;
    for (var id in AREAS) { if (gameState[id]) s += gameState[id].coins; else s += 1000; }
    return s;
}
function totalPop() {
    var s = 0;
    for (var id in AREAS) s += areaPopulation(id);
    return s;
}

/* ====================================================
   Init on DOMContentLoaded
   ==================================================== */

document.addEventListener('DOMContentLoaded', function() {

    var $sideOver    = document.getElementById('sidebar-overview');
    var $sideDet     = document.getElementById('sidebar-detail');
    var $areaList    = document.getElementById('area-list');
    var $search      = document.getElementById('search');
    var $grid        = document.getElementById('grid');
    var $gCoins      = document.getElementById('g-coins');
    var $gPop        = document.getElementById('g-pop');
    var $dTitle      = document.getElementById('d-title');
    var $dJp         = document.getElementById('d-jp');
    var $dCoins      = document.getElementById('d-coins');
    var $dPop        = document.getElementById('d-pop');
    var $dBcount     = document.getElementById('d-bcount');
    var $toolPalette = document.getElementById('tool-palette');
    var $toolName    = document.getElementById('tool-name');
    var $toolCost    = document.getElementById('tool-cost');
    var $overview    = document.getElementById('overview');
    var $detail      = document.getElementById('detail');
    var viewport     = document.getElementById('map-viewport');
    var mapContainer = document.getElementById('overview');

    /* -- Overview sidebar -- */

    function buildSidebar() {
        $areaList.innerHTML = '';
        Object.keys(AREAS).forEach(function(id) {
            var a = AREAS[id];
            var li = document.createElement('li');
            li.dataset.id = id;
            var cnt = areaBuildingCount(id);
            li.innerHTML = '<span class="dot" style="background:' + a.color + '"></span>' +
                '<span class="name">' + a.name + '</span>' +
                '<span class="badge ' + (cnt ? '' : 'empty') + '">' + cnt + '</span>';
            li.addEventListener('click', function() { enterArea(id); });
            $areaList.appendChild(li);
        });
    }

    function updateGlobalStats() {
        $gCoins.textContent = '\uD83D\uDCB0 ' + totalCoins();
        $gPop.textContent   = '\uD83D\uDC65 ' + totalPop();
    }

    function updateBadges() {
        var old = document.querySelectorAll('.area-badge');
        for (var i = 0; i < old.length; i++) old[i].remove();

        var groups = document.querySelectorAll('.area');
        groups.forEach(function(g) {
            var id = g.dataset.id;
            var cnt = areaBuildingCount(id);
            if (!cnt) return;
            var bb = g.getBBox();
            var cx = bb.x + bb.width / 2;
            var cy = bb.y - 4;
            var ns = 'http://www.w3.org/2000/svg';
            var circle = document.createElementNS(ns, 'circle');
            circle.setAttribute('cx', cx);
            circle.setAttribute('cy', cy);
            circle.setAttribute('r', 12);
            circle.setAttribute('fill', '#6366f1');
            circle.classList.add('area-badge');
            var txt = document.createElementNS(ns, 'text');
            txt.setAttribute('x', cx);
            txt.setAttribute('y', cy + 4);
            txt.setAttribute('text-anchor', 'middle');
            txt.setAttribute('font-size', '11');
            txt.setAttribute('font-weight', '700');
            txt.setAttribute('fill', '#fff');
            txt.textContent = cnt;
            txt.classList.add('area-badge');
            g.parentNode.appendChild(circle);
            g.parentNode.appendChild(txt);
        });
    }

    /* -- Search -- */

    $search.addEventListener('input', function() {
        var q = $search.value.toLowerCase();
        var items = $areaList.querySelectorAll('li');
        items.forEach(function(li) {
            var a = AREAS[li.dataset.id];
            var match = a.name.toLowerCase().indexOf(q) >= 0 || a.jp.indexOf(q) >= 0;
            li.classList.toggle('hidden-item', !match);
        });
    });

    /* -- Map area clicks -- */

    document.querySelectorAll('.area').forEach(function(g) {
        g.addEventListener('click', function(e) {
            e.stopPropagation();
            enterArea(g.dataset.id);
        });
    });

    /* -- Map pan & zoom -- */

    var scale = 1, panX = 0, panY = 0, isPanning = false, sx = 0, sy = 0;

    function applyTransform() {
        viewport.style.transform = 'translate(' + panX + 'px,' + panY + 'px) scale(' + scale + ')';
    }

    function centerMap() {
        var r = mapContainer.getBoundingClientRect();
        panX = (r.width - 1200) / 2;
        panY = (r.height - 900) / 2;
        scale = 1;
        applyTransform();
    }

    mapContainer.addEventListener('mousedown', function(e) {
        if (e.target.closest('.area') || e.target.closest('#map-controls')) return;
        isPanning = true;
        sx = e.clientX - panX;
        sy = e.clientY - panY;
        viewport.classList.add('grabbing');
    });

    window.addEventListener('mousemove', function(e) {
        if (!isPanning) return;
        panX = e.clientX - sx;
        panY = e.clientY - sy;
        applyTransform();
    });

    window.addEventListener('mouseup', function() {
        isPanning = false;
        viewport.classList.remove('grabbing');
    });

    mapContainer.addEventListener('wheel', function(e) {
        e.preventDefault();
        var r = mapContainer.getBoundingClientRect();
        var mx = e.clientX - r.left, my = e.clientY - r.top;
        var old = scale;
        scale = Math.min(Math.max(scale * (e.deltaY > 0 ? 0.9 : 1.1), 0.4), 5);
        panX = mx - (mx - panX) * (scale / old);
        panY = my - (my - panY) * (scale / old);
        applyTransform();
    }, { passive: false });

    var zoomIn = document.getElementById('zoom-in');
    var zoomOut = document.getElementById('zoom-out');
    var zoomReset = document.getElementById('zoom-reset');

    if (zoomIn) zoomIn.addEventListener('click', function() {
        var r = mapContainer.getBoundingClientRect();
        var cx = r.width / 2, cy = r.height / 2, old = scale;
        scale = Math.min(scale * 1.3, 5);
        panX = cx - (cx - panX) * (scale / old);
        panY = cy - (cy - panY) * (scale / old);
        applyTransform();
    });

    if (zoomOut) zoomOut.addEventListener('click', function() {
        var r = mapContainer.getBoundingClientRect();
        var cx = r.width / 2, cy = r.height / 2, old = scale;
        scale = Math.max(scale / 1.3, 0.4);
        panX = cx - (cx - panX) * (scale / old);
        panY = cy - (cy - panY) * (scale / old);
        applyTransform();
    });

    if (zoomReset) zoomReset.addEventListener('click', centerMap);

    /* ====================================================
       Enter / Exit area
       ==================================================== */

    function enterArea(id) {
        currentArea = id;
        mode = 'detail';
        $overview.style.opacity = '0';
        $overview.style.pointerEvents = 'none';
        $detail.classList.add('visible');
        $sideOver.style.display = 'none';
        $sideDet.classList.add('visible');

        var a = AREAS[id];
        $dTitle.textContent = a.name;
        $dJp.textContent = a.jp;

        buildToolPalette();
        renderGrid();
        updateDetailStats();
    }

    function exitArea() {
        mode = 'overview';
        currentArea = null;
        $overview.style.opacity = '1';
        $overview.style.pointerEvents = 'auto';
        $detail.classList.remove('visible');
        $sideOver.style.display = 'flex';
        $sideDet.classList.remove('visible');

        buildSidebar();
        updateGlobalStats();
        updateBadges();
    }

    var backBtn = document.getElementById('back-btn');
    if (backBtn) backBtn.addEventListener('click', exitArea);

    /* ====================================================
       Tool palette
       ==================================================== */

    function buildToolPalette() {
        $toolPalette.innerHTML = '';
        var types = Object.keys(BUILDINGS);
        types.forEach(function(type) {
            var b = BUILDINGS[type];
            var btn = document.createElement('button');
            btn.className = 'tool-btn' + (type === selectedTool ? ' active' : '');
            btn.title = b.name + ' (\uD83D\uDCB0' + b.cost + ')';
            btn.innerHTML = BSVG[type];
            btn.dataset.tool = type;
            btn.addEventListener('click', function() { selectTool(type); });
            $toolPalette.appendChild(btn);
        });
        var eraser = document.createElement('button');
        eraser.className = 'tool-btn eraser' + (selectedTool === 'eraser' ? ' active' : '');
        eraser.title = 'Eraser (refund 50%)';
        eraser.textContent = '\uD83E\uDDF9';
        eraser.dataset.tool = 'eraser';
        eraser.addEventListener('click', function() { selectTool('eraser'); });
        $toolPalette.appendChild(eraser);
        updateToolInfo();
    }

    function selectTool(type) {
        selectedTool = type;
        var btns = $toolPalette.querySelectorAll('.tool-btn');
        btns.forEach(function(b) {
            b.classList.toggle('active', b.dataset.tool === type);
        });
        updateToolInfo();
        renderGrid();
    }

    function updateToolInfo() {
        if (selectedTool === 'eraser') {
            $toolName.textContent = 'Eraser';
            $toolCost.textContent = '\u21A9 50% refund';
        } else {
            var b = BUILDINGS[selectedTool];
            $toolName.textContent = b.name + (b.pop ? ' (+' + b.pop + ' pop)' : '');
            $toolCost.textContent = '\uD83D\uDCB0 ' + b.cost;
        }
    }

    /* ====================================================
       Grid rendering
       ==================================================== */

    var isDragging = false;

    function renderGrid() {
        if (!currentArea) return;
        var a = AREAS[currentArea];
        var st = areaState(currentArea);
        currentLayout = generateLayout(a.layout);

        $grid.innerHTML = '';
        for (var r = 0; r < ROWS; r++) {
            for (var c = 0; c < COLS; c++) {
                var tile = document.createElement('div');
                tile.className = 'tile';
                tile.dataset.r = r;
                tile.dataset.c = c;
                var t = currentLayout[r][c];

                if (t === T_ROAD) {
                    tile.classList.add('road');
                    var dir = roadDir(currentLayout, r, c);
                    if (dir) tile.classList.add(dir);
                } else if (t === T_WATER) {
                    tile.classList.add('water');
                } else if (t === T_PARK) {
                    tile.classList.add('park');
                } else {
                    tile.classList.add('grass');
                    var key = r + ',' + c;
                    var bType = st.buildings[key];
                    if (bType && BSVG[bType]) {
                        var bDiv = document.createElement('div');
                        bDiv.className = 'building';
                        bDiv.innerHTML = BSVG[bType];
                        tile.appendChild(bDiv);
                    }
                    if (selectedTool !== 'eraser' && !bType) {
                        var bInfo = BUILDINGS[selectedTool];
                        if (bInfo && st.coins < bInfo.cost) tile.classList.add('no-afford');
                    }
                    attachTileEvents(tile, r, c);
                }
                $grid.appendChild(tile);
            }
        }
    }

    function attachTileEvents(tile, r, c) {
        tile.addEventListener('mousedown', function(e) {
            if (e.button !== 0) return;
            e.preventDefault();
            isDragging = true;
            $grid.classList.add('dragging');
            paintTile(tile, r, c);
        });
        tile.addEventListener('mouseenter', function() {
            if (isDragging) {
                paintTile(tile, r, c);
            } else {
                showGhost(tile, r, c);
            }
        });
        tile.addEventListener('mouseleave', function() {
            if (!isDragging) clearGhost(tile);
        });
        tile.addEventListener('contextmenu', function(e) {
            e.preventDefault();
            eraseTile(tile, r, c);
        });
    }

    document.addEventListener('mouseup', function() {
        if (isDragging) {
            isDragging = false;
            $grid.classList.remove('dragging');
            saveState();
        }
    });

    function showGhost(tile, r, c) {
        clearGhost(tile);
        if (!currentArea) return;
        var st = areaState(currentArea);
        var key = r + ',' + c;
        if (selectedTool === 'eraser') return;
        if (st.buildings[key]) return;
        var b = BUILDINGS[selectedTool];
        if (!b || st.coins < b.cost) return;
        var ghost = document.createElement('div');
        ghost.className = 'ghost';
        ghost.innerHTML = BSVG[selectedTool];
        tile.appendChild(ghost);
    }

    function clearGhost(tile) {
        var g = tile.querySelector('.ghost');
        if (g) g.remove();
    }

    /* ====================================================
       Building placement (single-tile, efficient for drag)
       ==================================================== */

    function paintTile(tile, r, c) {
        if (!currentArea) return;
        var st = areaState(currentArea);
        var key = r + ',' + c;

        if (selectedTool === 'eraser') {
            eraseTile(tile, r, c);
            return;
        }

        if (st.buildings[key]) return;

        var b = BUILDINGS[selectedTool];
        if (!b || st.coins < b.cost) return;

        st.buildings[key] = selectedTool;
        st.coins -= b.cost;

        clearGhost(tile);
        var existing = tile.querySelector('.building');
        if (existing) existing.remove();
        var bDiv = document.createElement('div');
        bDiv.className = 'building';
        bDiv.innerHTML = BSVG[selectedTool];
        tile.appendChild(bDiv);

        tile.classList.remove('no-afford');

        if (!isDragging) saveState();
        updateDetailStats();
    }

    function eraseTile(tile, r, c) {
        if (!currentArea) return;
        var st = areaState(currentArea);
        var key = r + ',' + c;
        var bType = st.buildings[key];
        if (!bType) return;
        var b = BUILDINGS[bType];
        if (b) st.coins += Math.floor(b.cost / 2);
        delete st.buildings[key];

        var existing = tile.querySelector('.building');
        if (existing) existing.remove();

        if (!isDragging) saveState();
        updateDetailStats();
    }

    /* ====================================================
       Stats (no re-render here to avoid recursion)
       ==================================================== */

    function updateDetailStats() {
        if (!currentArea) return;
        var st = areaState(currentArea);
        $dCoins.textContent = st.coins;
        $dPop.textContent = areaPopulation(currentArea);
        $dBcount.textContent = Object.keys(st.buildings).length;
    }

    /* ====================================================
       Keyboard shortcuts
       ==================================================== */

    document.addEventListener('keydown', function(e) {
        if (mode === 'detail') {
            if (e.key === 'Escape') exitArea();
            var numKeys = ['1','2','3','4','5'];
            var types = Object.keys(BUILDINGS);
            var idx = numKeys.indexOf(e.key);
            if (idx >= 0 && idx < types.length) selectTool(types[idx]);
            if (e.key === '0' || e.key === 'e') selectTool('eraser');
        }
    });

    /* ====================================================
       Boot
       ==================================================== */

    buildSidebar();
    updateGlobalStats();
    updateBadges();
    centerMap();

});
