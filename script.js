const projects=[
 {title:'ProdTrack AI',status:'internship',label:'INTERNSHIP PROJECT',category:'PRODUCTION ANALYTICS',image:'assets/projects/prodtrack-ai.png',motif:'MACHINES / SHIFTS / SIGNAL',summary:'Production monitoring and analytics for making manual manufacturing processes easier to track and understand.',detail:'The internship letter describes digitized production processes, real-time monitoring, machine-wise performance tracking, shift-wise reporting, KPI dashboards, and data-driven operational insights. The demo, exact shipped scope, and technology stack are not linked yet.',features:['Machine tracking','Shift reports','KPI dashboards'],href:'https://github.com/pandeyy-jr/prodtrack-ai'},
 {title:'Football OS / Nexus',status:'exploring',label:'EXPLORING',category:'AI / FOOTBALL',image:'assets/projects/football-os.png',motif:'VIDEO / PLAYERS / TACTICS',summary:'An AI football analysis platform idea connecting match video with player tracking and tactical insight.',detail:'The original description includes video ingestion, PyAV frame extraction, YOLO11 Nano detection, coordinate mapping, temporal modeling, tactical graphs, and club memory. Project naming and implemented components need confirmation.',features:['Match video','Player tracking','Tactical insight'],href:'https://github.com/pandeyy-jr/nexus-fc'},
 {title:'CampuX',status:'in-progress',label:'IN PROGRESS · VERIFY',category:'EDTECH / STUDENT TOOLS',image:'assets/projects/campux.png',motif:'CAMPUS / PEOPLE / FLOW',summary:'A student-management platform concept for bringing attendance, assessments, and academic workflows into one place.',detail:'Discussed features include rosters, timetables, QR or geofenced attendance, imports, adaptive quizzes, and student/representative portals. Confirm which pieces are implemented before presenting them as shipped.',features:['Student workflows','Attendance','Assessments'],href:'https://github.com/pandeyy-jr/CampuX'},
 {title:'ECHORA',status:'exploring',label:'HACKATHON / VERIFY',category:'AI AGENTS / INDUSTRIAL',image:'assets/projects/echora.png',motif:'MEMORY / SIGNAL / RECALL',summary:'An industrial troubleshooting memory agent designed to keep useful incident experience available for future problems.',detail:'Earlier names include PlantMind and CHRONEX. The project is associated with an AI agents learning-from-hindsight challenge. Confirm final name, event, team roles, implementation, and outcome.',features:['Incident memory','Industrial context','Hindsight challenge']},
 {title:'FairShift',status:'concept',label:'CONCEPT',category:'WORKFORCE / FAIRNESS',image:'assets/projects/fairshift.png',motif:'PEOPLE / WORK / BALANCE',summary:'A workforce-fairness concept exploring clearer allocation and operational decisions in factories or colleges.',detail:'Associated with Prompt Wars 2026 in the original notes. Project maturity, event details, implemented features, and any result remain to be confirmed.',features:['Shift allocation','Transparent rates','Human review'],href:'https://github.com/pandeyy-jr/PROMPTWAR'},
 {title:'EasyXer0X',status:'concept',label:'PRODUCT CONCEPT',category:'CAMPUS / PRINTING',image:'assets/projects/easyxerox.png',motif:'UPLOAD / PRINT / PICKUP',summary:'A QR-based self-service printing concept for simplifying campus print jobs and collection.',detail:'The working flow includes PDF upload, print options such as colour and duplex, digital payment, and a planned physical kiosk. Build status, payment integration, and deployment are not confirmed.',features:['PDF upload','QR pickup','Campus printing']},
 {title:'Alumni Connect',status:'concept',label:'CONCEPT',category:'COMMUNITY / STORIES',image:'assets/projects/alumni-connect.png',motif:'PLACE / MEMORY / PEOPLE',summary:'An alumni reconnection concept built around profiles, shared places, memories, and voice stories.',detail:'Earlier ideas include Memory Lane, an interactive map, voice stories, and an admin view. These are concept directions, not claimed product features.',features:['Alumni profiles','Shared places','Voice stories']},
 {title:'Q System',status:'concept',label:'EARLY IDEA',category:'BUILD WITH AI / QUEUES',image:'assets/projects/q-system.png',motif:'A QUESTION TO DEFINE',summary:'A queue-related idea presented at a Build with AI event.',detail:'The exact problem, users, and workflow are not described in the original notes yet. No virtual token, wait-time, or notification feature is assumed.',features:['Queue-related idea','Build with AI','Workflow pending']},
 {title:'Infrastructure Automation Agent',status:'exploring',label:'EVENT CONCEPT · VERIFY',category:'AI / CLOUD OPERATIONS',image:'assets/projects/infrastructure-automation.png',motif:'PROVISION / MONITOR / REVIEW',summary:'A Paytm AI Hackathon challenge concept around AWS provisioning, infrastructure monitoring, and human-in-the-loop automation.',detail:'Confirm whether this became a team submission or completed prototype. It is kept distinct from the hackathon-organizing role.',features:['AWS provisioning','Infrastructure monitoring','Human review']},
 {title:'3D character rigging & skinning',status:'exploring',label:'ARTIFACT PENDING',category:'3D / CREATIVE TECHNOLOGY',image:'assets/projects/character-rigging.png',motif:'FORM / RIG / MOTION',summary:'Creative-technical work with character modeling, armatures, mesh binding, and weight painting.',detail:'Add the software, final artifact, and a work-in-progress or finished image when those source materials are available.',features:['Character form','Armatures','Mesh weight painting']},
 {title:'AI & data science experiments',status:'in-progress',label:'COURSEWORK · VERIFY',category:'AI / DATA SCIENCE',image:'assets/projects/ai-data-experiments.png',motif:'LEARN / MODEL / TEST',summary:'Experiments connected to studying Artificial Intelligence and Data Science.',detail:'Specific course projects, tools, and dates are not yet listed. Add only concrete experiments that can be shown and described.',features:['Coursework','Models','Experiments to document']}
];

