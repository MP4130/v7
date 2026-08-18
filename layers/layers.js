ol.proj.proj4.register(proj4);
//ol.proj.get("EPSG:2177").setExtent([6567361.917334, 5563792.369899, 6581125.872921, 5571603.319902]);
var wms_layers = [];


        var lyr_OpenStreetMap_0 = new ol.layer.Tile({
            'title': 'OpenStreetMap',
            'opacity': 1.000000,
            'visible': false,
            
            
            source: new ol.source.XYZ({
            attributions: ' ',
                url: 'https://tile.openstreetmap.org/{z}/{x}/{y}.png'
            })
        });

        var lyr_orto_google_1 = new ol.layer.Tile({
            'title': 'Google ortofoto (szare)',
            'opacity': 1.000000,
            'className': 'ol-layer google-gray',
            
            
            source: new ol.source.XYZ({
            attributions: ' ',
                url: 'https://mt1.google.com/vt/lyrs=s&x={x}&y={y}&z={z}'
            })
        });
var format__micro____dxf_GPKGbyLayF_2 = new ol.format.GeoJSON();
var features__micro____dxf_GPKGbyLayF_2 = format__micro____dxf_GPKGbyLayF_2.readFeatures(json__micro____dxf_GPKGbyLayF_2, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:2177'});
var jsonSource__micro____dxf_GPKGbyLayF_2 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource__micro____dxf_GPKGbyLayF_2.addFeatures(features__micro____dxf_GPKGbyLayF_2);
var lyr__micro____dxf_GPKGbyLayF_2 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource__micro____dxf_GPKGbyLayF_2, 
                style: style__micro____dxf_GPKGbyLayF_2,
                popuplayertitle: '_micro____.dxf_GPKG(byLay)F',
                interactive: false,
                title: '<img src="styles/legend/_micro____dxf_GPKGbyLayF_2.png" /> _micro____.dxf_GPKG(byLay)F'
            });
var format__micro____dxf_GPKGbyLayL_3 = new ol.format.GeoJSON();
var features__micro____dxf_GPKGbyLayL_3 = format__micro____dxf_GPKGbyLayL_3.readFeatures(json__micro____dxf_GPKGbyLayL_3, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:2177'});
var jsonSource__micro____dxf_GPKGbyLayL_3 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource__micro____dxf_GPKGbyLayL_3.addFeatures(features__micro____dxf_GPKGbyLayL_3);
var lyr__micro____dxf_GPKGbyLayL_3 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource__micro____dxf_GPKGbyLayL_3, 
                style: style__micro____dxf_GPKGbyLayL_3,
                popuplayertitle: '_micro____.dxf_GPKG(byLay)L',
                interactive: false,
    title: '_micro____.dxf_GPKG(byLay)L<br />\
    <img src="styles/legend/_micro____dxf_GPKGbyLayL_3_0.png" /> #000000<br />\
    <img src="styles/legend/_micro____dxf_GPKGbyLayL_3_1.png" /> #000000<br />\
    <img src="styles/legend/_micro____dxf_GPKGbyLayL_3_2.png" /> #000000 | 3-1<br />\
    <img src="styles/legend/_micro____dxf_GPKGbyLayL_3_3.png" /> #000000<br />\
    <img src="styles/legend/_micro____dxf_GPKGbyLayL_3_4.png" /> #0000ff<br />\
    <img src="styles/legend/_micro____dxf_GPKGbyLayL_3_5.png" /> #0000ff<br />\
    <img src="styles/legend/_micro____dxf_GPKGbyLayL_3_6.png" /> #0000ff<br />\
    <img src="styles/legend/_micro____dxf_GPKGbyLayL_3_7.png" /> #004c00<br />\
    <img src="styles/legend/_micro____dxf_GPKGbyLayL_3_8.png" /> #00ff00<br />\
    <img src="styles/legend/_micro____dxf_GPKGbyLayL_3_9.png" /> #00ff00<br />\
    <img src="styles/legend/_micro____dxf_GPKGbyLayL_3_10.png" /> #00ff00<br />\
    <img src="styles/legend/_micro____dxf_GPKGbyLayL_3_11.png" /> #00ffbf<br />\
    <img src="styles/legend/_micro____dxf_GPKGbyLayL_3_12.png" /> #00ffff<br />\
    <img src="styles/legend/_micro____dxf_GPKGbyLayL_3_13.png" /> #260000<br />\
    <img src="styles/legend/_micro____dxf_GPKGbyLayL_3_14.png" /> #260000<br />\
    <img src="styles/legend/_micro____dxf_GPKGbyLayL_3_15.png" /> #4c3900<br />\
    <img src="styles/legend/_micro____dxf_GPKGbyLayL_3_16.png" /> #4c3900<br />\
    <img src="styles/legend/_micro____dxf_GPKGbyLayL_3_17.png" /> #767676<br />\
    <img src="styles/legend/_micro____dxf_GPKGbyLayL_3_18.png" /> #7f3f00<br />\
    <img src="styles/legend/_micro____dxf_GPKGbyLayL_3_19.png" /> #803300<br />\
    <img src="styles/legend/_micro____dxf_GPKGbyLayL_3_20.png" /> #803300<br />\
    <img src="styles/legend/_micro____dxf_GPKGbyLayL_3_21.png" /> #803300<br />\
    <img src="styles/legend/_micro____dxf_GPKGbyLayL_3_22.png" /> #989898<br />\
    <img src="styles/legend/_micro____dxf_GPKGbyLayL_3_23.png" /> #989898<br />\
    <img src="styles/legend/_micro____dxf_GPKGbyLayL_3_24.png" /> #a500a5<br />\
    <img src="styles/legend/_micro____dxf_GPKGbyLayL_3_25.png" /> #bfbf00<br />\
    <img src="styles/legend/_micro____dxf_GPKGbyLayL_3_26.png" /> #d200d2<br />\
    <img src="styles/legend/_micro____dxf_GPKGbyLayL_3_27.png" /> #ff0000<br />\
    <img src="styles/legend/_micro____dxf_GPKGbyLayL_3_28.png" /> #ff0000<br />\
    <img src="styles/legend/_micro____dxf_GPKGbyLayL_3_29.png" /> #ff0000 | 3-1<br />\
    <img src="styles/legend/_micro____dxf_GPKGbyLayL_3_30.png" /> #ff0000<br />\
    <img src="styles/legend/_micro____dxf_GPKGbyLayL_3_31.png" /> #ff7f00<br />\
    <img src="styles/legend/_micro____dxf_GPKGbyLayL_3_32.png" /> #ff9100<br />\
    <img src="styles/legend/_micro____dxf_GPKGbyLayL_3_33.png" /> #ffff00<br />\
    <img src="styles/legend/_micro____dxf_GPKGbyLayL_3_34.png" /> #ffff00<br />' });
