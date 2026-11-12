'use strict';

const data = window.LESSON_DATA;
if (!data) {
  document.querySelector('main').textContent = 'The model data could not load. Keep lesson-data.js beside this HTML file, then reload.';
  throw new Error('Missing lesson-data.js');
}

const byId = id => document.getElementById(id);
const colors = {ink:'#182b40', muted:'#526477', line:'#d3dce5', dot:'#7d8996',
  get accent(){return getComputedStyle(document.body).getPropertyValue('--accent').trim();}};
const state = {
  screen:'model', model:0, network:0, language:0, line:false, selectedPoint:null, neuron:null,
  prompt:byId('prompt').value, generated:[], choices:[], finished:false, generationTimer:null,
  replayTimer:null, replayScreen:null,
};
const histories = {model:data.cars.history, network:data.energy.history, language:data.words.history};

function svgElement(tag, attributes={}, text='') {
  const node = document.createElementNS('http://www.w3.org/2000/svg', tag);
  for (const [key,value] of Object.entries(attributes)) node.setAttribute(key, value);
  if (text) node.textContent = text;
  return node;
}

function chart(id, {xmin,xmax,ymin,ymax,xlabel,ylabel,xticks,yticks}) {
  const svg = byId(id);
  svg.replaceChildren();
  const x = value => 66 + (value-xmin)/(xmax-xmin)*664;
  const y = value => 348 - (value-ymin)/(ymax-ymin)*304;
  for (const value of yticks) {
    svg.append(svgElement('line', {x1:66,y1:y(value),x2:730,y2:y(value),stroke:colors.line}));
    svg.append(svgElement('text', {x:54,y:y(value)+4,'text-anchor':'end'}, String(value)));
  }
  for (const value of xticks) svg.append(svgElement('text',{x:x(value),y:370,'text-anchor':'middle'},String(value)));
  svg.append(svgElement('line',{x1:66,y1:348,x2:730,y2:348,stroke:colors.dot}));
  svg.append(svgElement('text',{x:398,y:401,'text-anchor':'middle'},xlabel));
  svg.append(svgElement('text',{x:66,y:22},ylabel));
  return {svg,x,y};
}

function curve(plot, samples, fn, {stroke=colors.accent,dash='',width=3}={}) {
  const points = samples.map(value => `${plot.x(value)},${plot.y(fn(value))}`).join(' ');
  plot.svg.append(svgElement('polyline',{points,fill:'none',stroke,'stroke-width':width,'stroke-dasharray':dash}));
}
function range(start,end,count=150) {
  return Array.from({length:count},(_,i)=>start+(end-start)*i/(count-1));
}
function predictionMarker(plot,xvalue,yvalue,label) {
  plot.svg.append(svgElement('line',{x1:plot.x(xvalue),y1:348,x2:plot.x(xvalue),y2:plot.y(yvalue),stroke:colors.accent,'stroke-dasharray':'4 4'}));
  plot.svg.append(svgElement('circle',{cx:plot.x(xvalue),cy:plot.y(yvalue),r:7,fill:'white',stroke:colors.accent,'stroke-width':3}));
  const nearRight = plot.x(xvalue)>620;
  plot.svg.append(svgElement('text',{x:plot.x(xvalue)+(nearRight?-12:12),y:Math.max(38,plot.y(yvalue)-12),'text-anchor':nearRight?'end':'start',style:`fill:${colors.accent};font-weight:600`},label));
}

