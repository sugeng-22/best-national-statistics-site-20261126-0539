// Indonesia in Numbers — the page renderers. One function per route; each returns
// the HTML for that page from IDN_DATA and the IDN_CHARTS builders. Every figure on
// screen carries its source and year next to it.

(function () {
  const D = window.IDN_DATA;
  const C = window.IDN_CHARTS;

  function statCards(cards) {
    return '<div class="cards">' + cards.map(function (c) {
      return '<article class="card"><p class="card-label">' + c.label + '</p>' +
        '<p class="card-value">' + c.value + '</p>' +
        '<p class="card-sub">' + c.sub + '</p>' +
        '<p class="card-source">' + c.source + '</p></article>';
    }).join('') + '</div>';
  }

  function indicatorRows(rows) {
    return '<dl class="indicators">' + rows.map(function (r) {
      return '<div class="indicator"><dt>' + r.label + '</dt>' +
        '<dd><strong>' + r.value + '</strong>' +
        (r.detail ? '<span class="indicator-detail">' + r.detail + '</span>' : '') +
        '<span class="indicator-source">' + r.source + '</span></dd></div>';
    }).join('') + '</dl>';
  }

  function populationChart() {
    const points = D.populationByCensus.map(function (p) {
      return { label: String(p.year), value: p.millions, kind: p.kind };
    });
    return C.barChart(points, { title: 'Population of Indonesia by census, millions', format: function (v) { return v.toFixed(0); } });
  }

  function overviewPage() {
    const topIndustries = D.gdpByIndustry.slice(0, 6).map(function (s) {
      return { label: s.short || s.industry, value: s.share };
    });
    return '' +
      '<section class="hero">' +
      '<h1>Indonesia, counted.</h1>' +
      '<p class="lede">The national statistics of the world’s fourth most populous country — ' +
      '284 million people across ' + D.country.islands + ' islands — gathered from the official ' +
      'counters: BPS (Statistics Indonesia), the World Bank and the United Nations. Every figure ' +
      'names its source and year.</p>' +
      statCards(D.headlines) +
      '</section>' +
      '<section class="panel"><h2>Half a century of growth in one chart</h2>' +
      '<p class="panel-note">Population at each national census, in millions. The pale bar is the ' +
      'BPS mid-year projection for 2025 — between the 2020 census and today, Indonesia added about ' +
      '14 million people, more than another Jakarta, in just five years.</p>' +
      populationChart() +
      '<p class="chart-source">Source: BPS censuses 1971–2020; BPS mid-year projection 2025.</p></section>' +
      '<section class="panel"><h2>What the economy is made of</h2>' +
      '<p class="panel-note">The six largest industries by share of GDP, 2024. Manufacturing alone ' +
      'produces nearly a fifth of everything. The full seventeen-industry table is on the ' +
      '<a href="#/economy">Economy page</a>.</p>' +
      C.hBarChart(topIndustries, { title: 'Largest industries by share of GDP 2024', format: function (v) { return v.toFixed(1) + '%'; } }) +
      '<p class="chart-source">Source: BPS national accounts, 2024, current prices.</p></section>' +
      '<section class="panel"><h2>Start exploring</h2><div class="link-cards">' +
      '<a class="link-card" href="#/people"><strong>People</strong><span>Age structure, the provinces, health and schooling in numbers.</span></a>' +
      '<a class="link-card" href="#/economy"><strong>Economy</strong><span>Ten years of GDP, growth through the pandemic, and all seventeen industries.</span></a>' +
      '<a class="link-card" href="#/work"><strong>Work &amp; wellbeing</strong><span>Jobs, wages, poverty and inequality — who works, and who is left behind.</span></a>' +
      '<a class="link-card" href="#/regions"><strong>Regions</strong><span>All ten most populous provinces, searchable — and why Java holds the majority.</span></a>' +
      '</div></section>';
  }

  function peoplePage() {
    const legend = D.ageShares.map(function (a, i) {
      const colours = ['#0e7c66', '#e0a100', '#b3402a'];
      return '<li><span class="swatch" style="background:' + colours[i] + '"></span>' +
        '<strong>' + a.group + '</strong> — ' + a.share.toFixed(1) + '% (' + a.people + ')</li>';
    }).join('');
    return '' +
      '<section class="page-head"><h1>People</h1>' +
      '<p class="lede">A young, urbanising nation: half of all Indonesians are under 30, and nearly ' +
      'seven in ten are of working age — the demographic dividend the economy now runs on.</p></section>' +
      '<section class="panel"><h2>Population at each census</h2>' +
      '<p class="panel-note">Millions of people. Indonesia has counted its people by census seven ' +
      'times since independence; the six most recent censuses and the latest projection are shown.</p>' +
      populationChart() +
      '<p class="chart-source">Source: BPS censuses 1971–2020; BPS mid-year projection 2025 (284.44 million).</p></section>' +
      '<section class="panel split"><div><h2>Age structure, 2024</h2>' +
      C.donutChart(D.ageShares, { title: 'Age structure of Indonesia 2024', centreTop: '68.3%', centreBottom: 'of working age' }) +
      '</div><div><h2>Three generations</h2><ul class="legend">' + legend + '</ul>' +
      '<p class="panel-note">For every 100 people of working age there are about 46 children and ' +
      'older people to support — down from more than 80 in the 1970s.</p>' +
      '<p class="chart-source">Source: UN estimates published in the CIA World Factbook, 2024.</p></div></section>' +
      '<section class="panel"><h2>The society in indicators</h2>' + indicatorRows(D.peopleIndicators) + '</section>' +
      '<section class="panel"><h2>Where people live</h2>' +
      '<p class="panel-note">The ten most populous of the 38 provinces, 2020 census. The three Java ' +
      'provinces at the top hold 125 million people between them. Search and the full table are on ' +
      'the <a href="#/regions">Regions page</a>.</p>' +
      C.hBarChart(D.provincesByPopulation.map(function (p) { return { label: p.province, value: p.millions }; }),
        { title: 'Most populous provinces 2020, millions', format: function (v) { return v.toFixed(1); } }) +
      '<p class="chart-source">Source: BPS Population Census, 2020.</p></section>';
  }

  function economyPage() {
    return '' +
      '<section class="page-head"><h1>Economy</h1>' +
      '<p class="lede">Southeast Asia’s largest economy: US$1.40 trillion of output in 2024, growing ' +
      'at about 5% a year — a pace it has held, one pandemic aside, for a decade.</p></section>' +
      '<section class="panel"><h2>Gross domestic product</h2>' +
      '<div class="toggle" role="group" aria-label="Choose the GDP series">' +
      '<button type="button" id="gdp-btn-usd" class="toggle-btn is-on">Size of the economy (US$)</button>' +
      '<button type="button" id="gdp-btn-growth" class="toggle-btn">Growth rate (%)</button></div>' +
      '<div id="gdp-chart"></div>' +
      '<p class="chart-source" id="gdp-source"></p></section>' +
      '<section class="panel"><h2>All seventeen industries, 2024</h2>' +
      '<p class="panel-note">Share of GDP at current prices. The shares add to about 96%; the ' +
      'remainder is taxes on products, less subsidies, which BPS counts outside the industries.</p>' +
      C.hBarChart(D.gdpByIndustry.map(function (s) { return { label: s.short || s.industry, value: s.share }; }),
        { title: 'Share of GDP by industry 2024', rowH: 27, labelW: 196, format: function (v) { return v.toFixed(1) + '%'; } }) +
      '<p class="chart-source">Source: BPS national accounts, 2024.</p></section>' +
      '<section class="panel"><h2>The economy in indicators</h2>' + indicatorRows(D.economyIndicators) + '</section>';
  }

  // Draws one of the two GDP series into the economy page; wired by main.js.
  function drawGdpSeries(which) {
    const holder = document.getElementById('gdp-chart');
    const source = document.getElementById('gdp-source');
    if (!holder || !source) return;
    const usdBtn = document.getElementById('gdp-btn-usd');
    const growthBtn = document.getElementById('gdp-btn-growth');
    if (which === 'growth') {
      holder.innerHTML = C.lineChart(
        D.gdpGrowth.map(function (p) { return { label: String(p.year), value: p.value }; }),
        { title: 'Real GDP growth, percent year on year', format: function (v) { return v.toFixed(1); } });
      source.textContent = 'Source: BPS, real GDP growth 2018–2024. The 2020 dip is the pandemic: the only contraction in the series.';
      usdBtn.classList.remove('is-on'); growthBtn.classList.add('is-on');
    } else {
      holder.innerHTML = C.barChart(
        D.gdpUsdBillions.map(function (p) { return { label: String(p.year), value: p.value }; }),
        { title: 'GDP of Indonesia, current US$ billions', format: function (v) { return v >= 1000 ? (v / 1000).toFixed(2) + 'T' : v.toFixed(0); } });
      source.textContent = 'Source: World Bank, World Development Indicators — GDP in current US dollars, 2015–2024.';
      growthBtn.classList.remove('is-on'); usdBtn.classList.add('is-on');
    }
  }

  function workPage() {
    return '' +
      '<section class="page-head"><h1>Work &amp; wellbeing</h1>' +
      '<p class="lede">Unemployment is at a record low and poverty keeps falling — but six in ten ' +
      'workers are informal, without a contract or social protection. Both halves of that story ' +
      'are in the numbers below.</p></section>' +
      '<section class="panel"><h2>Poverty is retreating</h2>' +
      '<p class="panel-note">Share of the population below the national poverty line each March. ' +
      'The pandemic pushed nearly a million people back under the line in 2020–21; by March 2025 ' +
      'the rate reached 8.47%, the lowest BPS has recorded.</p>' +
      C.lineChart(D.povertyRate.map(function (p) { return { label: String(p.year), value: p.value }; }),
        { title: 'Poverty rate, percent of population, March each year', format: function (v) { return v.toFixed(1); } }) +
      '<p class="chart-source">Source: BPS Susenas, March 2019–2025.</p></section>' +
      '<section class="panel"><h2>Work and living standards in indicators</h2>' + indicatorRows(D.workIndicators) + '</section>';
  }

  function regionsPage() {
    const rows = D.provincesByPopulation.map(function (p, i) {
      return '<tr data-province="' + p.province.toLowerCase() + '"><td>' + (i + 1) + '</td><td>' + p.province +
        '</td><td class="num">' + p.millions.toFixed(2) + '</td><td class="num">' +
        ((p.millions / 270.20) * 100).toFixed(1) + '%</td></tr>';
    }).join('');
    return '' +
      '<section class="page-head"><h1>Regions</h1>' +
      '<p class="lede">Thirty-eight provinces across five main island groups. Java — a twentieth of ' +
      'the land — holds about 56% of the people and produces 57% of GDP.</p></section>' +
      '<section class="panel"><h2>The ten most populous provinces</h2>' +
      '<label class="filter-label" for="province-filter">Filter the table by province name</label>' +
      '<input id="province-filter" class="filter" type="search" placeholder="Start typing, e.g. Java or Sumatra" autocomplete="off">' +
      '<table class="data-table"><thead><tr><th>#</th><th>Province</th><th>Population 2020 (millions)</th><th>Share of Indonesia</th></tr></thead>' +
      '<tbody id="province-rows">' + rows + '</tbody></table>' +
      '<p class="panel-note" id="province-empty" hidden>No province in this top-ten table matches that name.</p>' +
      '<p class="chart-source">Source: BPS Population Census, 2020. Shares are of the census total, 270.20 million.</p></section>' +
      '<section class="panel"><h2>One island, most of the nation</h2>' +
      '<p class="panel-note">West Java alone (48.27 million) has more people than Spain. Add East ' +
      'Java, Central Java, Banten, Jakarta and Yogyakarta and Java reaches roughly 152 million — ' +
      'about 56% of the country on about 7% of its land. That is why the density figure for the ' +
      'whole country, 149 people per km², hides two very different Indonesias: Jakarta packs more ' +
      'than 15,000 people into each square kilometre, while Papua’s highland provinces average ' +
      'fewer than 15.</p>' +
      '<p class="chart-source">Sources: BPS Population Census 2020; BPS regional accounts 2024 (Java = 57.0% of GDP).</p></section>';
  }

  // Filters the regions table rows by the typed text; wired by main.js.
  function wireProvinceFilter() {
    const input = document.getElementById('province-filter');
    const body = document.getElementById('province-rows');
    const empty = document.getElementById('province-empty');
    if (!input || !body) return;
    input.addEventListener('input', function () {
      const needle = input.value.trim().toLowerCase();
      let visible = 0;
      Array.prototype.forEach.call(body.rows, function (row) {
        const show = row.getAttribute('data-province').indexOf(needle) !== -1;
        row.style.display = show ? '' : 'none';
        if (show) visible += 1;
      });
      if (empty) empty.hidden = visible !== 0;
    });
  }

  function aboutPage() {
    const rows = D.sources.map(function (s) {
      return '<div class="indicator"><dt>' + s.name + '</dt><dd><strong>' + s.years + '</strong>' +
        '<span class="indicator-detail">' + s.what + '</span></dd></div>';
    }).join('');
    return '' +
      '<section class="page-head"><h1>Sources &amp; method</h1>' +
      '<p class="lede">This site republishes official statistics only. Nothing here is estimated by ' +
      'the site itself: every chart and card is drawn from a published figure, and the publisher ' +
      'and year travel with the number.</p></section>' +
      '<section class="panel"><h2>Where the figures come from</h2><dl class="indicators">' + rows + '</dl></section>' +
      '<section class="panel"><h2>How to read the numbers</h2>' +
      '<p class="panel-note">BPS counts people by census every ten years and projects between them, ' +
      'so the 2025 population is a projection, labelled as such wherever it appears. US-dollar GDP ' +
      'moves with the exchange rate as well as with the economy; the growth chart beside it is ' +
      'measured in rupiah at constant prices, which is why the two can tell slightly different ' +
      'stories in a year like 2020. Poverty is measured against the Indonesian national line — ' +
      'the cost of a basic food and non-food basket — not the World Bank’s international line, ' +
      'so it cannot be compared directly with other countries’ headline rates.</p>' +
      '<p class="panel-note">Indonesia in Numbers is an independent presentation of public ' +
      'statistics. It is not a publication of BPS or of the Indonesian government.</p></section>';
  }

  window.IDN_VIEWS = {
    overview: overviewPage,
    people: peoplePage,
    economy: economyPage,
    work: workPage,
    regions: regionsPage,
    about: aboutPage,
    drawGdpSeries: drawGdpSeries,
    wireProvinceFilter: wireProvinceFilter,
  };
})();