const carousel=document.querySelector('#project-carousel');
const carouselStage=document.querySelector('#carousel-stage');
const cylinder=document.querySelector('#project-cylinder');
const activeProjectPanel=document.querySelector('#active-project');
let visibleProjects=[...projects],activeProjectIndex=0,dragRotation=0,dragStartX=0,dragging=false,dragMoved=false,dragLastX=0,dragLastTime=0,dragVelocity=0,wheelSettleTimer=0;
const wrapIndex=(index,length)=>((index%length)+length)%length;

function updateCylinderRotation(){
  if(!cylinder||!visibleProjects.length)return;
  const step=360/visibleProjects.length;
  const rotation=(-activeProjectIndex*step)+dragRotation;
  cylinder.style.setProperty('--cylinder-rotation',`${rotation}deg`);
  cylinder.querySelectorAll('.project-face').forEach((face,index)=>{
    const distance=Math.min(wrapIndex(index-activeProjectIndex,visibleProjects.length),wrapIndex(activeProjectIndex-index,visibleProjects.length));
    face.setAttribute('aria-pressed',String(index===activeProjectIndex));
    face.style.setProperty('--face-scale',Math.max(.52,1-distance*.115).toFixed(3));
    face.style.setProperty('--face-opacity',Math.max(.2,1-distance*.22).toFixed(3));
  });
}

function updateActiveProject(){
  if(!activeProjectPanel||!visibleProjects.length)return;
  const item=visibleProjects[activeProjectIndex];
  const number=String(activeProjectIndex+1).padStart(2,'0');
  const total=String(visibleProjects.length).padStart(2,'0');
  document.querySelector('#carousel-current').textContent=number;
  document.querySelector('#carousel-total').textContent=total;
  activeProjectPanel.innerHTML=`<div class="active-project-art"><img src="${item.image}" alt="" width="360" height="280" loading="eager" decoding="async"></div><div class="active-project-copy"><p class="eyebrow">${number} / ${total} · ${item.label}</p><h3>${item.title}</h3><p class="active-project-summary">${item.summary}</p><p class="active-project-detail">${item.detail}</p><div class="active-project-features" aria-label="Key features">${item.features.map(feature=>`<span>${feature}</span>`).join('')}</div></div><div class="active-project-meta"><span>${item.category}</span><b>${item.status.replaceAll('-',' ').toUpperCase()}</b>${item.href?`<a class="active-project-action" href="${item.href}" target="_blank" rel="noreferrer noopener">VIEW PROJECT <span>↗</span></a>`:''}</div>`;
  document.querySelectorAll('.carousel-dot').forEach((dot,index)=>{dot.setAttribute('aria-pressed',String(index===activeProjectIndex));dot.classList.toggle('is-active',index===activeProjectIndex)});
}