function renderCar() {
  const {speed,distance,train,history} = data.cars;
  const checkpoint = history[state.model];
  const [weight,adjustment] = checkpoint.parameters;
  const predict = value => 100*(weight*value/25+adjustment);
  const plot = chart('car-chart',{xmin:3,xmax:26,ymin:-15,ymax:130,xlabel:'Speed (mph)',ylabel:'Stopping distance (ft)',xticks:[5,10,15,20,25],yticks:[0,30,60,90,120]});
  if (state.line) curve(plot,range(4,25),predict);
  speed.forEach((value,index)=>{
    if (!train[index] && !byId('show-check').checked) return;
    const attrs = {fill:train[index]?colors.dot:'white',stroke:train[index]?colors.dot:colors.ink,'stroke-width':1.5,
      tabindex:0,role:'button','aria-label':`${value} mph, observed ${distance[index]} feet${train[index]?', training':', kept aside'}`,class:'point'};
    const point = train[index]
      ? svgElement('circle',{...attrs,cx:plot.x(value),cy:plot.y(distance[index]),r:4})
      : svgElement('rect',{...attrs,x:plot.x(value)-5,y:plot.y(distance[index])-5,width:10,height:10});
    const select = ()=>{state.selectedPoint=index; updatePointNote(predict);};
    point.addEventListener('click',select);
    point.addEventListener('keydown',event=>{if(event.key==='Enter'||event.key===' '){event.preventDefault();select();}});
    plot.svg.append(point);
  });
  const speedInput = Number(byId('speed').value);
  byId('speed-label').textContent = `${speedInput} mph`;
  byId('distance-result').textContent = state.line ? `${predict(speedInput).toFixed(1)} ft` : '—';
  if (state.line) predictionMarker(plot,speedInput,predict(speedInput),`${predict(speedInput).toFixed(1)} ft`);
  byId('show-line').hidden = state.line;
  byId('car-error').textContent = checkpoint.loss.toFixed(1);
  byId('car-parameters').textContent = `Multiplier: ${(weight*4).toFixed(2)} · Starting adjustment: ${(adjustment*100).toFixed(2)} ft`;
  updatePointNote(predict);
  renderLoss('car-loss',history,state.model);
  renderReplay('model');
}
function updatePointNote(predict) {
  if (state.selectedPoint===null) return;
  const i=state.selectedPoint;
  byId('car-point-note').textContent = state.line
    ? `${data.cars.speed[i]} mph: observed ${data.cars.distance[i]} ft · predicted ${predict(data.cars.speed[i]).toFixed(1)} ft`
    : `${data.cars.speed[i]} mph: observed ${data.cars.distance[i]} ft`;
}
function renderLoss(id,history,index) {
  const svg=byId(id); svg.replaceChildren();
  const max=history[0].loss*1.05;
  const points=history.slice(0,index+1).map((h,i)=>`${12+i/(history.length-1)*296},${86-h.loss/max*72}`).join(' ');
  svg.append(svgElement('line',{x1:12,y1:86,x2:308,y2:86,stroke:colors.line}));
  svg.append(svgElement('polyline',{points,fill:'none',stroke:colors.accent,'stroke-width':2}));
  svg.append(svgElement('circle',{cx:12+index/(history.length-1)*296,cy:86-history[index].loss/max*72,r:3,fill:colors.accent}));
  svg.append(svgElement('text',{x:12,y:110},'Epoch 0'));
  svg.append(svgElement('text',{x:308,y:110,'text-anchor':'end'},`Epoch ${history.at(-1).step}`));
}

