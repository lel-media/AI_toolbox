(() => {
  const canvas=document.getElementById('accelerateur');
  const ctx=canvas.getContext('2d');
  const images={};
  const files={space:'cosmos.jpg',rock:'astre.png',earth:'orbite-fin.jpg',core:'coeur.jpg',logo:'lel/logo.svg',spoon:'lel/eau.jpeg',debate:'lel/edito.jpeg',city:'lel/tool.jpeg',sky:'lel/scope.png',santa:'lel/livre.png'};
  for(const name of ['municipales','jour','livrechimie','journee','test','pisa'])files[name]='lel/'+name+'.jpg';
  const ready=Promise.all(Object.entries(files).map(([name,file])=>{
    const image=new Image();images[name]=image;image.src='assets/'+file;return image.decode();
  }));
  const purple='#21043D',orange='#F55B01',gold='#ECB742',white='#FFF8F4',lemon='#ffdc86';
  const pi=Math.PI,tau=2*pi,sin=Math.sin,cos=Math.cos;
  const clamp=value=>Math.max(0,Math.min(1,value));
  const ease=value=>1-(1-clamp(value))**4;
  const smooth=value=>.5-.5*cos(pi*clamp(value));
  const camera=new THREE.PerspectiveCamera(54,16/9,1,20000);
  const world=new THREE.Scene();
  const anchor=new THREE.Group();world.add(anchor);
  const vector=new THREE.Vector3();
  const focal=540/Math.tan(camera.fov*pi/360);
  const random=()=>THREE.MathUtils.seededRandom();
  THREE.MathUtils.seededRandom(2027);
  const stars=Array.from({length:1120},()=>({angle:random()*tau,dist:140+random()**.65*2600,depth:random()*5500,size:random()*1.7+.24}));
  function lens(distance,roll=0,pan=0){
    camera.position.set(pan,0,distance);camera.lookAt(0,0,0);camera.rotateZ(roll);camera.updateMatrixWorld();
  }
  function axis(left,top,depth,pitch,yaw,roll){
    anchor.position.set(left,-top,depth);anchor.rotation.set(pitch,yaw,roll);anchor.updateMatrixWorld();
  }
  function project(left,top,depth){
    vector.set(left,-top,depth).applyMatrix4(anchor.matrixWorld).applyMatrix4(camera.matrixWorldInverse);
    const scale=focal/-vector.z;vector.applyMatrix4(camera.projectionMatrix);
    return {x:960*(1+vector.x),y:540*(1-vector.y),scale};
  }
  function group(left,top,rotation,scale,body,alpha=1){
    if(alpha<=0||scale<=0)return;
    ctx.save();ctx.translate(left,top);ctx.rotate(rotation);ctx.scale(scale,scale);ctx.globalAlpha*=clamp(alpha);body();ctx.restore();
  }
  function box(left,top,width,height,colour){ctx.fillStyle=colour;ctx.fillRect(left,top,width,height)}
  function dot(left,top,radius,colour){ctx.fillStyle=colour;ctx.beginPath();ctx.arc(left,top,radius,0,tau);ctx.fill()}
  function line(points,colour,width=1){
    ctx.strokeStyle=colour;ctx.lineWidth=width;ctx.beginPath();
    for(const point of points)ctx.lineTo(point.x,point.y);ctx.stroke();
  }
  function ramp(left,top,right,bottom,...colours){
    const grad=ctx.createLinearGradient(left,top,right,bottom);
    colours.forEach((value,index)=>grad.addColorStop(index/(colours.length-1),value));return grad;
  }
  function fire(top,height){return ramp(0,top,0,top+height,'#fff6c1','#ffdc80','#ffad36','#ff6b09')}
  function glow(left,top,radius,colour){
    const grad=ctx.createRadialGradient(left,top,0,left,top,radius);
    grad.addColorStop(0,colour);grad.addColorStop(1,colour.slice(0,7)+'00');box(left-radius,top-radius,radius*2,radius*2,grad);
  }
  function sun(left,top,radius){
    ctx.save();ctx.globalCompositeOperation='lighter';glow(left,top,radius*3,'#ec430059');glow(left,top,radius,'#ff7600da');
    group(left,top,0,1,()=>{ctx.scale(1,.018);glow(0,0,radius*5,'#ffb347bb')});
    dot(left,top,radius*.123,white);ctx.restore();
  }
  function text(value,left,baseline,size,colour=white,align='left',family='ImpactLEL',width=1800,outline=0){
    ctx.font=`${family==='ImpactLEL'?800:600} ${size}px ${family}`;ctx.textAlign=align;
    if(outline){ctx.strokeStyle=colour;ctx.lineWidth=outline;ctx.strokeText(value,left,baseline,width)}
    else{ctx.fillStyle=colour;ctx.fillText(value,left,baseline,width)}
  }
  function label(value,left,baseline,size=34,colour=white,align='left',spacing=2){
    ctx.letterSpacing=spacing+'px';text(value,left,baseline,size,colour,align,'Poppins');ctx.letterSpacing='0px';
  }
  function tag(value,left,top,time,colour=lemon){
    const enter=ease(time/.4);
    group(left-80*(1-enter),top,0,1,()=>{box(0,-29,72*enter,7,orange);label(value,98,-12,30,colour)},enter);
  }
  function punch(value,left,top,size,time,colour=white,width=1600,align='left'){
    const enter=ease(time/.49);
    group(left-(align==='left'?270:0)*(1-enter),top+44*(1-enter),-.08*(1-enter),1+.45*(1-enter),()=>{
      text(value,0,0,size,colour,align,'ImpactLEL',width);
    },enter);
  }
  function bg(time,tone=0){
    group(960,540,.026*sin(time*.8),1.12+.043*cos(time*.67),()=>ctx.drawImage(images.space,-960,-540));
    glow(1430+210*sin(time),560,1030,tone===1?'#e648046b':'#6927c845');
  }
  function flight(time,speed=1,opacity=1,roll=0){
    lens(focal,roll);axis(0,0,0,0,0,time*.13);
    ctx.save();ctx.globalAlpha*=opacity;
    for(const star of stars){
      const depth=focal-110-(star.depth+55000-time*780)%5500;
      const left=cos(star.angle)*star.dist,top=sin(star.angle)*star.dist;
      const head=project(left,top,depth);
      if(head.x<0||head.x>1920||head.y<0||head.y>1080)continue;
      const tail=project(left,top,depth-25*speed);
      line([tail,head],star.size>1.5?'#ffb957ac':'#f4dbff9a',Math.max(.7,head.scale*star.size));
    }
    ctx.restore();
  }
  function ring(radius,start,length,colour,width,elliptic=1){
    const points=[];
    for(let index=0;index<=125;index++){
      const angle=start+length*index/125;
      points.push(project(radius*cos(angle),radius*elliptic*sin(angle),0));
    }
    line(points,colour,width);return points[125];
  }
  function bolt(radius,angle,length,intensity=1){
    const first=angle-length;
    ring(radius,first,length,'#ff500022',31*intensity);
    ring(radius,first,length,'#ff7b0044',13*intensity);
    ring(radius,first,length,'#ffaf3a',5*intensity);
    const head=ring(radius,first,length,'#fff4c4',2*intensity);sun(head.x,head.y,38*intensity);
  }
  function calendar(time){
    const marks=[[6,1],[11,3],[17,5],[24,7],[31,9],[37,10],[49,12]];
    const [start,month]=marks.findLast(([mark])=>time>=mark);
    const prev=marks[marks.findIndex(([mark])=>mark===start)-1]?.[1]||1;
    const cursor=prev+(month-prev)*smooth((time-start)/.64);
    group(0,0,0,1,()=>{
      box(0,962,1920,118,ramp(0,962,0,1080,'#16032b00','#16032bbd','#10021d'));
      label('2026',132,1016,30,white);
      box(272,1003,1507,2,'#fff8f44d');
      box(272,1002,137*(cursor-1),4,orange);
      for(let index=0;index<12;index++)dot(272+137*index,1004,index+1===month?8:4,index<cursor?lemon:white);
      sun(272+137*(cursor-1),1004,35);
    },clamp((time-6)/.28)*clamp((55-time)/.32));
  }
  function opening(time){
    bg(time,1);flight(time*1.65,7,.88);
    const launch=ease(time/.92),switcher=smooth((time-3.37)/.48);
    for(let index=0;index<10;index++){
      const side=index%2?1:-1,depth=(index*.5+time*.89)%5,scale=.24+.075*depth**1.95;
      group(960+side*(480+370*scale),546+(index%4<2?-1:1)*scale*304,side*(-.15+.04*sin(index+time)),scale,()=>{
        box(-437,-248,874,496,gold);ctx.drawImage(images[covers[index%covers.length]],-432,-243,864,486);
      },.86*clamp(depth*2)*clamp((5-depth)*3));
    }
    box(0,0,1920,1080,ramp(0,0,1920,0,'#15022362','#170324ef','#170324f5','#170324ef','#15022362'));
    group(960,532,-.047,.72+.22*launch+.027*time+switcher*1.36,()=>{
      label('LES ÉLECTRONS LIBRES',0,-232,47,white,'center',7);
      punch('2026',0,197,573,time,fire(-237,475),1360,'center');
      label('LA RÉTROSPECTIVE',0,319,37,lemon,'center',9);
    },1-switcher);
    group(960,532,-.04,.92+.046*(time-3.5),()=>{
      label('ON VÉRIFIE LES CHIFFRES DES POLITIQUES',0,-241,40,lemon,'center',3);
      punch('ET LES NÔTRES',0,-12,235,time-3.52,white,1450,'center');
      punch('AUSSI.',0,283,390,time-3.71,fire(1,291),940,'center');
    },switcher);
  }
  function cover(name,time,offset,scale=1.09){
    box(0,0,1920,1080,purple);
    const enter=ease(time/.85);
    group(960+offset+100*(1-enter)-time*8,(name==='jour'?617:550)+12*sin(time*.8),-.018+.005*time,scale+.019*time+.13*(1-enter),()=>{ctx.drawImage(images[name],-960,-540,1920,1080);if(name==='jour'){ctx.drawImage(images[name],0,0,images[name].width,1,-960,-840,1920,300)}});
    box(0,0,1920,1080,ramp(0,0,1750,0,'#1a032fff','#1b032ffc','#1c0431ea','#21043d63','#21043d00','#21043d00'));
    flight(time,.66,.29);
  }
  function cities(time){
    cover('municipales',time,422);
    tag('27 JANVIER   /   DOSSIER',136,299,time);
    punch('MUNICIPALES',113,546,218,time-.13,white,919);
    punch('2026',108,778,311,time-.23,fire(551,231),833);
    group(0,0,0,1,()=>label('Transports, logement…',137,887,52,white,'left',0),ease((time-2.37)/.44));
  }
  function celeste(time){
    cover('jour',time,401,.96);
    box(1540,0,380,1080,ramp(1540,0,1920,0,'#21043d00','#21043d50','#21043df4'));
    tag('27 MAI   /   JOUR 1',140,277,time);
    punch('CÉLESTE',103,593,330,time-.11,fire(324,282),930);
    group(132,728,0,1,()=>{
      label('@monIAceleste',0,0,77,white,'left',0);
      box(1,31,619*ease((time-1.42)/.62),7,orange);
    },ease((time-.86)/.4));
    group(0,0,0,1,()=>label('Notre IA éditoriale sur X',135,850,46,white,'left',0),ease((time-2.25)/.54));
  }
  function chemistry(time){
    const turn=smooth((time-3.61)/.56);
    cover('livrechimie',time,427,1.04);
    tag('14 JUILLET   /   LE LIVRE',135,336,time);
    punch('NATURELLEMENT',112,538,172,time-.09,white,991);
    punch('CHIMIQUE',104,782,298,time-.2,fire(550,250),961);
    if(turn>0)group(1920*(1-turn),0,0,1,()=>{
      const age=time-3.6;
      cover('journee',age,137);
      box(0,0,15,1080,orange);
      tag('16 JUILLET   /   EXTRAIT',138,334,age);
      punch('UNE JOURNÉE',113,556,197,age-.1,white,862);
      punch('CHIMIQUE',105,777,270,age-.2,fire(554,233),884);
    });
  }
  function school(time){
    cover('test',time,515);
    box(0,0,1920,1080,ramp(0,0,1850,0,'#150329fa','#17022ce6','#150325c9','#13031a55'));
    tag('8 SEPTEMBRE   /   ÉDUCATION',139,183,time);
    punch('PISA 2025',115,387,223,time-.07,white,1049);
    label('France  ·  Écart en points depuis 2022',139,466,43,lemon,'left',0);
    const base=1307;
    box(base,514,2,357,'#fff8f4a8');
    ['Lecture','Maths','Sciences'].forEach((caption,index)=>{
      const value=[18,16,4][index],progress=smooth((time-.56-index*.24)/1.15),top=562+index*127;
      const width=value*42*progress;
      label(caption,137,top+22,49,white,'left',0);
      box(base-width,top-29,width,61,index===0?orange:'#a06add');
      if(progress>0)text('−'+Math.round(progress*value),base-width-27,top+27,83,white,'right');
    });
  }
  function corrections(time){
    bg(time);flight(time,.46,.54);
    group(960,540,-.02,1.04+.012*time,()=>ctx.drawImage(images.debate,-960,-540,1920,1080),.22);
    box(0,0,1920,1080,'#16012783');
    ctx.save();
    ctx.translate(960,540);
    const approach=.939+time*.019;
    ctx.scale(approach,approach);
    ctx.translate(-960,-540);
    tag('5 OCTOBRE   /   LE LENDEMAIN',137,184,time);
    punch('ON CORRIGE NOTRE COPIE',104,393,186,time-.09,white,1670);
    label('Aide à l’Ukraine',131,494,51,lemon,'left',0);
    for(const side of [-1,1]){
      const right=side>0,delay=right?2.45:1.04,progress=ease((time-delay)/.58);
      group(960+side*(461+470*(1-progress)),709,0,1,()=>{
        box(-355,-137,710,274,right?orange:purple);
        box(-355,-137,710,6,right?lemon:orange);
        label(right?'La déclaration':'Notre fiche',0,-47,42,white,'center',0);
        text(right?'AUJOURD’HUI':'CUMUL DEPUIS 2022',0,81,104,white,'center','ImpactLEL',617);
      },progress);
    }
    group(960,740,0,1,()=>label('≠',0,0,121,lemon,'center',0),ease((time-2.15)/.4));
    ctx.restore();
  }
  function research(time){
    box(0,460,1920,620,ramp(0,460,0,1080,'#0e021900','#0f001cb0','#130122f0'));
    tag('13 DÉCEMBRE   /   ÉLECTROSCOPE N° 51',136,682,time);
    punch('VACCIN EXPÉRIMENTAL',116,847,174,time-.26,white,1643);
    group(0,0,0,1,()=>label('Grippe aviaire H5N1   ·   Testé chez la souris',133,943,49,lemon,'left',0),ease((time-.6)/.41));
  }
  function plasma(time){
    box(0,0,1920,1080,ramp(0,0,1920,0,'#13001cf5','#1a032690','#14022700'));
    tag('ÉLECTROSCOPE N° 51   /   FUSION',134,262,time);
    punch('CADARACHE',116,470,202,time-.07,white,926);
    group(116,785,0,1,()=>{
      punch('39 MIN',0,0,385,time-1.81,fire(-275,293),1004);
    },ease((time-1.8)/.33));
    group(0,0,0,1,()=>label('Plasma de WEST   ·   CEA',134,897,49,white,'left',0),ease((time-.52)/.31));
  }
  const seatMesh=new THREE.BoxGeometry(69,68,64);
  function chamber(time){
    bg(time);flight(time+1,.4,.46);
    glow(1420,462,655,'#ec4d015b');
    lens(1420-145*ease(time/1.05)-time*7,.025*sin(time),-45*cos(.65*time));
    axis(530,215,0,.5+.51*(1-ease(time/.94)),.12*cos(.81*time),.14-.07*time/5);
    const blocks=[];
    for(let row=0;row<5;row++){
      const count=9+row*3;const radius=179+row*65;
      for(let index=0;index<count;index++){
        const angle=(index+.5)*pi/count,enter=ease((time-.23-.18*row-.065*index)/.62);
        if(!enter)continue;
        const left=radius*cos(angle),top=-radius*sin(angle),depth=row*16+226*(1-enter);
        const transform=new THREE.Matrix4().makeRotationZ(pi/2-angle);
        const vertices=seatMesh.attributes.position;
        const palette=index/count>.59?['#ff7506','#ae3108','#ffb838','#ffc657','#fff3bd','#ea4a01']:['#7c3bcc','#39185d','#9256cc','#ba89fd','#f9e4ff','#652bb2'];
        const faces=[];
        for(let face=0;face<6;face++){
          const poly=[0,1,3,2].map(corner=>{
            const point=new THREE.Vector3().fromBufferAttribute(vertices,face*4+corner).applyMatrix4(transform).multiplyScalar(.67*enter);
            return project(left+point.x,top+point.y,depth+point.z);
          });
          const [one,two,three]=poly;
          if((two.x-one.x)*(three.y-one.y)-(two.y-one.y)*(three.x-one.x)<=0)continue;
          faces.push({poly,colour:palette[face]});
        }
        blocks.push({scale:project(left,top,depth).scale,faces});
      }
    }
    blocks.sort((first,second)=>first.scale-second.scale);
    ctx.save();ctx.translate(1000,540);ctx.scale(.836,.836);ctx.translate(-970,-540);
    for(const block of blocks)for(const face of block.faces){
      ctx.beginPath();face.poly.forEach(point=>ctx.lineTo(point.x,point.y));ctx.closePath();ctx.fillStyle=face.colour;ctx.fill();ctx.strokeStyle='#ffeed6b3';ctx.lineWidth=1.6;ctx.stroke();
    }
    ctx.restore();
    box(0,0,1100,1080,ramp(0,0,1100,0,'#19062afa','#19062ab0','#19062a00'));
    tag('20 MARS   /   MUNICIPALES',134,335,time);
    punch('SECOND TOUR',115,548,212,time-.05,white,812);
    punch('QUI SIÈGE ?',115,773,264,time-.17,fire(556,221),820);
    group(0,0,0,1,()=>label('Simulateur de sièges',140,873,56,white,'left',0),ease((time-.48)/.54));
    group(0,0,0,1,()=>label('Exemple fictif',1425,888,31,lemon,'center',0),ease((time-1.25)/.56));
  }
  function check(time){
    bg(time,1);
    const enter=ease(time/.61),lock=smooth((time-1.63)/.52);
    group(960,540,0,1.14+.027*time,()=>ctx.drawImage(images.debate,-960,-540,1920,1080),.33);
    box(0,0,1920,1080,ramp(0,0,0,1080,'#21043d55','#140421d8','#21043d88'));
    lens(1240-150*enter,.06*cos(time));axis(0,0,0,.11,.5*(1-lock)*cos(time*3),0);
    for(let index=-91;index<=91;index++){
      const left=index*16,depth=145*cos(time*2+index*.034);
      const amplitude=52+293*Math.abs(sin(index*.17+time*4))*Math.abs(cos(index*.34-time*5));
      const radius=amplitude*(1-lock*.83)+188;
      for(const sign of [-1,1]){
        const end=project(left,sign*radius,depth);
        line([project(left,sign*175,depth),end],index%4===0?'#ffdc8573':'#fc67015e',6);
      }
    }
    group(960,535,0,1+.013*time,()=>{
      label('4 OCTOBRE   /   PREMIER DÉBAT',0,-244,36,lemon,'center',7);
      punch('ÉLECTROCHECK',0,96,284,time,white,1650,'center');
      const width=1520*ease((time-.44)/.6);
      box(-760,159,width,11,orange);
      if(width>0&&width<1519)sun(-760+width,165,67);
      group(0,0,0,1,()=>{label('31 fiches   ·   Délai moyen de publication : 59 s',0,286,51,white,'center',0)},lock);
    });
  }
  function water(time){
    const enter=ease(time/.72),reveal=ease((time-1.74)/.45);
    box(0,0,1920,1080,purple);group(1460+820*(1-enter),483,-.012+.004*time,1.24+.032*time,()=>ctx.drawImage(images.spoon,-514,-453,1920,1080));
    box(0,0,1920,1080,ramp(0,0,1920,0,purple,purple,purple,'#21043d00','#21043d00'));
    tag('DONNÉES   /   10 DÉCEMBRE',133,278,time);
    if(time<1.74)group(0,0,0,1,()=>{
      punch('EAU & IA',110,589,328,time-.1,white,1000);
      punch('PAR REQUÊTE ?',123,770,165,time-.28,lemon,950);
    },1-smooth((time-1.57)/.17));
    group(0,0,0,1,()=>{
      punch('0,002 mL',111,587,287,time-1.74,fire(382,217),970);
      label('Refroidissement direct',142,714,53,white,'left',0);
      label('Requête standard · OpenAI',145,795,39,lemon,'left',0);
    },reveal);
    flight(time+3,.7,.35);
  }
  function neptune(time){
    const enter=ease(time/1.53);
    bg(time);box(0,0,1920,1080,'#07041988');flight(time,1+24*(1-enter),.87);
    lens(1350-120*time/5,-.05);axis(485,-21,0,1.21,.1,.25);
    for(const radius of [735,842,1018,1313])ring(radius,0,tau,'#c79ce16a',1.7);
    const centre=project(0,0,0),radius=464+480*(1-enter)-time*17;
    glow(centre.x,centre.y,radius*1.52,'#f78336ab');
    group(centre.x,centre.y,.05*time-.28,1,()=>ctx.drawImage(images.rock,-radius,-radius,2*radius,2*radius));
    sun(centre.x-radius*.76,centre.y-radius*.64,90+38*sin(time*2.01));
    box(0,0,1270,1080,ramp(0,0,1270,0,'#0d041f','#0d041fa2','#0d041f00'));
    tag('ÉLECTROSCOPE  N° 51',139,291,time);
    punch('AU-DELÀ DE',121,488,194,time-.19,white,894);
    punch('NEPTUNE',106,739,330,time-.36,fire(494,244),1020);
    group(0,0,0,1,()=>label('Une probable planète naine',141,862,52,white,'left',0),ease((time-1.38)/.51));
  }
  function story(time){
    const zoom=smooth((time-2.15)/.54);
    const size=.96+.14*ease(time/.78)+zoom*1.36+.02*time;
    box(0,0,1920,1080,purple);
    group(948+83*zoom,550+42*zoom,-.025+.006*time,size+.1,()=>ctx.drawImage(images.santa,-960+479*zoom,-540-90*zoom,1920,1080));
    box(0,0,1920,1080,ramp(0,0,0,1080,'#25042e11','#21043d09','#170223ce'));
    if(zoom<1)group(1165+1160*(1-ease(time/.52)),770+400*zoom,-.064,1,()=>{
      box(-451,-202,1101,342,purple);box(-451,-202,15,342,orange);
      label('LE CONTE DU 20 DÉCEMBRE',-390,-128,30,lemon);
      text('LE SALARIÉ,',-395,-20,124,white);
      text('PÈRE NOËL MALGRÉ LUI',-400,92,122,white,'left','ImpactLEL',995);
    });
    if(zoom>0)group(0,0,0,1,()=>{
      box(0,0,945,1080,ramp(0,0,945,0,'#170423d2','#17042300'));
      punch('SA FICHE',103,655,218,time-2.41,white,722);
      punch('DE PAIE !',96,880,258,time-2.56,fire(682,200),720);
    },zoom);
  }
  const covers=['municipales','city','jour','livrechimie','journee','test','debate','spoon','sky','santa'];
  function tunnel(elapsed){
    const time=elapsed*5/6;
    bg(time,1);
    flight(time*1.88,12+time*1.8,.92,-.27*sin(time*1.4));
    const distance=time*1290+78*time*time;
    camera.position.set(0,0,1020-distance);camera.rotation.set(0,0,.16*sin(time*1.4));camera.updateMatrixWorld();
    axis(0,0,0,0,0,0);
    for(let index=12;index>=0;index--){
      const side=index%2?1:-1;
      const centre=project(side*880,245*sin(1.7*index),-470*index);
      if(centre.scale<=0||centre.scale>2.65)continue;
      const image=images[covers[index%covers.length]];
      group(centre.x,centre.y,side*.18+.13*sin(time*1.4),centre.scale,()=>{
        ctx.transform(.92,-side*.08,0,1,0,0);
        box(-535,-302,1070,605,lemon);ctx.drawImage(image,-529,-296,1058,595);
      },Math.min(1,centre.scale*2.1)*clamp((4.28-time)/.79)*.63);
    }
    box(0,0,1920,1080,ramp(0,0,1920,0,'#21043d16','#170425e8','#150221fc','#170425e8','#21043d16'));
    const leave=smooth((time-4.77)/.23);
    group(960,540,0,.93+.021*time+leave*.34,()=>{
      label('SUR X    /    @monIAceleste',0,-378,47,lemon,'center',3);
      group(0,-98,0,.76+.24*ease((time-.06)/.34),()=>{
        text('CÉLESTE',0,0,269,white,'center');
      },ease((time-.06)/.27));
      group(0,66,0,.85+.15*ease((time-.3)/.32),()=>{
        text('MISTRAL 5 FLASH',0,0,178,fire(-129,139),'center');
      },ease((time-.3)/.26));
      const progress=ease((time-.54)/.62);
      box(-510,134,277*progress,4,orange);
      box(510-277*progress,134,277*progress,4,orange);
      group(0,0,0,1,()=>label('Preview · NemoChonk',0,150,35,lemon,'center',1),progress);
      group(0,0,0,1,()=>{
        label('N° 1 des modèles à poids ouverts',0,239,54,white,'center',0);
        label('développés hors de Chine',0,303,54,white,'center',0);
        label('Artificial Analysis   ·   17 décembre 2026',0,389,36,lemon,'center',1);
      },ease((time-.78)/.38));
    },1-leave);
  }
  function thanks(time){
    if(time>=1.55)return;
    group(960,748,0,.9+time*.12,()=>{
      ctx.shadowColor='#21043d';ctx.shadowBlur=35;
      punch('MERCI !',0,94,260,time-.07,white,1200,'center');
    },1-smooth((time-1.15)/.4));
  }
  function finale(time){
    bg(time);
    const rise=ease(time/1.28);
    group(960,540+312*rise-9*time,-.07+.018*time,1.05+.037*time,()=>ctx.drawImage(images.earth,-960,-540,1920,1080),.96);
    box(0,0,1920,1080,ramp(0,0,0,1080,purple,purple,'#1c0539e9','#1b06389c','#0c0119b7'));
    flight(time*1.35,2.4,.85);
    lens(1470-100*rise,-.03);axis(0,0,0,1.33,.25,.16);
    for(let index=0;index<4;index++)ring(1010+26*index,0,tau,'#fab4424f',1.35);
    bolt(1040,time*1.08+1,1.55,1.25);
    bolt(1072,time*1.08+1+pi,1.24,.63);
    group(960,540,0,.89+.054*rise+.0158*time,()=>{
      group(0,-328,0,1,()=>ctx.drawImage(images.logo,-159,-70,318,139),ease(time/.48));
      group(0,0,0,1,()=>label('BONNE ANNÉE',0,-131,74,white,'center',11),ease((time-.35)/.48));
      for(let index=0;index<4;index++){
        const enter=ease((time-.61-index*.11)/.48);
        group(-422+index*275,231+162*(1-enter),-.13*(1-enter),1.71-.71*enter,()=>{
          ctx.shadowColor='#1c022ccc';ctx.shadowBlur=23;ctx.shadowOffsetY=12;
          text('2027'[index],0,0,466,fire(-337,364),'center');
        },enter);
      }
      group(0,0,0,1,()=>{ctx.shadowColor='#10021a';ctx.shadowBlur=20;label('lel.media',0,407,74,white,'center',1)},ease((time-1.38)/.58));
    });
    sun(941,814-20*rise,47+11*sin(time*2));
  }
  const frames=[[0,opening],[6,cities],[11,chamber],[17,celeste],[24,chemistry],[31,school],[37,check],[43,corrections],[49,water],[55,research],[60,neptune],[64,plasma],[69,tunnel],[75,story],[80,thanks],[85,finale]];
  const clock={seconds:0};
  function paint(){
    const now=clock.seconds;
    ctx.resetTransform();ctx.clearRect(0,0,1920,1080);ctx.lineJoin='round';ctx.lineCap='round';
    const [start,scene]=frames.findLast(([mark])=>now>=mark);
    if(scene)scene(now-start);
    if(now>=6&&now<55)calendar(now);
    for(const [mark] of frames.slice(1)){
      const age=now-mark;
      if(age<-.23||age>.24)continue;
      const progress=smooth((age+.23)/.47);
      if([6,17,31,43,75].includes(mark)){
        group(-1200+4300*progress,540,.28,1,()=>{
          box(-380,-920,630,1840,orange);box(274,-920,69,1840,lemon);box(-446,-920,28,1840,white);
        });
      }else{
        group(0,0,0,1,()=>{glow(950,520,1410,'#ffa326b7');sun(-110+2140*progress,557,346)},sin(pi*progress));
      }
    }
  }
  window.__hf=window.__hf||{};window.__hf.buildReady=window.__hf.buildReady||{};
  window.__timelines=window.__timelines||{};
  const timeline=gsap.timeline({paused:true}).to(clock,{seconds:90,duration:90,ease:'none'});
  window.__timelines.main=timeline;
  window.__hf.buildReady.elan=Promise.all([ready,document.fonts.load('800 300px ImpactLEL'),document.fonts.load('600 60px Poppins')]).then(()=>{
    timeline.eventCallback('onUpdate',paint);paint();
  });
})();
