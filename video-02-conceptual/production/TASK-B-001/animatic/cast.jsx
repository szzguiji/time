import React from 'react';
import {Person,StationBase,Shadow} from './.cache/platform.jsx';
import {ink,paper,gray} from './.cache/ink.jsx';
import {CheckDraw} from './.cache/hands.jsx';
import assert from 'node:assert/strict';

const layers=React.Children.toArray(StationBase().props.children);
const pole=layers.findIndex(c=>c.props['data-pole']);
assert.equal(pole,7);
export const post=layers[pole];
const [ground,...horizon]=layers.slice(0,6);
export function Stage({state=1,isolate=false}) {
  return <g data-set="platform">
    <defs><g id="land">{ground}{horizon.slice(0,-1)}</g></defs>
    {[-1,0,1].map(i=><use key={i} href="#land" transform={i===0?'':i<0?'scale(-1 1)':'translate(1892 0) scale(-1 1)'}/>)}
    {horizon.at(-1)}
    <path d="M-400 662H0V701H-400ZM-400 710H0V741H-400Z" fill="#d0cec6"/>
    <path d="M-400 0H1V54H-400Z"/>
    <path d="M-400 15H1V40H-400Z" fill="#43433f"/>
    <path d="M-400 23H1M-400 33H1" stroke="#82817c" strokeWidth="2"/>
    {layers[6]}{layers.slice(pole+1)}
    {!isolate && <>{post}<Shadow state={state}/></>}
  </g>;
}

// Preserve the original head, clothing, arms and bag. Legs are articulated
// about the hips and knees. Phase follows distance travelled on the platform.
function parts(travel) {
  const body=Person({travel,x:0}).props.children[1].props.children;
  const arr=React.Children.toArray(body);
  assert.equal(arr.length,11);
  return arr.slice(3);
}
const wait=parts(false),rush=parts(true);
function Leg({phase,walk,back}){
  const footX=(back?14:-14)+Math.sin(phase)*53*walk;
  const lift=Math.max(0,-Math.cos(phase))*25*walk;
  const kneeX=footX*.45-15*walk-lift;
  const color=back?'#52524f':ink;
  return <g fill={color}>
    <path d={`M0 -143L${kneeX} ${-83-lift*.35}L${footX} ${-19-lift}`} fill="none" stroke={color} strokeWidth="31" strokeLinejoin="round"/>
    <path transform={`translate(${footX} ${-lift}) rotate(${lift*.45})`} d="M-16 -24H15V-1H-36Q-43 -9 -22 -14Z"/>
  </g>;
}
export function Actor({travel=false,x,right=false,walk=0,look=0,breath=0}){
  const phase=x/36;
  const body=travel?rush:wait;
  const bounce=-5*walk*Math.abs(Math.cos(phase))+breath;
  const head=travel?<g transform={`rotate(${(1-look)*18} -20 -272)`}>{body[2]}</g>
    :<g transform={`rotate(${look*21} -14 -274)`}>{body.slice(1,3)}</g>;
  return <g data-person={travel?'traveller':'waiting'} transform={`translate(${x} 714) scale(${right?-1:1} 1)`}>
    <path d="M-65 -5H58L37 3H-91Z" fill={gray} opacity=".52"/>
    <Leg phase={phase+Math.PI} walk={walk} back/>
    <Leg phase={phase} walk={walk}/>
    <g transform={`translate(0 ${bounce})`}>
      {travel?<>
        {body.slice(0,2)}{head}{body.slice(3,5)}
        <g transform={`rotate(${(1-look)*-54} -22 -230)`}>{body.slice(5)}</g>
      </>:<>
        <g transform={`rotate(${-20+24*walk*Math.sin(phase)} -27 -235)`}>{body.slice(4,6)}</g>
        {body[0]}{head}{body[3]}
        <g transform={`rotate(${24-25*walk*Math.sin(phase)} 0 -232)`}>{body.slice(6)}</g>
      </>}
    </g>
  </g>;
}

const stroke=(p,travel)=>{
  const a=travel?[-194,69]:[-191,70], b=travel?[-137,127]:[-137,131];
  const u=Math.min(1,p/.32),v=Math.max(0,(p-.32)/.68);
  return [0,1].map(i=>(a[i]+u*(b[i]-a[i]))*(1-v));
};
export function Pencil({travel,p,withdraw}){
  const [x,y]=stroke(p,travel);
  const [ax,ay]=stroke(0,travel),[bx,by]=stroke(.32,travel);
  const hand=React.Children.toArray(CheckDraw({travel}).props.children).slice(1);
  return <g data-pencil={p.toFixed(3)} transform="translate(1370 735) scale(1.42)">
    {p>0 && <path d={`M${ax} ${ay}${p>.32?'L'+bx+' '+by:''}L${x} ${y}`} fill="none" stroke="#B74536" strokeWidth="19" strokeLinecap="round" strokeLinejoin="round"/>}
    {withdraw<1 && <g transform={`translate(${x+withdraw*620} ${y+withdraw*210}) rotate(${withdraw*12})`}>
      {hand}<path d="M403 66L573 234L787 457H419L292 256Z" fill={travel?'#41413d':ink}/>
    </g>}
  </g>;
}