function energyForward(temperature,weights) {
  const x=(temperature-20)/20;
  const hidden=weights['hidden.weight'].map((row,i)=>Math.max(0,row[0]*x+weights['hidden.bias'][i]));
  const contributions=hidden.map((value,i)=>value*weights['output.weight'][0][i]*30);
  const base=weights['output.bias'][0]*30;
  return {hidden,contributions,base,prediction:contributions[0]+contributions[1]+base};
}
function renderNetwork() {
  const {temperature,energy,train,straight,history}=data.energy;
  const checkpoint=history[state.network], weights=checkpoint.weights;
  const plot=chart('energy-chart',{xmin:-7,xmax:42,ymin:-2,ymax:28,xlabel:'Outside temperature (°C)',ylabel:'Daily energy (kWh)',xticks:[-5,5,15,25,35,40],yticks:[0,5,10,15,20,25]});
  temperature.forEach((value,i)=>{
    plot.svg.append(train[i]
      ? svgElement('circle',{cx:plot.x(value),cy:plot.y(energy[i]),r:4,fill:colors.dot})
      : svgElement('rect',{x:plot.x(value)-4,y:plot.y(energy[i])-4,width:8,height:8,fill:'white',stroke:colors.dot}));
  });
  const samples=range(-5,40);
  if(byId('show-straight').checked) curve(plot,samples,value=>straight[0]*value+straight[1],{stroke:colors.dot,dash:'7 5',width:2});
  curve(plot,samples,value=>energyForward(value,weights).prediction);
  if(state.neuron!==null) {
    curve(plot,samples,value=>energyForward(value,weights).contributions[state.neuron],{stroke:colors.ink,dash:'2 5',width:2});
    plot.svg.append(svgElement('text',{x:78,y:40},`Dotted: neuron ${state.neuron+1} contribution (kWh)`));
  }
  const value=Number(byId('temperature').value), result=energyForward(value,weights);
  predictionMarker(plot,value,result.prediction,`${result.prediction.toFixed(1)} kWh`);
  byId('temperature-label').textContent=`${value}°C`;
  byId('energy-result').textContent=`${result.prediction.toFixed(1)} kWh`;
  byId('energy-sum').textContent=`${result.contributions[0].toFixed(1)} + ${result.contributions[1].toFixed(1)} + ${result.base.toFixed(1)} starting adjustment = ${result.prediction.toFixed(1)} kWh`;
  byId('energy-error').textContent=checkpoint.loss.toFixed(2);
  for(let i=0;i<2;i++) byId(`neuron-${i+1}`).setAttribute('aria-pressed',String(state.neuron===i));
  renderNetworkDiagram(value,result);
  renderLoss('energy-loss',history,state.network);
  renderReplay('network');
}
function renderNetworkDiagram(temperature,result) {
  const svg=byId('network-diagram'); svg.replaceChildren();
  for(const y of [40,115]) {
    svg.append(svgElement('line',{x1:48,y1:78,x2:156,y2:y,stroke:colors.line,'stroke-width':2}));
    svg.append(svgElement('line',{x1:156,y1:y,x2:274,y2:78,stroke:colors.line,'stroke-width':2}));
  }
  const nodes=[{x:40,y:78,r:26,label:`${temperature}°C`},{x:156,y:40,r:26,label:result.contributions[0].toFixed(1)},
    {x:156,y:115,r:26,label:result.contributions[1].toFixed(1)},{x:278,y:78,r:30,label:result.prediction.toFixed(1)}];
  nodes.forEach((node,i)=>{
    svg.append(svgElement('circle',{cx:node.x,cy:node.y,r:node.r,fill:i===state.neuron+1&&state.neuron!==null?'#e3ebf3':'white',stroke:colors.accent,'stroke-width':1.5}));
    svg.append(svgElement('text',{x:node.x,y:node.y+4,'text-anchor':'middle',style:`fill:${colors.ink};font-weight:600`},node.label));
  });
  svg.append(svgElement('text',{x:156,y:8,'text-anchor':'middle'},'Contributions (kWh)'));
  svg.append(svgElement('text',{x:278,y:124,'text-anchor':'middle'},'kWh'));
}

