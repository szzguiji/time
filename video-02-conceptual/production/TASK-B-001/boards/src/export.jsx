import React from 'react';
import {existsSync,mkdirSync,readFileSync,writeFileSync} from 'node:fs';
import {renderToStaticMarkup} from 'react-dom/server';
import {names} from './names.mjs';
import {Sheet,Type,Card} from './ink.jsx';
import {Arrivals,Meeting,ShadowStrip} from './platform.jsx';
import {Maps} from './maps.jsx';
import {Windows} from './windows.jsx';
import {Closeups} from './hands.jsx';

mkdirSync('vector',{recursive:true});
function save(name,w,h,children) {
  const svg=renderToStaticMarkup(<Sheet label={'思想实验／导演示意 · '+name} w={w} h={h}>{children}</Sheet>);
  const path='vector/'+name+'.svg';
  if (!existsSync(path) || readFileSync(path,'utf8')!==svg) writeFileSync(path,svg);
}
[Arrivals,Meeting,Closeups,Maps,Windows].forEach((Board,i)=>save(names[i],1920,1080,<>
  <Board/>
  <Type x={104} y={92} size={40} tracking={3} align="start">思想实验／非真实城市与日期</Type>
</>));
for(const state of ['original','question','filled']) save('card-'+state,1540,250,<Card state={state}/>);
for(const state of [1,2]) save('shadow-strip-'+state,1720,124,<ShadowStrip state={state}/>);
