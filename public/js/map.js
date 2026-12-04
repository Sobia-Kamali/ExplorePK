const BB={w:60.8,e:77.9,s:23.5,n:37.2};
const CITIES=[["Chitral",71.79,35.85,"khyber-pakhtunkhwa",0,50],["Dir",71.88,35.2,"khyber-pakhtunkhwa",0,50],["Mardan",72.04,34.2,"khyber-pakhtunkhwa",0,368],["Peshawar",71.58,34.01,"khyber-pakhtunkhwa",2,1906],["Nowshera",71.98,34.02,"khyber-pakhtunkhwa",0,123],["Kohat",71.44,33.59,"khyber-pakhtunkhwa",0,236],["Bannu",70.6,32.99,"khyber-pakhtunkhwa",0,250],["Mansehra",73.2,34.33,"khyber-pakhtunkhwa",0,137],["Dera Ismail Khan",70.9,31.83,"khyber-pakhtunkhwa",0,221],["Rawalpindi",73.02,33.6,"punjab",1,3358],["Wah",72.75,33.77,"punjab",0,401],["Jhelum",73.73,32.93,"punjab",0,312],["Gujrat",74.08,32.57,"punjab",0,574],["Sialkot",74.53,32.5,"punjab",1,912],["Wazirabad",74.12,32.44,"punjab",0,153],["Gujranwala",74.19,32.16,"punjab",1,2511],["Sargodha",72.67,32.08,"punjab",1,976],["Mianwali",71.54,32.58,"punjab",0,130],["Faisalabad",73.08,31.42,"punjab",1,3692],["Lahore",74.34,31.55,"punjab",2,13004],["Kasur",74.45,31.12,"punjab",0,511],["Okara",73.45,30.81,"punjab",0,534],["Sahiwal",73.11,30.66,"punjab",0,538],["Multan",71.52,30.2,"punjab",1,2215],["Vihari",72.35,30.04,"punjab",0,210],["Bahawalnagar",73.25,29.99,"punjab",0,242],["Khairpur Tamewali",72.24,29.58,"punjab",0,60],["Bahawalpur",71.68,29.4,"punjab",1,904],["Rahimyar Khan",70.3,28.42,"punjab",0,519],["Dera Ghazi Khan",70.64,30.05,"punjab",0,494],["Islamabad",73.05,33.68,"islamabad",2,1109],["Zhob",69.45,31.34,"balochistan",0,80],["Pishin",66.99,30.58,"balochistan",0,108],["Quetta",67.01,30.18,"balochistan",2,1566],["Loralai",68.6,30.37,"balochistan",0,50],["Sui",69.32,28.65,"balochistan",0,50],["Khuzdar",66.61,27.8,"balochistan",0,218],["Panjgur",64.09,26.97,"balochistan",0,158],["Las Bela",66.31,26.23,"balochistan",0,50],["Turbat",63.05,26,"balochistan",0,269],["Gwadar",62.32,25.12,"balochistan",0,90],["Jacobabad",68.44,28.28,"sindh",0,219],["Shikarpur",68.64,27.96,"sindh",0,205],["Sukkur",68.86,27.7,"sindh",0,564],["Larkana",68.21,27.56,"sindh",0,552],["Dadu",67.78,26.73,"sindh",0,188],["Nawabshah",68.41,26.24,"sindh",0,363],["Mirpur Khas",69.01,25.53,"sindh",0,268],["Kotri",68.31,25.37,"sindh",0,107],["Hyderabad",68.37,25.39,"sindh",1,1921],["Badin",68.84,24.66,"sindh",0,117],["Thatta",67.92,24.75,"sindh",0,50],["Karachi",67.01,24.86,"sindh",2,18868],["Gilgit",74.31,35.92,"gilgit-baltistan",2,57],["Skardu",75.56,35.3,"gilgit-baltistan",0,50],["Muzaffarabad",73.47,34.37,"azad-kashmir",2,150],["Sheikhupura",73.99,31.71,"punjab",0,591],["Jhang",72.32,31.27,"punjab",0,607],["Burewala",72.65,30.17,"punjab",0,362],["Hafizabad",73.69,32.07,"punjab",0,319],["Chiniot",72.98,31.72,"punjab",0,318],["Kamoke",74.22,31.97,"punjab",0,292],["Khanewal",71.93,30.3,"punjab",0,282],["Sadiqabad",70.13,28.31,"punjab",0,274],["Muridke",74.26,31.8,"punjab",0,254],["Khanpur",70.66,28.65,"punjab",0,247],["Muzaffargarh",71.19,30.07,"punjab",0,236],["Mandi Bahauddin",73.49,32.58,"punjab",0,232],["Daska",74.35,32.33,"punjab",0,229],["Pakpattan",73.39,30.34,"punjab",0,221],["Chakwal",72.86,32.93,"punjab",0,218],["Gojra",72.69,31.15,"punjab",0,214],["Ahmedpur East",71.26,29.14,"punjab",0,197],["Chishtian",72.86,29.8,"punjab",0,192],["Attock",72.36,33.77,"punjab",0,177],["Jaranwala",73.42,31.33,"punjab",0,171],["Kamalia",72.65,30.73,"punjab",0,167],["Taxila",72.79,33.74,"punjab",0,137],["Bhakkar",71.07,31.63,"punjab",0,132],["Narowal",74.87,32.1,"punjab",0,131],["Layyah",70.94,30.96,"punjab",0,151],["Lodhran",71.63,29.54,"punjab",0,145],["Kot Addu",70.97,30.47,"punjab",0,142],["Khushab",72.35,32.3,"punjab",0,140],["Rajanpur",70.33,29.1,"punjab",0,138],["Jauharabad",72.28,32.29,"punjab",0,50],["Gujar Khan",73.3,33.25,"punjab",0,103],["Kharian",73.87,32.82,"punjab",0,103],["Haroonabad",73.14,29.61,"punjab",0,150],["Mailsi",72.17,29.8,"punjab",0,50],["Pattoki",73.85,31.02,"punjab",0,50],["Chichawatni",72.69,30.53,"punjab",0,50],["Lala Musa",73.96,32.7,"punjab",0,50],["Samundri",72.96,31.06,"punjab",0,186],["Arif Wala",73.07,30.29,"punjab",0,50],["Mian Channu",72.35,30.44,"punjab",0,50],["Jampur",70.6,29.64,"punjab",0,50],["Taunsa",70.65,30.7,"punjab",0,50],["Shakargarh",75.16,32.26,"punjab",0,50],["Murree",73.39,33.91,"punjab",0,50],["Mingora",72.36,34.78,"khyber-pakhtunkhwa",0,361],["Abbottabad",73.21,34.15,"khyber-pakhtunkhwa",0,234],["Swabi",72.47,34.12,"khyber-pakhtunkhwa",0,156],["Charsadda",71.74,34.15,"khyber-pakhtunkhwa",0,120],["Kabal",72.22,34.8,"khyber-pakhtunkhwa",0,50],["Shabqadar",71.56,34.22,"khyber-pakhtunkhwa",0,50],["Haripur",72.93,33.99,"khyber-pakhtunkhwa",0,50],["Parachinar",70.1,33.9,"khyber-pakhtunkhwa",0,50],["Karak",71.09,33.12,"khyber-pakhtunkhwa",0,50],["Lakki Marwat",70.91,32.61,"khyber-pakhtunkhwa",0,50],["Hangu",71.06,33.53,"khyber-pakhtunkhwa",0,50],["Tank",70.38,32.22,"khyber-pakhtunkhwa",0,50],["Hub",66.85,25.2,"balochistan",0,196],["Chaman",66.45,30.92,"balochistan",0,130],["Dera Murad Jamali",68.22,28.55,"balochistan",0,107],["Sibi",67.88,29.55,"balochistan",0,50],["Nok Kundi",62.76,28.81,"balochistan",0,50],["Pasni",63.47,25.26,"balochistan",0,50],["Kalat",66.59,29.02,"balochistan",0,50],["Jiwani",61.75,25.05,"balochistan",0,50],["Dalbandin",64.41,28.89,"balochistan",0,50],["Ormara",64.64,25.21,"balochistan",0,50],["Kharan",65.42,28.58,"balochistan",0,50],["Mastung",66.85,29.8,"balochistan",0,50],["Khairpur",68.76,27.53,"sindh",0,191],["Tando Adam",68.66,25.77,"sindh",0,174],["Tando Allahyar",68.72,25.46,"sindh",0,171],["Umerkot",69.74,25.36,"sindh",0,145],["Moro",68,26.66,"sindh",0,143],["Shahdadkot",67.91,27.85,"sindh",0,50],["Ghotki",69.32,28,"sindh",0,120],["Tando Muhammad Khan",68.54,25.12,"sindh",0,50],["Shahdadpur",68.62,25.93,"sindh",0,50],["Kamber Ali Khan",68.02,27.58,"sindh",0,50],["Mehar",67.82,27.18,"sindh",0,50],["Jamshoro",68.28,25.43,"sindh",0,50],["Mithi",69.8,24.74,"sindh",0,50],["Kandhkot",69.18,28.24,"sindh",0,50],["Sehwan",67.86,26.42,"sindh",0,50],["Sanghar",68.95,26.05,"sindh",0,50],["Matiari",68.45,25.6,"sindh",0,50],["Naushahro Feroze",68.12,26.84,"sindh",0,50],["Mirpur",73.75,33.15,"azad-kashmir",0,124],["Kotli",73.9,33.52,"azad-kashmir",0,50],["Rawalakot",73.76,33.86,"azad-kashmir",0,50],["Bagh",73.78,33.98,"azad-kashmir",0,50],["Bhimber",74.07,32.97,"azad-kashmir",0,50],["Karimabad (Hunza)",74.66,36.32,"gilgit-baltistan",0,50],["Khaplu",76.33,35.16,"gilgit-baltistan",0,50],["Astore",74.86,35.34,"gilgit-baltistan",0,50],["Chilas",74.1,35.41,"gilgit-baltistan",0,50],["Gahkuch",73.76,36.17,"gilgit-baltistan",0,50],["Shigar",75.74,35.43,"gilgit-baltistan",0,50]];

