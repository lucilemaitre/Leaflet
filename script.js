// Configuration carte et fond de carte
var map = L.map('map', {
center: [48.112, -1.669],
zoom: 12 });



// Appel des fonds de carte

var baselayers = {
  
Ortho:L.tileLayer.wms('https://public.sig.rennesmetropole.fr/geoserver/ows?',
{layers: 'raster:ortho2021', attribution : "Rennes Métropole" }),
  
OSM: L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', {
maxZoom: 19,
attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
}),
 
ESRI: L.tileLayer('https://server.arcgisonline.com/ArcGIS/rest/services/World_Topo_Map/MapServer/tile/{z}/{y}/{x}', {
attribution: 'Tiles &copy; Esri &mdash; Esri, DeLorme, NAVTEQ, TomTom, Intermap, iPC, USGS, FAO, NPS, NRCAN, GeoBase, Kadaster NL, Ordnance Survey, Esri Japan, METI, Esri China (Hong Kong), and the GIS User Community'
}),

CARTO: L.tileLayer('https://{s}.basemaps.cartocdn.com/light_all/{z}/{x}/{y}{r}.png', {
attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors &copy; <a href="https://carto.com/attributions">CARTO</a>',
subdomains: 'abcd',
maxZoom: 20
}),

  ESRI_Imagery: L.tileLayer('https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}', {
attribution: 'Tiles &copy; Esri &mdash; Source: Esri, i-cubed, USDA, USGS, AEX, GeoEye, Getmapping, Aerogrid, IGN, IGP, UPR-EGP, and the GIS User Community'
})};
baselayers.CARTO.addTo(map);


// Ajouter l'echelle cartographique
L.control.scale().addTo(map);

// Ajouter des marqueurs manuels
// Rennes 2
var rennes2icone = L.icon({
iconUrl: 'https://idarennes.hypotheses.org/files/2016/06/Logo_univ-rennes2-2016.svg_.png',
iconSize: [50, 50] });

// contenu popup UR2
var popuprennes2 =
    '<h1>Université Rennes 2 - Master SIGAT</h1>' +
    '<br>' +
    '<img src="https://esigat.wordpress.com/wp-content/uploads/2025/11/whatsapp-image-2025-09-19-a-15.39.53_ec27dad0.jpg?w=1024" width="240px">' +
    '<br>' +
    '<iframe width="240" height="135" ' +
    'src="https://www.youtube.com/embed/3EWMmpJl5yY" ' +
    'frameborder="0" allowfullscreen></iframe>';


//Dimension des popups
var customOptions = {'maxWidth': '250', 'className' : 'custom'}

// Picto marqueur
var Rennes2 = L.marker([48.119, -1.7013],{icon: rennes2icone}).bindPopup(popuprennes2,customOptions).addTo(map);


// Logement
var maisonicon = L.icon({
iconUrl: 'https://svgsilh.com/svg/146585.svg',
iconSize: [40, 40] });

var maison = L.marker([48.12414573398837, -1.665363918266278], {icon: maisonicon});


// Ajout WMS Route
var route = L.tileLayer.wms('https://public.sig.rennesmetropole.fr/geoserver/ows?', {
layers: 'trp_rout:v_rva_trafic_fcd',
format: 'image/png',transparent: true}).addTo(map);


// Ajout WMS cadastre
var bat = L.tileLayer.wms('https://public.sig.rennesmetropole.fr/geoserver/ows?', {
layers: 'ref_cad:batiment',
format: 'image/png',transparent: true});

// Ajout WMS sport
var sport = L.tileLayer.wms('https://public.sig.rennesmetropole.fr/geoserver/ows?', {
layers: 'app:sv_sitorg_sport',
format: 'image/png',transparent: true});

// Ajout des Stations de vélos (Json)
var url = 'https://raw.githubusercontent.com/mastersigat/data/main/velostar.geojson';
$.getJSON(url, function (geojson) {
var velos = L.geoJson(geojson,{// Transformer les marqueurs en point
pointToLayer: function (geoJsonPoint, latlng) {
return L.circleMarker(latlng);
},
// Modifier la symbologie des points
style: function (geoJsonFeature) {
return {
fillColor: '#001f3f',
radius: 4,
fillOpacity: 0.7,
stroke: false};
},
}
                                  
).addTo(map);
 
// Ajout Popup
velos.bindPopup(function(velos) {console.log(velos.feature.properties);
return "<h1> Station : "+velos.feature.properties.nom+"</h1>"+"<hr><h2>"
+velos.feature.properties.nombreemplacementstheorique+ "&nbsp; vélos</h2>" ;
});
  
});


var couches = {
  "Traffic en temps réel" : route,
  "Batiments" : bat,
  "sport" : sport,
  "Maison" : maison,
  "Rennes2" : Rennes2
};

// Ajouter le controleur de fond de carte
L.control.layers(baselayers, couches, {position: 'topleft', collapsed : false }).addTo(map);