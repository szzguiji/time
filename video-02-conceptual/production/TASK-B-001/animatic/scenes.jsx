import React from 'react';
import {interpolate,Easing} from 'remotion';
import {paper,ink,gray,Type,Clock,Readout,Card,Mark,nine} from './.cache/ink.jsx';
import {Shadow,Wrist} from './.cache/platform.jsx';
import {Stage,post,Actor,Pencil} from './cast.jsx';
import {shots} from './timeline.mjs';

const lerp=(a,b,t)=>a+(b-a)*t;
const ease=(f,a,b)=>interpolate(f,[a,b],[0,1],{
  extrapolateLeft:'clamp',extrapolateRight:'clamp',easing:Easing.inOut(Easing.cubic)});
const center=(s,x=960,y=540)=>`translate(${x} ${y}) scale(${s}) translate(-960 -540)`;
const view='translate(410 0) scale(1.16)';
const black=<rect width="1920" height="1080" fill="#000"/>;
const platform=<Stage/>, latePlatform=<Stage state={2}/>;

function Wide({f,travel=false,empty=false,opening=false}){
  const arrive=travel?50:29;
  const turn=travel?185:169;
  const entering=Math.min(1,f/arrive);
  const leaving=Math.max(0,(f-turn)/((travel?238:218)-turn));
  const direction=travel?1:-1;
  const x=(travel?610:218)+direction*((travel?806:284)*(1-entering)+(travel?825:310)*leaving);
  const look=ease(f,arrive-12,arrive+5)*(1-ease(f,travel?150:134,travel?174:157));
  const motion=Math.max(1-ease(f,arrive-6,arrive),ease(f,turn,turn+5));
  return <g transform={view}>
    {travel?latePlatform:platform}
    {!travel && !opening && <>
      <path d="M250 40V109H268V40Z"/>
      <Clock x={259} y={218} readout={{x:544,y:257,size:102}}/>
    </>}
    {!empty && <g clipPath={travel?undefined:'url(#entry)'}>
      <defs><clipPath id="entry"><rect x="91" y="278" width="950" height="465"/></clipPath></defs>
      <Actor travel={travel} x={x} right={travel?f>=turn:f<turn}
        look={look} walk={motion} breath={1.8*Math.sin(f*.095)}/>
    </g>}
  </g>;
}

function Detail({travel,f,write=false}){
  const z=write?1:1+.044*ease(f,0,35);
  const p=ease(f,9,27);
  const withdraw=1-ease(f,0,9)+ease(f,29,40);
  return <g data-detail={write?'draw':'face'} transform={center(z)}>
    {travel?<Wrist x={624} y={491} minutes={nine} scale={2.19}/>:<>
      <path d="M602 0H646V261H602Z"/>
      <Clock x={624} y={491} r={324} mark={142}/>
    </>}
    <Readout x={travel?1462:1390} y={501} size={190}/>
    {write && <Pencil travel={travel} p={p} withdraw={withdraw}/>}
  </g>;
}

function Arrival({travel,f}){
  const t=f-(travel?60:36);
  if(t>=0 && t<36) return <Detail travel={travel} f={t}/>;
  if(t>=48 && t<92) return <Detail travel={travel} write f={t-48}/>;
  return <Wide travel={travel} f={f}/>;
}

function EmptySeat({f}){
  const t=ease(f,0,48);
  const q=ease(f,48,60);
  return <>
    <g transform={`translate(960 ${lerp(750,760,t)}) scale(${1+.85*t}) translate(-960 -750)`}>
      <Wide f={0} travel empty/>
    </g>
    <g opacity={q} transform={`translate(0 ${(1-q)*23})`}>
      <defs><linearGradient id="air" x2="0" y2="1"><stop offset=".56" stopColor={paper}/><stop offset="1" stopColor={paper} stopOpacity="0"/></linearGradient></defs>
      <rect width="1920" height="540" fill="url(#air)"/>
      <Type x={972} y={283} size={133} weight={700} tracking={9}>谁迟到了？</Type>
    </g>
  </>;
}

function Agreement({f}){
  const t=ease(f,0,22);
  return <g transform={`translate(${960+100*(1-t)} ${540-460*(1-t)}) rotate(${-7*(1-t)}) scale(${.91+.09*t}) translate(-760 -115)`}>
    <Card/>
  </g>;
}
function Title({f}){
  const leave=ease(f,0,29), arrive=ease(f,17,48);
  return <>
    {leave<1 && <g opacity={1-leave} transform={center(1-.42*leave,960,540-245*leave)}><Agreement f={40}/></g>}
    {arrive>0 && <g transform={center(.97+.03*arrive,960,540+50*(1-arrive))} opacity={arrive}>
      <Type x={976} y={595} size={162} tracking={6} weight={700}>{shots[5].screen_text}</Type>
    </g>}
  </>;
}

