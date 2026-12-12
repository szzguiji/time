import React from 'react';
import {paper,gray,ink,red,Clock} from './ink.jsx';

// Pencil tip and end of the graphite stroke share the local origin.
export function CheckDraw({travel=false}) {
  return <g data-check="hand">
    <path fill={red} d={travel?
      'M-194 69Q-185 53 -174 72L-137 114Q-96 58 -1 -4L3 3Q-66 64 -124 141Q-135 156 -145 141Z':
      'M-191 70Q-181 54 -166 77L-137 117Q-87 49 -1 -4L3 3Q-70 66 -125 145Q-135 156 -146 141Z'}/>
    <path d="M87 -10Q127 -58 175 -56L246 -56Q286 -55 307 -31L406 82L359 221L247 183L161 171L78 105L41 58Q31 30 60 13Z" fill="#51514e"/>
    <path d="M0 0L36 -37L305 -194L328 -157L55 -4Z"/>
    <path d="M0 0L36 -37L55 -4Z" fill="#bcbab1"/>
    <path d="M-3 2L15 -15L23 -2Z" fill={red}/>
    <path d="M53 -34L307 -182" stroke="#94938d" strokeWidth="4"/>
    <path d="M364 147L264 100L197 92L151 61L121 5L90 -19Q65 -32 72 -49Q81 -71 116 -60L181 -32L224 11L281 47" stroke={paper} strokeWidth="4"/>
    <path d="M74 12Q47 -7 36 14Q25 35 69 68L112 91L137 72L167 66L187 42L127 9Q104 -6 74 12Z" stroke={paper} strokeWidth="4"/>
    <path d="M66 66Q37 83 90 114L140 140L170 109L131 86M99 121Q80 136 147 163L170 141" stroke={paper} strokeWidth="4"/>
    <path d="M304 49L422 69L584 248L510 443L241 219Z" fill={travel?'#41413d':ink}/>
    <path d="M313 55L249 218M327 58L262 223" stroke={gray} strokeWidth="5"/>
    <path d="M291 45L232 193L251 208L312 49Z" fill={paper}/>
  </g>;
}

export function Closeups(){
  return [false,true].map((watch,i)=><svg key={i} x={i*974} y={126} width="946" height="954" overflow="hidden">
    <path d="M0 0H946V954H0Z" fill={watch?'#e7e4dc':'#edeae2'}/>
    {watch ? <g>
      <path d="M152 -28L706 -36L796 412L730 954H62L142 469Z" fill="#cfcdc5"/>
      <path d="M80 890L730 863L771 954H46Z" fill="#494946"/>
      <path d="M80 879L736 852" stroke={paper} strokeWidth="10"/>
    </g> : <path d="M394 -22H454V155H394Z"/>}
    <Clock x={424} y={365} r={292} side mark={119} strap={144} watch={watch}
      readout={{x:425,y:511,size:106}}/>
    <g transform={watch?'translate(496 704) rotate(4)':'translate(496 688)'}><CheckDraw travel={watch}/></g>
  </svg>);
}