function layoutCylinder(){
  if(!cylinder)return;
  const faces=[...cylinder.querySelectorAll('.project-face')];
  const count=faces.length;
  if(!count)return;
  const faceWidth=faces[0].offsetWidth||270;
  const radius=count>2?faceWidth/(2*Math.tan(Math.PI/count)):faceWidth*.62;
  cylinder.style.setProperty('--cylinder-radius',`${radius}px`);
  cylinder.style.setProperty('--face-count',count);
  faces.forEach((face,index)=>face.style.setProperty('--face-angle',`${index*360/count}deg`));
  updateCylinderRotation();
}

function renderCylinder(){
  if(!cylinder)return;
  cylinder.innerHTML=visibleProjects.map((item,index)=>`<button class="project-face" type="button" data-index="${index}" aria-pressed="false" aria-label="Select ${item.title}, ${item.label}"><span class="face-top"><span>${String(index+1).padStart(2,'0')} / ${String(visibleProjects.length).padStart(2,'0')}</span><span class="face-state">${item.label}</span></span><img class="face-art" src="${item.image}" alt="" width="360" height="280" loading="eager" decoding="async"><span class="face-bottom"><span>${item.category}</span><strong>${item.title}</strong><span class="face-motif">${item.motif}</span></span>${item.href?'<span class="face-link-mark" aria-hidden="true">↗</span>':''}</button>`).join('');
  const pagination=document.querySelector('#carousel-pagination');
  if(pagination)pagination.innerHTML=visibleProjects.map((item,index)=>`<button class="carousel-dot" type="button" data-index="${index}" aria-label="Select project ${String(index+1).padStart(2,'0')}: ${item.title}" aria-pressed="${index===activeProjectIndex}"></button>`).join('');
  requestAnimationFrame(()=>{layoutCylinder();updateActiveProject()});
}

function selectProject(index){
  if(!visibleProjects.length)return;
  clearTimeout(wheelSettleTimer);
  activeProjectIndex=wrapIndex(index,visibleProjects.length);
  dragRotation=0;
  updateCylinderRotation();
  updateActiveProject();
}

renderCylinder();
document.querySelectorAll('.filter').forEach(button=>button.addEventListener('click',()=>{
  clearTimeout(wheelSettleTimer);dragRotation=0;
  document.querySelectorAll('.filter').forEach(other=>{other.classList.remove('is-active');other.setAttribute('aria-pressed','false')});
  button.classList.add('is-active');button.setAttribute('aria-pressed','true');
  const key=button.dataset.filter;
  const current=visibleProjects[activeProjectIndex];
  visibleProjects=key==='all'?[...projects]:projects.filter(item=>item.status===key);
  activeProjectIndex=Math.max(0,visibleProjects.findIndex(item=>item.title===current?.title));
  renderCylinder();
}));
document.querySelector('[data-carousel-prev]')?.addEventListener('click',()=>selectProject(activeProjectIndex-1));
document.querySelector('[data-carousel-next]')?.addEventListener('click',()=>selectProject(activeProjectIndex+1));
cylinder?.addEventListener('click',event=>{const face=event.target.closest('.project-face');if(face&&!dragMoved)selectProject(Number(face.dataset.index));dragMoved=false});
document.querySelector('#carousel-pagination')?.addEventListener('click',event=>{const dot=event.target.closest('.carousel-dot');if(dot)selectProject(Number(dot.dataset.index))});
cylinder?.addEventListener('keydown',event=>{if(event.key==='ArrowLeft'||event.key==='ArrowRight'){event.preventDefault();selectProject(activeProjectIndex+(event.key==='ArrowRight'?1:-1));cylinder.querySelector(`[data-index="${activeProjectIndex}"]`)?.focus()}});