function Reference({travel=false,f}){
  const t=ease(f,travel?25:12,travel?50:37);
  const x=travel?1410:510;
  const mx=x+(travel?111:135),my=travel?388:412;
  const label=travel?'出发地时间':'车站所在地时间';
  const target=x-(travel?245:320);
  const d=`M${mx} ${my+37}V650H${target}V717`;
  return <g data-reference={travel?'origin':'station'}>
    {travel?<Wrist x={x} y={277} minutes={nine} scale={1.52}/>:<>
      <path d="M495 0H525V122H495Z"/>
      <Clock x={x} y={277} r={187} mark={89}/>
    </>}
    <Readout x={x-105} y={590} size={114}/>
    <path data-line={label} d={d} stroke={ink} fill="none" strokeWidth="5" strokeDasharray="780" strokeDashoffset={780*(1-t)}/>
    <g opacity={ease(f,travel?43:30,travel?56:43)}>
      <Mark x={x-(travel?245:320)} y={748} size={65} watch={travel}/>
      <Type x={x-25} y={774} size={68}>{label}</Type>
    </g>
  </g>;
}
function Reveal({f}){
  return <>
    <Reference f={f}/><Reference f={f} travel/>
    {f>=59 && <g opacity={ease(f,59,73)}><Type x={960} y={960} weight={700} size={87}>钟没坏，参照不同。</Type></g>}
  </>;
}

function Extraction({f}){
  const fade=ease(f,0,25), lift=ease(f,16,68), flatten=ease(f,29,63);
  const scale=lerp(1.16,.42,lift);
  const x=lerp(410+735*1.16,1030,lift),y=lerp(726*1.16,916,lift);
  const top=lerp(1,.235,flatten);
  return <>
    {fade<1 && <g opacity={1-fade} transform={view}><Stage isolate/></g>}
    <rect x={960-845*lift} width={1690*lift} y="833" height="166" fill="#e4e1d9" opacity={lift}/>
    <g data-strip="solar" transform={`translate(${x} ${y}) scale(${scale})`}>
      <g transform={`scale(1 ${top}) translate(-735 -726)`}>{post}</g>
      <g transform="translate(-735 -726)"><Shadow state={2}/></g>
    </g>
  </>;
}
function MissingField({f}){
  const t=ease(f,0,19), gap=ease(f,24,48), ask=ease(f,47,73);
  const w=75;
  const shift=gap*w*3.5;
  return <g opacity={t} transform={`translate(960 ${450+120*(1-t)}) scale(${.75+.32*t})`}>
    <g transform="translate(-760 -115)">{React.Children.toArray(Card({}).props.children).slice(0,3)}</g>
    <Type x={-shift} y={25} size={74} align="end">明天九点</Type>
    <Type x={shift} y={25} size={74} align="start">，车站见。</Type>
    {gap>.7 && <g opacity={(gap-.7)/.3}>
      <Type x={-shift+36} y={25} size={74}>（</Type>
      <Type x={shift-36} y={25} size={74}>）</Type>
      <g opacity={ask}><Type x={0} y={25} size={74}>按哪里的？</Type></g>
    </g>}
  </g>;
}

// A05 and A08 refer to exact earlier frames, including their pose and camera.
export function replay(id,f){
  if(id==='A05' && f<72){
    return f<36 ? 360+Math.round(58*(35-f)/35) : 120+71-f;
  }
  if(id==='A08' && f<240) return (f<120?120:360)+2*(f%120);
  return null;
}
export function Scene({id,f}){
  switch(id){
    case 'A01': return f<24?black:<>
      <Wide empty opening f={f}/>
      <g opacity={1-ease(f,24,118)}>{black}</g>
    </>;
    case 'A02': case 'A03': return <Arrival f={f} travel={id==='A03'}/>;
    case 'A04': return <EmptySeat f={f}/>;
    case 'A05': return <Agreement f={f-72}/>;
    case 'A06': return <Title f={f}/>;
    case 'A07': return <Reveal f={f}/>;
    case 'A08': return <>
      <g transform={view}>{f<262?platform:latePlatform}</g>
      <Type x={928} y={205} size={73} weight={700}>同一站台，不同瞬间</Type>
    </>;
    case 'A09': return <>
      <Extraction f={f}/>
      {f>=72 && <MissingField f={f-72}/>}
    </>;
    default: throw Error(id);
  }
}
