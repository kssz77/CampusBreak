const CAMPUSBREAK = [-1.0447, -80.4559];

const mapa = L.map('mapa-campusbreak').setView(CAMPUSBREAK, 16);

const capa = 'https://tile.openstreetmap.org/{z}/{x}/{y}.png';

L.tileLayer(capa, {
    maxZoom: 19,
    attribution: '&copy; OpenStreetMap'
}).addTo(mapa);

L.marker(CAMPUSBREAK)
    .addTo(mapa)
    .bindPopup('CampusBreak')
    .openPopup();