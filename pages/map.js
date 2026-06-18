const map = L.map('map').setView([6.5244, 3.3792], 6); // Lagos default

L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
  attribution: '© OpenStreetMap contributors'
}).addTo(map);

L.marker([6.5244, 3.3792]).addTo(map).bindPopup("You are here: Lagos");
const map = L.map('map').setView([6.5244, 3.3792], 6); // Lagos default

L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
  attribution: '© OpenStreetMap contributors'
}).addTo(map);

L.marker([6.5244, 3.3792]).addTo(map).bindPopup("You are here: Lagos");
