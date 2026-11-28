// Indonesia in Numbers — the router. Hash routes keep the whole site in one static
// page: #/ overview, #/people, #/economy, #/work, #/regions, #/about. After each
// render it wires the controls that page owns (the GDP toggle, the province filter).

(function () {
  const V = window.IDN_VIEWS;
  const app = document.getElementById('app');
  const routes = {
    '': V.overview,
    people: V.people,
    economy: V.economy,
    work: V.work,
    regions: V.regions,
    about: V.about,
  };

  function currentRoute() {
    const hash = window.location.hash.replace(/^#\/?/, '');
    return Object.prototype.hasOwnProperty.call(routes, hash) ? hash : '';
  }

  function markNav(route) {
    const links = document.querySelectorAll('.site-nav a');
    Array.prototype.forEach.call(links, function (a) {
      const target = a.getAttribute('href').replace(/^#\/?/, '');
      a.classList.toggle('is-current', target === route);
    });
  }

  function render() {
    const route = currentRoute();
    app.innerHTML = routes[route]();
    markNav(route);
    if (route === 'economy') {
      V.drawGdpSeries('usd');
      document.getElementById('gdp-btn-usd').addEventListener('click', function () { V.drawGdpSeries('usd'); });
      document.getElementById('gdp-btn-growth').addEventListener('click', function () { V.drawGdpSeries('growth'); });
    }
    if (route === 'regions') V.wireProvinceFilter();
    window.scrollTo(0, 0);
  }

  window.addEventListener('hashchange', render);
  render();
})();
