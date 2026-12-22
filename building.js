// Oblique architectural study. All faces, fins and service runs use the same projection.
(() => {
  const pos = ([u,v,z])=>[345+u-v,322+(u+v)*.435-z].map(n=>n.toFixed(2)).join(',');
  const paper='#f8f8f5', shade='#e3e7e6', dim='#c2ccd1', ink='#203547';
  const face=(points,fill=paper,s=1.05)=>'<polygon points="'+points.map(pos).join(' ')+'" fill="'+fill+'" stroke-width="'+s+'"/>';
  const line=(points,w=.85,attrs='')=>'<polyline points="'+points.map(pos).join(' ')+'" fill="none" stroke-width="'+w+'" '+attrs+'/>';
  function block(x,y,z,a,b,h,top=paper,left=shade,right=paper){
    return face([[x,y,z+h],[x+a,y,z+h],[x+a,y+b,z+h],[x,y+b,z+h]],top)+
      face([[x,y+b,z+h],[x+a,y+b,z+h],[x+a,y+b,z],[x,y+b,z]],left)+
      face([[x+a,y,z+h],[x+a,y+b,z+h],[x+a,y+b,z],[x+a,y,z]],right);
  }
  function floor(z, inset, height){
    let out = '';
    const x=196-inset,y=294-inset;
    out+=block(12,12,z,x-12,y-12,height,'#e1e6e5','#afbdc4','#d8e1e3');
    for(let i=14;i<y;i+=26){
      out+=line([[x,i,z],[x,i,z+height]],1.35);
      out+=line([[x,i+3,z],[x,i+3,z+height]],.6);
    }
    for(let i=15;i<x;i+=24)out+=line([[i,y,z],[i,y,z+height]],1);
    for(let i=0;i<5;i++){
      out+=line([[x-6-15*i,y,z],[x-6-15*i,y,z+height]],.42);
    }
    out+='<g class="layer struct">';
    for(const i of [25,x-12])for(const j of [24,134,y-12]) out+=block(i,j,z,10,10,height,paper,shade,'#fff');
    out+=block(14,y-18,z,100,26,height,paper,'#d7dcde',paper);
    for(let i=0;i<9;i++)out+=line([[14,y+8,z+5+7*i],[114,y+8,z+5+7*i]],.36);
    for(let i=0;i<12;i++)out+=block(x,51+i*5.7,z,8,2,height,paper,dim,paper);
    out+='</g>';
    return out;
  }
  function routes(z){
    let out='<g class="pipes layer" stroke-width="1.6">';
    const nodes=[[52,240],[146,230],[148,132],[55,52],[144,65]];
    for(let [i,[u,v]] of nodes.entries()){
      const y=156+i*4.4;
      out+=line([[104,152,z],[104,y,z],[u,y,z],[u,v,z]],2);
      out+=block(u-8,v-9,z,16,18,4,paper,shade,paper);
      for(let j=2;j<16;j+=4)out+=line([[u-6,v-8+j,z+4],[u+6,v-8+j,z+4]],.65);
    }
    out+=block(83,122,z,35,32,12,paper,shade,paper);
    return out+'</g>';
  }
  let guides='';
  for (const x of [0,202])for(const y of [0,306]){
    guides+=line([[x,y,-22],[x,y,297]],.9,'stroke-dasharray="5 6"');
    guides+=line([[x-8,y,295],[x+8,y,295]],.85)+line([[x,y-8,295],[x,y+8,295]],.85);
  }
  for(const z of [-5,132,260]) {
    guides+=line([[202,-29,z],[202,335,z]],.6);
    guides+=line([[-27,306,z],[232,306,z]],.6);
    guides+=line([[221,0,z],[244,0,z]],.8);
  }
  guides+=line([[235,0,-12],[235,0,292]],.65);
  guides+=line([[0,331,0],[204,331,0],[226,309,0],[226,0,0]],.65);
  for(let i=0;i<=200;i+=50)guides+=line([[i,327,-5],[i,335,5]],1.1);
  let base=block(-8,-8,-2,218,322,8,paper,dim,shade);
  base+=floor(6,15,68)+routes(74);
  let upper=block(0,0,122,202,306,10,paper,dim,shade)+floor(132,10,68)+routes(200);
  let roof=block(0,0,248,202,306,12,paper,shade,paper);
  roof+=block(6,6,260,190,294,3,'#eaedea',shade,paper);
  for(let i=0;i<13;i++)roof+=line([[8,11+i*23,263],[194,11+i*23,263]],.37);
  roof+=block(48,85,263,48,124,3,paper,shade,paper);
  for(let i=0;i<6;i++)roof+=line([[48,87+i*24,266],[96,87+i*24,266]],.8);
  const group=(cls,text)=>'<g class="layer '+cls+'">'+text+'</g>';
  document.getElementById('drawing').innerHTML='<svg viewBox="0 0 600 610" fill="none" stroke="currentColor" stroke-linejoin="round" stroke-linecap="round">'+group('guides',guides)+group('base',base)+group('upper',upper)+group('roof',roof)+'</svg>';
})();

