var wms_layers = [];


        var lyr_GoogleSatellite_0 = new ol.layer.Tile({
            'title': 'Google Satellite',
            'type':'base',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: '<a href="https://www.google.at/permissions/geoguidelines/attr-guide.html">Map data ©2015 Google</a>',
                url: 'https://mt1.google.com/vt/lyrs=s&x={x}&y={y}&z={z}'
            })
        });
var format_amphoe_1 = new ol.format.GeoJSON();
var features_amphoe_1 = format_amphoe_1.readFeatures(json_amphoe_1, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_amphoe_1 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_amphoe_1.addFeatures(features_amphoe_1);
var lyr_amphoe_1 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_amphoe_1, 
                style: style_amphoe_1,
                popuplayertitle: 'amphoe',
                interactive: true,
                title: '<img src="styles/legend/amphoe_1.png" /> amphoe'
            });
var format_sector24_2 = new ol.format.GeoJSON();
var features_sector24_2 = format_sector24_2.readFeatures(json_sector24_2, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_sector24_2 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_sector24_2.addFeatures(features_sector24_2);
var lyr_sector24_2 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_sector24_2, 
                style: style_sector24_2,
                popuplayertitle: 'sector2-4',
                interactive: true,
    title: 'sector2-4<br />\
    <img src="styles/legend/sector24_2_0.png" /> ตฝ69/70<br />\
    <img src="styles/legend/sector24_2_1.png" /> ปฝ69/70<br />\
    <img src="styles/legend/sector24_2_2.png" /> พืชอื่น<br />\
    <img src="styles/legend/sector24_2_3.png" /> อ้อยตอ1<br />\
    <img src="styles/legend/sector24_2_4.png" /> อ้อยตอ2<br />\
    <img src="styles/legend/sector24_2_5.png" /> อ้อยตอ3<br />\
    <img src="styles/legend/sector24_2_6.png" /> อ้อยตอ4<br />\
    <img src="styles/legend/sector24_2_7.png" /> อ้อยตอ5<br />\
    <img src="styles/legend/sector24_2_8.png" /> อ้อยตอ6<br />\
    <img src="styles/legend/sector24_2_9.png" /> อ้อยตอ7<br />\
    <img src="styles/legend/sector24_2_10.png" /> <br />' });

lyr_GoogleSatellite_0.setVisible(true);lyr_amphoe_1.setVisible(true);lyr_sector24_2.setVisible(true);
var layersList = [lyr_GoogleSatellite_0,lyr_amphoe_1,lyr_sector24_2];
lyr_amphoe_1.set('fieldAliases', {'A_NAME_T': 'A_NAME_T', 'P_NAME_T': 'P_NAME_T', 'P_NAME_E': 'P_NAME_E', 'A_NAME_E': 'A_NAME_E', 'POPULATION': 'POPULATION', 'SHAPE_Leng': 'SHAPE_Leng', 'SHAPE_Area': 'SHAPE_Area', 'SHAPE_Rai': 'SHAPE_Rai', 'WATER': 'WATER', });
lyr_sector24_2.set('fieldAliases', {'GPSID': 'GPSID', 'COUTA': 'COUTA', 'ชื่อชาวไร่': 'ชื่อชาวไร่', 'รหัสพนง': 'รหัสพนง', 'ชื่อพนง': 'ชื่อพนง', 'ประเภทอ้อย': 'ประเภทอ้อย', 'ใช้รถตัด': 'ใช้รถตัด', 'พื้นที่ไร่': 'พื้นที่ไร่', 'ระยะร่อง': 'ระยะร่อง', '6970': '6970', 'พนง': 'พนง', 'แผนก': 'แผนก', 'layer': 'layer', 'path': 'path', });
lyr_amphoe_1.set('fieldImages', {'A_NAME_T': 'TextEdit', 'P_NAME_T': 'TextEdit', 'P_NAME_E': 'TextEdit', 'A_NAME_E': 'TextEdit', 'POPULATION': 'TextEdit', 'SHAPE_Leng': 'TextEdit', 'SHAPE_Area': 'TextEdit', 'SHAPE_Rai': 'TextEdit', 'WATER': 'TextEdit', });
lyr_sector24_2.set('fieldImages', {'GPSID': 'TextEdit', 'COUTA': 'TextEdit', 'ชื่อชาวไร่': 'TextEdit', 'รหัสพนง': 'TextEdit', 'ชื่อพนง': 'TextEdit', 'ประเภทอ้อย': 'TextEdit', 'ใช้รถตัด': 'TextEdit', 'พื้นที่ไร่': 'TextEdit', 'ระยะร่อง': 'TextEdit', '6970': 'TextEdit', 'พนง': 'TextEdit', 'แผนก': 'TextEdit', 'layer': 'TextEdit', 'path': 'TextEdit', });
lyr_amphoe_1.set('fieldLabels', {'A_NAME_T': 'inline label - always visible', 'P_NAME_T': 'inline label - visible with data', 'P_NAME_E': 'no label', 'A_NAME_E': 'no label', 'POPULATION': 'no label', 'SHAPE_Leng': 'no label', 'SHAPE_Area': 'no label', 'SHAPE_Rai': 'no label', 'WATER': 'no label', });
lyr_sector24_2.set('fieldLabels', {'GPSID': 'inline label - always visible', 'COUTA': 'no label', 'ชื่อชาวไร่': 'no label', 'รหัสพนง': 'no label', 'ชื่อพนง': 'no label', 'ประเภทอ้อย': 'no label', 'ใช้รถตัด': 'no label', 'พื้นที่ไร่': 'no label', 'ระยะร่อง': 'no label', '6970': 'no label', 'พนง': 'no label', 'แผนก': 'no label', 'layer': 'no label', 'path': 'no label', });
lyr_sector24_2.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});