if(carouselStage){
  carouselStage.addEventListener('pointerdown',event=>{if(event.button!==0||!event.isPrimary||event.target.closest('.carousel-arrow'))return;dragStartX=event.clientX;dragLastX=event.clientX;dragLastTime=performance.now();dragVelocity=0;dragging=true;dragMoved=false;dragRotation=0;carouselStage.classList.add('is-dragging')});
  carouselStage.addEventListener('pointermove',event=>{
    const bounds=carouselStage.getBoundingClientRect();
    const cursor=document.querySelector('#carousel-cursor');
    if(cursor){cursor.style.setProperty('--cursor-x',`${event.clientX-bounds.left}px`);cursor.style.setProperty('--cursor-y',`${event.clientY-bounds.top}px`);cursor.classList.add('is-visible')}
    if(!dragging)return;
    const now=performance.now(),delta=event.clientX-dragStartX,stepDelta=event.clientX-dragLastX;
    dragVelocity=stepDelta/Math.max(1,now-dragLastTime);dragLastX=event.clientX;dragLastTime=now;
    if(Math.abs(delta)>7){if(!dragMoved){carouselStage.setPointerCapture?.(event.pointerId);dragMoved=true}dragRotation=delta*.34;updateCylinderRotation()}
  });
  carouselStage.addEventListener('pointerleave',()=>document.querySelector('#carousel-cursor')?.classList.remove('is-visible'));
  const finishDrag=()=>{if(!dragging)return;dragging=false;carouselStage.classList.remove('is-dragging');if(dragMoved){const momentumAge=performance.now()-dragLastTime,momentum=momentumAge<80?Math.max(-28,Math.min(28,dragVelocity*95)):0;dragRotation+=momentum;const step=360/Math.max(1,visibleProjects.length);activeProjectIndex=wrapIndex(activeProjectIndex-Math.round(dragRotation/step),visibleProjects.length);dragRotation=0;updateCylinderRotation();updateActiveProject();setTimeout(()=>{dragMoved=false},100)}else dragRotation=0};
  carouselStage.addEventListener('pointerup',finishDrag);
  carouselStage.addEventListener('pointercancel',finishDrag);
  carouselStage.addEventListener('keydown',event=>{if(event.target!==carouselStage)return;if(event.key==='ArrowLeft'||event.key==='ArrowRight'){event.preventDefault();selectProject(activeProjectIndex+(event.key==='ArrowRight'?1:-1))}});
}

// Horizontal trackpad or Shift+wheel input rotates the gallery; vertical wheel input remains page scroll.
carousel?.addEventListener('wheel',event=>{
  const horizontal= Math.abs(event.deltaX)>Math.abs(event.deltaY)*.7 ? event.deltaX : event.shiftKey ? event.deltaY : 0;
  if(!horizontal)return;
  event.preventDefault();
  dragRotation-=horizontal*.22;
  updateCylinderRotation();
  clearTimeout(wheelSettleTimer);
  wheelSettleTimer=setTimeout(()=>{
    const step=360/Math.max(1,visibleProjects.length);
    activeProjectIndex=wrapIndex(activeProjectIndex-Math.round(dragRotation/step),visibleProjects.length);
    dragRotation=0;
    updateCylinderRotation();
    updateActiveProject();
  },120);
},{passive:false});

const menuButton=document.querySelector('.menu-button'),menu=document.querySelector('.menu-panel');
function setMenu(open){menuButton.setAttribute('aria-expanded',String(open));menuButton.setAttribute('aria-label',open?'Close menu':'Open menu');menu.setAttribute('aria-hidden',String(!open));menu.classList.toggle('open',open);document.body.classList.toggle('menu-open',open)}
menuButton.addEventListener('click',()=>setMenu(menuButton.getAttribute('aria-expanded')!=='true'));
menu.addEventListener('click',event=>{if(event.target.closest('a'))setMenu(false)});addEventListener('keydown',event=>{if(event.key==='Escape')setMenu(false)});

const sequence=document.querySelector('.hero-sequence'),heroFrameEl=sequence?.querySelector('.hero-frame'),reduceMotion=matchMedia('(prefers-reduced-motion: reduce)');let heroFramePending=false;
function updateHero(){if(!sequence||!heroFrameEl)return;const box=sequence.getBoundingClientRect(),travel=Math.max(1,sequence.offsetHeight-innerHeight),progress=reduceMotion.matches?0:Math.max(0,Math.min(1,-box.top/travel)),morph=reduceMotion.matches?0:Math.min(1,progress/.67),scale=1-morph*(innerWidth<760?.2:.44);document.documentElement.style.setProperty('--hero-progress',progress.toFixed(3));heroFrameEl.style.transform=`scale(${scale})`;heroFrameEl.style.borderRadius=`${14*morph}px`;document.body.classList.toggle('hero-dark-transition',progress>.45&&progress<.99);heroFramePending=false}
addEventListener('scroll',()=>{if(!heroFramePending){requestAnimationFrame(updateHero);heroFramePending=true}},{passive:true});addEventListener('resize',updateHero,{passive:true});reduceMotion.addEventListener?.('change',updateHero);updateHero();