const LANG={punjab:'Punjabi',sindh:'Sindhi','khyber-pakhtunkhwa':'Pashto',balochistan:'Balochi','gilgit-baltistan':'Shina / Balti / Burushaski','azad-kashmir':'Kashmiri / Pahari',islamabad:'Urdu'};
const PN=Object.fromEntries(PROV.features.map(f=>[f.properties.id,f.properties.name]));
const slug=s=>s.toLowerCase().replace(/[^a-z]+/g,'');
const SPLIT=1.6;
const svg=d3.select('#map'),g=d3.select('#z'),$=id=>document.getElementById(id);
const ORDER=[...CITIES].sort((a,b)=>(b[4]-a[4])*1e9+(b[5]-a[5]));
let curT=d3.zoomIdentity,W,H,proj,path,curK=1,sel=null,view='map',cityName=null;
const reduce=()=>matchMedia('(prefers-reduced-motion:reduce)').matches;
const mobile=()=>innerWidth<720;
const prov=id=>PROV.features.find(f=>f.properties.id===id);

function draw(){
 const appBox=document.getElementById('app').getBoundingClientRect();
 W=Math.max(320,appBox.width);
 H=Math.max(420,appBox.height);
 proj=d3.geoMercator().fitExtent([[mobile()?22:28,mobile()?104:92],[W-(mobile()?22:28),H-(mobile()?112:76)]],{type:'MultiPoint',coordinates:[[BB.w,BB.s],[BB.e,BB.n]]});
 path=d3.geoPath(proj);

 g.selectAll('*').remove();

 const [x0,y0]=proj([BB.w,BB.n]),[x1,y1]=proj([BB.e,BB.s]);

 // Keep the map image inside the visible viewport when users pan or zoom.
 zoom.extent([[0,0],[W,H]]).translateExtent([[x0,y0],[x1,y1]]);

 g.append('g').attr('clip-path','url(#clip)').call(s=>{
  s.append('image').attr('href',RELIEF).attr('x',x0).attr('y',y0).attr('width',x1-x0).attr('height',y1-y0).attr('preserveAspectRatio','none');
  s.selectAll('path').data(RIVERS.features).join('path').attr('class','river').attr('d',path).attr('stroke-width',d=>/Indus/.test(d.properties.n)?2.4:1.1)
 });

 g.append('g').selectAll('path').data(PROV.features).join('path')
  .attr('class','prov').attr('tabindex',0).attr('role','button')
  .attr('aria-label',d=>d.properties.name).attr('d',path)
  .on('mouseenter',(e,d)=>hover(d.properties.id))
  .on('mouseleave',()=>hover(null))
  .on('focus',(e,d)=>hover(d.properties.id))
  .on('blur',()=>hover(null))
  .on('click',(e,d)=>jump(d))
  .on('keydown',(e,d)=>{
   if(e.key==='Enter'||e.key===' '){
    e.preventDefault();
    jump(d);
   }
  });

 g.append('g').selectAll('text')
  .data(PROV.features.filter(d=>d.properties.id!=='islamabad'))
  .join('text').attr('class','plabel')
  .attr('text-anchor','middle')
  .text(d=>d.properties.name);

 CITIES.forEach(d=>d.xy=proj([d[1],d[2]]));

 const cg=g.append('g').selectAll('g').data(CITIES).join('g')
  .attr('class',d=>'city'+(d[4]==2?' cap':d[4]==1?' maj':''))
  .attr('tabindex',0).attr('role','button')
  .attr('aria-label',d=>d[0]+', '+PN[d[3]])
  .attr('transform',d=>`translate(${proj([d[1],d[2]])})`)
  .on('mouseenter',(e,d)=>{
   if(sel===null)g.selectAll('.city').classed('dim2',x=>x!==d)
  })
  .on('mouseleave',()=>g.selectAll('.city').classed('dim2',false))
  .on('click',(e,d)=>show(d[3],'city',d[0]))
  .on('keydown',(e,d)=>{
   if(e.key==='Enter')show(d[3],'city',d[0])
  });

 cg.each(function(d){
  const s=d3.select(this);
  if(d[4]==2)s.append('circle').attr('class','m').attr('r',9).attr('fill','none');
  s.append('circle').attr('class','c').attr('r',d[4]==2?4.5:d[4]==1?3.6:2.8);
  s.append('text').attr('x',d[4]==2?11:6).attr('y',3.5).text(d[0]);
 });

 apply();
}

