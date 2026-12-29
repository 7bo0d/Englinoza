// Flat drawings for the photo tasks, so the section works offline and needs no stock images.
const scenes=(()=>{
 const line=(x1,y1,x2,y2,c,w=8)=>`<path d="M${x1} ${y1}L${x2} ${y2}" stroke="${c}" stroke-width="${w}" stroke-linecap="round"/>`
 const box=(x,y,w,h,c,r=4)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${c}"/>`
 const dot=(x,y,r,c)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${c}"/>`
 function person(x,y,{shirt='#4f6bdc',hair='#3a2a22',skin='#e8b48c',pants='#39435f',long,sit,left=[-10,34],right=[10,34],apron}={}){
  const sx=x-13,rx=x+13,sy=y+24,hip=y+62
  return (long?`<path d="M${x-15} ${y}Q${x-19} ${y+28} ${x-9} ${y+28}H${x+9}Q${x+19} ${y+28} ${x+15} ${y}Z" fill="${hair}"/>`:'')
   +(sit?line(x-6,hip,x+22,hip+2,pants,11)+line(x+22,hip+2,x+22,hip+36,pants,10):line(x-6,hip,x-8,hip+48,pants,11)+line(x+6,hip,x+8,hip+48,pants,11))
   +box(x-15,y+15,30,50,shirt,10)+(apron?box(x-11,y+28,22,42,'#fff',4):'')
   +line(sx,sy,sx+left[0],sy+left[1],shirt)+dot(sx+left[0],sy+left[1],5,skin)+line(rx,sy,rx+right[0],sy+right[1],shirt)+dot(rx+right[0],sy+right[1],5,skin)
   +dot(x,y,14,skin)+`<path d="M${x-15} ${y}A15 15 0 0 1 ${x+15} ${y}Q${x} ${y-9} ${x-15} ${y}Z" fill="${hair}"/>`+dot(x-5,y+3,1.6,'#222')+dot(x+5,y+3,1.6,'#222')+`<path d="M${x-4} ${y+8}q4 3 8 0" stroke="#8a4a35" stroke-width="1.6" fill="none"/>`
 }
 const tree=(x,y,k=1)=>box(x-7*k,y,14*k,70*k,'#8a5a3b')+dot(x,y-20*k,36*k,'#3f9a5b')+dot(x-24*k,y,26*k,'#4cab68')+dot(x+24*k,y,26*k,'#358a50')
 const bird=(x,y)=>`<path d="M${x} ${y}q7 -9 13 0q7 -9 13 0" stroke="#34405e" stroke-width="3" fill="none"/>`
 const art={
  park:()=>box(0,0,480,300,'#bfe4fb',0)+dot(410,55,28,'#ffd257')+box(0,205,480,95,'#8fd08a',0)+`<path d="M0 285Q240 235 480 285V300H0Z" fill="#e7d3a8"/>`+tree(80,140)+tree(395,150,.9)+bird(170,50)+bird(225,75)+bird(300,45)
   +box(165,205,150,9,'#9c6a40')+box(165,180,150,7,'#9c6a40')+box(165,164,150,7,'#9c6a40')+box(175,164,7,82,'#6f4a2c')+box(298,164,7,82,'#6f4a2c')+person(235,137,{shirt:'#d9527c',hair:'#4a2c1d',long:true,sit:true,left:[8,24],right:[12,22]})+box(236,178,34,20,'#fff',2)+box(252,178,2,20,'#5b6ee0',0),
  kitchen:()=>box(0,0,480,300,'#fff1d9',0)+box(0,235,480,65,'#d9bfa0',0)+box(60,40,110,85,'#a9dbf7')+box(112,40,5,85,'#fff',0)+box(60,80,110,5,'#fff',0)+box(300,40,150,60,'#7fa7c9')+box(373,40,4,60,'#5f87a9',0)
   +box(20,175,440,85,'#7b94b8')+box(20,165,440,14,'#f5f6fa')+box(270,185,110,70,'#454f6b')+box(285,200,80,40,'#222b45')+dot(290,192,4,'#fff')+dot(310,192,4,'#fff')
   +person(215,85,{shirt:'#3b7dd8',apron:true,left:[-14,30],right:[46,26]})+box(20,179,240,81,'#7b94b8',0)+box(282,132,76,34,'#c8472f')+box(274,128,92,7,'#a53620')+line(274,142,264,142,'#a53620',6)+line(366,142,376,142,'#a53620',6)
   +['300 118q-8 -14 0 -26t0 -26','322 118q-8 -14 0 -26t0 -26','344 118q-8 -14 0 -26t0 -26'].map(d=>`<path d="M${d}" stroke="#b8c0d0" stroke-width="4" fill="none"/>`).join('')
   +dot(70,155,12,'#e0452f')+dot(95,156,11,'#e0452f')+line(120,158,152,150,'#f08a24',10)+line(120,160,112,154,'#3f9a5b',4)+dot(425,152,13,'#57ad5e')+dot(410,156,10,'#6abf70'),
  class:()=>box(0,0,480,300,'#eaf2ff',0)+box(0,225,480,75,'#d8c3a5',0)+box(130,28,250,110,'#a8794f')+box(138,36,234,94,'#2f6b55')
   +`<text x="255" y="78" font-family="Arial" font-size="24" font-weight="700" fill="#fff" text-anchor="middle">I am • You are</text>`+line(180,102,330,102,'#d7f0e4',3)+person(98,88,{shirt:'#7a4fc0',pants:'#2b3350',right:[42,-6]})
   +[[190,'#e2703a',[-8,30]],[295,'#2d8fd5',[10,-44]],[400,'#3aa66b',[10,30]]].map(([x,c,r],i)=>person(x,172,{shirt:c,hair:['#3a2a22','#15161c','#7b4a24'][i],long:i===2,right:r})+box(x-42,232,84,10,'#b07a45')+box(x-36,242,7,46,'#8a5a3b')+box(x+29,242,7,46,'#8a5a3b')+box(x-18,225,34,7,'#fff')).join(''),
  station:()=>box(0,0,480,300,'#dfe9f3',0)+box(0,0,480,34,'#7d8aa5',0)+box(230,70,250,140,'#2f66c8',16)+box(230,160,250,14,'#f4c542',0)+[250,310,370,430].map(x=>box(x,92,44,42,'#cfeaff')).join('')+dot(270,212,12,'#2b3350')+dot(330,212,12,'#2b3350')+dot(430,212,12,'#2b3350')
   +box(0,222,480,78,'#b9bfca',0)+box(0,222,480,7,'#f4c542',0)+box(166,34,6,30,'#55607c',0)+dot(169,84,27,'#55607c')+dot(169,84,22,'#fff')+line(169,84,169,70,'#222',3)+line(169,84,179,89,'#222',3)
   +person(80,150,{shirt:'#2e8b72',left:[-8,36],right:[14,36]})+box(98,216,42,46,'#b5552f',6)+line(110,215,128,215,'#7b3418',4)+person(205,154,{shirt:'#d95480',hair:'#54301d',long:true,left:[-12,34],right:[18,-28]}),
  market:()=>box(0,0,480,300,'#cdeafd',0)+box(0,225,480,75,'#dcc9a8',0)+box(70,70,8,160,'#8a5a3b')+box(312,70,8,160,'#8a5a3b')+person(195,102,{shirt:'#3f8f5a',left:[-14,26],right:[30,18]})
   +Array.from({length:7},(_,i)=>`<path d="M${55+i*40} 42h40v36a20 14 0 0 1 -40 0Z" fill="${i%2?'#fff':'#e0523f'}"/>`).join('')+box(60,165,270,72,'#b07a45')+[[75,'#f29a2e'],[160,'#d63c33'],[245,'#7cbf3f']].map(([x,c])=>box(x,150,72,30,'#8a5a3b')+[0,1,2,3].map(i=>dot(x+11+i*17,151,9,c)).join('')+[0,1,2].map(i=>dot(x+19+i*17,140,9,c)).join('')).join('')
   +person(385,122,{shirt:'#5b6ee0',hair:'#2a1a14',long:true,left:[-36,16],right:[8,36]})+`<path d="M386 200h40l-6 30h-28Z" fill="#c99350"/><path d="M390 200q16 -26 32 0" stroke="#a87434" stroke-width="4" fill="none"/>`,
  office:()=>box(0,0,480,300,'#eef1f8',0)+box(0,235,480,65,'#c4cbdb',0)+box(24,36,120,100,'#a9dbf7')+box(36,90,20,46,'#7a93b8',0)+box(62,70,24,66,'#8ea6c9',0)+box(94,100,18,36,'#7a93b8',0)+box(118,80,18,56,'#8ea6c9',0)
   +box(290,30,165,112,'#55607c')+box(297,37,151,98,'#fff')+[[312,30],[340,45],[368,58],[396,76]].map(([x,h],i)=>box(x,126-h,18,h,['#7bb0f0','#5b8fe0','#4f6bdc','#3a49b8'][i],2)).join('')+person(262,92,{shirt:'#d9527c',hair:'#4a2c1d',long:true,right:[36,-14]})
   +person(110,140,{shirt:'#2e8b72',right:[24,30]})+person(400,146,{shirt:'#f0a030',hair:'#15161c',left:[-26,28]})+box(50,205,390,16,'#a8794f',8)+box(80,221,10,60,'#7f5836')+box(400,221,10,60,'#7f5836')+`<path d="M196 170h70l6 34h-82Z" fill="#3b4662"/><path d="M200 174h62l5 26h-72Z" fill="#9cc7f7"/>`+box(180,202,102,5,'#7d8aa5')+box(320,194,40,9,'#fff')
 }
 const label={park:'رسم لحديقة',kitchen:'رسم لمطبخ',class:'رسم لصفّ',station:'رسم لمحطة',market:'رسم لسوق',office:'رسم لمكتب'}
 return name=>'<svg class="scene" viewBox="0 0 480 300" role="img" aria-label="'+label[name]+'">'+art[name]()+'</svg>'
})()
