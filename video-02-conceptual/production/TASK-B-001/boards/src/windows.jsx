import React from 'react';
import {paper,ink,series,Axis,gray,InkLine,Mark} from './ink.jsx';

function Pine({x,y,s}){
  return <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d="M0 -167L-15 -119L-7 -122L-29 -82L-16 -86L-37 -47L-22 -53L-44 -12L-4 -22V0H5V-22L38 -19L19 -52L34 -48L14 -86L26 -81L8 -123L16 -117Z"/>
  </g>;
}
function Mountains(){
  return <>
    <circle cx="355" cy="252" r="74" fill="#fffef8"/>
    <path d="M0 285L123 270L146 258L223 270L324 278L171 282L130 293H0ZM249 321L367 306L432 302L510 288V321Z" fill="#f5f3eb"/>
    <path d="M0 340L128 379L236 329L266 341L307 331L372 359L482 284L497 545H0Z" fill="#b5b4ad"/>
    <path d="M0 413L74 322L118 299L158 243L199 315L230 338L311 431L380 451L493 396V579H0Z" fill="#787975"/>
    <path d="M52 348L118 299L158 243L199 315L230 338L193 331L186 315L175 326L156 291L128 342L132 316Z" fill="#fcfbf6"/>
    <path d="M158 293L205 380L171 353L216 401L323 447L212 395Z" fill="#a2a39c"/>
    <path d="M0 434L97 405L221 436L260 454L356 467L489 406V551H0Z" fill="#e3e2db"/>
    <path d="M0 496L58 477L122 465L289 518L494 406V649H0Z" fill="#595a56"/>
    <g fill="#353633">
      {series(30,i=><Pine key={i} x={i*17} y={551-Math.abs(225-i*17)*.35} s={.17+(i*17%7)/25}/>)}
      <path d="M0 460L256 545L480 452V640H0Z"/>
    </g>
    <Pine x={55} y={569} s={1.33}/><Pine x={123} y={577} s={.89}/><Pine x={422} y={585} s={.95}/>
    <path d="M0 532L169 578L248 573L480 519V650H0Z"/>
    <path d="M0 603L209 637H0ZM466 615L391 597L470 602Z" fill="#51514d"/>
  </>;
}
function NightCity(){
  return <>
    <path d="M0 341L63 322L139 314L195 333L318 309L409 337L480 319V477H0Z" fill="#565652"/>
    {series(15,i=><path key={i} transform={`translate(${i*34} ${395-i*89%105})`} d="M0 0H31V200H0Z" fill="#494944"/>)}
    <g fill="#343431">
      <path d="M-5 513V356H62V384H106V238H118V219H153V238H169V390H215V334H276V432H302V278H364V367H397V231H461V456H480V580H0Z"/>
      <path d="M135 222V181M315 280V252M420 241V208" stroke="#343431" strokeWidth="4"/>
    </g>
    {[[117,254],[315,291],[409,246],[224,345],[13,372]].map(([x,y])=><g key={x} transform={`translate(${x} ${y})`}>
      {series(22,i=>(i*7+x)%11<4?<rect key={i} x={i%3*14} y={Math.floor(i/3)*18} width="7" height="10" fill={paper}/>:null)}
    </g>)}
    <path d="M0 513L70 471L141 498V450L200 427L262 459V512H292V481H375V503L437 465L480 497V650H0Z"/>
    <path d="M0 555H480M0 590H480M51 538V650M207 538V650M372 538V650" stroke="#52524e" strokeWidth="5"/>
    <path d="M168 484h22v32h-22ZM202 484h22v32h-22ZM419 515h16v19h-16Z" fill={paper}/>
    <path d="M0 650V614L65 588L100 599L145 609L201 621L316 614L480 599V650Z"/>
  </>;
}

