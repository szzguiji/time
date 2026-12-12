import React from 'react';
import {paper,gray,ink,series,Clock,Type,Axis,InkLine,red,Readout} from './ink.jsx';

export function Shadow({state=1}) {
  return <path data-shadow={state} transform="translate(735 726)" fill={gray} opacity=".83"
    d={state===1?'M-9 -3L-433 112L-412 130L10 5Z':'M-9 -3L-165 156L-127 161L10 4Z'}/>;
}
export function ShadowStrip({state=2}) {
  return <g data-strip="sun">
    <rect width="1720" height="124" fill="#e4e1d9"/>
    <g transform="translate(502 -227) scale(.38)">
      <Shadow state={state}/><path d="M727 726V610H743V726Z"/>
    </g>
  </g>;
}

function Bench(){
  return <g transform="translate(345 584)">
    <path d="M10 118H272L221 129H-52Z" fill={gray} opacity=".35"/>
    <path d="M19 7L30 116H46L42 74H224L220 116H237L248 7H237L229 62H37L31 7Z"/>
    <path d="M0 0H265V19H0ZM0 24H265V43H0ZM-7 57H273V72H-7Z" fill="#3c3c39"/>
    <path d="M0 0H265M0 24H265M-7 57H273" stroke="#98978f" strokeWidth="3"/>
    <path d="M14 63V45H42V63M222 63V45H250V63" fill="none" stroke={ink} strokeWidth="6"/>
    {[23,241].map(x=><g key={x} fill={paper}><circle cx={x} cy="9" r="2"/><circle cx={x} cy="33" r="2"/></g>)}
  </g>;
}

function Distance(){
  return <>
    <path d="M0 434L78 408L165 436L260 415L312 426L441 397L490 409L562 393L662 405L788 361L810 364L946 306V552H0Z" fill="#e2e0d8"/>
    <path d="M0 465L184 440L308 486L564 432L616 450L759 405L868 420L946 385V554H0Z" fill="#d4d3cb"/>
    <g fill="#bcbbb3">
      {series(22,i=>{
        const h=28+(i*73)%62,x=i*45-5;
        return <g key={i} transform={`translate(${x} ${549-h})`}>
          <rect width={34+i%4*7} height={h}/>
          <rect x="7" y="-7" width="12" height="9"/>
          {i%3===2 && <path stroke={paper} opacity=".65" strokeWidth="4" d="M6 11h27M6 20h27M6 29h27"/>}
        </g>;
      })}
    </g>
    <path d="M0 523L97 507L244 517L302 500L465 512L569 488L675 494L797 470L946 486V560H0Z" fill="#a7a69e"/>
    <path d="M-30 387Q280 465 531 421Q750 468 967 405M-20 394Q269 471 531 428Q750 475 967 412" fill="none" stroke="#9e9c95" strokeWidth="2"/>
    {[123,531,879].map((x,i)=><path key={x} transform={`translate(${x} ${[418,420,422][i]})`} d="M0 124V-19M-9 1H40L0 21" stroke="#97968e" fill="none" strokeWidth="5"/>)}
    <path d="M0 532H946V593H0Z" fill="#dddcd4"/>
    <path d="M0 536H946M0 554H946M0 574H946" stroke="#676762" strokeWidth="6"/>
    <path d="M0 565H946" stroke="#b7b6ae" strokeWidth="11" strokeDasharray="19 13"/>
  </>;
}

// All local coordinates, including the camera aperture, are shared between the three exposures.
export function StationBase(){
  return <g data-set="platform">
    <rect width="946" height="928" fill={paper}/>
    <Distance/>
    <path d="M0 580H946V928H0Z" fill="#eae8e0"/>
    <path d="M0 608H946M0 731H946M0 870H946M240 580L-85 928M427 580L378 928M621 580L820 928M834 580L1250 928" fill="none" stroke="#c9c7be" strokeWidth="2"/>
    <path d="M0 590H946" stroke="#908f87" strokeWidth="10" strokeDasharray="16 6"/>
    <path d="M0 662L710 617L0 701ZM0 710L299 684L0 741Z" fill="#d0cec6"/>
    <Bench/>
    <g data-pole="735 726">
      <path d="M727 721V225H743V721Z"/><path d="M737 713V225H743V713Z" fill="#63635e"/>
      <path d="M723 243V218H747V243ZM720 712H750V722H756V729H714V722H720Z"/>
    </g>
    <path d="M40 0H78V690H40Z"/><path d="M78 0H91V687H78Z" fill="#6b6b65"/>
    <path d="M30 660H99V690H30ZM78 206L293 44L270 42L78 173ZM78 65H539L650 45H78Z"/>
    <path d="M0 0H670L639 34L474 54H0Z" fill="#43433f"/>
    <path d="M0 0H680V15H0ZM0 40H623L534 53H0Z"/>
    <path d="M0 23H652M0 33H637" stroke="#82817c" strokeWidth="2"/>
    <path d="M250 40V109H268V40Z"/>
  </g>;
}

