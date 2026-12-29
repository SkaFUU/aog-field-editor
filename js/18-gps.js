// AOG Feldeditor – eigene Position (Standort des Geräts) live anzeigen und gewählten Punkt dorthin setzen
// Der Browser fragt beim ersten Mal selbst, ob der Standort freigegeben wird.
// Genauigkeit = die des Geräts (Handy 3–5 m; mit RTK-Empfänger als „simulierter Standort“ unter Android wenige cm).

const gps = { watch: null, fix: null, follow: true, layer: L.layerGroup().addTo(map), btn: null, acc: null, busy: false };
const fmtAcc = m => { const a = imp() ? m / FT : m; return a < 1 ? fmtNum(a, 2) : a < 10 ? fmtNum(a, 1) : String(Math.round(a)); };

// --- Live-Anzeige: Knopf links unter dem Zoom ---
const GpsCtl = L.Control.extend({
  options: { position: 'topleft' },
  onAdd() {
    const box = L.DomUtil.create('div', 'leaflet-bar gpsctl');
    gps.btn = L.DomUtil.create('a', 'gpsbtn', box);
    gps.btn.href = '#'; gps.btn.setAttribute('role', 'button');
    gps.btn.innerHTML = '<svg class="ic"><use href="#i-gps"/></svg>';
    gps.acc = L.DomUtil.create('span', 'gpsacc', box);
    L.DomEvent.disableClickPropagation(box);
    L.DomEvent.on(gps.btn, 'click', e => { L.DomEvent.preventDefault(e); gpsToggle(); });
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
  gps.acc.style.display = on ? '' : 'none';
  gps.acc.textContent = !gps.fix ? '…' : '± ' + fmtAcc(gps.fix.acc) + ' ' + uL();
  gps.acc.className = 'gpsacc' + (gps.fix && gps.fix.acc <= 0.1 ? ' good' : '');
}
function gpsStop() {
  if (gps.watch !== null) navigator.geolocation.clearWatch(gps.watch);
  gps.watch = null; gps.fix = null; gps.layer.clearLayers(); gpsUi();
}
// Ein: Standort laufend holen. Läuft er schon und folgt die Karte nicht mehr → wieder mitlaufen; sonst aus.
function gpsToggle() {
  if (gps.watch !== null) {
    if (!gps.follow) { gps.follow = true; if (gps.fix) map.panTo(gps.fix.ll); gpsUi(); return; }
    gpsStop(); return;
  }
  if (!navigator.geolocation) { setStatus(t('gpsNoApi'), 'err'); return; }
  gps.follow = true; gps.first = true;
  gps.watch = navigator.geolocation.watchPosition(gpsFix, err => {
    if (err.code === 1) { gpsStop(); setStatus(t('gpsDenied'), 'err'); }
    else if (err.code !== 3 || !gps.fix) setStatus(t('gpsErr', err.message || err.code), 'err');   // Zeitüberschreitung mit Position: weiterlaufen
  }, { enableHighAccuracy: true, maximumAge: 0, timeout: 30000 });
  setStatus(t('gpsLive'), 'ok');
  gpsUi();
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

// --- Knopf „Aktueller Standort“ beim gewählten Grenzpunkt / bei der gewählten Fahne ---
// Läuft die Live-Anzeige mit frischer Position, wird die genommen, sonst einmal den Standort holen. apply(lat, lon) setzt den Punkt.
function gpsButton(apply) {
  const box = document.createElement('div'), b = document.createElement('button'), hint = document.createElement('div');
  box.className = 'gpsrow';
  b.type = 'button'; b.className = 'gpsbtn';
  b.innerHTML = '<svg class="ic"><use href="#i-gps"/></svg>';
  b.append(t('gpsHere'));
  b.title = t('gpsHereTitle');
  b.disabled = gps.busy;
  hint.className = 'gpshint'; hint.textContent = t('gpsHint');
  const use = (la, lo, acc) => {
    if (distM(plane.lat0, plane.lon0, la, lo) > 20000) { setStatus(t('gpsFar'), 'err'); return; }
    apply(la, lo);
    if (!map.getBounds().pad(-0.1).contains([la, lo])) map.panTo([la, lo]);
    setStatus(t(acc > 0.5 ? 'gpsSetRough' : 'gpsSet', fmtAcc(acc)), acc > 0.5 ? 'warn' : 'ok');
  };
  b.onclick = () => {
    const f = gps.fix;
    if (f && Date.now() - f.time < 5000) { use(f.ll.lat, f.ll.lng, f.acc); return; }
    if (!navigator.geolocation) { setStatus(t('gpsNoApi'), 'err'); return; }
    gps.busy = true; b.disabled = true; setStatus(t('gpsWait'));
    navigator.geolocation.getCurrentPosition(p => {
      gps.busy = false; b.disabled = false;
      use(p.coords.latitude, p.coords.longitude, p.coords.accuracy || 0);
    }, err => {
      gps.busy = false; b.disabled = false;
      setStatus(err.code === 1 ? t('gpsDenied') : t('gpsErr', err.message || err.code), 'err');
    }, { enableHighAccuracy: true, maximumAge: 0, timeout: 30000 });
  };
  box.append(b, hint);
  return box;
}
gpsUi();
