// Copy button for the DNS address, and the usage numbers from stats.json (pushed hourly by the server).
(function () {
  var copy = document.getElementById('copy');
  var ip = document.getElementById('dns-ip').textContent.trim();
  copy.addEventListener('click', function () {
    var done = function () {
      copy.textContent = 'Copied';
      setTimeout(function () { copy.textContent = 'Copy'; }, 1800);
    };
    if (navigator.clipboard) {
      navigator.clipboard.writeText(ip).then(done, function () {});
    }
  });

  var fmt = new Intl.NumberFormat();
  function set(id, v) { document.getElementById(id).textContent = fmt.format(v); }

  fetch('stats.json', { cache: 'no-store' })
    .then(function (r) { return r.ok ? r.json() : Promise.reject(r.status); })
    .then(function (s) {
      set('s-today', s.today.players);
      set('s-week', s.week.players);
      set('s-views', s.all_time.views);
      if (s.all_time.since) {
        document.getElementById('s-since').textContent = 'Counting since ' + s.all_time.since + '.';
      }
      drawChart(s.days || []);
    })
    .catch(function () {
      document.getElementById('chart').innerHTML = '<span class="chart-empty">Numbers unavailable right now.</span>';
    });

  function drawChart(days) {
    var el = document.getElementById('chart');
    // Fill in the last 30 UTC days, zeros where nobody played.
    var byDate = {};
    days.forEach(function (d) { byDate[d.date] = d.players; });
    var out = [], now = new Date();
    for (var i = 29; i >= 0; i--) {
      var t = new Date(Date.UTC(now.getUTCFullYear(), now.getUTCMonth(), now.getUTCDate() - i));
      var key = t.toISOString().slice(0, 10);
      out.push({ date: key, players: byDate[key] || 0 });
    }
    var max = Math.max.apply(null, out.map(function (d) { return d.players; }));
    if (!max) { el.innerHTML = '<span class="chart-empty">No players yet. Be the first!</span>'; return; }
    el.innerHTML = '';
    out.forEach(function (d) {
      var b = document.createElement('div');
      b.className = 'bar' + (d.players ? '' : ' zero');
      b.style.height = (d.players ? Math.max(4, Math.round(d.players / max * 100)) : 2) + '%';
      b.title = d.date + ': ' + d.players + (d.players === 1 ? ' player' : ' players');
      el.appendChild(b);
    });
  }
})();
