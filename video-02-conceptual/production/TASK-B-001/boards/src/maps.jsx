import React from 'react';
import {Type,Mark,Axis,ink,paper,gray,series} from './ink.jsx';

function Coast(){
  return <g data-layer="coast">
    <path d="M0 0H472L485 25L557 58L548 83L590 116L581 138L615 157L643 154L674 182L645 205L700 240L652 254L621 241L602 283L549 301L532 333L467 352L443 380L400 386L390 410H0Z
      M682 78L735 52L754 71L736 99L697 116Z M708 157L744 135L765 145L729 173Z
      M604 410L628 371L691 342L719 311L741 321L780 267L810 256V410Z" fill="#efece4" stroke="#a5a49c" strokeWidth="3"/>
    <path d="M0 0H245L233 47L189 62L210 99L127 128L103 187L60 188L0 269Z
      M0 410V346L89 256L169 274L186 239L232 249L281 322L259 359L310 410Z" fill="#e2dfd7"/>
    <path d="M0 361L87 315L113 291L238 264L302 219L361 212L429 150L493 170L544 174L603 209L668 219M335 221L304 258L335 312L310 410M430 152L401 113L412 76L372 30L312 -5" stroke="#c4c3ba" strokeWidth="6" fill="none"/>
    <path d="M0 276L132 216L189 227L286 194L333 201L440 177L551 218L581 179L556 147L523 136L485 74L387 50L360 0" fill="none" stroke="#aaa99f" strokeWidth="3" strokeDasharray="11 5"/>
  </g>;
}

export function MapL1({id,origin,selected=false}) {
  const folds=[100,252,404,556,708], station=551;
  return <g data-map={id}>
    <defs>
      <clipPath id={id}><rect width="810" height="410"/></clipPath>
      <linearGradient id={id+'-fold'}>
        <stop stopColor={gray} stopOpacity="0"/><stop offset=".49" stopColor={gray} stopOpacity=".27"/>
        <stop offset=".50" stopColor="white" stopOpacity=".83"/><stop offset="1" stopColor="white" stopOpacity="0"/>
      </linearGradient>
    </defs>
    <path d="M-7 12H803V422H-7Z" opacity=".14"/>
    <g clipPath={`url(#${id})`}>
      <rect width="810" height="410" fill="#c9c9c2"/>
      <Coast/>
      <g data-layer="graticule">
        {series(5,i=><path key={i} d={`M0 ${43+i*81}H810`} stroke={gray} strokeWidth="2" opacity=".47"/>)}
        {folds.map(x=><g key={x} transform={`translate(${x} 0)`}>
          <rect x="-54" width="108" height="410" fill={`url(#${id}-fold)`}/>
          <path d="M0 0V410" stroke={gray} opacity=".5" strokeWidth="2"/>
        </g>)}
      </g>
      <g data-layer="reference" data-origin={origin}>
        <path d={`M${origin} 0V410`} stroke={ink} strokeWidth={selected?11:6}/>
        <path d={`M${origin-17} 0h34l-17 25Z`}/>
        {selected ? <>
          <path d="M273 24H382V102H273Z" fill={paper}/>
          <Type x={328} y={85} weight={700} size={68}>0°</Type>
        </> : <g>
          <path d={`M${origin} 100H551V218`} fill="none" stroke={paper} strokeWidth="18"/>
          <path d={`M${origin} 100H551V218M${origin} 79v42M551 79v42`} fill="none" stroke={ink} strokeWidth="7"/>
        </g>}
        <Mark x={station} y={218} size={66}/>
      </g>
    </g>
  </g>;
}
export function Maps(){
  return <>
    <rect y="128" width="1920" height="952" fill="#dbd9d1"/>
    <g transform="translate(106 161)"><MapL1 id="first" origin={100}/></g>
    <g transform="translate(1004 161)"><MapL1 id="second" origin={404}/></g>
    <g transform="translate(106 630) scale(.93)"><MapL1 id="chosen" origin={252} selected/></g>
    <g transform="translate(950 747)">
      <rect x="-6" y="10" width="864" height="248" fill={ink} opacity=".13"/>
      <rect width="864" height="248" fill="#faf9f3"/>
      <Type x={432} y={90} size={63}>经度零度，不是时间零点</Type>
      <Axis x={432} y={167} width={718} spacing={32}/>
    </g>
    <Type x={1816} y={91} align="end" size={40}>抽象地图示意</Type>
  </>;
}
