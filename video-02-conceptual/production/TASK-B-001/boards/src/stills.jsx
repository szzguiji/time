import React from 'react';
import {registerRoot, Still, Img, staticFile} from 'remotion';
import {names} from './names.mjs';

function Board({name}) {
  return <Img width={1920} height={1080} src={staticFile(name+'.svg')}/>;
}
function Gallery() {
  return names.map(name=><Still key={name} id={name} width={1920} height={1080} component={Board} defaultProps={{name}}/>);
}
registerRoot(Gallery);