function jump(d){
 if(sel===d&&view==='province')return;
 show(d.properties.id,'province');
}

function apply(){
 const mapMode=!sel,zin=curK>SPLIT,sk=1/Math.sqrt(curK);

 d3.select('#clip').selectAll('path').data(sel?[sel]:PROV.features).join('path').attr('d',path);

 g.selectAll('.prov')
  .classed('act',true)
  .classed('off',d=>!!sel&&d!==sel)
  .classed('sel',d=>d===sel)
  .attr('tabindex',0);

 if(!mapMode||zin)hover(null);

 g.selectAll('.plabel')
  .style('display',mapMode?null:'none')
  .attr('transform',d=>`translate(${path.centroid(d)}) scale(${sk})`);

 const vis=d=>mapMode?true:d[3]===sel.properties.id,hide=new Set(),boxes=[];

 for(const d of ORDER){
  if(!vis(d))continue;
  if(mapMode&&!zin&&d[4]===0){
   hide.add(d);
   continue;
  }

  const sx=curT.k*d.xy[0]+curT.x,sy=curT.k*d.xy[1]+curT.y;

  if(sx<-60||sy<-20||sx>W+60||sy>H+20){
   hide.add(d);
   continue;
  }

  const x0=sx+(d[4]==2?10:5),y0=sy-7,b=[x0,y0,x0+d[0].length*6.3+4,y0+14];

  if(boxes.some(o=>b[0]<o[2]&&b[2]>o[0]&&b[1]<o[3]&&b[3]>o[1]))hide.add(d);
  else boxes.push(b);
 }

 g.selectAll('.city')
  .style('display',d=>vis(d)?null:'none')
  .classed('act',true)
  .classed('on',d=>d[0]===cityName)
  .each(function(d){
   const s=d3.select(this),k=1/curK;
   s.selectAll('circle').attr('transform',`scale(${k})`);
   s.select('text').attr('transform',`scale(${k})`).style('display',hide.has(d)?'none':null);
  });
}

