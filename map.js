/*global L */
var imageWidth = 4000;
var imageHeight = 4000;
var bounds = [[0, 0], [imageHeight, imageWidth]];

var map = L.map('map', {
    crs: L.CRS.Simple,
    minZoom: -3,
    maxZoom: 2
});

// Hintergrundbild laden
L.imageOverlay('Bilder/Hintergrundbild.png', bounds).addTo(map);

// Startansicht
map.fitBounds(bounds);

L.marker([1200, 2500]).addTo(map)
    .bindPopup(
        '<b>Corellia</b><br>' +
            'Kernwelt<br>' +
            'Großer Hyperraumknoten'
    );

L.marker([3000, 1800]).addTo(map)
    .bindPopup(
        '<b>Elrood</b><br>' +
            'Imperiale Garnison<br>' +
            'Loyal zum Imperium'
    );