const siteHeader=document.querySelector('.site-header');
const darkSections=[...document.querySelectorAll('.message-section,.milestones-section,.work-section')];
if(siteHeader&&'IntersectionObserver' in window){
  const activeDark=new Set();
  const toneObserver=new IntersectionObserver(entries=>{entries.forEach(entry=>entry.isIntersecting?activeDark.add(entry.target):activeDark.delete(entry.target));siteHeader.classList.toggle('header-on-dark',activeDark.size>0)},{threshold:.18});
  darkSections.forEach(section=>toneObserver.observe(section));
}

addEventListener('resize',layoutCylinder,{passive:true});

const agenticCanvas=document.querySelector('#agentic-canvas');
const agenticSection=agenticCanvas?.closest('.work-section');
if(agenticCanvas&&agenticSection){
  const context=agenticCanvas.getContext('2d');
  if(context){
    let networkNodes=[],networkWidth=1,networkHeight=1,networkDpr=1,networkFrame=0,networkActive=false,pointerX=.5,pointerY=.5,archiveMotionFrame=0;
    const archiveAtmosphere=document.querySelector('#archive-atmosphere');
    const archiveObjects=[...(archiveAtmosphere?.querySelectorAll('.archive-object')||[])];
    const updateArchiveParallax=()=>{
      if(!archiveObjects.length)return;
      const bounds=agenticSection.getBoundingClientRect();
      const progress=Math.max(0,Math.min(1,(innerHeight-bounds.top)/Math.max(1,innerHeight+bounds.height)));
      const scrollShift=reduceMotion.matches?0:(.5-progress)*34;
      const px=reduceMotion.matches?0:(pointerX-.5)*2;
      const py=reduceMotion.matches?0:(pointerY-.5)*2;
      archiveObjects.forEach(object=>{
        const depth=Number(object.dataset.depth)||.4;
        object.style.setProperty('--archive-x',`${(px*15*depth).toFixed(1)}px`);
        object.style.setProperty('--archive-y',`${(py*10*depth+scrollShift*depth).toFixed(1)}px`);
      });
    };
    const scheduleArchiveParallax=()=>{if(archiveMotionFrame)return;archiveMotionFrame=requestAnimationFrame(()=>{archiveMotionFrame=0;updateArchiveParallax()})};
    const makeNodes=()=>Array.from({length:34},(_,index)=>({x:Math.random(),y:Math.random(),vx:(Math.random()-.5)*.00012,vy:(Math.random()-.5)*.00012,phase:index*.71,radius:1+Math.random()*1.6,agent:index%6===0}));
    const resizeNetwork=()=>{const bounds=agenticSection.getBoundingClientRect();networkWidth=Math.max(1,bounds.width);networkHeight=Math.max(1,bounds.height);networkDpr=Math.min(devicePixelRatio||1,1.5);agenticCanvas.width=Math.round(networkWidth*networkDpr);agenticCanvas.height=Math.round(networkHeight*networkDpr);agenticCanvas.style.width=`${networkWidth}px`;agenticCanvas.style.height=`${networkHeight}px`;context.setTransform(networkDpr,0,0,networkDpr,0,0);networkNodes=makeNodes();scheduleArchiveParallax();drawNetwork(performance.now())};
    const drawNetwork=now=>{if(!context)return;context.clearRect(0,0,networkWidth,networkHeight);const time=reduceMotion.matches?0:now*.00018;const points=networkNodes.map(node=>{if(!reduceMotion.matches){node.x+=node.vx;node.y+=node.vy;if(node.x<-.03)node.x=1.03;if(node.x>1.03)node.x=-.03;if(node.y<-.03)node.y=1.03;if(node.y>1.03)node.y=-.03}return{x:node.x*networkWidth+Math.sin(time+node.phase)*7+(pointerX-.5)*14,y:node.y*networkHeight+Math.cos(time*.8+node.phase)*7+(pointerY-.5)*14,node}});for(let i=0;i<points.length;i++){for(let j=i+1;j<points.length;j++){const a=points[i],b=points[j],dx=a.x-b.x,dy=a.y-b.y,distance=Math.hypot(dx,dy);if(distance<175){const alpha=(1-distance/175)*.17;context.strokeStyle=`rgba(210,255,0,${alpha})`;context.lineWidth=.7;context.beginPath();context.moveTo(a.x,a.y);context.lineTo(b.x,b.y);context.stroke()}}}points.forEach(({x,y,node})=>{const pulse=node.agent ? 0.35 + 0.22 * Math.sin(time*3+node.phase) : 0;context.beginPath();context.fillStyle=node.agent?`rgba(210,255,0,${.55+pulse})`:'rgba(227,235,208,.42)';context.arc(x,y,node.radius+(node.agent?Math.max(0,pulse*2):0),0,Math.PI*2);context.fill();if(node.agent){context.beginPath();context.strokeStyle='rgba(210,255,0,.15)';context.arc(x,y,8+Math.sin(time*2+node.phase)*2,0,Math.PI*2);context.stroke()}});if(networkActive&&!document.hidden&&!reduceMotion.matches)networkFrame=requestAnimationFrame(drawNetwork)};
    const networkObserver=new IntersectionObserver(entries=>{networkActive=entries[0]?.isIntersecting??false;archiveAtmosphere?.classList.toggle('is-active',networkActive&&!reduceMotion.matches);if(networkActive&&!reduceMotion.matches&&!document.hidden){cancelAnimationFrame(networkFrame);networkFrame=requestAnimationFrame(drawNetwork)}else{cancelAnimationFrame(networkFrame);drawNetwork(performance.now())}scheduleArchiveParallax()},{threshold:.02});
    networkObserver.observe(agenticSection);new ResizeObserver(resizeNetwork).observe(agenticSection);resizeNetwork();
    agenticSection.addEventListener('pointermove',event=>{const bounds=agenticSection.getBoundingClientRect();pointerX=(event.clientX-bounds.left)/bounds.width;pointerY=(event.clientY-bounds.top)/bounds.height;scheduleArchiveParallax()},{passive:true});
    addEventListener('scroll',scheduleArchiveParallax,{passive:true});
    document.addEventListener('visibilitychange',()=>{if(document.hidden)cancelAnimationFrame(networkFrame);else if(networkActive&&!reduceMotion.matches)networkFrame=requestAnimationFrame(drawNetwork)});
    reduceMotion.addEventListener?.('change',()=>{cancelAnimationFrame(networkFrame);drawNetwork(performance.now());archiveAtmosphere?.classList.toggle('is-active',networkActive&&!reduceMotion.matches);scheduleArchiveParallax();if(!reduceMotion.matches&&networkActive)networkFrame=requestAnimationFrame(drawNetwork)});
  }
}