var format__micro____dxf_GPKGbyLayP_4 = new ol.format.GeoJSON();
var features__micro____dxf_GPKGbyLayP_4 = format__micro____dxf_GPKGbyLayP_4.readFeatures(json__micro____dxf_GPKGbyLayP_4, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:2177'});
var jsonSource__micro____dxf_GPKGbyLayP_4 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource__micro____dxf_GPKGbyLayP_4.addFeatures(features__micro____dxf_GPKGbyLayP_4);
var lyr__micro____dxf_GPKGbyLayP_4 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource__micro____dxf_GPKGbyLayP_4, 
                style: style__micro____dxf_GPKGbyLayP_4,
                popuplayertitle: '_micro____.dxf_GPKG(byLay)P',
                interactive: false,
                title: '<img src="styles/legend/_micro____dxf_GPKGbyLayP_4.png" /> _micro____.dxf_GPKG(byLay)P'
            });
var group_GESUT = new ol.layer.Group({
                                layers: [lyr__micro____dxf_GPKGbyLayF_2,lyr__micro____dxf_GPKGbyLayL_3,lyr__micro____dxf_GPKGbyLayP_4,],
                                fold: 'close',
                                title: 'GESUT'});

lyr_OpenStreetMap_0.setVisible(true);lyr_orto_google_1.setVisible(true);lyr__micro____dxf_GPKGbyLayF_2.setVisible(true);lyr__micro____dxf_GPKGbyLayL_3.setVisible(true);lyr__micro____dxf_GPKGbyLayP_4.setVisible(true);
var layersList = [lyr_OpenStreetMap_0,lyr_orto_google_1,group_GESUT];
lyr__micro____dxf_GPKGbyLayF_2.set('fieldAliases', {'fid': 'fid', 'Layer': 'Layer', 'PaperSpace': 'PaperSpace', 'SubClasses': 'SubClasses', 'Linetype': 'Linetype', 'EntityHandle': 'EntityHandle', 'Text': 'Text', 'ogr_style': 'ogr_style', 'font': 'font', 'angle': 'angle', 'size': 'size', 'size_u': 'size_u', 'anchor': 'anchor', 'color': 'color', 'underline': 'underline', 'plaintext': 'plaintext', 'fcolor': 'fcolor', 'flnum': 'flnum', 'bold': 'bold', 'italic': 'italic', 'dx': 'dx', 'dx_u': 'dx_u', 'dy': 'dy', 'dy_u': 'dy_u', });
lyr__micro____dxf_GPKGbyLayL_3.set('fieldAliases', {'fid': 'fid', 'Layer': 'Layer', 'PaperSpace': 'PaperSpace', 'SubClasses': 'SubClasses', 'Linetype': 'Linetype', 'EntityHandle': 'EntityHandle', 'Text': 'Text', 'ogr_style': 'ogr_style', 'font': 'font', 'angle': 'angle', 'size': 'size', 'size_u': 'size_u', 'anchor': 'anchor', 'color': 'color', 'underline': 'underline', 'plaintext': 'plaintext', 'fcolor': 'fcolor', 'flnum': 'flnum', 'bold': 'bold', 'italic': 'italic', 'dx': 'dx', 'dx_u': 'dx_u', 'dy': 'dy', 'dy_u': 'dy_u', });
lyr__micro____dxf_GPKGbyLayP_4.set('fieldAliases', {'fid': 'fid', 'Layer': 'Layer', 'PaperSpace': 'PaperSpace', 'SubClasses': 'SubClasses', 'Linetype': 'Linetype', 'EntityHandle': 'EntityHandle', 'Text': 'Text', 'ogr_style': 'ogr_style', 'font': 'font', 'angle': 'angle', 'size': 'size', 'size_u': 'size_u', 'anchor': 'anchor', 'color': 'color', 'underline': 'underline', 'plaintext': 'plaintext', 'fcolor': 'fcolor', 'flnum': 'flnum', 'bold': 'bold', 'italic': 'italic', 'dx': 'dx', 'dx_u': 'dx_u', 'dy': 'dy', 'dy_u': 'dy_u', });
lyr__micro____dxf_GPKGbyLayF_2.set('fieldImages', {'fid': '', 'Layer': '', 'PaperSpace': '', 'SubClasses': '', 'Linetype': '', 'EntityHandle': '', 'Text': '', 'ogr_style': '', 'font': '', 'angle': '', 'size': '', 'size_u': '', 'anchor': '', 'color': '', 'underline': '', 'plaintext': '', 'fcolor': '', 'flnum': '', 'bold': '', 'italic': '', 'dx': '', 'dx_u': '', 'dy': '', 'dy_u': '', });
lyr__micro____dxf_GPKGbyLayL_3.set('fieldImages', {'fid': '', 'Layer': '', 'PaperSpace': '', 'SubClasses': '', 'Linetype': '', 'EntityHandle': '', 'Text': '', 'ogr_style': '', 'font': '', 'angle': '', 'size': '', 'size_u': '', 'anchor': '', 'color': '', 'underline': '', 'plaintext': '', 'fcolor': '', 'flnum': '', 'bold': '', 'italic': '', 'dx': '', 'dx_u': '', 'dy': '', 'dy_u': '', });
lyr__micro____dxf_GPKGbyLayP_4.set('fieldImages', {'fid': '', 'Layer': '', 'PaperSpace': '', 'SubClasses': '', 'Linetype': '', 'EntityHandle': '', 'Text': '', 'ogr_style': '', 'font': '', 'angle': '', 'size': '', 'size_u': '', 'anchor': '', 'color': '', 'underline': '', 'plaintext': '', 'fcolor': '', 'flnum': '', 'bold': '', 'italic': '', 'dx': '', 'dx_u': '', 'dy': '', 'dy_u': '', });
lyr__micro____dxf_GPKGbyLayF_2.set('fieldLabels', {'fid': 'no label', 'Layer': 'no label', 'PaperSpace': 'no label', 'SubClasses': 'no label', 'Linetype': 'no label', 'EntityHandle': 'no label', 'Text': 'no label', 'ogr_style': 'no label', 'font': 'no label', 'angle': 'no label', 'size': 'no label', 'size_u': 'no label', 'anchor': 'no label', 'color': 'no label', 'underline': 'no label', 'plaintext': 'no label', 'fcolor': 'no label', 'flnum': 'no label', 'bold': 'no label', 'italic': 'no label', 'dx': 'no label', 'dx_u': 'no label', 'dy': 'no label', 'dy_u': 'no label', });
lyr__micro____dxf_GPKGbyLayL_3.set('fieldLabels', {'fid': 'no label', 'Layer': 'no label', 'PaperSpace': 'no label', 'SubClasses': 'no label', 'Linetype': 'no label', 'EntityHandle': 'no label', 'Text': 'no label', 'ogr_style': 'no label', 'font': 'no label', 'angle': 'no label', 'size': 'no label', 'size_u': 'no label', 'anchor': 'no label', 'color': 'no label', 'underline': 'no label', 'plaintext': 'no label', 'fcolor': 'no label', 'flnum': 'no label', 'bold': 'no label', 'italic': 'no label', 'dx': 'no label', 'dx_u': 'no label', 'dy': 'no label', 'dy_u': 'no label', });
lyr__micro____dxf_GPKGbyLayP_4.set('fieldLabels', {'fid': 'no label', 'Layer': 'no label', 'PaperSpace': 'no label', 'SubClasses': 'no label', 'Linetype': 'no label', 'EntityHandle': 'no label', 'Text': 'no label', 'ogr_style': 'no label', 'font': 'no label', 'angle': 'no label', 'size': 'no label', 'size_u': 'no label', 'anchor': 'no label', 'color': 'no label', 'underline': 'no label', 'plaintext': 'no label', 'fcolor': 'no label', 'flnum': 'no label', 'bold': 'no label', 'italic': 'no label', 'dx': 'no label', 'dx_u': 'no label', 'dy': 'no label', 'dy_u': 'no label', });
lyr__micro____dxf_GPKGbyLayP_4.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});