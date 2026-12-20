var SCRIPT_URL = 'https://script.google.com/macros/s/AKfycbwWOJQOHs_MIciK8m84VHTuRClUhysSzCKtIbxZkZP-MQQYDf_TBwmSFTf3U1T5FR3s/exec';

var tbody = document.getElementById('pilotsTable');
var countSpan = document.getElementById('pilotCount');
var form = document.getElementById('regForm');
var submitBtn = form.querySelector('button[type="submit"]');

function loadPilots() {
    tbody.innerHTML = '<tr><td colspan="3" style="text-align:center; color:#94a3b8; padding:20px;">Загрузка списка пилотов...</td></tr>';
    fetch(SCRIPT_URL)
        .then(function(res) { return res.json(); })
        .then(function(pilots) {
            countSpan.textContent = pilots.length;
            tbody.innerHTML = '';
            if (pilots.length === 0) {
                tbody.innerHTML = '<tr><td colspan="3" style="text-align:center; color:#64748b; padding:24px;">Пока нет заявок. Стань первым пилотом!</td></tr>';
                return;
            }
            for (var i = 0; i < pilots.length; i++) {
                var row = tbody.insertRow();
                row.insertCell().textContent = i + 1;

                var cCallsign = row.insertCell();
                var strong = document.createElement('strong');
                strong.textContent = pilots[i].callsign;
                cCallsign.appendChild(strong);

                row.insertCell().textContent = 'Подтверждён';
            }
        });
}

form.onsubmit = function(e) {
    e.preventDefault();
    submitBtn.disabled = true;
    submitBtn.textContent = 'Отправка заявки...';

    var c = encodeURIComponent(document.getElementById('callsign').value.trim());
    var f = encodeURIComponent(document.getElementById('firstName').value.trim());
    var l = encodeURIComponent(document.getElementById('lastName').value.trim());

    fetch(SCRIPT_URL + '?action=add&callsign=' + c + '&firstName=' + f + '&lastName=' + l, { mode: 'no-cors' })
        .then(function() {
            form.reset();
            submitBtn.disabled = false;
            submitBtn.textContent = 'Подать заявку на участие';
            alert('Заявка принята!');
            setTimeout(loadPilots, 1500);
        });
};

loadPilots();
