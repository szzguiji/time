import React from 'react';
import {Composition,Img,staticFile,useCurrentFrame,registerRoot} from 'remotion';
function Film({files}){
  return <Img width={1920} height={1080} src={staticFile(files[useCurrentFrame()])}/>;
}
function Root(){
  return <Composition id="TestA" component={Film} durationInFrames={1680} width={1920} height={1080} fps={24}/>;
}
registerRoot(Root);