function matrixVector(matrix,vector,bias) {
  return matrix.map((row,i)=>row.reduce((sum,w,j)=>sum+w*vector[j],bias[i]));
}
const vocab=data.words.vocabulary;
const tokenIds=Object.fromEntries(vocab.map((word,i)=>[word,i]));
function currentWords() {return [...state.prompt.split(' '),...state.generated];}
function contextIds() {
  const words=currentWords();
  return [...Array(3).fill('<start>'),...words].slice(-3).map(word=>tokenIds[word]);
}
function wordProbabilities() {
  const weights=data.words.history[state.language].weights;
  const embedding=contextIds().flatMap(id=>weights['embedding.weight'][id]);
  const hidden=matrixVector(weights['hidden.weight'],embedding,weights['hidden.bias']).map(Math.tanh);
  const scores=matrixVector(weights['output.weight'],hidden,weights['output.bias']);
  const max=Math.max(...scores), exps=scores.map(score=>Math.exp(score-max));
  const sum=exps.reduce((a,b)=>a+b,0);
  return exps.map(value=>value/sum);
}
function renderLanguage() {
  const sentence=byId('generated-text'); sentence.replaceChildren();
  const original=document.createElement('span'); original.className='original'; original.textContent=state.prompt[0].toUpperCase()+state.prompt.slice(1); sentence.append(original);
  state.generated.forEach(word=>{const span=document.createElement('span');span.className='new-word';span.textContent=` ${word}`;sentence.append(span);});
  byId('context-tokens').replaceChildren(...contextIds().map(id=>{const node=document.createElement('span');node.className='token';node.textContent=vocab[id];return node;}));
  const probabilities=wordProbabilities();
  const top=probabilities.map((value,id)=>({value,id})).sort((a,b)=>b.value-a.value).slice(0,6);
  byId('probability-bars').replaceChildren(...top.map(({value,id})=>{
    const row=document.createElement('div'); row.className='probability';
    const title=document.createElement('div');title.className='probability-title';
    const word=document.createElement('span');word.textContent=vocab[id];
    const percent=document.createElement('span');percent.textContent=`${(value*100).toFixed(1)}%`;
    title.append(word,percent);
    const track=document.createElement('div');track.className='bar-track';
    const fill=document.createElement('div');fill.className='bar-fill';fill.style.width=`${value*100}%`;
    track.append(fill);row.append(title,track);return row;
  }));
  byId('probability-note').textContent=`${vocab.length} possible tokens · probabilities sum to 100%.`;
  byId('word-loss').textContent=data.words.history[state.language].loss.toFixed(3);
  const trace=byId('word-trace');trace.replaceChildren();
  if(!state.choices.length) trace.textContent='Each choice will appear here with its probability.';
  state.choices.forEach(choice=>{const node=document.createElement('span');node.className='trace-token';node.textContent=`${choice.word} · ${(choice.probability*100).toFixed(1)}%`;trace.append(node);});
  byId('next-word').disabled=state.finished||state.generationTimer!==null;
  byId('continue').disabled=state.finished;
  byId('continue').textContent=state.generationTimer===null?'Continue':'Pause';
  renderReplay('language');
}
function generateWord() {
  if(state.finished) return;
  const probs=wordProbabilities();
  let id=probs.indexOf(Math.max(...probs));
  if(byId('selection').value==='sample') {
    const sample=Math.random();let cumulative=0;id=probs.length-1;
    for(let i=0;i<probs.length;i++){cumulative+=probs[i];if(sample<cumulative){id=i;break;}}
  }
  const word=vocab[id];
  state.choices.push({word,probability:probs[id]});
  if(word==='<end>'||word==='<start>') {
    state.finished=true;stopGeneration();
    byId('generation-status').textContent=word==='<end>'?'Sentence complete':'Start token selected; sequence stopped';
  } else {
    state.generated.push(word);
    byId('generation-status').textContent=`Added “${word}”`;
    if(state.generated.length>=24){state.finished=true;stopGeneration();byId('generation-status').textContent='Stopped at 24 generated words';}
  }
  renderLanguage();
}
function stopGeneration() {clearInterval(state.generationTimer);state.generationTimer=null;}
function resetText() {
  stopGeneration();state.prompt=byId('prompt').value;state.generated=[];state.choices=[];state.finished=false;
  byId('generation-status').textContent='Ready';renderLanguage();
}