function hover(id){
 if(id&&(sel||curK>SPLIT))id=null;
 g.selectAll('.prov').classed('hot',d=>d.properties.id===id).classed('dim',d=>!!id&&d.properties.id!==id);
 g.selectAll('.plabel').classed('dim2',d=>!!id&&d.properties.id!==id);
 g.selectAll('.city').classed('dim2',d=>!!id&&d[3]!==id);
}

const zoom=d3.zoom()
 .scaleExtent([1,20])
 .extent([[0,0],[W||innerWidth,H||innerHeight]])
 .on('zoom',e=>{
  g.attr('transform',e.transform);
  curK=e.transform.k;
  curT=e.transform;
  apply();
 });

svg.call(zoom);

function margins(){
 const open=view!=='map';
 return mobile()
  ?{l:10,t:74,r:10,b:open?Math.round(H*.5):20}
  :{l:20,t:80,r:open?390:20,b:20};
}

function fit(x0,y0,x1,y1,maxK){
 const m=margins(),aw=W-m.l-m.r,ah=H-m.t-m.b;
 const k=Math.min(maxK,.9*Math.min(aw/Math.max(x1-x0,1),ah/Math.max(y1-y0,1)));
 return d3.zoomIdentity.translate(
  m.l+aw/2-k*(x0+x1)/2,
  m.t+ah/2-k*(y0+y1)/2
 ).scale(k);
}