function Harbour(){
  return <>
    <circle cx="153" cy="407" r="68" fill="#fffef9"/>
    <path d="M0 352L98 362L239 356L203 370L65 372L0 388ZM224 314L324 290L372 301L480 288V313Z" fill="#d4d3cd"/>
    <path d="M0 452L83 419L172 449L231 436L289 401L333 416L480 346V489H0Z" fill="#898a85"/>
    <path d="M0 454H480V650H0Z" fill="#b6b6ae"/>
    <path d="M100 455H229L173 461L189 468H109L137 463ZM50 495L196 486L239 496L154 497L132 501ZM110 518H210L186 525H61Z" fill="#f9f7ee"/>
    <path d="M0 473H49M179 480H292M0 507H97M198 511H316M71 534H231M278 494H453" stroke={gray} strokeWidth="3"/>
    <path d="M0 482L93 446L134 457L121 462L63 462L14 488Z" fill="#50514d"/>
    <path d="M282 477L303 302H345L363 477Z" fill={paper}/>
    <path d="M328 302L337 469L363 477L345 302Z" fill="#565652"/>
    <path d="M297 361H351L355 405H291ZM283 315V301H363V315ZM291 266L323 240L354 266Z"/>
    <path d="M300 264H346V302H300Z" stroke={ink} strokeWidth="8" fill="#fffef8"/>
    <path d="M322 244V225M288 306V286H358V306M324 264V302" fill="none" stroke={ink} strokeWidth="5"/>
    <path d="M167 537L255 497L274 465L339 449L390 465L480 434V583Z" fill="#484944"/>
    <path d="M0 621L70 598L104 570L158 568L267 502L312 509L395 480L480 496V650H0Z"/>
    <path d="M40 614L91 603L101 579L137 581L93 626Z" fill="#545550"/>
  </>;
}
export function Window({name,lights,children}) {
  return <g data-window={name}>
    <defs>
      <clipPath id={name}><rect width="480" height="650"/></clipPath>
      <linearGradient id={name+'-sky'} x1="0" y1="0" x2="0" y2="1">
        <stop stopColor={lights[0]}/><stop offset=".69" stopColor={lights[1]}/>
      </linearGradient>
    </defs>
    <g clipPath={`url(#${name})`}>
      <rect width="480" height="650" fill={`url(#${name}-sky)`}/>
      {children}
      <path d="M0 650V0H480V16H16V650Z" opacity=".19"/>
    </g>
    <path d="M480 0L544 -53V697L480 650Z" fill="#cfcec6"/>
    <path d="M544 -53L563 0V650L544 697Z" fill="#96968f"/>
    <path d="M0 650L-51 692H537L480 650Z" fill="#faf9f2"/>
    <path d="M-51 692L-7 709L534 699L537 692Z" opacity=".17"/>
    {name==='ridge' && <path d="M480 650L535 692H362Z" fill="#aeada6"/>}
    {name==='coast' && <path d="M0 650L-51 692H258Z" fill="#96968f"/>}
    {name==='city' && <path d="M0 650H480L537 692H-51Z" fill="#8b8b86"/>}
  </g>;
}

export function Windows(){
  return <>
    <path d="M0 146L1920 129V979L0 1022Z" fill="#d4d2ca"/>
    <path d="M0 137L1920 121V961L0 993Z" fill="#ebe9e1"/>
    <g transform="translate(118 223)"><Window name="ridge" lights={['#c9cac3','#fffef7']}><Mountains/></Window></g>
    <g transform="translate(702 223)"><Window name="city" lights={['#353633','#898a85']}><NightCity/></Window></g>
    <g transform="translate(1286 223)"><Window name="coast" lights={['#9c9c96','#f2f0e7']}><Harbour/></Window></g>
    <path d="M98 207H1822V254H98Z" fill={paper}/>
    <g data-site="ridge">
      <InkLine d="M358 368L960 247" width={5}/>
      <Mark x={358} y={368} watch size={76}/>
    </g>
    <g data-site="city">
      <InkLine d="M960 368V247" width={5}/>
      <Mark x={960} y={368} size={76}/>
    </g>
    <g data-site="coast">
      <InkLine d="M1526 368L960 247" width={5}/>
      <path data-mark="diamond" d="M1526 322L1572 368L1526 414L1480 368Z" fill={paper} stroke={ink} strokeWidth="10"/>
    </g>
    <Axis x={960} y={247} width={1724} event spacing={48} radius={37} ticksUp/>
  </>;
}
