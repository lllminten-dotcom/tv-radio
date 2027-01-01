/* Control center: tweede scherm van de tv-pagina. cc.js wordt gemaakt door werk/cc/maak_cc.py uit werk/cc/cc.bron.js; pas de bron aan.
   Geschreven voor een oude tv-browser: geen let, const, pijlfuncties of fetch. Alleen transform en opacity bewegen.
   Echt en live: klok, radio, weer (Open-Meteo) en verkeersberichten (Rijkswaterstaat, via BRON). Vast: de routes en de rijtijd zonder file (OpenStreetMap). */
(function(){
"use strict";
var D={"cam":{"x":36.77369,"y":-24.86684,"h":27.53826,"az":288.6954,"p":25.0,"f":2100.0,"u0":960.0,"v0":540.0},"lat0":51.4128,"lon0":6.037,"routes":{"pry":[[0.02,-0.01],[-0.0,-0.12],[-0.05,-0.23],[-0.26,-0.43],[-0.31,-0.45],[-0.47,-0.45],[-0.55,-0.47],[-0.81,-0.72],[-0.96,-0.78],[-1.06,-0.87],[-1.23,-1.25],[-1.25,-1.35],[-1.24,-1.47],[-1.29,-1.71],[-1.34,-1.8],[-1.53,-2.02],[-1.58,-2.17],[-1.63,-2.26],[-3.55,-3.6],[-3.6,-3.63],[-3.69,-3.63],[-3.67,-3.88],[-4.04,-3.92],[-4.66,-3.87],[-5.01,-3.86],[-7.78,-3.93],[-8.05,-3.91],[-8.41,-3.86],[-8.86,-3.76],[-9.35,-3.59],[-11.61,-2.54],[-11.81,-2.42],[-11.95,-2.29],[-12.12,-2.29],[-12.45,-2.2],[-15.19,-1.11],[-17.25,-0.06],[-17.73,0.16],[-18.18,0.32],[-18.85,0.52],[-19.95,0.76],[-20.39,0.82],[-20.7,0.84],[-21.34,0.83],[-21.8,0.85],[-24.0,1.12],[-24.61,1.18],[-26.64,1.23],[-26.97,1.21],[-29.96,0.76],[-30.41,0.66],[-30.66,0.57],[-30.92,0.45],[-32.83,-0.6],[-33.19,-0.74],[-33.51,-0.82],[-33.75,-0.85],[-34.07,-0.87],[-36.46,-0.87],[-36.88,-0.84],[-37.03,-0.8],[-37.15,-0.66],[-37.44,0.34],[-37.42,0.4],[-37.44,0.42],[-37.48,0.42],[-37.49,0.45],[-37.63,0.94],[-37.79,1.28],[-37.9,1.22],[-38.07,1.22],[-38.98,1.34],[-39.26,1.41],[-39.48,1.5],[-39.95,1.73],[-39.99,1.8],[-40.09,1.82],[-40.33,1.99],[-40.43,2.1],[-40.51,2.26],[-40.71,2.89],[-40.75,3.11],[-40.73,3.19],[-40.78,3.23],[-40.8,3.34],[-40.84,3.62],[-40.84,3.74],[-40.77,3.83],[-40.62,3.9],[-40.66,3.98],[-40.63,3.98],[-40.64,4.05],[-40.66,4.03],[-40.75,4.17],[-40.73,4.29],[-40.82,4.3],[-40.8,4.42],[-40.85,4.42],[-40.84,4.45]],"fon":[[0.02,-0.01],[-0.0,-0.12],[-0.05,-0.23],[-0.26,-0.43],[-0.31,-0.45],[-0.47,-0.45],[-0.55,-0.47],[-0.81,-0.72],[-0.96,-0.78],[-1.06,-0.87],[-1.23,-1.25],[-1.25,-1.35],[-1.24,-1.47],[-1.29,-1.71],[-1.34,-1.8],[-1.53,-2.02],[-1.58,-2.17],[-1.63,-2.26],[-3.55,-3.6],[-3.6,-3.63],[-3.69,-3.63],[-3.67,-3.88],[-4.04,-3.92],[-4.66,-3.87],[-5.01,-3.86],[-7.78,-3.93],[-8.05,-3.91],[-8.41,-3.86],[-8.86,-3.76],[-9.35,-3.59],[-11.61,-2.54],[-11.81,-2.42],[-11.95,-2.29],[-12.12,-2.29],[-12.45,-2.2],[-15.19,-1.11],[-17.25,-0.06],[-17.73,0.16],[-18.18,0.32],[-18.85,0.52],[-19.95,0.76],[-20.39,0.82],[-20.7,0.84],[-21.34,0.83],[-21.8,0.85],[-24.0,1.12],[-24.61,1.18],[-26.64,1.23],[-26.97,1.21],[-29.96,0.76],[-30.41,0.66],[-30.66,0.57],[-30.92,0.45],[-32.83,-0.6],[-33.19,-0.74],[-33.51,-0.82],[-33.75,-0.85],[-34.07,-0.87],[-36.46,-0.87],[-36.88,-0.84],[-37.03,-0.8],[-37.15,-0.66],[-37.44,0.34],[-37.42,0.4],[-37.44,0.42],[-37.48,0.42],[-37.49,0.45],[-37.63,0.94],[-37.78,1.26],[-37.25,1.71],[-37.17,1.8],[-37.13,1.91],[-36.97,2.62],[-36.94,2.81],[-36.97,3.09],[-37.06,3.44],[-37.21,3.74],[-37.22,3.82],[-37.3,3.91],[-37.41,4.13],[-37.51,4.26],[-37.63,4.35],[-37.8,4.41],[-38.13,4.45],[-38.85,4.49],[-38.84,4.34],[-38.86,4.18],[-38.83,4.26],[-38.7,4.25]],"pan":[[0.02,-0.01],[-0.0,-0.06],[-0.0,-0.12],[-0.05,-0.23],[-0.26,-0.43],[-0.31,-0.45],[-0.47,-0.45],[-0.55,-0.47],[-0.81,-0.72],[-0.96,-0.78],[-1.06,-0.87],[-1.23,-1.25],[-1.25,-1.35],[-1.24,-1.47],[-1.29,-1.71],[-1.34,-1.8],[-1.53,-2.02],[-1.58,-2.17],[-1.63,-2.26],[-3.55,-3.6],[-3.6,-3.63],[-3.67,-3.62],[-3.69,-3.63],[-3.67,-3.71],[-3.65,-4.16],[-3.78,-4.2],[-3.82,-4.26],[-3.88,-4.6],[-4.4,-6.18],[-4.47,-6.84],[-4.48,-7.58],[-4.45,-7.8],[-4.44,-8.0],[-4.38,-8.29],[-4.32,-8.52],[-4.3,-8.77],[-4.4,-8.96],[-4.42,-9.04],[-4.49,-9.09],[-4.49,-9.11],[-4.59,-9.26],[-4.54,-9.29],[-4.56,-9.33]],"venlo":[[9.07,-4.78],[9.01,-4.89],[8.93,-4.95],[8.98,-5.05],[8.95,-5.09],[8.5,-4.83],[8.42,-4.77],[7.87,-4.19],[7.3,-3.82],[7.03,-3.71],[6.95,-3.66],[6.1,-2.98],[5.81,-2.77],[5.65,-2.68],[5.52,-2.64],[5.31,-2.63],[3.77,-2.63],[3.63,-2.61],[3.52,-2.58],[3.4,-2.49],[3.3,-2.34],[3.27,-2.17],[3.23,-1.83],[3.02,-1.9],[2.85,-2.05],[2.45,-2.19],[-0.08,-3.22],[-0.91,-3.5],[-1.4,-3.62],[-1.86,-3.72],[-2.95,-3.88],[-3.63,-3.94],[-4.05,-3.93],[-4.62,-3.87],[-4.93,-3.86],[-7.6,-3.93],[-8.05,-3.91],[-8.41,-3.86],[-8.86,-3.76],[-9.35,-3.59],[-11.61,-2.54],[-11.81,-2.42],[-11.95,-2.29],[-12.12,-2.29],[-12.45,-2.2],[-15.19,-1.11],[-17.25,-0.06],[-17.86,0.21],[-18.18,0.32],[-18.85,0.52],[-19.95,0.76],[-20.39,0.82],[-20.7,0.84],[-21.34,0.83],[-21.8,0.85],[-24.0,1.12],[-24.61,1.18],[-26.64,1.23],[-26.97,1.21],[-29.96,0.76],[-30.41,0.66],[-30.66,0.57],[-30.92,0.45],[-32.83,-0.6],[-33.19,-0.74],[-33.51,-0.82],[-33.75,-0.85],[-34.07,-0.87],[-36.46,-0.87],[-36.95,-0.83],[-37.03,-0.8],[-37.15,-0.66],[-37.44,0.34],[-37.42,0.4],[-37.44,0.42],[-37.48,0.42],[-37.49,0.45],[-37.63,0.94],[-37.79,1.28],[-37.9,1.22],[-38.07,1.22],[-38.98,1.34],[-39.26,1.41],[-39.48,1.5],[-39.95,1.73],[-39.99,1.8],[-40.09,1.82],[-40.33,1.99],[-40.43,2.1],[-40.51,2.26],[-40.71,2.89],[-40.75,3.11],[-40.73,3.19],[-40.78,3.23],[-40.8,3.34],[-40.84,3.62],[-40.84,3.74],[-40.77,3.83],[-40.62,3.9],[-40.66,3.98],[-40.63,3.98],[-40.64,4.05],[-40.66,4.03],[-40.75,4.17],[-40.73,4.29],[-40.82,4.3],[-40.8,4.42],[-40.85,4.42],[-40.84,4.45]],"utr1":[[0.02,-0.01],[-0.05,-0.23],[-0.26,-0.43],[-0.55,-0.47],[-0.81,-0.72],[-0.96,-0.78],[-1.06,-0.87],[-1.23,-1.25],[-1.29,-1.71],[-1.53,-2.02],[-1.63,-2.26],[-3.55,-3.6],[-3.69,-3.63],[-3.67,-3.88],[-4.14,-3.92],[-5.01,-3.86],[-7.78,-3.93],[-8.56,-3.83],[-9.29,-3.61],[-11.61,-2.54],[-11.95,-2.29],[-12.12,-2.29],[-12.45,-2.2],[-14.62,-1.34],[-15.4,-1.01],[-17.58,0.09],[-18.18,0.32],[-18.92,0.57],[-19.18,0.62],[-19.16,0.8],[-19.3,0.99],[-19.66,1.36],[-20.19,1.76],[-20.4,1.97],[-20.61,2.25],[-21.22,3.31],[-21.85,4.52],[-22.07,5.14],[-22.19,5.67],[-22.24,6.08],[-22.27,6.87],[-22.34,7.22],[-22.44,7.54],[-22.65,8.0],[-22.83,8.22],[-22.86,8.32],[-22.85,8.39],[-22.89,8.41],[-22.93,8.38],[-23.57,8.38],[-24.04,8.32],[-24.24,8.37],[-24.4,8.47],[-24.64,8.8],[-24.88,9.44],[-25.07,9.77],[-25.95,11.12],[-26.34,11.65],[-26.42,11.88],[-26.44,12.07],[-26.22,13.55],[-26.23,13.83],[-26.21,13.88],[-26.8,14.62],[-27.13,14.88],[-27.97,15.35],[-28.46,15.49],[-29.01,15.52],[-29.24,15.63],[-31.2,18.29],[-31.76,19.01],[-37.45,23.92],[-37.91,24.41],[-38.43,24.79],[-39.41,25.61],[-39.63,25.74],[-40.28,26.04],[-40.74,26.2],[-43.29,27.26],[-43.84,27.72],[-44.57,28.46],[-44.92,28.85],[-45.55,29.43],[-45.8,29.8],[-45.99,29.95],[-46.28,30.05],[-46.82,30.05],[-47.64,30.26],[-47.61,30.48],[-47.7,30.61],[-47.73,30.7],[-47.55,31.55],[-47.55,31.98],[-47.66,32.48],[-47.89,32.95],[-48.41,33.75],[-48.68,34.1],[-49.61,34.93],[-50.34,35.7],[-50.65,36.11],[-51.98,38.08],[-52.64,38.99],[-52.99,39.38],[-53.46,39.71],[-53.63,39.87],[-53.78,40.05],[-53.93,40.34],[-54.03,40.74],[-54.09,41.75],[-54.01,44.13],[-53.91,44.73],[-53.9,45.04],[-54.0,45.92],[-54.06,46.1],[-54.2,46.42],[-54.81,47.51],[-55.89,49.24],[-56.92,51.2],[-57.43,51.99],[-58.45,53.92],[-59.02,54.85],[-59.88,56.69],[-60.89,58.3],[-61.11,58.6],[-61.57,59.04],[-61.83,59.4],[-62.21,59.66],[-63.4,60.82],[-64.44,62.46],[-64.56,62.74],[-64.64,63.12],[-64.62,63.45],[-64.37,64.32],[-64.18,65.38],[-63.87,66.67],[-63.72,67.02],[-63.55,67.11],[-63.5,67.19],[-63.4,67.5],[-63.41,67.72],[-62.73,68.99],[-62.46,69.62],[-62.3,70.2],[-61.97,71.77],[-61.94,72.11],[-61.95,72.65],[-61.87,73.09],[-61.72,73.48],[-61.57,73.76],[-61.09,74.38],[-60.92,74.66],[-60.79,75.02],[-60.72,75.43],[-60.74,75.94],[-60.83,76.29],[-60.78,76.36],[-60.7,76.34],[-60.68,76.27],[-60.73,76.22],[-60.99,76.14],[-61.34,76.0],[-61.73,75.8],[-61.83,76.0],[-61.98,76.58],[-61.97,76.66],[-62.0,76.69],[-62.2,76.58],[-62.46,76.59],[-63.27,76.51],[-63.42,76.54],[-63.63,76.52],[-63.76,76.36],[-63.61,76.33],[-63.54,76.27],[-63.5,76.08],[-63.57,76.06],[-63.56,76.03]],"utr2":[[0.02,-0.01],[0.01,-0.06],[-0.14,-0.01],[-0.22,0.08],[-0.25,0.18],[-0.13,0.5],[-0.11,0.7],[-0.14,1.13],[-0.07,1.43],[0.41,1.98],[0.57,2.12],[0.72,2.41],[0.81,2.8],[0.99,2.79],[1.11,2.9],[1.16,3.17],[1.21,3.27],[1.26,3.67],[1.45,3.64],[1.56,3.65],[1.69,3.73],[1.85,3.92],[2.31,3.98],[2.3,4.0],[2.08,4.35],[1.57,5.47],[1.38,5.83],[1.22,6.37],[0.93,6.92],[0.1,8.81],[-1.07,10.35],[-1.32,10.62],[-1.95,11.24],[-2.12,11.48],[-2.26,11.75],[-2.54,12.59],[-2.6,13.66],[-2.69,14.23],[-2.81,14.61],[-3.05,15.16],[-3.13,15.48],[-3.14,15.86],[-2.99,16.5],[-2.97,16.91],[-3.0,17.18],[-3.08,17.52],[-3.32,18.12],[-3.97,19.23],[-4.41,20.34],[-4.68,20.74],[-5.05,21.11],[-5.35,21.35],[-6.54,22.13],[-6.86,22.46],[-7.05,22.74],[-7.25,23.16],[-7.44,23.66],[-7.79,24.82],[-7.98,25.34],[-8.72,26.82],[-9.48,28.62],[-9.86,29.68],[-10.21,30.89],[-10.35,31.27],[-10.62,31.8],[-10.99,32.35],[-11.22,32.75],[-11.39,33.18],[-11.66,34.07],[-11.81,34.33],[-12.01,34.59],[-12.76,35.27],[-12.95,35.48],[-13.15,35.76],[-13.32,36.08],[-13.45,36.49],[-13.59,37.29],[-13.86,39.21],[-13.88,40.4],[-13.94,40.64],[-14.04,40.9],[-14.2,41.15],[-14.41,41.37],[-15.95,42.44],[-16.45,42.85],[-16.53,42.95],[-16.61,43.15],[-16.74,43.28],[-16.93,43.38],[-17.23,43.73],[-17.59,44.28],[-17.85,44.81],[-18.05,45.29],[-18.25,45.95],[-18.34,46.33],[-18.36,46.63],[-18.34,46.98],[-18.22,47.39],[-18.1,47.63],[-17.91,47.81],[-17.86,47.92],[-17.85,48.06],[-17.91,48.2],[-17.99,48.26],[-18.09,48.3],[-18.36,48.28],[-18.55,48.34],[-19.8,48.92],[-20.23,49.09],[-21.94,49.56],[-22.35,49.71],[-24.86,51.05],[-26.81,51.58],[-27.11,51.6],[-27.3,51.59],[-30.66,50.96],[-32.29,50.78],[-32.43,50.8],[-32.56,50.86],[-32.79,51.13],[-32.97,51.23],[-33.86,51.24],[-34.53,51.4],[-34.9,51.45],[-35.28,51.43],[-36.84,51.1],[-36.99,51.1],[-37.13,51.14],[-37.35,51.31],[-37.42,51.42],[-37.46,51.57],[-37.44,52.21],[-37.46,53.76],[-37.49,54.22],[-37.58,54.81],[-37.76,55.35],[-38.19,56.09],[-38.61,55.74],[-39.04,55.48],[-40.84,54.78],[-41.14,54.72],[-43.53,54.51],[-43.99,54.42],[-44.51,54.23],[-44.91,53.98],[-47.01,52.4],[-48.98,50.78],[-49.3,50.61],[-50.89,50.03],[-51.2,49.95],[-51.47,49.92],[-54.06,49.87],[-54.29,49.88],[-55.13,49.84],[-55.75,49.84],[-55.93,49.88],[-56.11,49.96],[-56.26,50.08],[-56.37,50.21],[-56.99,51.33],[-57.43,51.99],[-58.45,53.92],[-58.86,54.57],[-59.08,54.97],[-59.88,56.69],[-60.92,58.36],[-61.11,58.6],[-61.57,59.04],[-61.83,59.4],[-62.21,59.66],[-63.4,60.82],[-64.44,62.46],[-64.59,62.83],[-64.64,63.16],[-64.62,63.45],[-64.37,64.32],[-64.18,65.38],[-63.87,66.67],[-63.72,67.02],[-63.55,67.11],[-63.5,67.19],[-63.4,67.5],[-63.41,67.72],[-62.73,68.99],[-62.46,69.62],[-62.3,70.2],[-61.97,71.77],[-61.94,72.11],[-61.95,72.65],[-61.87,73.09],[-61.72,73.48],[-61.57,73.76],[-61.09,74.38],[-60.92,74.66],[-60.79,75.02],[-60.72,75.43],[-60.74,75.94],[-60.83,76.29],[-60.78,76.36],[-60.7,76.34],[-60.68,76.27],[-60.73,76.22],[-60.99,76.14],[-61.34,76.0],[-61.73,75.8],[-61.83,76.0],[-61.98,76.58],[-61.97,76.66],[-62.0,76.69],[-62.2,76.58],[-62.46,76.59],[-63.27,76.51],[-63.42,76.54],[-63.63,76.52],[-63.76,76.36],[-63.61,76.33],[-63.54,76.27],[-63.5,76.08],[-63.57,76.06],[-63.56,76.03]]},"k":{"splitFon":42.86,"splitPan":5.83,"splitUtr":22.14,"venloJunc":15.16},"basis":{"pry":[46.3,48.6,"A67"],"fon":[44.9,48.3,"A67"],"pan":[14.8,11.6,""],"utr1":[109.1,123.2,"N279"],"utr2":[111.3,135.3,"A73"]},"plaatsen":[["Panningen",-3.9,-9.6,14,18],["Horst",1.1,4.5,16,22],["Deurne",-16.8,5.7,12,-6],["Helmond",-26.4,7.4,12,-6],["Asten",-20.1,-1.0,12,12],["Eindhoven",-38.8,2.9,26,26],["Meijel",-10.6,-7.7,12,10],["Maasbree",0.8,-6.1,12,10],["Weert",-23.0,-18.0,12,10],["America",-4.0,2.7,12,-6]],"ringhoek":318,"plek":{"venlo":[9.4,-4.8],"eindhoven":[-38.8,3.1],"antwerpen":[-113.7,-21.4],"nijmegen":[-12.8,48.0],"maastricht":[-24.0,-62.2],"roermond":[-3.5,-24.3],"utrecht":[-63.6,76.1],"amsterdam":[-79.3,107.7],"hertogenbosch":[-51.0,31.0],"bosch":[-51.0,31.0],"tilburg":[-65.7,16.0],"breda":[-87.6,19.7],"arnhem":[-9.6,64.1],"helmond":[-26.4,7.5],"venray":[-4.3,12.6],"boxmeer":[-6.2,26.0],"rotterdam":[-108.2,57.2],"oss":[-36.0,39.4],"zaltbommel":[-55.0,44.4],"vught":[-52.1,26.8],"weert":[-23.0,-17.9],"echt":[-11.5,-34.1],"sittard":[-11.7,-45.7],"heerlen":[-4.0,-58.1],"duisburg":[50.3,2.4],"kaldenkirchen":[11.3,-10.3],"keulen":[64.1,-52.6],"gorinchem":[-73.7,47.3],"vianen":[-65.7,64.9],"nieuwegein":[-66.4,69.1],"culemborg":[-56.2,60.7],"waalwijk":[-67.1,30.2],"veghel":[-34.0,22.7],"uden":[-29.0,27.7],"haag":[-119.8,74.8],"zwolle":[3.2,124.3],"apeldoorn":[-4.7,89.6],"ede":[-25.7,70.3],"geldrop":[-33.1,0.9],"asten":[-20.1,-1.0],"someren":[-22.6,-3.1],"horst":[1.0,4.6],"gennep":[-4.4,31.8],"cuijk":[-11.0,35.5],"grave":[-20.8,38.7],"ravenstein":[-26.9,42.9],"best":[-44.9,10.5],"boxtel":[-49.2,19.9],"valkenswaard":[-40.1,-6.9],"zaarderheiken":[5.6,-2.5],"tiglia":[7.6,-7.5],"leenderheide":[-37.1,-0.9],"de hogt":[-42.4,-0.4],"batadorp":[-44.6,7.3],"ekkersweijer":[-41.5,9.2],"ekkersrijt":[-39.7,9.4],"hintham":[-48.0,32.1],"empel":[-49.6,34.9],"deil":[-54.9,51.5],"everdingen":[-63.7,63.0],"oudenrijn":[-67.1,73.2],"lunetten":[-62.3,72.6],"rijkevoort":[-9.2,27.0],"neerbosch":[-17.1,46.4],"paalgraven":[-31.2,38.1],"kerensheide":[-17.7,-49.5],"het vonderen":[-10.9,-34.1],"rijnsweerd":[-60.9,76.2],"hooipolder":[-79.6,31.0],"helden":[-2.6,-10.3],"liessel":[-15.1,0.0],"sevenum":[0.0,0.0],"blerick":[7.8,-4.8],"venlo-west":[5.8,-3.6],"maasbree":[0.8,-6.1]}};
var VERSIE="1";
var BRON="https://verkeer-sevenum.ll-lminten.workers.dev/";   /* geeft de open verkeersberichten van Rijkswaterstaat door; de bron zelf laat zich niet rechtstreeks vanaf een andere site lezen */
var WEERURL="https://api.open-meteo.com/v1/forecast?latitude=51.41&longitude=6.04&current=temperature_2m,apparent_temperature,is_day,weather_code,wind_speed_10m,wind_direction_10m&minutely_15=precipitation&daily=temperature_2m_max,temperature_2m_min,precipitation_sum,sunrise,sunset&wind_speed_unit=kmh&timezone=Europe%2FAmsterdam&forecast_days=2";
var DREMPEL=0.05,NS="http://www.w3.org/2000/svg",doc=document,html=doc.documentElement,CAM=D.cam,K=D.k;
var SCHERM=["Foto\u2019s","Control center"],welk=0,AAN=false,tikker=null,rustTimer=null;
var VK={ok:false,klaar:false,tijd:null,per:{},los:[],land:{files:0,km:0,werk:0,hinder:0}},WX=null,vkPoging=0,weerPoging=0,beeldGevraagd=false;
var klokOud="",radioOud=null,speeltOud=null;

function $(i){return doc.getElementById(i)}
function mk(t,c,o,h){var e=doc.createElement(t);if(c)e.className=c;if(h!=null)e.innerHTML=h;if(o)o.appendChild(e);return e}
function sv(t,a,o){var e=doc.createElementNS(NS,t),k;for(k in a)if(a.hasOwnProperty(k))e.setAttribute(k,a[k]);o.appendChild(e);return e}
function hyp(a,b){return Math.sqrt(a*a+b*b)}
function tw(n){return(n<10?"0":"")+n}
function uur(d){return tw(d.getHours())+":"+tw(d.getMinutes())}
function veilig(s){return String(s==null?"":s).replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;")}
function gr(v){return String(Math.round(v)).replace("-","\u2212")+"\u00b0"}
function rond(v){var r=Math.round(v*2)/2;return String(r).replace(".",",")}
function klein(s){s=String(s||"");return s.charAt(0).toLowerCase()+s.slice(1)}
function en(a){return a.length<2?a.join(""):a.slice(0,-1).join(", ")+" en "+a[a.length-1]}
function zet(e,x,y){e.style.transform="translate("+x.toFixed(1)+"px,"+y.toFixed(1)+"px)";return e}
function tijdVan(s){return new Date(+s.slice(0,4),+s.slice(5,7)-1,+s.slice(8,10),+s.slice(11,13),+s.slice(14,16)).getTime()}

/* ---------- camera: dezelfde projectie als het gebakken beeld */
var az=CAM.az*Math.PI/180,pq=CAM.p*Math.PI/180;
var F=[Math.sin(az)*Math.cos(pq),Math.cos(az)*Math.cos(pq),-Math.sin(pq)],Rt=[Math.cos(az),-Math.sin(az),0],U=[Math.sin(az)*Math.sin(pq),Math.cos(az)*Math.sin(pq),Math.cos(pq)];
function P(x,y){var dx=x-CAM.x,dy=y-CAM.y,dz=-CAM.h,vz=dx*F[0]+dy*F[1]+dz*F[2];return[CAM.u0+CAM.f*(dx*Rt[0]+dy*Rt[1])/vz,CAM.v0-CAM.f*(dx*U[0]+dy*U[1]+dz*U[2])/vz,vz]}

/* ---------- routes: punten in kilometers ten opzichte van Sevenum centrum */
var R={},rn0;
function maakRoute(p){var s=[0],i;for(i=1;i<p.length;i++)s.push(s[i-1]+hyp(p[i][0]-p[i-1][0],p[i][1]-p[i-1][1]));return{p:p,s:s,L:s[s.length-1]}}
for(rn0 in D.routes)if(D.routes.hasOwnProperty(rn0))R[rn0]=maakRoute(D.routes[rn0]);
function op(r,k){k=Math.max(0,Math.min(r.L,k));var lo=0,hi=r.s.length-1,m,t;while(hi-lo>1){m=(lo+hi)>>1;if(r.s[m]<=k)lo=m;else hi=m}t=(k-r.s[lo])/((r.s[hi]-r.s[lo])||1);return[r.p[lo][0]+(r.p[hi][0]-r.p[lo][0])*t,r.p[lo][1]+(r.p[hi][1]-r.p[lo][1])*t]}
function Pk(r,k){var q=op(r,k);return P(q[0],q[1])}
function pad(r,k0,k1){var pts=[op(r,k0)],i,d="",w;for(i=0;i<r.s.length;i++)if(r.s[i]>k0&&r.s[i]<k1)pts.push(r.p[i]);pts.push(op(r,k1));for(i=0;i<pts.length;i++){w=P(pts[i][0],pts[i][1]);d+=(i?"L":"M")+w[0].toFixed(1)+" "+w[1].toFixed(1)}return d}
function inBeeld(w){return w[2]>0&&w[0]>596&&w[0]<1930&&w[1]>188&&w[1]<1085}
function binnenTot(r,k0){var k=k0,x;for(x=k0;x<=r.L;x+=0.25){if(!inBeeld(Pk(r,x)))break;k=x}return k}
function koers(r,k){var a=op(r,k-1.5),b=op(r,k+1.5),dx=b[0]-a[0],dy=b[1]-a[1],l=hyp(dx,dy)||1;return[dx/l,dy/l]}
function dichtbij(r,x,y){var best=1e9,bk=0,i,ax,ay,bx,by,dx,dy,l2,t,d,p=r.p;
 for(i=1;i<p.length;i++){ax=p[i-1][0];ay=p[i-1][1];bx=p[i][0];by=p[i][1];
  if((ax<x-2&&bx<x-2)||(ax>x+2&&bx>x+2)||(ay<y-2&&by<y-2)||(ay>y+2&&by>y+2))continue;
  dx=bx-ax;dy=by-ay;l2=dx*dx+dy*dy;t=l2?((x-ax)*dx+(y-ay)*dy)/l2:0;t=t<0?0:t>1?1:t;d=hyp(x-ax-dx*t,y-ay-dy*t);
  if(d<best){best=d;bk=r.s[i-1]+Math.sqrt(l2)*t}}
 return{d:best,k:bk}}
var uitUtr1=binnenTot(R.utr1,K.splitUtr+0.5),uitUtr2=binnenTot(R.utr2,0.5);
var ZICHT={pry:[0,R.pry.L],fon:[K.splitFon,R.fon.L],pan:[K.splitPan,R.pan.L],utr1:[K.splitUtr,uitUtr1],utr2:[0.12,uitUtr2],venlo:[0,K.venloJunc]};
var RIJ=[{naam:"Prysmian",plaats:"Eindhoven",r:["pry"]},{naam:"Fontys",plaats:"Eindhoven",r:["fon"]},{naam:"Pantaleon",plaats:"Panningen",r:["pan"]},{naam:"Utrecht",plaats:"centrum",r:["utr1","utr2"]}];

/* ---------- opbouw */
var wis=mk("div","",doc.body,'<svg id="wisl" viewBox="0 0 16 16"><path d="M10 3L5 8l5 5"/></svg><b id="wisn"></b><i class="nu"></i><i></i><svg id="wisr" viewBox="0 0 16 16"><path d="M6 3l5 5-5 5"/></svg>');wis.id="wis";
var zone=mk("div","",doc.body,'<i><svg viewBox="0 0 16 16"><path d="M6 3l5 5-5 5"/></svg></i>');zone.id="wzr";
var cc=mk("div","",doc.body);cc.id="cc";
var st=mk("div","",cc);st.id="ccs";
var beeld=mk("img","",st);beeld.id="ccb";beeld.alt="";
var grond=sv("svg",{id:"ccg",viewBox:"0 0 1920 1080",width:"1920",height:"1080"},st);
var lichten=mk("div","",st);lichten.id="ccl";
var laag=mk("div","",st);laag.id="cco";
var gRing=sv("g",{},grond),gWeg=sv("g",{},grond),gFile=sv("g",{},grond);
function schaal(){var w=window.innerWidth||1920,h=window.innerHeight||1080,s=Math.min(w/1920,h/1080)||1;st.style.transform="translate("+((w-1920*s)/2).toFixed(1)+"px,"+((h-1080*s)/2).toFixed(1)+"px) scale("+s.toFixed(4)+")"}
schaal();window.addEventListener("resize",schaal,false);

/* grond: ringen om Sevenum en de wegen van de vier routes */
function ring(km){var d="",a,w;for(a=0;a<=360;a+=3){w=P(km*Math.sin(a*Math.PI/180),km*Math.cos(a*Math.PI/180));d+=(a?"L":"M")+w[0].toFixed(1)+" "+w[1].toFixed(1)}sv("path",{"class":"ring",d:d},gRing)}
ring(10);ring(20);ring(40);
function weg(r,k0,k1,cls){var d=pad(r,k0,k1);sv("path",{"class":"rand",d:d},gWeg);sv("path",{"class":"weg"+(cls?" "+cls:""),d:d},gWeg)}
weg(R.venlo,0,K.venloJunc,"dun");weg(R.utr2,0.12,uitUtr2,"dun");weg(R.utr1,K.splitUtr,uitUtr1,"");weg(R.pan,K.splitPan,R.pan.L,"");weg(R.fon,K.splitFon,R.fon.L,"");weg(R.pry,0,R.pry.L,"");

/* verkeer als lichtjes: vaste banen als CSS-keyframes, in twee rijstroken */
var kfCss="",kfN=0,zaad=20270104;
function rnd(){zaad=(zaad*1664525+1013904223)%4294967296;return zaad/4294967296}
function stroom(r,k0,k1,v,n,terug){
 var ks=[],k,i,ts=[0],T,W=[],vorige=null,a,b,dx,dy,l,hoek,sc,baan,naam,e;
 if(k1-k0<0.6)return;
 for(k=k0;k<k1;k+=0.5)ks.push(k);ks.push(k1);if(terug)ks.reverse();
 for(i=1;i<ks.length;i++)ts.push(ts[i-1]+Math.abs(ks[i]-ks[i-1])/v);T=ts[ts.length-1];
 for(i=0;i<ks.length;i++)W.push(Pk(r,ks[i]));
 naam="ccr"+(kfN++);kfCss+="@keyframes "+naam+"{";
 for(i=0;i<W.length;i++){a=W[Math.max(0,i-1)];b=W[Math.min(W.length-1,i+1)];dx=b[0]-a[0];dy=b[1]-a[1];l=hyp(dx,dy)||1;dx/=l;dy/=l;
  hoek=Math.atan2(dy,dx)*180/Math.PI;if(vorige!=null){while(hoek-vorige>180)hoek-=360;while(hoek-vorige<-180)hoek+=360}vorige=hoek;
  sc=Math.max(.42,Math.min(1.1,46/W[i][2]));baan=2.7*sc;
  kfCss+=(ts[i]/T*100).toFixed(2)+"%{transform:translate("+(W[i][0]-dy*baan).toFixed(1)+"px,"+(W[i][1]+dx*baan).toFixed(1)+"px) rotate("+hoek.toFixed(1)+"deg) scale("+sc.toFixed(2)+")"+(i===0||i===W.length-1?";opacity:0":(i===1||i===W.length-2?";opacity:1":""))+"}"}
 kfCss+="}";
 for(i=0;i<n;i++){e=mk("i","cca",lichten);e.style.animationName=naam;e.style.animationDuration=T.toFixed(1)+"s";e.style.animationDelay="-"+(((i+rnd()*0.3)/n)*T).toFixed(1)+"s"}
}
var V=0.42;
stroom(R.venlo,0.4,R.venlo.L-0.3,V,9,false);stroom(R.venlo,0.4,R.venlo.L-0.3,V,8,true);
stroom(R.pry,0.25,K.splitPan,V*0.7,1,false);stroom(R.pry,0.25,K.splitPan,V*0.7,1,true);
stroom(R.pan,K.splitPan,R.pan.L-0.1,V*0.75,2,false);stroom(R.pan,K.splitPan,R.pan.L-0.1,V*0.75,1,true);
stroom(R.utr1,K.splitUtr,uitUtr1,V*0.8,3,false);stroom(R.utr1,K.splitUtr,uitUtr1,V*0.8,2,true);
stroom(R.utr2,0.3,uitUtr2,V*0.8,2,false);stroom(R.utr2,0.3,uitUtr2,V*0.8,2,true);
mk("style","",doc.getElementsByTagName("head")[0]).appendChild(doc.createTextNode(kfCss));

/* op de kaart: thuis, ringnamen, plaatsen, bestemmingen */
var th=P(0,0);
zet(mk("div","ccthuis",laag,'<div class="golf"></div><div class="kern"></div><div class="naam">Sevenum</div><div class="coord">51,41\u00b0 NB \u00b7 6,04\u00b0 OL</div>'),th[0],th[1]);
function ringnaam(km){var w=P(km*Math.sin(D.ringhoek*Math.PI/180),km*Math.cos(D.ringhoek*Math.PI/180));zet(mk("div","ccrn",laag,km+" km"),w[0]+8,w[1]-8)}
ringnaam(10);ringnaam(20);ringnaam(40);
function plaats(p){var w=P(p[1],p[2]);if(!inBeeld(w)||w[0]>1790||w[1]>880)return;zet(mk("div","ccpl"+(w[2]>62?" ver":""),laag,p[0]),w[0]+(p[3]||0),w[1]+(p[4]||0))}
var pi0;for(pi0=0;pi0<D.plaatsen.length;pi0++)plaats(D.plaatsen[pi0]);
function pin(naam,q,hoogte,kant){var w=P(q[0],q[1]),e=zet(mk("div","ccpin",laag),w[0],w[1]),c;
 mk("div","mast",e).style.cssText="top:"+(-hoogte)+"px;height:"+hoogte+"px";mk("div","voet",e);
 c=mk("div","ccchip",e,"<i></i>"+naam+'<span class="t"></span>');c.style.top=(-hoogte-38)+"px";if(kant==="l")c.style.right="-20px";else c.style.left="-20px";return c.lastChild}
RIJ[0].eC=pin("Prysmian",op(R.pry,R.pry.L),46,"l");RIJ[1].eC=pin("Fontys",op(R.fon,R.fon.L),16,"r");RIJ[2].eC=pin("Pantaleon",op(R.pan,R.pan.L),46,"l");
function randchip(r,k){var w=Pk(r,k),e=zet(mk("div","ccpin",laag),Math.min(w[0],1838),Math.max(w[1],230)),c=mk("div","ccchip",e,'<i></i>Utrecht<span class="t"></span><span class="pijl"></span>');c.style.top="-19px";c.style.right="-46px";e.style.transition="opacity .6s ease-in-out";return e}
var chipU1=randchip(R.utr1,uitUtr1),chipU2=randchip(R.utr2,uitUtr2);chipU2.style.opacity=0;
var meldLaag=mk("div","",laag);meldLaag.style.cssText="position:absolute;left:0;top:0";

/* de kolom, de klok en de balk onderin */
function bars(n){var s="",i;for(i=0;i<n;i++)s+="<i></i>";return s}
function rijHtml(i){return'<div class="rij'+(i===RIJ.length-1?" laatste":"")+'"><div class="wie"><b>'+RIJ[i].naam+'</b><span id="ccw'+i+'"></span></div><div class="tijd"><b id="cct'+i+'"></b><span id="ccs'+i+'"></span></div></div>'}
var kol=mk("div","ccglas ccp",st,
 '<div class="kop"><svg viewBox="0 0 30 30"><circle cx="15" cy="15" r="3.2" fill="#f3d9a4"/><circle cx="15" cy="15" r="8" fill="none" stroke="#f3d9a4" stroke-opacity=".7" stroke-width="1.5"/><circle cx="15" cy="15" r="13" fill="none" stroke="#f3d9a4" stroke-opacity=".32" stroke-width="1.5"/></svg><b>AI-inzicht</b><span id="cckst"></span></div>'+
 '<p id="cci"></p><div id="ccz"><i></i><span id="cczt"></span></div>'+
 '<div class="label lijn"><span>Rijtijd vanaf Sevenum</span><span>schatting + files</span></div>'+rijHtml(0)+rijHtml(1)+rijHtml(2)+rijHtml(3)+
 '<div class="label lijn"><span>Weer in Sevenum</span><span id="ccwl"></span></div>'+
 '<div class="weer"><div id="ccgr"></div><div id="ccpi"></div><div><b id="ccwt"></b><span id="ccwo"></span></div></div>'+
 '<div id="ccbui">'+bars(12)+'</div><div class="as"><span>nu</span><b id="ccbt"></b><span id="ccbe"></span></div>'+
 '<div class="later"><span>vandaag<b id="ccv"></b></span><span>morgen<b id="ccm"></b></span></div>'+
 '<div class="radio"><div id="ccst">'+bars(7)+'</div><b id="ccrn"></b><span>OK hier: volgende zender</span></div>');
kol.id="cck";
var klokE=mk("div","ccp",st,'<div id="ccuur"></div><div id="ccdag"></div>');klokE.id="ccu";
var dok=mk("div","ccglas ccp",st,'<div id="ccsk"><div class="dl">Straks</div><div id="cctl"></div></div><div id="ccow"><div class="dl">Op de snelwegen</div><span class="bron" id="ccowt"></span><p id="ccowp"></p><div class="dl" id="ccowq"></div></div>');dok.id="ccd";
mk("div","",st,"Verkeer: Rijkswaterstaat \u00b7 Routes: OpenStreetMap \u00b7 Weer: Open-Meteo \u00b7 Luchtfoto: Beeldmateriaal Nederland, CC BY 4.0").id="cce";
var ri0;for(ri0=0;ri0<RIJ.length;ri0++){RIJ[ri0].eW=$("ccw"+ri0);RIJ[ri0].eT=$("cct"+ri0);RIJ[ri0].eS=$("ccs"+ri0);RIJ[ri0].nu=RIJ[ri0].r[0];RIJ[ri0].min=D.basis[RIJ[ri0].r[0]][0]}
RIJ[3].eC=null;

/* ---------- verkeersberichten */
var R0=6378137,RAD=Math.PI/180,KMF=1000/Math.cos(D.lat0*RAD),MX0=R0*D.lon0*RAD,MY0=R0*Math.log(Math.tan(Math.PI/4+D.lat0*RAD/2));
function kmxy(lat,lon){return[(R0*lon*RAD-MX0)/KMF,(R0*Math.log(Math.tan(Math.PI/4+lat*RAD/2))-MY0)/KMF]}
function plek(s){s=String(s||"").toLowerCase().replace(/^\s+|\s+$/g,"").replace(/^knooppunt\s+|^knp\.?\s+/,"").replace(/^[\u2019']s[- ]|^den /,"");return D.plek.hasOwnProperty(s)?D.plek[s]:null}
function richting(tekst){var m=String(tekst||"").split(" - "),a,b,dx,dy,l;if(m.length<2)return null;a=plek(m[0]);b=plek(m[m.length-1]);if(!a||!b)return null;dx=b[0]-a[0];dy=b[1]-a[1];l=hyp(dx,dy);return l<1?null:[dx/l,dy/l]}
function soort(o){var t=String(o.title||"");if(+o.delay>0||+o.length>0||/file|stilstaand|langzaam rijdend/i.test(t))return"file";if(o.obstructionType===1||/werkzaamheden|reparatie/i.test(t))return"werk";return"hinder"}
function minuten(o){var v=+o.delay||0;return v>=100?v/60:v}      /* de bron geeft minuten; een getal van 100 of meer lezen we als seconden */
function lengteKm(o){var v=+o.length||0;return v>250?v/1000:v}   /* de bron geeft meters; een klein getal lezen we als kilometers */
function leeg(){var per={},n;for(n in R)if(R.hasOwnProperty(n))per[n]={min:0,lijst:[]};return per}
VK.per=leeg();
function verwerk(j){
 var obs=(j&&j.obstructions)||[],per=leeg(),los=[],land={files:0,km:0,werk:0,hinder:0},i,o,s,q,dir,n,r,b,h,c,raak;
 for(i=0;i<obs.length;i++){o=obs[i];if(!o||o.isCurrent===false)continue;s=soort(o);
  if(s==="file"){land.files++;land.km+=lengteKm(o)}else if(s==="werk")land.werk++;else land.hinder++;
  if(typeof o.latitude!=="number"||typeof o.longitude!=="number")continue;
  q=kmxy(o.latitude,o.longitude);if(q[0]<-75||q[0]>25||q[1]<-30||q[1]>85)continue;
  dir=richting(o.directionText);raak=false;
  for(n in R){if(!R.hasOwnProperty(n))continue;r=R[n];b=dichtbij(r,q[0],q[1]);if(b.d>0.45)continue;
   if(dir){h=koers(r,b.k);c=dir[0]*h[0]+dir[1]*h[1];if(c<0.35)continue}      /* tegenrichting of kruisende weg telt niet */
   raak=true;per[n].lijst.push({o:o,s:s,k:b.k,min:minuten(o),km:lengteKm(o)});if(s==="file")per[n].min+=minuten(o)}
  if(!raak&&s==="file")los.push(q)}
 if(j&&typeof j.numberOfJams==="number")land.files=j.numberOfJams;
 if(j&&typeof j.numberOfRoadWorks==="number")land.werk=j.numberOfRoadWorks;
 VK={ok:true,klaar:true,tijd:new Date(),per:per,los:los,land:land};teken()}
function mis(){VK.klaar=true;if(!VK.tijd||Date.now()-VK.tijd.getTime()>300000){VK.ok=false;VK.per=leeg();VK.los=[]}teken()}
function haalVerkeer(){var x=new XMLHttpRequest();vkPoging=Date.now();
 try{x.open("GET",BRON,true);x.timeout=15000;x.onload=function(){var j=null;try{j=JSON.parse(x.responseText)}catch(e){}if(x.status===200&&j&&j.obstructions)verwerk(j);else mis()};x.onerror=mis;x.ontimeout=mis;x.send()}catch(e){mis()}}

function duur(min){var m=Math.round(min);return m<60?m+"<small>min</small>":Math.floor(m/60)+" u "+tw(m%60)}
function duurKort(min){var m=Math.round(min);return m<60?m+" min":Math.floor(m/60)+" u "+tw(m%60)}
function tot(n){return D.basis[n][0]+(VK.ok?VK.per[n].min:0)}
function sleutel(f){return f.o.obstructionId||f.o.id||(f.o.roadNumber+"-"+f.k.toFixed(1))}
function tekenRijen(){var i,rij,n,extra,via,u;
 for(i=0;i<RIJ.length;i++){rij=RIJ[i];n=rij.r[0];if(rij.r.length>1&&VK.ok&&tot(rij.r[1])+3<tot(rij.r[0]))n=rij.r[1];
  rij.nu=n;extra=VK.ok?VK.per[n].min:0;rij.min=D.basis[n][0]+extra;
  rij.eW.textContent=rij.plaats+" \u00b7 "+Math.round(D.basis[n][1])+" km";rij.eT.innerHTML=duur(rij.min);
  via=rij.r.length>1?"via "+D.basis[n][2]+" \u00b7 ":"";
  if(!VK.ok){rij.eS.className="";rij.eS.textContent=via+(VK.klaar?"zonder file":"laden")}
  else if(extra>=1){rij.eS.className="rood";rij.eS.textContent=via+"+"+Math.round(extra)+" min file"}
  else{rij.eS.className="";rij.eS.textContent=via+"geen file"}
  if(rij.eC){rij.eC.className="t"+(VK.ok&&extra>=1?" rood":"");rij.eC.textContent=duurKort(rij.min)}}
 u=RIJ[3].nu==="utr2";chipU1.style.opacity=u?0:1;chipU2.style.opacity=u?1:0;
 (u?chipU2:chipU1).firstChild.childNodes[2].className="t"+(VK.ok&&VK.per[RIJ[3].nu].min>=1?" rood":"");
 (u?chipU2:chipU1).firstChild.childNodes[2].textContent=duurKort(RIJ[3].min)}
function tekenKaart(){var volg=["pry","fon","pan","utr1","utr2","venlo"],gedaan={},lijst=[],i,q,l,f,n,r,z,ka,kb,w,e,d,meld=0,x,y,naar;
 while(gFile.firstChild)gFile.removeChild(gFile.firstChild);meldLaag.innerHTML="";
 if(!VK.ok)return;
 for(i=0;i<volg.length;i++){l=VK.per[volg[i]].lijst;for(q=0;q<l.length;q++){f=l[q];if(f.s!=="file"||gedaan[sleutel(f)])continue;gedaan[sleutel(f)]=1;lijst.push({n:volg[i],f:f})}}
 lijst.sort(function(a,b){return b.f.min-a.f.min});
 for(i=0;i<lijst.length;i++){n=lijst[i].n;f=lijst[i].f;r=R[n];z=ZICHT[n];ka=Math.max(z[0],f.k-Math.max(f.km,1)/2);kb=Math.min(z[1],f.k+Math.max(f.km,1)/2);if(kb-ka<0.2)continue;
  d=pad(r,ka,kb);sv("path",{"class":"filegl",d:d},gFile);sv("path",{"class":"file",d:d},gFile);
  if(meld<2){w=Pk(r,(ka+kb)/2);naar=String(f.o.directionText||"").split(" - ").pop();
   e=mk("div","ccmeld",meldLaag,"<b>"+veilig(f.o.roadNumber||"File")+" \u00b7 "+(f.km>=1?rond(f.km)+" km file":"file")+"</b><span>"+(f.min>=1?"+"+Math.round(f.min)+" min":"vertraging onbekend")+(naar?" \u00b7 richting "+veilig(naar):"")+"</span>");
   x=Math.min(Math.max(w[0]-150,624),1500);y=Math.max(w[1]-112-meld*8,206);zet(e,x,y);meld++}}
 for(i=0;i<VK.los.length&&i<8;i++){w=P(VK.los[i][0],VK.los[i][1]);if(!inBeeld(w)||w[1]>880)continue;zet(mk("div","ccstip",meldLaag),w[0],w[1])}}
function zinBericht(f){var o=f.o,naar=String(o.directionText||"").split(" - ").pop(),waar=klein(String(o.locationText||"").replace(/\s*\(\d+[a-z]?\)/gi,"").replace(/\.\s*$/,"")),wat;
 wat=f.s==="file"?(f.km>=1?rond(f.km)+" km file":"file"):klein(o.title||"hinder");
 return'<b class="'+(f.s==="file"?"rood":"")+'">'+veilig(o.roadNumber||"")+(naar?" richting "+veilig(naar):"")+": "+veilig(wat)+"</b>"+(waar?" "+veilig(waar):"")+"."}
function tekenTekst(){var delen=[],uniek={},files=[],hinder=[],i,q,l,f,id,m,t,n,o,naar,box=$("cci");
 if(!VK.klaar)delen.push("Verkeersberichten laden.");
 else if(!VK.ok)delen.push("De verkeersberichten zijn nu niet bereikbaar. De rijtijden zijn zonder file.");
 else{
  for(i=0;i<RIJ.length;i++){l=VK.per[RIJ[i].nu].lijst;for(q=0;q<l.length;q++){f=l[q];id=sleutel(f);if(!uniek[id]){uniek[id]={f:f,namen:[],rij:i};if(f.s==="file")files.push(uniek[id]);else if(f.s==="hinder")hinder.push(uniek[id])}uniek[id].namen.push(RIJ[i].naam)}}
  files.sort(function(a,b){return a.rij-b.rij||b.f.min-a.f.min});
  if(files.length){m=Math.round(files[0].f.min);delen.push(zinBericht(files[0].f)+(m>=1?" "+en(files[0].namen)+" "+m+(m===1?" minuut":" minuten")+" langer.":""));
   if(files.length>1){o=files[1].f.o;naar=String(o.directionText||"").split(" - ").pop();m=Math.round(files[1].f.min);
    delen.push("Ook file op de "+veilig(o.roadNumber||"weg")+(naar?" richting "+veilig(naar):"")+(m>=1?", "+m+(m===1?" minuut":" minuten"):"")+".")}
   if(files.length>2)delen.push("Nog "+(files.length-2)+(files.length===3?" file":" files")+" op de routes.")}
  else if(hinder.length)delen.push(zinBericht(hinder[0].f));
  else delen.push("Geen files op de vier routes.");
  if(RIJ[3].nu==="utr2")delen.push("Utrecht gaat nu sneller via de A73.")}
 if(VK.klaar)delen.push("Wie nu vertrekt, is om "+uur(new Date(Date.now()+RIJ[0].min*60000))+" bij Prysmian.");
 if(WX){t=regenZin();if(t.zin)delen.push(t.zin)}
 box.innerHTML=delen.join(" ");
 while(delen.length>1&&box.scrollHeight>box.clientHeight+2){delen.pop();box.innerHTML=delen.join(" ")}   /* wat niet past, valt van achteren af */
 n=files.length;
 $("cckst").textContent=!VK.klaar?"":!VK.ok?"geen verbinding":n?n+(n===1?" melding":" meldingen"):"gemeten "+uur(VK.tijd);
 $("cczt").textContent=VK.ok?"Rijkswaterstaat \u00b7 elke minuut bijgewerkt":VK.klaar?"verkeer: elke minuut een nieuwe poging":"verbinden";
 $("ccz").firstChild.style.opacity=VK.ok?1:.35}
function tekenLand(){var p=$("ccowp"),q=$("ccowq"),a=VK.land,n;
 if(!VK.ok){p.className="stil";p.textContent=VK.klaar?"Niet bereikbaar":"Laden";q.textContent="";$("ccowt").textContent="";return}
 n=a.files;p.className="";p.textContent=n?n+(n===1?" file":" files")+(a.km>=1?", samen "+Math.round(a.km)+" km":""):"Geen files in Nederland";
 q.textContent=a.werk+" keer wegwerk"+(a.hinder?" \u00b7 "+a.hinder+(a.hinder===1?" andere melding":" andere meldingen"):"");
 $("ccowt").textContent=uur(VK.tijd)}
function teken(){tekenRijen();tekenKaart();tekenTekst();tekenLand()}

/* ---------- weer */
function kwartier(d){return d.getFullYear()+"-"+tw(d.getMonth()+1)+"-"+tw(d.getDate())+"T"+tw(d.getHours())+":"+tw(Math.floor(d.getMinutes()/15)*15)}
function regen(){var m=WX&&WX.minutely_15,uit={p:[],t:[],ok:false},i,ix;if(!m||!m.time||!m.precipitation)return uit;ix=m.time.indexOf(kwartier(new Date()));if(ix<0)return uit;
 for(i=0;i<12&&ix+i<m.time.length;i++){uit.p.push(+m.precipitation[ix+i]||0);uit.t.push(m.time[ix+i])}uit.ok=uit.p.length>=4;return uit}
function regenWoord(){var c=WX.current,k=c.weather_code;return(c.temperature_2m<1.5||(k>=71&&k<=77)||k===85||k===86)?"neerslag":"regen"}
function regenZin(){var r=regen(),woord=regenWoord(),i,nat,t;if(!r.ok)return{zin:"",kort:""};
 nat=r.p[0]>=DREMPEL;for(i=1;i<r.p.length;i++)if((r.p[i]>=DREMPEL)!==nat)break;
 if(i>=r.p.length)return nat?{zin:"De komende drie uur blijft het nat.",kort:woord}:{zin:"De komende drie uur blijft het droog.",kort:"droog"};
 t=r.t[i].slice(11,16);return nat?{zin:"Rond "+t+" wordt het droog.",kort:woord+" tot "+t}:{zin:"Droog tot ongeveer "+t+", daarna "+woord+".",kort:"droog tot "+t}}
function tekenWeer(){var c,d,k,b,v,r,i,e,h,z,W=["N","NO","O","ZO","Z","ZW","W","NW"];if(!WX||!WX.current)return;c=WX.current;d=WX.daily||{};k=c.weather_code;
 $("ccgr").textContent=gr(c.temperature_2m);
 if(typeof window.pict==="function")$("ccpi").innerHTML='<svg viewBox="0 0 24 24">'+window.pict(k,c.is_day)+"</svg>";
 v=window.WMO&&window.WMO[k];$("ccwt").textContent=v?(typeof v==="string"?v:v[c.is_day?0:1]):"";
 b=0;if(window.BFT)for(b=0;b<window.BFT.length&&c.wind_speed_10m>=window.BFT[b];b++){}
 $("ccwo").textContent="voelt als "+gr(c.apparent_temperature)+" \u00b7 "+W[Math.round(c.wind_direction_10m/45)%8]+" "+b+" Bft";
 r=regen();e=$("ccbui").children;for(i=0;i<e.length;i++){h=r.p[i]>=DREMPEL?Math.max(.12,Math.min(1,Math.sqrt(r.p[i]/1.2))):0;e[i].style.transform="scaleY("+h.toFixed(2)+")"}
 z=regenZin();$("ccbt").textContent=z.kort;$("ccbe").textContent=uur(new Date(Date.now()+3*3600000));$("ccwl").textContent="komende 3 uur";
 if(d.temperature_2m_min&&d.temperature_2m_max){$("ccv").textContent=gr(d.temperature_2m_min[0])+" / "+gr(d.temperature_2m_max[0]);
  if(d.temperature_2m_min.length>1)$("ccm").textContent=gr(d.temperature_2m_min[1])+" / "+gr(d.temperature_2m_max[1])+(d.precipitation_sum&&d.precipitation_sum[1]>=1?" \u00b7 "+Math.round(d.precipitation_sum[1])+" mm":"")}}
function haalWeer(){var x=new XMLHttpRequest();weerPoging=Date.now();
 try{x.open("GET",WEERURL,true);x.timeout=15000;x.onload=function(){var j=null;try{j=JSON.parse(x.responseText)}catch(e){}if(j&&j.current){WX=j;tekenWeer();tekenStraks();tekenTekst()}};x.send()}catch(e){}}
function tekenStraks(){var tl=$("cctl"),start=Date.now(),eind=start+3*3600000,d,x,ev=[],r,i,nat,woord,s,h='<div class="asl"></div><div class="nu"></div>',laatste=-999,bezet=-999,br,re,a,tt;
 d=new Date(start);d.setMinutes(0,0,0);d=new Date(d.getTime()+3600000);
 for(;d.getTime()<=eind;d=new Date(d.getTime()+3600000)){x=(d.getTime()-start)/(eind-start)*660;h+='<div class="tik" style="left:'+x.toFixed(0)+'px"></div>'+(x>44&&x<626?'<div class="uurl" style="left:'+x.toFixed(0)+'px">'+uur(d)+"</div>":"")}
 if(WX&&WX.current){r=regen();woord=regenWoord();for(i=1;i<r.p.length;i++){nat=r.p[i]>=DREMPEL;if(nat!==(r.p[i-1]>=DREMPEL))ev.push([tijdVan(r.t[i]),nat?woord:"droog"])}
  s=WX.daily||{};a=[["sunrise","zon op"],["sunset","zon onder"]];for(i=0;i<a.length;i++)if(s[a[i][0]])for(x=0;x<s[a[i][0]].length;x++){tt=tijdVan(s[a[i][0]][x]);if(tt>start&&tt<eind)ev.push([tt,a[i][1]])}}
 ev.sort(function(p,q){return p[0]-q[0]});
 for(i=0;i<ev.length;i++){x=(ev[i][0]-start)/(eind-start)*660;br=(ev[i][1].length+6)*12+8;re=x+br>660;if((re?x-br:x)<bezet+18)continue;bezet=re?x:x+br;laatste=x;h+='<div class="geb'+(re?" rechts":"")+'" style="left:'+x.toFixed(0)+'px"><b>'+uur(new Date(ev[i][0]))+"</b>"+ev[i][1]+"</div>"}
 if(laatste<0)h+='<div class="leeg">'+(WX?"niets op komst in de komende drie uur":"weer laden")+"</div>";
 tl.innerHTML=h}

/* ---------- klok, radio en verversen */
function tik(){var d=new Date(),u=uur(d),zn=$("zn"),nu=$("nu"),t,sp;
 if(u!==klokOud){klokOud=u;$("ccuur").textContent=u;$("ccdag").textContent=(window.DAG?window.DAG[d.getDay()]+" ":"")+d.getDate()+(window.MND?" "+window.MND[d.getMonth()]:"");tekenStraks();tekenTekst();if(WX)tekenWeer();
  if(VK.ok&&Date.now()-VK.tijd.getTime()>300000)mis()}
 t=zn?zn.textContent:"";if(t!==radioOud){radioOud=t;$("ccrn").textContent=t||"Radio"}
 sp=!!(nu&&/(^|\s)speelt(\s|$)/.test(nu.className));if(sp!==speeltOud){speeltOud=sp;cc.className=sp?"speelt":""}
 if(Date.now()-vkPoging>=60000)haalVerkeer();
 if(Date.now()-weerPoging>=600000)haalWeer()}
function laadBeeld(){var s;if(beeldGevraagd)return;beeldGevraagd=true;s=doc.createElement("script");s.src="cc-beeld.js?v="+VERSIE;doc.body.appendChild(s)}
beeld.onload=function(){beeld.style.opacity=1};

/* ---------- wisselen tussen de schermen */
function toonWis(){$("wisn").textContent=SCHERM[welk];var i=wis.getElementsByTagName("i");i[0].className=welk===0?"nu":"";i[1].className=welk===1?"nu":"";
 wis.className="";if(rustTimer)clearTimeout(rustTimer);rustTimer=setTimeout(function(){wis.className="rust"},7000)}
function wissel(d){welk=(welk+d+SCHERM.length)%SCHERM.length;AAN=welk===1;CC.aan=AAN;
 if(AAN){html.setAttribute("data-cc","1");laadBeeld();tik();if(!tikker)tikker=setInterval(tik,1000)}
 else{html.removeAttribute("data-cc");if(tikker){clearInterval(tikker);tikker=null}}
 toonWis();wis.className="tik";setTimeout(function(){if(wis.className==="tik")wis.className=""},1500)}
/* In de browser van de tv bewegen de pijltjestoetsen een muispijl; de pagina krijgt die toetsen dan niet. Daarom kan wisselen ook met een klik:
   op het labeltje, of aan de rechterrand van het beeld. De knop aan de rand verschijnt zodra de muispijl beweegt. */
var muisTimer=null;
function muis(){if(!html.getAttribute("data-muis"))html.setAttribute("data-muis","1");if(muisTimer)clearTimeout(muisTimer);muisTimer=setTimeout(function(){html.removeAttribute("data-muis");muisTimer=null},4500)}
doc.addEventListener("mousemove",muis,false);
wis.onclick=function(){wissel(1)};
zone.onclick=function(){wissel(1)};
function volgendeZender(){if(typeof window.zender==="function"&&!window.STIL&&window.SP===null)window.zender(window.nz+1)}
kol.lastChild.onclick=volgendeZender;
function ga(i){if(i>=0&&i<SCHERM.length&&i!==welk)wissel(i-welk)}
var CC={aan:false,wissel:wissel,ga:ga,beeld:function(){if(window.CCBEELD){beeld.src=window.CCBEELD;window.CCBEELD=null}}};
window.CC=CC;
teken();tekenStraks();toonWis();
setTimeout(laadBeeld,9000);
if(/[?&]cc(&|=|$)/.test(location.search))setTimeout(function(){wissel(1)},400);
})();