function renderReplay(screen) {
  const checkpoint=histories[screen][state[screen]];
  byId(`${screen}-progress`).value=state[screen];
  byId(`${screen}-step`).textContent=`Epoch ${checkpoint.step} / ${histories[screen].at(-1).step}`;
  document.querySelector(`[data-play="${screen}"]`).textContent=state.replayScreen===screen?'Pause training':state[screen]===histories[screen].length-1?'Replay training':'Play training';
  document.querySelector(`[data-advance="${screen}"]`).disabled=state[screen]>=histories[screen].length-1;
}
function render(screen) {({model:renderCar,network:renderNetwork,language:renderLanguage})[screen]();}
function stopReplay() {
  clearInterval(state.replayTimer);state.replayTimer=null;
  const previous=state.replayScreen;state.replayScreen=null;
  if(previous) renderReplay(previous);
}
function setCheckpoint(screen,index) {
  state[screen]=Math.max(0,Math.min(histories[screen].length-1,index));
  if(screen==='model')state.line=true;
  if(screen==='language')resetText();else render(screen);
}
function playReplay(screen) {
  if(state.replayScreen===screen){stopReplay();return;}
  stopReplay();stopGeneration();
  if(state[screen]===histories[screen].length-1)setCheckpoint(screen,0);
  state.replayScreen=screen;renderReplay(screen);
  const interval=300;
  state.replayTimer=setInterval(()=>{
    setCheckpoint(screen,state[screen]+1);
    if(state[screen]>=histories[screen].length-1)stopReplay();
  },interval);
}
function showScreen(screen) {
  if(!histories[screen])screen='model';
  stopReplay();stopGeneration();state.screen=screen;
  document.body.dataset.screen=screen;
  for(const element of document.querySelectorAll('.screen'))element.hidden=element.id!==screen;
  for(const button of document.querySelectorAll('[data-screen]')) {
    if(button.dataset.screen===screen)button.setAttribute('aria-current','page');else button.removeAttribute('aria-current');
  }
  if(location.hash!==`#${screen}`)history.replaceState(null,'',`#${screen}`);
  render(screen);
}

document.querySelectorAll('[data-screen]').forEach(button=>button.addEventListener('click',()=>showScreen(button.dataset.screen)));
for(const screen of Object.keys(histories)) {
  byId(`${screen}-progress`).max=histories[screen].length-1;
  byId(`${screen}-progress`).addEventListener('input',event=>{stopReplay();setCheckpoint(screen,Number(event.target.value));});
  document.querySelector(`[data-play="${screen}"]`).addEventListener('click',()=>playReplay(screen));
  document.querySelector(`[data-advance="${screen}"]`).addEventListener('click',()=>{stopReplay();setCheckpoint(screen,state[screen]+1);});
  document.querySelector(`[data-reset="${screen}"]`).addEventListener('click',()=>{stopReplay();setCheckpoint(screen,0);});
}
byId('show-line').addEventListener('click',()=>{state.line=true;renderCar();});
byId('show-check').addEventListener('change',renderCar);
byId('speed').addEventListener('input',renderCar);
byId('show-straight').addEventListener('change',renderNetwork);
byId('temperature').addEventListener('input',renderNetwork);
for(let i=0;i<2;i++)byId(`neuron-${i+1}`).addEventListener('click',()=>{state.neuron=state.neuron===i?null:i;renderNetwork();});
byId('prompt').addEventListener('change',resetText);
byId('reset-text').addEventListener('click',resetText);
byId('next-word').addEventListener('click',()=>{stopReplay();generateWord();});
byId('continue').addEventListener('click',()=>{
  stopReplay();
  if(state.generationTimer!==null){stopGeneration();renderLanguage();return;}
  state.generationTimer=setInterval(generateWord,700);renderLanguage();
});
window.addEventListener('hashchange',()=>showScreen(location.hash.slice(1)));
document.addEventListener('visibilitychange',()=>{if(document.hidden){stopReplay();stopGeneration();if(state.screen==='language')renderLanguage();}});
byId('corpus').replaceChildren(...data.words.sentences.map(sentence=>{const li=document.createElement('li');li.textContent=sentence;return li;}));
showScreen(location.hash.slice(1)||'model');
