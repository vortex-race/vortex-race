var SCRIPT_URL = 'https://script.google.com/macros/s/AKfycbwWOJQOHs_MIciK8m84VHTuRClUhysSzCKtIbxZkZP-MQQYDf_TBwmSFTf3U1T5FR3s/exec';
var channels = ['R1', 'R3', 'R6', 'R8'];
var currentTab = 'qual';
var boardData = { qual: [], leaders: [], qf: [], sf: [], fin: [] };

function renderTab() {
    var area = document.getElementById('contentArea');
    area.innerHTML = '';

    if (currentTab === 'leaders') {
        if (!boardData.leaders || boardData.leaders.length === 0) {
            area.innerHTML = '<p style="color:#64748b;">Таблица лидеров пока пуста.</p>';
            return;
        }
        var wrap = document.createElement('div');
        wrap.className = 'leader-list';
        for (var i = 0; i < boardData.leaders.length; i++) {
            var item = document.createElement('div');
            item.className = 'leader-item';
            var rSpan = document.createElement('span');
            rSpan.className = 'rank';
            rSpan.textContent = '#' + (i + 1);
            var nSpan = document.createElement('span');
            nSpan.className = 'pilot-name';
            nSpan.textContent = boardData.leaders[i];
            item.appendChild(rSpan);
            item.appendChild(nSpan);
            wrap.appendChild(item);
        }
        area.appendChild(wrap);
        return;
    }

    var list = boardData[currentTab] || [];
    var grid = document.createElement('div');
    grid.className = 'heats-grid';

    for (var h = 0; h < 7; h++) {
        var slice = list.slice(h * 4, h * 4 + 4);
        var hasData = slice.some(function(x) {
            var p = String(x.pilot || '').trim();
            return p !== '' && channels.indexOf(p) === -1;
        });
        if (!hasData && h > 0 && currentTab !== 'qual') continue;

        var card = document.createElement('div');
        card.className = 'heat-card';
        var title = document.createElement('div');
        title.className = 'heat-title';
        title.textContent = 'Заезд ' + (h + 1);
        card.appendChild(title);

        for (var s = 0; s < 4; s++) {
            var entry = slice[s] || { pilot: '', time: '' };
            var slot = document.createElement('div');
            slot.className = 'slot';

            var left = document.createElement('div');
            left.className = 'slot-left';

            var chBadge = document.createElement('span');
            chBadge.className = 'ch';
            chBadge.textContent = channels[s];

            var pName = document.createElement('span');
            pName.className = 'pilot-name';
            var rawPilot = String(entry.pilot || '').trim();
            pName.textContent = (rawPilot && channels.indexOf(rawPilot) === -1) ? rawPilot : '—';

            left.appendChild(chBadge);
            left.appendChild(pName);

            var pTime = document.createElement('span');
            pTime.className = 'pilot-time';
            pTime.textContent = String(entry.time || '').trim();

            slot.appendChild(left);
            slot.appendChild(pTime);
            card.appendChild(slot);
        }
        grid.appendChild(card);
    }

    area.appendChild(grid);
}

function fetchBoard() {
    if (SCRIPT_URL.indexOf('http') !== 0) {
        renderTab();
        return;
    }
    fetch(SCRIPT_URL + '?page=bracket')
        .then(function(r) { return r.json(); })
        .then(function(data) {
            boardData = data;
            renderTab();
        })
        .catch(function() {
            renderTab();
        });
}

var tabBtns = document.querySelectorAll('.tab-btn');
for (var i = 0; i < tabBtns.length; i++) {
    tabBtns[i].onclick = function() {
        for (var j = 0; j < tabBtns.length; j++) tabBtns[j].classList.remove('active');
        this.classList.add('active');
        currentTab = this.getAttribute('data-tab');
        renderTab();
    };
}

var btnRef = document.getElementById('btnRefresh');
if (btnRef) btnRef.onclick = fetchBoard;

renderTab();
fetchBoard();
