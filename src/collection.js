(() => {
  const NS = window.SugarSnap;
  const { BUILTIN_STICKERS, STICKER_CATEGORIES, loadStickerImage } = NS.stickers;
  STICKER_CATEGORIES.splice(2, 0, { id: 'strip', label: 'Photo Strips' });

  function register(id, name, src) {
    BUILTIN_STICKERS.push({ id: 'strip-' + id, name, src, category: 'strip' });
  }

  // Individual silhouettes in the supplied blank strips, in sheet coordinates.
  const cutouts = {
    film: [
      ['bloom','Frost flower',34,5,206,198,'M38 103Q41 91 80 75Q49 -22 151 21Q241 -5 211 50L226 55L216 68Q264 156 186 143Q186 187 137 195L117 180L111 143Q65 162 38 103Z'],
      ['indigo','Indigo lily',462,0,121,105,'M465 10L517 0H581L574 53L577 78L543 79L534 99L505 101L491 79L476 77Z'],
      ['ribbon','Midnight ribbon',527,67,145,139,'M535 108L561 102L594 99L626 73L655 68L668 118L644 129L652 176L645 201L577 186L565 158L536 153Z'],
      ['butterfly','Blue butterfly',487,238,174,196,'M489 346L501 342Q489 215 565 272Q675 200 653 290L643 328L661 339L647 355Q674 452 578 425L576 433L539 411L524 396Q486 380 489 346Z'],
      ['bouquet','Wrapped bouquet',48,536,149,203,'M50 598L63 555L87 546L127 545L139 537L153 569L147 573L166 660L177 691L196 728L178 718L160 737L151 698L85 648L85 603Z'],
      ['bow','Satin bow',500,545,236,237,'M505 604Q561 602 591 629L605 624Q631 563 661 548L702 620L665 638L736 677L706 691L714 729Q630 682 610 638Q600 727 573 781L556 746L518 755L567 665L516 686Q501 646 505 604Z'],
      ['dolphin','Dolphin',20,832,245,259,'M24 1044Q32 1016 78 1014Q72 913 128 865Q64 831 166 845Q243 831 249 876Q286 899 240 906L205 916Q193 995 160 977L167 947Q123 972 109 1027Q144 1082 107 1089L78 1061L56 1051L26 1056Z'],
      ['ball','Blue pool ball',77,1138,152,152,'M227 1214a74 74 0 1 1 -148 0a74 74 0 1 1 148 0'],
      ['disco','Disco ball',468,1050,232,223,'M483 1156Q505 1028 650 1062L665 1051L700 1081L685 1104Q724 1208 647 1249L651 1273L626 1262Q499 1289 485 1171L468 1177L475 1166L468 1155Z'],
    ],
    denim: [
      ['ruby','Ruby heart',256,24,47,47,'M258 36Q263 27 276 31Q296 14 300 41Q299 56 283 69Q257 59 258 36Z'],
      ['gem','Aquamarine',165,304,52,46,'M167 328L180 309L197 306L212 316L215 332L206 344L186 347L173 341Z'],
      ['pinkgem','Rose crystal',313,300,56,55,'M315 324L347 301L368 332L335 354Z'],
    ],
    sea: [
      ['starfish','Blue starfish',394,137,70,70,'M397 172L417 161L420 138L435 154L462 149L450 171L460 194L436 188L420 206L417 181Z'],
      ['jelly','Jellyfish',209,369,58,94,'M209 398L213 376L233 370L244 387L242 397L262 423L267 462L212 443Z'],
      ['shell','Scallop shell',262,415,45,44,'M263 451L271 425L283 417L301 421L305 453L282 457Z'],
      ['octopus','Octopus',398,405,71,70,'M400 434L411 422L429 420L443 406L457 417L462 436L467 453L452 464L429 464L419 473L400 452Z'],
      ['turtle','Sea turtle',376,698,84,86,'M380 751L389 743L395 742L403 732L395 727L410 719L429 716Q435 694 452 702L457 715L444 730Q467 762 442 776L439 759L417 782L401 776L403 762L394 754Q376 762 380 751Z'],
      ['wave','Breaking wave',324,1011,145,124,'M326 1127L334 1103L382 1091L403 1074L426 1064L417 1055Q394 1064 406 1036Q383 1005 432 1018L461 1037L469 1069V1128L402 1133Z'],
      ['spiral','Spiral shell',207,1058,68,73,'M209 1105L210 1081L222 1061L241 1071L261 1082L274 1095L269 1118L246 1128L221 1122Z'],
    ],
  };
  const loadSheets = NS.loadStickerSheets;
  NS.loadStickerSheets = async () => {
    await loadSheets();
    for (const [sheet, parts] of Object.entries(cutouts)) {
      const image = await loadStickerImage(NS.stripArt[sheet]);
      for (const [id, name, x, y, w, h, path] of parts) {
        const canvas = document.createElement('canvas');
        canvas.width = w;
        canvas.height = h;
        const c = canvas.getContext('2d');
        c.translate(-x, -y);
        c.clip(new Path2D(path), 'evenodd');
        c.drawImage(image, 0, 0);
        register(id, name, canvas.toDataURL());
      }
    }
  };

  function svg(id, name, w, h, art) {
    const source = '<svg xmlns="http://www.w3.org/2000/svg" width="' + w * 3 + '" height="' + h * 3 +
      '" viewBox="0 0 ' + w + ' ' + h + '">' + art + '</svg>';
    register(id, name, 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(source));
  }

  function star(id, name, n, radius, color) {
    const points = Array.from({length:n*2}, (_,i) => {
      const a = i*Math.PI/n, r = i%2 ? radius : 48;
      return [50+Math.sin(a)*r, 50-Math.cos(a)*r].join(',');
    });
    svg(id,name,100,100,'<polygon points="'+points.join(' ')+'" fill="'+color+'" stroke="#fff" stroke-width="2"/>');
  }
  star('sun','Orange flash',8,11,'#ff9910');
  star('burst','Lemon burst',9,22,'#ffda16');
  star('blue','Cobalt flash',10,21,'#2162ca');
  star('gold','Golden star',5,20,'#ffcd13');
  star('navy','Navy starburst',12,24,'#101a45');
  svg('shine','Lemon sparkle',80,80,'<path d="M3 40Q36 37 40 3Q44 37 77 40Q44 43 40 77Q36 43 3 40Z" fill="#ffdf35" stroke="white" stroke-width="3" stroke-linejoin="round"/>');
  svg('heart','Heart outline',108,112,'<path id="outline" d="M45 103C-35 8 44-22 54 42C97-25 140 54 45 103Z" stroke="white" stroke-width="15" stroke-linejoin="round" fill="none"/><path d="M45 103C-35 8 44-22 54 42C97-25 140 54 45 103Z" stroke="#ff9ecf" stroke-width="8" stroke-linejoin="round" fill="none"/>');
  svg('greenclip','Green paperclip',48,110,'<path d="M9 34V87C9 110 42 110 42 87V22C42 0 16 0 16 22V80C16 94 33 94 33 80V32" stroke="#17820f" stroke-width="4" fill="none" stroke-linecap="round"/>');
  svg('cloud','Crayon cloud',160,100,'<path d="M38 83C-20 77-2 12 39 23Q89-24 106 24C173-5 181 85 120 82Q67 112 38 83" fill="#76d6f1"/>'+
    Array.from({length:33},(_,i)=>'<ellipse cx="'+(19+i*3.8)+'" cy="'+(49+8*Math.sin(i))+'" rx="12" ry="'+(22+10*Math.cos(i/3))+'" transform="rotate(23 '+(19+i*3.8)+' 50)" stroke="#24afe0" stroke-width="2" fill="none"/>').join(''));
  svg('fish','Goldfish',130,80,'<defs><radialGradient id="g"><stop stop-color="#ffcf32"/><stop offset="1" stop-color="#f34900"/></radialGradient></defs><path fill="url(#g)" d="M46 33Q20 4 1 10L19 39 1 69Q23 70 46 46Q73 77 115 53Q140 36 100 22L72 2 69 17Q59 15 46 33Z"/><circle cx="105" cy="33" r="6" fill="#23151c" stroke="white"/><path d="M90 42L55 75 68 45" fill="#ff8d0e"/>');
  svg('phone','Cherry telephone',90,245,'<path d="M60 4Q30 20 61 31T60 59T60 87V119" stroke="#b20e14" stroke-width="4" fill="none"/><path d="M19 103Q77 66 79 120V214Q70 253 9 232L14 198 53 202V131L18 142Z" fill="#c91417" stroke="#8b0713" stroke-width="4"/><path d="M24 104L55 99Q70 99 70 123V202" stroke="#f9645a" fill="none" stroke-width="5"/><g fill="#a10610" stroke="#e13e34" stroke-width="4"><ellipse cx="22" cy="123" rx="18" ry="24"/><ellipse cx="21" cy="217" rx="18" ry="24"/></g>');
  svg('sign','Which way?',240,240,'<path d="M120 240V48" stroke="#bababa" stroke-width="16"/><g fill="#416e43" stroke="#fff" stroke-width="3"><path d="M3 27L40 3 232 29V76L37 56Z"/><path d="M20 89L197 71 237 95 201 122 20 138Z"/></g><g fill="white" font-family="Arial" font-size="32" font-weight="bold"><text transform="translate(55 40) rotate(7)">WRONG</text><text transform="translate(60 122) rotate(-5)">RIGHT</text></g>');
  svg('paperheart','Paper heart',100,90,'<path d="M49 86L6 44Q-6 1 27 5L51 17Q88-13 96 23L85 54Z" fill="#ffed5b" stroke="#fff" stroke-width="6"/>');
  svg('pinkflower','Paper flower',100,100,'<path d="M50 36C28-13 110-7 77 40C135 60 76 111 61 65C63 118-15 95 20 59C-29 43 22 1 50 36Z" fill="#cd37a3"/><circle cx="50" cy="50" r="10" fill="#fff1b2"/>');
  svg('clip','Crossed clips',120,96,'<g fill="none" stroke-width="4"><path stroke="#df344c" d="M40 24V75C40 100 18 99 18 77V16C18-2 46-2 46 18V68"/><path stroke="#125baf" d="M90 26L23 49C2 56 5 76 27 68L106 44C126 38 119 14 99 20L34 40"/></g>');
  svg('clamp','Pink clip',100,120,'<defs><linearGradient id="p" x2="0" y2="1"><stop stop-color="#ffdfeb"/><stop offset=".6" stop-color="#d797ad"/><stop offset="1" stop-color="#935f7b"/></linearGradient></defs><path fill-rule="evenodd" fill="url(#p)" d="M16 92H84L70 45A28 28 0 1 0 30 45ZM40 28a10 10 0 1 0 20 0a10 10 0 1 0-20 0"/><rect y="86" width="100" height="30" rx="7" fill="url(#p)"/>');

  for (const [id,name,skin,pulp,seed] of [['kiwi','Kiwi','#876b35','#85bf19','#262110'],['lemon','Lemon','#f3ce12','#ffde42','#fffbd5']]) {
    svg(id,name,100,100,'<circle cx="50" cy="50" r="49" fill="'+skin+'"/><circle cx="50" cy="50" r="45" fill="'+pulp+'" stroke="#fff8bb" stroke-width="3"/>'+
      Array.from({length:24},(_,i)=>'<g transform="rotate('+15*i+' 50 50)"><path d="M50 8V40" stroke="#fff9ad" opacity=".75"/><ellipse cx="50" cy="25" rx="1.5" ry="3" fill="'+seed+'"/></g>').join('')+'<ellipse cx="50" cy="50" rx="16" ry="12" fill="#fff7c9"/>');
  }
  svg('fruit','Starfruit',100,100,'<defs><radialGradient id="y"><stop stop-color="#fffcd0"/><stop offset="1" stop-color="#e0c71b"/></radialGradient></defs><path d="M50 1Q61 31 96 32Q71 59 80 90Q52 73 18 90Q26 56 4 32Q37 28 50 1Z" fill="url(#y)" stroke="#c7b32b"/><path d="M50 6L55 50 92 35 54 55 76 85 50 58 22 85 45 55 9 34 46 49Z" fill="#fff6ab"/>');
  svg('price','Market special',120,68,'<rect x="2" y="2" width="116" height="64" rx="6" fill="#e7a537" stroke="#653715" stroke-dasharray="4 3"/><g font-family="monospace" font-weight="bold" text-anchor="middle" fill="#592607"><text x="60" y="25" font-size="20">SPECIAL</text><text x="60" y="54" font-size="30">$2.00</text></g>');
  svg('produce','Produce label',100,110,'<ellipse cx="50" cy="55" rx="49" ry="54" fill="#106b3b"/><rect x="5" y="31" width="90" height="45" rx="21" fill="#bd1a18" stroke="#ffcd56" stroke-width="3"/><g fill="white" text-anchor="middle"><text x="50" y="58" font-size="21" font-style="italic">sansnap</text><text x="50" y="94">#4011</text></g>');
  svg('vine','Pixel vine',90,320,'<g fill="none" stroke="#202051" stroke-width="9"><path d="M60 0V70H45V150H62V225H46V320M45 104H17M62 195H80M46 269H20"/></g>'+
    [0,1,2,3,4,5].map(i=>'<g transform="translate('+(i%2?52:0)+' '+(i*51)+')"><path d="M0 10H9V2H34V34H8V26H0Z" fill="#008c18"/><path d="M8 13H18V6H28V24H8Z" fill="#78ff18"/></g>').join(''));
  svg('lives','Extra lives',190,48,[0,1,2].map(i=>'<g transform="translate('+i*66+' 1)"><path d="M3 9H11V3H22V9H34V3H47V9H54V23H47V29H40V36H33V43H23V36H16V29H10V23H3Z" fill="red" stroke="black" stroke-width="5"/><rect x="12" y="10" width="8" height="6" fill="white"/></g>').join(''));
  svg('cursor','Pixel cursor',85,90,'<path d="M8 7L37 83 49 59 70 79 80 68 59 48 81 37Z" stroke="#111" stroke-width="5" fill="white"/>');
  for (const [id,word] of [['bro','bro'],['what','?!?!']]) {
    svg(id,'Chat '+word,110,55,'<path d="M4 11H12V4H99V11H106V33H99V40H31L18 51V40H11V33H4Z" stroke="#111" stroke-width="3" fill="#fff"/><text x="55" y="31" text-anchor="middle" font-size="27" font-family="monospace">'+word+'</text>');
  }
  for (const [id,hair,shirt] of [['player1','#ffd934','#fa3b65'],['player2','#28b43b','#5956f2']]) {
    svg(id,'Pixel '+id,60,90,'<g stroke="#170f38" stroke-width="4"><path d="M9 53H50V84H35V71H25V84H9Z" fill="#5d48e0"/><path d="M5 58V39H14V34H47V39H55V58Z" fill="'+shirt+'"/><rect x="13" y="10" width="34" height="26" fill="#ffceac"/><path d="M6 27V10H13V3H46V10H54V27H46V19H34V13H28V18H14V27Z" fill="'+hair+'"/><path d="M22 22V28M38 22V28"/></g>');
  }
  svg('cross','Gingham tape',110,90,'<defs><pattern id="g" width="9" height="9" patternUnits="userSpaceOnUse"><rect width="9" height="9" fill="#ff9ac8"/><path d="M0 2H9M2 0V9" stroke="#fff6" stroke-width="4"/></pattern></defs><path d="M1 46L109 36M18 87L85 4" stroke="url(#g)" stroke-width="14"/>');
  svg('patch','Pink patch',110,100,'<path d="M52 95Q-29 38 21 12Q39 5 54 22Q85-12 103 22Q120 46 52 95Z" fill="#ffacd6" stroke="#fff" stroke-width="6"/>');

  // Design in strip coordinates, then scale both photo openings and layers for export.
  const prints = {};
  function strip(id, name, w, h, openings, details, layers, paper, caption) {
    const slots = openings.map(([x,y,width,height,angle=0]) => ({x:x*2,y:y*2,w:width*2,h:height*2,angle}));
    prints[id] = {
      name, width:w*2, height:h*2, layoutId:'strip'+slots.length, slots, radius:0,
      fields:details,
      stickers:layers.map(([key,x,y,size,rotation=0])=>['strip-'+key,x*2,y*2,size*2,rotation]),
      paint(ctx) {
        ctx.save();
        ctx.scale(2,2);
        paper(ctx);
        ctx.restore();
      },
      caption(ctx,values,lettering) {
        if (!caption) return;
        ctx.save();
        ctx.scale(2,2);
        caption(ctx,values,(value,x,y,max,font,color)=>lettering(ctx,value,x,y,max,font,color));
        ctx.restore();
      }
    };
  }

  function rect(c,color,x,y,w,h) {
    c.fillStyle=color;
    c.fillRect(x,y,w,h);
  }
  function gradient(c,h,...colors) {
    const g=c.createLinearGradient(0,0,0,h);
    colors.forEach((color,i)=>g.addColorStop(i/(colors.length-1),color));
    return g;
  }
  function mount(c,[x,y,w,h,angle=0],color,pad) {
    c.save();
    c.translate(x+w/2,y+h/2);
    c.rotate(angle*Math.PI/180);
    rect(c,color,-w/2-pad,-h/2-pad,w+pad*2,h+pad*2);
    c.restore();
  }
  function checks(c,w,h,step,color) {
    rect(c,'#fffdf9',0,0,w,h);
    for(let x=0;x<w;x+=step*2) rect(c,color,x,0,step,h);
    for(let y=0;y<h;y+=step*2) rect(c,color,0,y,w,step);
  }
  function notebook(c) {
    rect(c,'#f9f9fe',0,0,368,1104);
    for(let i=25;i<1104;i+=35) rect(c,'#b1c6dd',0,i,368,2);
    rect(c,'#eda3b4',86,0,2,1104);
    rect(c,'#eda3b4',91,0,1,1104);
  }
  function landscape(c) {
    rect(c,gradient(c,1104,'#407cce','#d4eeff','#8eb3ed'),0,0,368,1104);
    for(let i=0;i<25;i++) {
      c.fillStyle='#ffffff66';
      c.beginPath();
      c.ellipse(180+185*Math.sin(i*11),32+i*26,85,25,.1,0,Math.PI*2);
      c.fill();
    }
    c.fillStyle=gradient(c,1104,'#16310b','#31600c','#a3bc61');
    c.beginPath();
    c.moveTo(0,634);c.lineTo(368,719);c.lineTo(368,1104);c.lineTo(0,1104);c.fill();
  }
  const four = [44,278,512,746].map(y=>[44,y,280,172]);
  strip('kid','Cool Kidz',368,1104,four,[['title','Title','COOL'],['line','Second line','KIDZ']],[
    ['sun',80,43,111],['cloud',100,205,172,-8],['gold',294,274,134,14],
    ['sun',45,454,163,12],['cloud',285,672,163,-20],['gold',63,724,116,-15],['sun',328,837,78],
  ],c=>{
    notebook(c);
    for(const [x,y] of [[304,45],[68,923]]) {
      c.strokeStyle='#d14ca4a1';c.lineWidth=3;
      for(let i=0;i<18;i++) {
        c.beginPath();c.ellipse(x,y,107,41,i*.19,0,Math.PI*2);c.stroke();
      }
    }
    four.forEach((slot,i)=>mount(c,slot,['#447eed','#f32616','#da62a5','#e6a722'][i],8));
  },(c,v,t)=>{
    c.translate(237,978);c.rotate(.13);
    for(const [s,y] of [[v.title,-40],[v.line,40]]) {
      c.font='900 75px Fredoka, sans-serif';c.textBaseline='middle';c.textAlign='center';
      c.lineWidth=8;c.strokeStyle='#fff';c.strokeText(s,0,y,240);
      t(s,0,y,240,c.font,'#3873df');
    }
  });

  function badge(c,t,name,x,y,w) {
    rect(c,'#c5141c',x,y,w,78);
    rect(c,'white',x+6,y+24,w-12,47);
    t('HELLO, I AM',x+w/2,y+13,w-16,'bold 14px Arial','white');
    t(name,x+w/2,y+48,w-20,'bold 26px Quicksand, sans-serif','#168141');
  }
  strip('call','Sky Hotline',368,1104,four,[['title','Name','sansnap'],['tag','Badge','COOL']],[
    ['fish',39,209,86,55],['fish',131,220,95],['fish',57,289,95,10],
    ['blue',303,480,205],['phone',307,242,124,-3],['burst',52,714,205,-15],
    ['fish',315,894,100,67],['sign',136,981,247],
  ],c=>{
    landscape(c);four.forEach(slot=>mount(c,slot,'white',8));
  },(c,v,t)=>{
    c.fillStyle='#ffd417';c.beginPath();c.ellipse(275,53,82,41,.15,0,Math.PI*2);c.fill();
    t(v.tag,275,54,130,'900 42px Fredoka, sans-serif','#163fa3');
    badge(c,t,v.title,209,1011,150);
  });

  const school=[[35,43,279,172,-5],[60,286,279,172,4],[48,504,279,172,-8],[44,732,280,173]];
  strip('school','High School',368,1104,school,[['title','Title','Highschool'],['line','Second line','Sweethearts']],[
    ['paperheart',63,50,94,-9],['pinkflower',315,189,109,17],['clip',110,298,109],
    ['clamp',303,434,111,9],['patch',66,670,96,17],['greenclip',308,747,50,-34],
  ],c=>{
    notebook(c);
    c.save();c.translate(-66,0);c.rotate(-.15);
    rect(c,gradient(c,1104,'#121627','#284365','#11121e'),0,0,333,1200);
    for(let y=12;y<1200;y+=32) {
      c.beginPath();c.arc(351,y,10,0,7);c.fillStyle='#121a30';c.fill();
    }
    c.restore();
    school.forEach(slot=>mount(c,slot,'#fff',8));
    c.fillStyle='#455aa6';c.fill(new Path2D('M0 1104V919L92 976 70 891 155 974 222 891 220 991 341 933 302 1028 368 1051 267 1104Z'));
  },(c,v,t)=>{
    c.shadowColor='white';c.shadowBlur=4;
    t(v.title,157,1001,273,'bold 44px Quicksand, sans-serif','#ffbd16');
    t(v.line,200,1051,315,'bold 42px Quicksand, sans-serif','#ff5046');
  });

  const market=[57,297,537,777].map(y=>[54,y,260,167]);
  strip('market','Fruit Market',368,1104,market,[['title','Name','Name']],[
    ['price',70,56,108,-15],['fruit',316,253,115,17],['kiwi',50,499,110],
    ['produce',305,735,110,-12],['lemon',49,953,112],['fruit',302,1031,132,22],
  ],c=>{
    checks(c,368,1104,21,'#d00f1f88');
    market.forEach(([x,y,w,h],i)=>{
      const color=['#04b943','#2951ce','#ffd418','#e60714'][i];
      c.strokeStyle=color;c.lineWidth=10;
      c.beginPath();c.roundRect(x-23,y-21,w+46,h+42,18);c.stroke();
      c.strokeStyle='#ffffff88';c.lineWidth=2;c.stroke();
      c.strokeStyle=color;c.lineWidth=5;
      c.strokeRect(x-7,y-7,w+14,h+14);
      c.setLineDash([5,6]);c.lineWidth=11;
      c.strokeRect(x-14,y-14,w+28,h+28);c.setLineDash([]);
      for (const dx of [-34,w+34]) rect(c,color,x+dx-3,y+38,6,91);
    });
  },(c,v,t)=>badge(c,t,v.title,84,986,200));

  const pixel=[76,296,516,736].map(y=>[37,y,294,134]);
  strip('desktop','Pixel Diary',368,1104,pixel,[['title','Window title','System message'],['line','Button','Start']],[
    ['vine',309,169,103],['player1',65,205,65],['bro',59,415,107],['what',58,470,104],
    ['lives',257,692,189],['vine',62,955,88,180],['player2',302,833,63],['cursor',294,1015,82],
  ],c=>{
    landscape(c);
    for(let x=0;x<368;x+=5) rect(c,'#13256d26',x,0,2,1104);
    pixel.forEach(([,y])=>{
      rect(c,'#111',26,y-43,317,194);rect(c,'white',26,y-43,315,192);
      rect(c,'#bebebe',29,y-40,310,187);rect(c,'#070699',31,y-38,305,29);
      rect(c,'#ddd',307,y-35,24,23);
    });
    rect(c,'black',58,948,252,70);rect(c,'white',63,953,242,59);rect(c,'#bbb',68,958,236,54);
  },(c,v,t)=>{
    for(const [,y] of pixel) {
      c.textAlign='left';c.textBaseline='middle';c.fillStyle='white';c.font='bold 15px monospace';
      c.fillText(v.title,44,y-23,231);
      t('×',319,y-23,20,'bold 23px monospace','black');
    }
    t(v.line,184,982,160,'bold 26px monospace','black');
  });

  const movie=[206,420,634,848].map(y=>[43,y,304,195]);
  strip('cinemaTicket','Movie Ticket',392,1176,movie,[
    ['date','Show date',new Date().toLocaleDateString('en-US',{month:'short',day:'numeric',year:'numeric'})],
    ['line','Billing','SANSNAP & YOU']
  ],[],c=>{
    rect(c,'#366593',0,0,392,1176);
    rect(c,'#fffbe9',14,32,364,1120);
    for(const x of [14,378]) for(let y=32;y<=1152;y+=28) {
      c.fillStyle='#366593';c.beginPath();c.arc(x,y,y===32?32:10,0,7);c.fill();
    }
    c.strokeStyle='#9b2727';c.lineWidth=3;
    c.beginPath();c.roundRect(30,42,332,1017,18);c.stroke();
    c.strokeRect(30,1075,332,68);
    c.lineWidth=2;c.strokeRect(30,121,332,69);c.strokeRect(198,121,83,69);
    rect(c,'#9b2727',31,156,167,2);
    movie.forEach(s=>mount(c,s,'#9b2727',3));
  },(c,v,t)=>{
    const ink='#a32827';
    t('MOVIE',196,76,265,'bold 49px Georgia',ink);
    t('T  I  C  K  E  T  S',196,106,240,'bold 18px Arial',ink);
    t(v.date,114,140,153,'bold 16px Georgia',ink);
    t('19.00',114,175,145,'bold 25px Arial',ink);
    for(const [x,label,num] of [[239,'ROW','01'],[322,'SEAT','26']]){
      t(label,x,140,70,'bold 16px Georgia',ink);t(num,x,172,68,'bold 29px Arial',ink);
    }
    t('THANK YOU ★ SEE YOU AGAIN ★ THANK YOU ★ SEE YOU AGAIN',196,1067,325,'bold 10px Arial','#305b85');
    t(v.line,196,1110,291,'900 26px Arial',ink);
    for(const x of [46,345]) t('★',x,1110,18,'16px Arial','#305b85');
  });

  const jeans=[[47,54,301,210],[77,364,250,218,6],[51,688,288,233]];
  strip('jeans','Denim Diary',395,1186,jeans,[['title','Title','Locker 17'],['line','Caption','Sweetheart!']],[
    ['ruby',140,40,47],['shine',343,45,82],['gem',52,319,52],['pinkgem',203,320,57],
    ['navy',333,354,106],['ruby',61,484,46,-15],['patch',77,589,117,-14],['pinkgem',64,606,36],
    ['cross',60,691,114],['cross',39,787,71,30],['heart',320,940,112],['shine',37,1030,40],
  ],c=>{
    rect(c,'#466e94',0,0,395,1186);
    c.lineWidth=2;
    for(let x=-600;x<400;x+=4) {
      c.strokeStyle=x%8?'#c2eaff57':'#00234770';
      c.beginPath();c.moveTo(x,0);c.lineTo(x+600,1186);c.stroke();
    }
    for(let y=0;y<1186;y+=5) rect(c,'#d1e3f42a',0,y,395,2);
    c.setLineDash([9,8]);c.strokeStyle='white';c.lineWidth=3;c.strokeRect(24,-8,347,1173);c.setLineDash([]);
    jeans.forEach((slot,i)=>mount(c,slot,'#0c2c54',i===0?14:24));
  },(c,v,t)=>{
    for(const [i,x] of [28,55,28].entries()){
      c.fillStyle=['#ff83c1','#0a1b45','#ffdf37'][i];c.beginPath();c.arc(x,97+i*57,23,0,7);c.fill();
      t(v.title[i]||'★',x,97+i*57,31,'bold 26px Arial',i===1?'white':'black');
    }
    for(const [i,num] of ['13','01','09'].entries()){
      rect(c,'#ffe23e',327,518+i*78,48,44);
      t(num,351,541+i*78,42,'bold 27px Arial','black');
    }
    c.font='bold 48px Georgia';c.textAlign='center';c.textBaseline='middle';
    c.strokeStyle='#ffa6d3';c.lineWidth=9;c.lineJoin='round';
    for(const [s,x,y,w] of [[v.title,154,943,230],[v.line,198,1055,350]]) {
      c.strokeText(s,x,y,w);t(s,x,y,w,c.font,'#14254c');
    }
  });

  const shore=[26,351,676].map(y=>[17,y,227,266]);
  strip('shore','Tidal Blue',262,1000,shore,[['title','Caption','Blue summer']],[
    ['starfish',217,45,68],['jelly',33,282,55],['shell',77,307,45],['octopus',226,309,67],
    ['starfish',42,631,65,-17],['turtle',204,610,85],['starfish',56,916,57],
    ['spiral',40,958,67],['wave',182,937,157],
  ],c=>{
    checks(c,262,1000,8,'#90b9e370');
    for(const y of [320,646,963]) rect(c,'#fff',89,y-16,84,32);
  },(c,v,t)=>{
    for(const y of [320,646,963]) t(v.title,131,y,76,'italic 12px Georgia','#417092');
  });

  const film=[82,375,668,961].map(y=>[190,y,350,262]);
  strip('marine','Midnight Film',736,1308,film,[],[
    ['bloom',136,105,209],['indigo',526,59,120],['ribbon',595,134,147],
    ['butterfly',569,336,178],['bouquet',124,635,153],['bow',608,661,242],
    ['dolphin',149,955,247],['ball',155,1213,151],['disco',584,1160,235],
  ],c=>{
    rect(c,'#271f1e',115,51,504,1206);
    for(const x of [145,551]) for(let y=66;y<1220;y+=69) {
      c.beginPath();c.roundRect(x,y,40,30,6);c.fillStyle='white';c.fill();
    }
  },(c,v,t)=>{
    for(const x of [129,605]) for(const [i,y] of [233,524,816,1106].entries()){
      c.save();c.translate(x,y);c.rotate(-Math.PI/2);t(String(4-i),0,0,45,'bold 24px Arial','#ffd479');c.restore();
    }
  });

  NS.stripTemplates = prints;
})();