const journeyStage=document.querySelector('#journey-carousel');
const journeyCards=[...document.querySelectorAll('[data-journey-card]')];
const journeyCaption=document.querySelector('#journey-caption');
const journeyCurrent=document.querySelector('#journey-current');
const journeyTotal=document.querySelector('#journey-total');
const journeyProgress=document.querySelector('#journey-progress');
if(journeyStage&&journeyCards.length&&journeyCaption){
  let journeyIndex=0,journeyPointerX=0,journeyPointerTime=0,journeyPointerId=null,journeyDragging=false,journeyWasDragged=false,journeyDragDelta=0,journeyCaptureTarget=null,journeyClickGuardTimer=0,journeyWheelDelta=0,journeyWheelTimer=0;
  const wrapJourneyIndex=index=>((Math.round(index)%journeyCards.length)+journeyCards.length)%journeyCards.length;
  const journeyMetrics=()=>{
    const mobile=matchMedia('(max-width: 620px)').matches;
    const cardWidth=parseFloat(getComputedStyle(journeyCards[0]).width)||240;
    const stageWidth=journeyStage.clientWidth||innerWidth;
    const angleStep=(mobile?360:200)/journeyCards.length;
    const radius=mobile?Math.min(stageWidth*.8,cardWidth*1.35):Math.min(stageWidth*.47,cardWidth*2.2);
    const stepPixels=Math.max(56,radius*angleStep*Math.PI/180);
    return{mobile,angleStep,radius,stepPixels};
  };
  function renderJourney(position=journeyIndex){
    const{mobile,angleStep,radius}=journeyMetrics();
    journeyCards.forEach((card,i)=>{
      let offset=i-position;
      offset=((offset+journeyCards.length/2)%journeyCards.length+journeyCards.length)%journeyCards.length-journeyCards.length/2;
      const distance=Math.abs(offset);
      const angle=offset*angleStep*Math.PI/180;
      const angleDegrees=offset*angleStep;
      const x=Math.sin(angle)*radius;
      const z=(Math.cos(angle)-1)*radius;
      const scale=Math.max(mobile?.5:.46,1-distance*(mobile?.075:.07));
      const curveY=distance*distance*(mobile?.65:1.15);
      card.style.transform=`translate(-50%,-50%) translateX(${x}px) translateY(${curveY}px) translateZ(${z}px) rotateY(${-angleDegrees}deg) scale(${scale})`;
      card.style.opacity=String(Math.max(mobile?.34:.28,1-distance*(mobile?.105:.1)));
      card.style.zIndex=String(100-Math.round(distance*7));
      card.classList.toggle('is-active',distance<.5);
      card.setAttribute('role','button');
      card.setAttribute('aria-current',i===journeyIndex?'true':'false');
      card.setAttribute('aria-hidden','false');
      card.setAttribute('aria-label',`${String(i+1).padStart(2,'0')} of ${journeyCards.length}: ${card.querySelector('.milestone-card-copy h3')?.textContent.trim().replace(/\s+/g,' ')||'Journey chapter'}`);
      card.tabIndex=i===journeyIndex?0:-1;
      card.style.pointerEvents='auto';
    });
  }
  function showJourney(index){
    journeyIndex=wrapJourneyIndex(index);
    renderJourney(journeyIndex);
    const source=journeyCards[journeyIndex].querySelector('.milestone-card-copy');
    const topLine=journeyCards[journeyIndex].querySelector('.milestone-card-top')?.textContent||'';
    const yearSource=`${topLine} ${source.querySelector('.milestone-tag')?.textContent||''}`;
    const year=yearSource.match(/\b(?:19|20)\d{2}(?:\s*[—–-]\s*(?:\d{2}|\d{4}))?\b/)?.[0];
    const meta=document.createElement('div');
    meta.className='journey-caption-meta';
    const chapter=document.createElement('span');
    const category=journeyCards[journeyIndex].querySelector('.milestone-card-top span:first-child')?.textContent.split('/')[1]?.trim()||'MILESTONE';
    chapter.textContent=`${String(journeyIndex+1).padStart(2,'0')} / ${category}`;
    meta.append(chapter);
    if(year){const date=document.createElement('span');date.textContent=year;meta.append(date)}
    journeyCaption.classList.add('is-updating');
    journeyCaption.replaceChildren(meta,source.cloneNode(true));
    requestAnimationFrame(()=>journeyCaption.classList.remove('is-updating'));
    if(journeyCurrent)journeyCurrent.textContent=String(journeyIndex+1).padStart(2,'0');
    if(journeyTotal)journeyTotal.textContent=String(journeyCards.length).padStart(2,'0');
    if(journeyProgress)journeyProgress.style.width=`${((journeyIndex+1)/journeyCards.length)*100}%`;
  }
  journeyCards.forEach((card,i)=>card.addEventListener('click',()=>{
    if(journeyWasDragged){journeyWasDragged=false;return}
    showJourney(i);
  }));
  document.querySelector('[data-journey-prev]')?.addEventListener('click',()=>showJourney(journeyIndex-1));
  document.querySelector('[data-journey-next]')?.addEventListener('click',()=>showJourney(journeyIndex+1));
  journeyStage.addEventListener('keydown',event=>{
    if(event.key==='ArrowLeft'||event.key==='ArrowRight'){
      event.preventDefault();showJourney(journeyIndex+(event.key==='ArrowRight'?1:-1));
      journeyCards[journeyIndex].focus({preventScroll:true});
    }else if(event.key==='Home'||event.key==='End'){
      event.preventDefault();showJourney(event.key==='Home'?0:journeyCards.length-1);journeyCards[journeyIndex].focus({preventScroll:true});
    }
  });
  journeyStage.addEventListener('pointerdown',event=>{
    if(!event.isPrimary||event.button!==0||event.target.closest('button,a'))return;
    clearTimeout(journeyClickGuardTimer);
    clearTimeout(journeyWheelTimer);journeyWheelDelta=0;journeyStage.classList.remove('is-dragging');
    journeyDragging=true;journeyWasDragged=false;journeyPointerId=event.pointerId;journeyPointerX=event.clientX;journeyPointerTime=performance.now();journeyDragDelta=0;
    journeyCaptureTarget=event.target.closest('[data-journey-card]')||journeyStage;
    journeyCaptureTarget.setPointerCapture?.(event.pointerId);
  });
  journeyStage.addEventListener('pointermove',event=>{
    if(!journeyDragging||event.pointerId!==journeyPointerId)return;
    journeyDragDelta=event.clientX-journeyPointerX;
    if(Math.abs(journeyDragDelta)>4){
      journeyWasDragged=Math.abs(journeyDragDelta)>8;
      journeyStage.classList.add('is-dragging');
      const{stepPixels}=journeyMetrics();
      renderJourney(journeyIndex-journeyDragDelta/stepPixels);
    }
  });
  journeyStage.addEventListener('pointerup',event=>{
    if(!journeyDragging||event.pointerId!==journeyPointerId)return;
    journeyDragging=false;
    journeyPointerId=null;
    const delta=event.clientX-journeyPointerX;
    const elapsed=Math.max(1,performance.now()-journeyPointerTime);
    const velocity=delta/elapsed;
    const{stepPixels}=journeyMetrics();
    const projected=delta+Math.max(-stepPixels*.72,Math.min(stepPixels*.72,velocity*110));
    let movement=Math.round(projected/stepPixels);
    if(Math.abs(projected)>stepPixels*.3&&movement===0)movement=Math.sign(projected);
    movement=Math.max(-3,Math.min(3,movement));
    journeyStage.classList.remove('is-dragging');
    if(Math.abs(delta)>8){
      journeyWasDragged=true;
      journeyClickGuardTimer=setTimeout(()=>{journeyWasDragged=false},180);
    }
    if(movement)showJourney(journeyIndex-movement);
    else renderJourney(journeyIndex);
    journeyDragDelta=0;journeyCaptureTarget=null;
  });
  journeyStage.addEventListener('pointercancel',event=>{
    if(!journeyDragging||event.pointerId!==journeyPointerId)return;
    journeyDragging=false;journeyPointerId=null;journeyWasDragged=false;clearTimeout(journeyClickGuardTimer);
    journeyStage.classList.remove('is-dragging');journeyDragDelta=0;journeyCaptureTarget=null;renderJourney(journeyIndex);
  });
  journeyStage.addEventListener('wheel',event=>{
    if(event.ctrlKey||journeyDragging)return;
    const delta=event.deltaX||(event.shiftKey?event.deltaY:0);
    if(!delta)return;
    event.preventDefault();
    journeyWheelDelta+=delta;
    journeyStage.classList.add('is-dragging');
    const{stepPixels}=journeyMetrics();
    renderJourney(journeyIndex-journeyWheelDelta/stepPixels);
    clearTimeout(journeyWheelTimer);
    journeyWheelTimer=setTimeout(()=>{
      const movement=Math.max(-3,Math.min(3,Math.round(journeyWheelDelta/stepPixels)||((Math.abs(journeyWheelDelta)>stepPixels*.3)?Math.sign(journeyWheelDelta):0)));
      journeyStage.classList.remove('is-dragging');
      if(movement)showJourney(journeyIndex-movement);
      else renderJourney(journeyIndex);
      journeyWheelDelta=0;
    },130);
  },{passive:false});
  addEventListener('resize',()=>renderJourney(journeyIndex),{passive:true});
  showJourney(0);
}

const contactFooter=document.querySelector('.contact-section');
if(contactFooter){
  const footerMotion=matchMedia('(prefers-reduced-motion: reduce)');
  if(footerMotion.matches||!('IntersectionObserver' in window))contactFooter.classList.add('is-visible');
  else{
    document.body.classList.add('has-footer-reveal');
    const footerReveal=new IntersectionObserver(entries=>{
      if(entries.some(entry=>entry.isIntersecting)){
        contactFooter.classList.add('is-visible');
        footerReveal.disconnect();
      }
    },{threshold:.12});
    footerReveal.observe(contactFooter);
  }
}
