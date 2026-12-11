(function () {
  var fam = 'length';
  var $ = function (id) { return document.getElementById(id); };
  function fillUnits() {
    var units = Object.keys(FAMILIES[fam].units);
    [$('from'), $('to')].forEach(function (sel, i) {
      sel.innerHTML = '';
      units.forEach(function (u) { var o = document.createElement('option'); o.value = u; o.textContent = u; sel.appendChild(o); });
      sel.value = units[i === 0 ? 0 : Math.min(1, units.length - 1)];
    });
  }
  function tabs() {
    var box = $('tabs'); box.innerHTML = '';
    Object.keys(FAMILIES).forEach(function (k) {
      var b = document.createElement('button');
      b.textContent = FAMILIES[k].name;
      if (k === fam) b.className = 'on';
      b.onclick = function () { fam = k; tabs(); fillUnits(); calc(); };
      box.appendChild(b);
    });
  }
  function calc() {
    var r = convert(fam, $('from').value, $('to').value, $('val').value);
    $('res').textContent = pretty(r);
    $('unit').textContent = $('to').value;
    $('note').textContent = $('val').value + ' ' + $('from').value + ' = ' + pretty(r) + ' ' + $('to').value;
  }
  ['val', 'from', 'to'].forEach(function (id) { $(id).addEventListener('input', calc); $(id).addEventListener('change', calc); });
  tabs(); fillUnits(); calc();
})();
