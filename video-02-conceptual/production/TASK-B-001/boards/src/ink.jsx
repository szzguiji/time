import React from 'react';
import opentype from 'opentype.js';

export const paper = '#F3F0E9', ink = '#262626', gray = '#72716D', red = '#B74536';
export const series = (n, fn) => Array.from({length:n}, (_,i)=>fn(i));
const fonts = new Map();
function face(subset, weight) {
  const name = 'noto-sans-sc-' + subset + '-' + weight + '-normal.woff';
  if (!fonts.has(name)) fonts.set(name, opentype.loadSync('node_modules/@fontsource/noto-sans-sc/files/'+name));
  return fonts.get(name);
}

// Outline the lettering at export. No local font lookup in the player or SVG viewer.
export function Type({children, x, y, size=48, weight=500, align='middle', fill=ink, tracking=1}) {
  const letters = Array.from(children, ch => {
    const font=face(ch.codePointAt(0)<256?'latin':'chinese-simplified', weight);
    const glyph=font.charToGlyph(ch);
    if (!glyph.index) throw new Error('Missing glyph '+ch);
    return {glyph, width:glyph.advanceWidth*size/font.unitsPerEm};
  });
  const width=letters.reduce((s,l)=>s+l.width+tracking, -tracking);
  let pen=x-({start:0,middle:.5,end:1}[align])*width;
  const d=letters.map(({glyph,width})=>{
    const path=glyph.getPath(pen,y,size).toPathData(2);
    pen+=width+tracking;
    return path;
  }).join('');
  return <path aria-label={children} data-size={size} d={d} fill={fill}/>;
}

export function Sheet({w,h,children, label}) {
  // Low contrast, repeatable fibres on a small tile, no bitmap filter.
  let seed=712;
  const r=()=> (seed=seed*16807%2147483647)/2147483647;
  const fibre=series(340,()=>`M${Math.floor(r()*149)} ${Math.floor(r()*131)}l${(r()*4).toFixed(1)} ${(r()*2-1).toFixed(1)}`).join('');
  return <svg xmlns="http://www.w3.org/2000/svg" width={w} height={h} viewBox={`0 0 ${w} ${h}`} fill={ink}>
    <title>{label}</title>
    <defs>
      <pattern id="fibre" width="149" height="131" patternUnits="userSpaceOnUse"><path d={fibre} stroke={gray} strokeWidth="1.3" fill="none"/></pattern>
    </defs>
    <rect width={w} height={h} fill={paper}/>
    {children}
    <rect width={w} height={h} fill="url(#fibre)" opacity=".074"/>
  </svg>;
}

export function Mark({x=0,y=0,watch=false,size=72}) {
  return <g transform={`translate(${x} ${y}) scale(${size/72})`} data-mark={watch?'triangle':'square'}>
    <path d={watch?'M0 -31L31 31H-31Z':'M-31 -31H31V31H-31Z'} fill={paper} stroke={ink} strokeWidth="10" strokeLinejoin="round"/>
  </g>;
}

export const nine=9*60;
export function Readout({minutes=nine,...props}) {
  const time=[Math.floor(minutes/60), minutes%60].map(n=>String(n).padStart(2,'0')).join(':');
  return <Type {...props} weight={700} fill={minutes===nine?red:ink}>{time}</Type>;
}
export function Clock({x,y,r=120,watch=false,minutes=nine,readout,mark=74,strap=172,side=false}) {
  const scale=r/120;
  const mx=x+r*(side ? 1 : .72), my=y+r*(side ? .15 : .72);
  return <g data-clock={watch?'watch':'station'}>
    <g transform={`translate(${x} ${y}) scale(${scale})`}>
      {watch && <g>
        <rect x="-58" y={-strap} width="116" height={2*strap} rx="9"/>
        {[-1,1].map(i=><g key={i} transform={`scale(1 ${i})`}>
          <path d={`M-49 114V${strap-6} M49 114V${strap-6}`} stroke={gray} strokeWidth="2" strokeDasharray="5 4"/>
          <path d="M-70 82L-67 124H67L70 82" fill="#51514E"/>
          <path d="M-62 115H62" stroke={paper} strokeWidth="2"/>
        </g>)}
        <rect x="115" y="-12" width="15" height="24" rx="4"/>
      </g>}
      <circle cx="-4" cy="6" r="121" fill={gray} opacity=".24"/>
      <circle r="120"/>
      <circle r="111" stroke={watch?'#b3b1a9':gray} strokeWidth="2.5"/>
      <circle r="102" fill="#FBF9F2"/>
      {series(60,i=><path key={i} transform={`rotate(${6*i})`} d={i%5?'M0 -96v5':'M0 -96v17'} stroke={ink} strokeWidth={i%5?1.6:7}/>)}
      <path data-hand="hour" transform={`rotate(${minutes%720/2})`} d="M-7 5V-65H7V5Z"/>
      <path data-hand="minute" transform={`rotate(${minutes%60*6})`} d="M-4 9V-86H4V9Z"/>
      <circle r="10"/><circle r="3" fill={paper}/>
    </g>
    <rect x={mx-mark*.62} y={my-mark*.62} width={mark*1.24} height={mark*1.24} fill={paper}/>
    <Mark x={mx} y={my} watch={watch} size={mark}/>
    {readout && <Readout {...readout} minutes={minutes}/>}
  </g>;
}

export function Axis({x,y,width,event=false,spacing=40,radius=27,ticksUp=false}) {
  const n=Math.floor(width/2/spacing);
  return <g data-axis="time" transform={`translate(${x} ${y})`} stroke={ink}>
    <path d={`M${-width/2} 0h${width}`} strokeWidth="6"/>
    {series(2*n+1,i=><path key={i} d={`M${(i-n)*spacing} 0v${(ticksUp?-1:1)*((i-n)%5?15:32)}`} strokeWidth="4"/>)}
    {event && <circle data-event="ring" r={radius} strokeWidth="10" fill={paper}/>}
  </g>;
}
export function InkLine({d,width=6,knockout=true}) {
  return <g fill="none" strokeLinecap="round">
    {knockout && <path d={d} stroke={paper} strokeWidth={width+10}/>}
    <path data-ink="path" d={d} stroke={ink} strokeWidth={width}/>
  </g>;
}

export function Card({state='original'}) {
  const filled=state==='filled';
  const message=state==='original'?'明天九点，车站见。':filled?'明天九点（按车站所在地时间），车站见。':'明天九点（按哪里的？），车站见。';
  return <g data-card={state}>
    <path d="M8 14H1532V243H8Z" opacity=".19"/>
    <path d="M0 0H1456L1520 64V230H0Z" fill="#fffdf7"/>
    <path d="M1456 0V64H1520" fill="#cbc9c1"/>
    <Type x={760} y={138} size={72} tracking={2}>{message}</Type>
    {filled && <path d="M460 169H995" stroke={red} strokeWidth="7"/>}
  </g>;
}