function target(){
 if(!sel)return d3.zoomIdentity;

 if(view==='city'){
  const c=CITIES.find(c=>c[0]===cityName),[x,y]=proj([c[1],c[2]]);
  return fit(x-20,y-20,x+20,y+20,7);
 }

 const[[x0,y0],[x1,y1]]=path.bounds(sel);
 return fit(x0,y0,x1,y1,12);
}

function show(pid,v,cname,anim=true){
 sel=pid?prov(pid):null;
 view=pid?v:'map';
 cityName=view==='city'?cname:null;

 render();
 apply();

 const t=target();

 anim&&!reduce()
  ?svg.transition().duration(1100).call(zoom.transform,t)
  :svg.call(zoom.transform,t);

 try{
  const h=!pid?'':view==='city'?pid+'-'+slug(cityName):pid;
  if(location.hash.slice(1)!==h)history.pushState(null,'','#'+h);
 }catch(e){}
}

const PROVINCE_DETAILS={
 punjab:{
  capital:'Lahore',
  language:'Punjabi, Urdu, Saraiki, Potohari and other languages',
  about:'Punjab is Pakistan’s most populous province and a major centre of agriculture, manufacturing, education and commerce. The province stretches across the fertile upper and central Indus plain, with the Chenab, Ravi, Sutlej and Jhelum river systems shaping settlement and farming. Its cities range from Lahore’s historic urban core to the industrial and agricultural centres of Faisalabad, Gujranwala, Sialkot and Multan.',
  highlights:'Lahore Fort and Shalimar Gardens; the old city and Badshahi Mosque; Multan’s Sufi shrines; the archaeological remains at Harappa; the salt range and Potohar plateau; Punjabi literature, music, crafts and food.',
  landscape:'Fertile river plains dominate much of central Punjab, while the Potohar plateau and Salt Range create a varied northern landscape. The southern districts become drier and include desert-edge environments.',
  economy:'Agriculture is central, particularly wheat, rice, cotton and sugarcane. Textiles, sports goods, surgical instruments, food processing, manufacturing, services and education are also important.',
  culture:'Punjabi is widely spoken alongside Urdu and several regional languages. Folk music, poetry, bhangra, truck art, phulkari, traditional crafts and a rich food culture are part of the province’s identity.'
 },
 sindh:{
  capital:'Karachi (provincial capital)',
  language:'Sindhi and Urdu, alongside several regional and migrant languages',
  about:'Sindh lies in southeastern Pakistan and is closely connected to the Indus River, the Arabian Sea and centuries of trade and cultural exchange. Karachi is the country’s largest city and principal seaport, while Hyderabad, Sukkur, Larkana, Mirpur Khas and other cities serve as regional centres. The province contains fertile irrigated areas, historic towns, desert landscapes and the ecologically important Indus delta.',
  highlights:'Mohenjo-daro, the Makli necropolis near Thatta, Shah Jahan Mosque, the shrines of Sehwan and Bhit Shah, Keenjhar Lake, the Indus delta and the coastline. Ajrak, Sindhi topi, ralli textiles, Sufi poetry and regional cuisine are distinctive cultural features.',
  landscape:'The Indus plain runs through the province toward the Arabian Sea. The lower Indus delta contains creeks and mangrove ecosystems; eastern Sindh includes the Thar Desert, while the western edge meets the Kirthar mountain range.',
  economy:'Karachi anchors finance, ports, logistics, manufacturing and services. Agriculture in the Indus basin includes rice, cotton, wheat, sugarcane, dates and horticulture; fishing and coastal livelihoods are also important.',
  culture:'Sindhi language and literature, Sufi traditions, folk music, embroidery, ajrak printing and the Sindhi cap are important markers of identity. Urdu and many other languages are also spoken, especially in urban centres.'
 },
 'khyber-pakhtunkhwa':{
  capital:'Peshawar',
  language:'Pashto, Hindko, Saraiki, Khowar and other regional languages',
  about:'Khyber Pakhtunkhwa occupies Pakistan’s northwest, connecting the Indus plains with the Hindu Kush and the mountain corridors toward Central Asia. Peshawar is a historic trading city, while the province also includes valleys, forests, river systems and high mountain communities. Its geography and history have made it a meeting point of cultures and routes.',
  highlights:'Peshawar’s walled city and historic bazaars, Swat Valley, Chitral, Kalash valleys, the forests and lakes around the northern districts, and the historic Khyber Pass region. Pashtun hospitality, poetry, music and craft traditions are central to the province’s cultural life.',
  landscape:'The south and centre include plains and foothills, while the north rises into the Hindu Kush and other mountain ranges. Valleys, rivers, forests and high-altitude terrain create significant regional variety.',
  economy:'Agriculture, forestry, trade, transport, mining, hydropower and services support the provincial economy. Tourism is important in several northern valleys, subject to seasonal and local conditions.',
  culture:'Pashto is widely spoken, with Hindko, Khowar and other languages in different districts. Traditional music, poetry, embroidery, woodwork, cuisine and strong local community traditions are notable.'
 },
 balochistan:{
  capital:'Quetta',
  language:'Balochi, Brahui, Pashto, Sindhi and other languages',
  about:'Balochistan is Pakistan’s largest province by area. It occupies the country’s southwest and has a dramatic mix of highlands, dry plateaus, deserts and a long Arabian Sea coastline. Quetta is its main urban centre, while Gwadar, Turbat, Khuzdar, Chaman and other towns connect inland districts with border crossings and coastal routes. Distances between settlements can be large, and the province’s communities are culturally and linguistically diverse.',
  highlights:'Hingol National Park and its coastal landscapes, the Makran Coastal Highway, Gwadar’s natural harbour, the mountains around Ziarat, the juniper forests, Mehrgarh’s archaeological heritage and the region’s traditional crafts and music.',
  landscape:'Much of the province consists of rugged mountain ranges and elevated plateaus separated by broad valleys and basins. The Makran coast includes cliffs, beaches and coastal formations, while inland areas are generally arid with highly variable rainfall.',
  economy:'Livestock, agriculture in suitable valleys, mining and minerals, fisheries, trade, transport and port-related activity are important. Water scarcity and long distances are major practical constraints in many districts.',
  culture:'Balochi, Brahui and Pashto are among the principal languages, with other languages spoken in particular districts. Balochi embroidery, mirror work, woven textiles, folk music, poetry and regional hospitality are widely recognised cultural traditions.'
 },
 'gilgit-baltistan':{
  capital:'Gilgit',
  language:'Shina, Balti, Burushaski, Wakhi, Khowar and other languages',
  about:'Gilgit-Baltistan is a mountainous administrative region in northern Pakistan, positioned among the Karakoram, Himalaya and Hindu Kush ranges. It is home to some of the world’s highest peaks and major glacier systems. Gilgit is an important administrative and transport hub; Hunza, Skardu, Ghizer, Astore, Ghanche and other valleys have distinct landscapes and cultural identities.',
  highlights:'Karakoram peaks, Hunza and Nagar valleys, Skardu and the surrounding high-altitude lakes, Khunjerab Pass, Deosai National Park, historic forts, ancient rock carvings and the region’s mountain hospitality.',
  landscape:'High mountain ranges, glaciers, deep river gorges, alpine meadows and high-altitude plateaus define the region. The Karakoram Highway follows important valleys and links communities with the northwestern routes.',
  economy:'Agriculture in valley environments, fruit growing, tourism, transport, trade, small businesses and public services support local livelihoods. Mountain weather and road conditions can affect access seasonally.',
  culture:'The region is linguistically diverse: Shina, Balti, Bu
