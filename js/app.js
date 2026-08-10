/* SeiunEngine Lua API docs renderer: version filter + search + i18n */
(function () {
  var DATA = window.API_DATA;
  var I18N = window.I18N;
  var VER_ORDER = ['063', '073', '104', 'seiun'];
  var VER_FULL = { '063': 'Psych 0.6.3', '073': 'Psych 0.7.3', '104': 'Psych 1.0.4', 'seiun': 'SeiunEngine' };

  var lang = localStorage.getItem('seiun-docs-lang') || 'en';
  var verFilter = localStorage.getItem('seiun-docs-ver') || 'all';
  var curCat = null;

  function t(key) { return (I18N[lang] && I18N[lang][key]) || I18N.en[key] || key; }

  function esc(s) {
    return String(s == null ? '' : s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  }

  function tr(desc) {
    if (!desc) return '';
    return desc[lang] || desc.zh || desc.en || '';
  }

  function catLabel(c) {
    return lang === 'en' ? c.en : (c.zh || c.en);
  }

  function versionBadges(v) {
    var html = '<span class="verbadges">';
    VER_ORDER.forEach(function (ver) {
      var on = v && v[ver];
      var label = on ? VER_FULL[ver] : VER_FULL[ver] + ' (missing)';
      html += '<span class="verbadge ' + (on ? 'on' : 'off') + '" title="' + esc(label) + '">' + ver.toUpperCase() + '</span>';
    });
    html += '</span>';
    return html;
  }

  function matchesFilter(v) {
    if (verFilter === 'all') return true;
    return !!(v && v[verFilter]);
  }

  function renderSidebar() {
    var html = '<h3 class="sidebartitle"><a href="#home">' + esc(t('title')) + '</a></h3>';
    html += '<a class="sidebaritem" href="#home">' + esc(t('home')) + '</a>';
    html += '<a class="sidebaritem" href="#cat=variables">' + esc(t('variables')) + '</a>';
    html += '<a class="sidebaritem" href="#cat=callbacks">' + esc(t('callbacks')) + '</a>';
    html += '<a class="sidebaritem" href="#cat=classes">' + esc(t('classes')) + '</a>';
    html += '<h4 class="sidebarsection">' + esc(t('functions')) + '</h4>';
    DATA.categories.forEach(function (c) {
      html += '<a class="sidebaritem" href="#cat=' + c.id + '">' + esc(catLabel(c)) + '</a>';
    });
    document.getElementById('sidebar').innerHTML = html;
  }

  function renderEntry(entry, index) {
    var sig = entry.sig ? '<p class="methodbox">' + esc(entry.sig) + '</p>' : '';
    var html = '<div class="docsentry" id="f-' + esc(entry.name) + '">';
    html += '<h2>' + esc(entry.name) + versionBadges(entry.v) + '</h2>';
    if (entry.note) html += '<p class="entrynote"><b>' + esc(t('notes')) + ':</b> ' + esc(tr(entry.note)) + '</p>';
    if (sig) html += sig;
    if (entry.d && tr(entry.d)) html += '<p>' + esc(tr(entry.d)) + '</p>';
    if (entry.p && entry.p.length) {
      html += '<h4>' + esc(t('params')) + '</h4><ul>';
      entry.p.forEach(function (p) {
        html += '<li><b>' + esc(p.n) + '</b> - ' + esc(tr(p.d)) + '</li>';
      });
      html += '</ul>';
    }
    if (entry.ex && entry.ex.length) {
      html += '<h4>' + esc(t('examples')) + '</h4><ul class="methoddiv">';
      entry.ex.forEach(function (ex) {
        html += '<li class="exampleitem"><span class="methodexample">' + esc(ex.code) + '</span> - ' + esc(tr(ex.note)) + '</li>';
      });
      html += '</ul>';
    }
    html += '</div><hr>';
    return html;
  }

  function renderList(items, countKey) {
    var query = (document.getElementById('searchBox').value || '').toLowerCase().trim();
    var filtered = items.filter(function (e) {
      if (!matchesFilter(e.v)) return false;
      if (!query) return true;
      return e.name.toLowerCase().indexOf(query) !== -1
        || (e.d && (tr(e.d) || '').toLowerCase().indexOf(query) !== -1)
        || (e.sig || '').toLowerCase().indexOf(query) !== -1;
    });
    if (!filtered.length) return '<p>' + esc(t('noResult')) + '</p>';
    var html = '<p>' + esc(t('legendText')) + '</p><p class="count">' + filtered.length + ' ' + esc(t(countKey)) + '</p>';
    filtered.forEach(function (e) { html += renderEntry(e); });
    return html;
  }

  function render() {
    var hash = location.hash || '#home';
    var content = document.getElementById('content');
    document.getElementById('headerTitle').textContent = t('title');
    document.title = t('title');
    renderSidebar();

    var m = hash.match(/^#cat=(.+)$/);
    if (m) curCat = m[1];
    if (hash === '#home') curCat = null;

    if (curCat === 'variables') {
      content.innerHTML = '<h1>' + esc(t('variables')) + '</h1><hr><p>' + esc(t('variableIntro')) + '</p>' + renderList(DATA.variables, 'varCount');
    } else if (curCat === 'callbacks') {
      content.innerHTML = '<h1>' + esc(t('callbacks')) + '</h1><hr><p>' + esc(t('callbackIntro')) + '</p>' + renderList(DATA.callbacks, 'cbCount');
    } else if (curCat === 'classes') {
      content.innerHTML = '<h1>' + esc(t('classes')) + '</h1><hr><p>' + esc(t('classIntro')) + '</p>' + renderList(DATA.classes, 'classCount');
    } else if (curCat) {
      var cat = DATA.categories.filter(function (c) { return c.id === curCat; })[0];
      var items = DATA.functions.filter(function (f) { return f.cat === curCat; });
      content.innerHTML = '<h1>' + esc(cat ? catLabel(cat) : curCat) + '</h1><hr>' + renderList(items, 'funcCount');
    } else {
      var fc = DATA.functions.length, vc = DATA.variables.length, cc = DATA.callbacks.length;
      var html = '<h1>' + esc(t('home')) + '</h1><hr>';
      html += '<p>' + esc(t('intro')) + '</p>';
      html += '<p class="count">' + fc + ' ' + esc(t('funcCount')) + ' | ' + vc + ' ' + esc(t('varCount')) + ' | ' + cc + ' ' + esc(t('cbCount')) + '</p>';
      html += '<h3>' + esc(t('legend')) + '</h3><p>' + esc(t('legendText')) + '</p>';
      html += '<hr><h3>' + esc(t('functions')) + '</h3><ul>';
      DATA.categories.forEach(function (c) {
        html += '<li><a href="#cat=' + c.id + '">' + esc(c[lang] || c.en) + '</a></li>';
      });
      html += '</ul><h3>' + esc(t('variables')) + '</h3><ul>';
      html += '<li><a href="#cat=variables">' + esc(t('variables')) + '</a></li>';
      html += '<li><a href="#cat=callbacks">' + esc(t('callbacks')) + '</a></li>';
      html += '<li><a href="#cat=classes">' + esc(t('classes')) + '</a></li></ul>';
      content.innerHTML = html;
    }
    content.scrollTop = 0;
  }

  document.getElementById('langSel').value = lang;
  document.getElementById('verSel').value = verFilter;
  document.getElementById('langSel').addEventListener('change', function () {
    lang = this.value;
    localStorage.setItem('seiun-docs-lang', lang);
    render();
  });
  document.getElementById('verSel').addEventListener('change', function () {
    verFilter = this.value;
    localStorage.setItem('seiun-docs-ver', verFilter);
    render();
  });
  document.getElementById('searchBox').addEventListener('input', render);
  window.addEventListener('hashchange', render);
  render();
})();
