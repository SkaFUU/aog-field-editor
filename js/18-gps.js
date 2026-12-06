// AOG Feldeditor – eigene Position (Standort des Geräts) anzeigen und dort Punkte setzen
// Der Browser fragt beim ersten Einschalten selbst, ob der Standort freigegeben wird.
// Genauigkeit = die des Geräts (Handy 3–5 m; mit RTK-Empfänger als „simulierter Standort“ unter Android wenige cm).

const gps = { watch: null, fix: null, follow: true, layer: L.layerGroup().addTo(map), btn: null, here: null, acc: null };

const GpsCtl = L.Control.extend({
  options: { position: 'topleft' },
  onAdd() {
    const box = L.DomUtil.create('div', 'leaflet-bar gpsctl');
    gps.btn = L.DomUtil.create('a', 'gpsbtn', box);
    gps.btn.href = '#'; gps.btn.setAttribute('role', 'button');
    gps.btn.innerHTML = '<svg class="ic"><use href="#i-gps"/></svg>';
    gps.here = L.DomUtil.create('a', 'gpshere', box);
    gps.here.href = '#'; gps.here.setAttribute('role', 'button');
    gps.here.innerHTML = '<svg class="ic"><use href="#i-gpsadd"/></svg>';
    gps.acc = L.DomUtil.create('span', 'gpsacc', box);
    L.DomEvent.disableClickPropagation(box);
    L.DomEvent.on(gps.btn, 'click', e => { L.DomEvent.preventDefault(e); gpsToggle(); });
    L.DomEvent.on(gps.here, 'click', e => { L.DomEvent.preventDefault(e); gpsAddHere(); });
    return box;
  }
});
map.addControl(new GpsCtl());
map.on('dragstart', () => { if (gps.watch !== null && gps.follow) { gps.follow = false; gpsUi(); } });   // selbst verschoben: nicht mehr mitlaufen

function gpsUi() {
  const on = gps.watch !== null;
  gps.btn.classList.toggle('on', on);
  gps.btn.classList.toggle('follow', on && gps.follow);
  gps.btn.title = t('gpsBtn');
  gps.here.title = t('gpsHere') + ' – ' + t('gpsHereTitle');
  gps.here.style.display = on ? '' : 'none';
  gps.acc.style.display = on ? '' : 'none';
  gps.acc.textContent = !gps.fix ? '…' : '± ' + fmtAcc(gps.fix.acc);
  gps.acc.className = 'gpsacc' + (gps.fix && gps.fix.acc <= 0.1 ? ' good' : '');
}
const fmtAcc = a => a < 1 ? fmtNum(a, 2) + ' m' : a < 10 ? fmtNum(a, 1) + ' m' : Math.round(a) + ' m';

// Ein: Standort laufend holen. Läuft er schon und folgt die Karte nicht mehr → wieder mitlaufen; sonst aus.
function gpsToggle() {
  if (gps.watch !== null) {
    if (!gps.follow) { gps.follow = true; if (gps.fix) map.panTo(gps.fix.ll); gpsUi(); return; }
    navigator.geolocation.clearWatch(gps.watch);
    gps.watch = null; gps.fix = null; gps.layer.clearLayers(); gpsUi();
    return;
  }
  if (!navigator.geolocation) { setStatus(t('gpsNoApi'), 'err'); return; }
  gps.follow = true; gps.first = true;
  gps.watch = navigator.geolocation.watchPosition(gpsFix, gpsError, { enableHighAccuracy: true, maximumAge: 0, timeout: 30000 });
  setStatus(t('gpsHint'), 'ok');
  gpsUi();
}
function gpsError(err) {
  if (err.code === 1) {                                   // nicht freigegeben: wieder aus
    if (gps.watch !== null) navigator.geolocation.clearWatch(gps.watch);
    gps.watch = null; gps.fix = null; gps.layer.clearLayers(); gpsUi();
    setStatus(t('gpsDenied'), 'err');
  } else if (err.code !== 3 || !gps.fix) setStatus(t('gpsErr', err.message || err.code), 'err');   // Zeitüberschreitung mit Position: weiterlaufen
}
function gpsFix(p) {
  const c = p.coords;
  gps.fix = { ll: L.latLng(c.latitude, c.longitude), acc: c.accuracy || 0, time: Date.now() };
  gps.layer.clearLayers();
  L.circle(gps.fix.ll, { radius: gps.fix.acc, color: '#1e90ff', weight: 1, fillColor: '#1e90ff', fillOpacity: 0.15, interactive: false }).addTo(gps.layer);
  L.circleMarker(gps.fix.ll, { radius: 7, color: '#fff', weight: 2, fillColor: '#1e90ff', fillOpacity: 1, interactive: false }).addTo(gps.layer);
  if (gps.first) { gps.first = false; map.setView(gps.fix.ll, Math.max(map.getZoom(), 18)); }
  else if (gps.follow && !map.getBounds().pad(-0.2).contains(gps.fix.ll)) map.panTo(gps.fix.ll);
  gpsUi();
}

// „Punkt hier“: offenes Werkzeug bekommt den Punkt wie einen Klick; sonst Register Fahnen → Fahne, Register Grenze → Grenzpunkt
function gpsAddHere() {
  const f = gps.fix;
  if (!f || Date.now() - f.time > 10000) { setStatus(t('gpsWait'), 'err'); return; }
  const done = () => setStatus(t(f.acc > 0.5 ? 'gpsSetRough' : 'gpsSet', fmtAcc(f.acc).replace(' m', '')), f.acc > 0.5 ? 'warn' : 'ok');
  if (tool && tool.onClick) { tool.onClick(f.ll); done(); return; }
  if (!plane || tool) { setStatus(t('gpsWhere'), 'err'); return; }
  if (ui.tab === 'fahnen') {
    const id = flags.reduce((m, g) => Math.max(m, g.id || 0), 0) + 1;
    flags.push({ lat: f.ll.lat, lon: f.ll.lng, heading: 0, color: 0, id, notes: '' });
    selFlag = flags.length - 1; sel = -1; flagsDirty = unsaved = true;
    if (!layerOn.flags) setLayer('flags', true);
    drawFlags(); updateInfo(); renderLayerList(); done();
  } else if (ui.tab === 'grenze') {
    if (!bnds[active] || bnds[active].hidden) { setStatus(t('gpsNoBnd'), 'err'); return; }
    insertPointAt(f.ll, false); updateInfo(); done();
  } else setStatus(t('gpsWhere'), 'err');
}
gpsUi();
