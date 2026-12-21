var PART_1 = 'https://google.com';
var PART_2 = 'AKfycbwWOJQOHs_MIciK8m84VHTuRClUhysSzCKtIbxZkZP-MQQYDf_TBwmSFTf3U1T5FR3s/exec';
var SCRIPT_URL = PART_1 + PART_2;

var modal = document.getElementById('visitModal');
var userLabel = document.getElementById('currentUser');
var savedUser = JSON.parse(localStorage.getItem('vortex_visitor') || 'null');

function sendVisit(callsign, tg) {
    fetch(SCRIPT_URL + '?action=visit&callsign=' + encodeURIComponent(callsign) + '&telegram=' + encodeURIComponent(tg), { mode: 'no-cors' });
}

if (savedUser && savedUser.callsign) {
    userLabel.textContent = savedUser.callsign;
    sendVisit(savedUser.callsign, savedUser.telegram);
} else {
    modal.style.display = 'flex';
}

document.getElementById('changeUserBtn').onclick = function() {
    modal.style.display = 'flex';
};

document.getElementById('visitForm').onsubmit = function(e) {
    e.preventDefault();
    var c = document.getElementById('vCallsign').value.trim();
    var t = document.getElementById('vTelegram').value.trim();
    localStorage.setItem('vortex_visitor', JSON.stringify({ callsign: c, telegram: t }));
    userLabel.textContent = c;
    modal.style.display = 'none';
    sendVisit(c, t);
};

function loadApprovedPilots() {
    var tbody = document.getElementById('pilotsTable');
    var countSpan = document.getElementById('pilotCount');

    fetch(SCRIPT_URL)
        .then(function(r) { return r.json(); })
        .then(function(list) {
            countSpan.textContent = list.length;
            tbody.innerHTML = '';
            if (list.length === 0) {
                tbody.innerHTML = '<tr><td colspan="3" style="text-align:center; color:#64748b; padding:24px;">Организатор пока формирует список участников...</td></tr>';
                return;
            }
            for (var i = 0; i < list.length; i++) {
                var row = tbody.insertRow();
                row.insertCell().textContent = i + 1;
                var cName = row.insertCell();
                var strong = document.createElement('strong');
                strong.textContent = list[i].callsign;
                cName.appendChild(strong);
                row.insertCell().textContent = list[i].role;
            }
        });
}

loadApprovedPilots();