export function Person({travel=false,faceRight=false,x}) {
  return <g data-person={travel?'traveller':'waiting'} transform={`translate(${x} 714) scale(${faceRight?-1:1} 1)`}>
    <path d="M-62 -4H76L8 5H-95Z" fill={gray} opacity=".65"/>
    {travel ? <>
      <path d="M-18 -162L14 -161L52 -87L78 -18L53 -10L22 -70L-14 -104Z" fill="#52524f"/>
      <path d="M-32 -168H23L3 -99L-30 -11H-55L-42 -94Z"/>
      <path d="M-30 -14V0H-79Q-84 -6 -67 -11L-50 -20ZM78 -24L86 -8L49 0L38 -3Q39 -10 61 -16Z"/>
      <path d="M-30 -261Q-17 -278 9 -265L35 -223L36 -154L-37 -143L-46 -204Z"/>
      <path d="M-39 -253L-49 -283L-13 -279L-12 -249Z"/>
      <g transform="rotate(-26 -33 -288)">
        <path d="M-62 -304Q-54 -328 -22 -322Q3 -315 -9 -285L-26 -269Q-56 -252 -60 -276L-60 -282L-68 -285L-62 -292Z"/>
        <path d="M-65 -296L-45 -300L-19 -288L-5 -298Q2 -331 -45 -327Q-64 -322 -65 -296Z" fill="#42423e"/>
      </g>
      <path d="M9 -245Q40 -265 54 -232L68 -162Q71 -141 49 -140L24 -141L12 -169Z" fill="#444440" stroke={paper} strokeWidth="3"/>
      <path d="M36 -217L49 -177L65 -179M37 -171L66 -173" stroke="#aaa89f" fill="none" strokeWidth="3"/>
      <path d="M-22 -247Q-43 -248 -41 -226L-42 -187L-87 -213L-95 -194L-41 -156Q-21 -150 -18 -164L-7 -221" stroke={paper} strokeWidth="3"/>
      <path d="M-85 -210L-97 -224L-114 -221L-120 -209L-98 -195Z"/>
      <circle cx="-89" cy="-205" r="12" fill={paper} stroke={ink} strokeWidth="5"/>
    </> : <>
      <path d="M-30 -143L16 -146L32 -91L81 -23L63 -8L3 -65L-26 -110Z" fill="#545451"/>
      <path d="M-30 -151L19 -140L-4 -81L-43 -12L-67 -19L-45 -88Z"/>
      <path d="M-45 -20L-43 -1H-95Q-99 -9 -79 -12L-65 -23ZM80 -26L89 -14L53 0L41 -2Q40 -9 61 -14Z"/>
      <path d="M-17 -265L-26 -286H4L8 -253Z"/>
      <path d="M-45 -305Q-50 -331 -22 -338Q7 -344 15 -319L13 -294L-2 -278L-25 -272Q-40 -270 -41 -285L-50 -290Z"/>
      <path d="M-49 -308Q-47 -343 -15 -341Q11 -340 17 -320L16 -303L39 -283L30 -279L2 -292L-9 -304L-16 -315Z" fill="#42423e"/>
      <path d="M-34 -259L7 -272L27 -242L26 -203L52 -121L4 -117L-4 -146L-9 -112L-57 -108L-42 -203Q-47 -234 -34 -259Z"/>
      <path d="M-39 -249L-62 -207L-94 -185L-82 -166L-30 -192Z"/>
      <path d="M-94 -185L-109 -171L-106 -159L-95 -158L-80 -169Z"/>
      <path d="M-13 -239Q5 -249 14 -223L19 -189L48 -148L32 -136L-5 -173L-19 -204" fill="#484844"/>
      <path d="M35 -148L51 -139L50 -126L38 -124L30 -138Z"/>
    </>}
  </g>;
}

export function Platform({moment}) {
  const second=moment==='later', both=moment==='together';
  const readout=both?null:{x:550,y:260,size:104};
  return <svg width="946" height="928" overflow="hidden" data-scene={moment}>
    <StationBase/>
    <Shadow state={second?2:1}/>
    {!second && <Person x={both?307:220} faceRight={both}/>}
    {(both||second) && <Person travel x={both?542:251}/>}
    {second ? <g data-mask="watch-insert">
      <path d="M138 64H402V374L138 362Z" fill={paper}/>
      <path d="M132 68L386 68L409 360L119 374Z" fill="#e1dfd7"/>
      <path d="M158 68H342L373 360L148 371Z" fill="#cccac2"/>
      <Clock x={259} y={218} watch strap={144} readout={readout}/>
    </g> : <Clock x={259} y={218} readout={readout}/>}
    {both && <Clock x={572} y={218} watch minutes={508} strap={143}/>}
  </svg>;
}

export function Arrivals() {
  return <>
    <g transform="translate(0 128)"><Platform moment="first"/></g>
    <g transform="translate(974 128)"><Platform moment="later"/></g>
  </>;
}
export function Meeting(){
  return <>
    <g transform="translate(534 112) scale(.9)"><Platform moment="together"/></g>
    <g transform="translate(116 309)">
      <Readout x={217} y={-29} size={112}/>
      <Type x={217} y={98} size={48}>车站所在地时间</Type>
    </g>
    <Type x={1582} y={404} size={50}>出发地时间</Type>
    <InkLine d="M659 308H175Q120 308 120 363V637C120 940 733 863 960 971"/>
    <InkLine d="M1146 265Q1175 247 1216 247H1745Q1800 247 1800 302V637C1800 940 1187 863 960 971"/>
    <Type x={1815} y={96} size={48} align="end">明天九点（按车站所在地时间），车站见。</Type>
    <path d="M1180 111H1521" stroke={red} strokeWidth="5"/>
    <Axis x={960} y={971} width={1680} event/>
  </>;
}
