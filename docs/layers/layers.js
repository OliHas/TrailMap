var wms_layers = [];


var lyr_TF_Ligth_XYZ_0 = new ol.layer.Tile({
    'title': 'TF_Ligth_XYZ',
    'type':'base',
    'opacity': 1.000000,
    
    
    source: new ol.source.XYZ({
    attributions: ' ',
        url: 'https://api.mapbox.com/styles/v1/olihastopoflight/ckxhf7q5tiofi15s9qj7dcpib/tiles/256/{z}/{x}/{y}@2x?access_token=pk.eyJ1Ijoib2xpaGFzdG9wb2ZsaWdodCIsImEiOiJja3J1a3Mya3cxY3hwMnZxY213YjhwOWN1In0.OKjVe1mcZeHqeXQ-ij6h-Q'
    })
});

var format_Uphill_1 = new ol.format.GeoJSON();
var features_Uphill_1 = format_Uphill_1.readFeatures(json_Uphill_1, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Uphill_1 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Uphill_1.addFeatures(features_Uphill_1);
var lyr_Uphill_1 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Uphill_1, 
                style: style_Uphill_1,
                popuplayertitle: 'Uphill',
                interactive: false,
                title: '<img src="styles/legend/Uphill_1.png" /> Uphill'
            });
var format_Trail_2 = new ol.format.GeoJSON();
var features_Trail_2 = format_Trail_2.readFeatures(json_Trail_2, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Trail_2 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Trail_2.addFeatures(features_Trail_2);
var lyr_Trail_2 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Trail_2, 
                style: style_Trail_2,
                popuplayertitle: 'Trail',
                interactive: true,
                title: '<img src="styles/legend/Trail_2.png" /> Trail'
            });
var format_POI_3 = new ol.format.GeoJSON();
var features_POI_3 = format_POI_3.readFeatures(json_POI_3, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_POI_3 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_POI_3.addFeatures(features_POI_3);
var lyr_POI_3 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_POI_3, 
                style: style_POI_3,
                popuplayertitle: 'POI',
                interactive: false,
    title: 'POI<br />\
    <img src="styles/legend/POI_3_0.png" /> Parking<br />\
    <img src="styles/legend/POI_3_1.png" /> <br />' });

lyr_TF_Ligth_XYZ_0.setVisible(true);lyr_Uphill_1.setVisible(true);lyr_Trail_2.setVisible(true);lyr_POI_3.setVisible(true);
var layersList = [lyr_TF_Ligth_XYZ_0,lyr_Uphill_1,lyr_Trail_2,lyr_POI_3];
lyr_Uphill_1.set('fieldAliases', {'fid': 'fid', });
lyr_Trail_2.set('fieldAliases', {'fid': 'fid', 'Name': 'Name', 'Downhill': 'Downhill', 'Open': 'Open', 'GPX URL': 'GPX URL', });
lyr_POI_3.set('fieldAliases', {'fid': 'fid', 'Type': 'Type', });
lyr_Uphill_1.set('fieldImages', {'fid': 'TextEdit', });
lyr_Trail_2.set('fieldImages', {'fid': 'TextEdit', 'Name': 'TextEdit', 'Downhill': 'CheckBox', 'Open': 'CheckBox', 'GPX URL': 'TextEdit', });
lyr_POI_3.set('fieldImages', {'fid': 'TextEdit', 'Type': 'TextEdit', });
lyr_Uphill_1.set('fieldLabels', {'fid': 'no label', });
lyr_Trail_2.set('fieldLabels', {'fid': 'no label', 'Name': 'inline label - visible with data', 'Downhill': 'no label', 'Open': 'no label', 'GPX URL': 'no label', });
lyr_POI_3.set('fieldLabels', {'fid': 'no label', 'Type': 'no label', });
lyr_POI_3.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});