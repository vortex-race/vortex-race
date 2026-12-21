var PART_1 = 'https://google.com';
var PART_2 = 'AKfycbwWOJQOHs_MIciK8m84VHTuRClUhysSzCKtIbxZkZP-MQQYDf_TBwmSFTf3U1T5FR3s/exec';
var SCRIPT_URL = PART_1 + PART_2;
var myCode = '';

function loadUsers() {
    fetch(SCRIPT_URL + '?action=adminData&code=' + encodeURIComponent(myCode))
        .then(function(r) { return r.json(); })
        .then(function(res) {
            if (!res.ok) return alert('Неверный код доступа!');
            document.getElementById('loginBox').style.display = 'none';
            document.getElementById('panelBox').style.display = 'block';

            var tbody = document.getElementById('usersTable');
            tbody.innerHTML = '';
            res.users.forEach(function(u) {
                var tr = tbody.insertRow();
                tr.insertCell().textContent = u.callsign;
                tr.insertCell().textContent = u.telegram;
                tr.insertCell().textContent = u.role + (u.code ? ' (код: ' + u.code + ')' : '');
                tr.insertCell().textContent = u.lastSeen;

                var tdActions = tr.insertCell();
                tdActions.style.display = 'flex';
                tdActions.style.gap = '6px';

                var bPilot = document.createElement('button');
                bPilot.className = 'btn btn-pilot';
                bPilot.textContent = 'Участник';
                bPilot.onclick = function() { setRole(u.row, 'Участник', ''); };

                var bAdm = document.createElement('button');
                bAdm.className = 'btn btn-adm';
                bAdm.textContent = 'Админ';
                bAdm.onclick = function() {
                    var newCode = prompt('Придумайте код входа в админку для ' + u.callsign + ':', '1234');
                    if (newCode) setRole(u.row, 'Админ', newCode);
                };

                var bGuest = document.createElement('button');
                bGuest.className = 'btn btn-guest';
                bGuest.textContent = 'Убрать';
                bGuest.onclick = function() { setRole(u.row, 'Гость', ''); };

                tdActions.appendChild(bPilot);
                tdActions.appendChild(bAdm);
                tdActions.appendChild(bGuest);
            });
        });
}

function setRole(row, role, newCode) {
    fetch(SCRIPT_URL + '?action=setRole&code=' + encodeURIComponent(myCode) + '&row=' + row + '&role=' + encodeURIComponent(role) + '&newCode=' + encodeURIComponent(newCode))
        .then(function() { loadUsers(); });
}

document.getElementById('btnLogin').onclick = function() {
    myCode = document.getElementById('admCode').value.trim();
    loadUsers();
};
