(()=>{
 const $=id=>document.getElementById(id);
 const launch=$('aiLaunch'),panel=$('assistant'),messages=$('aiMessages'),status=$('aiStatus');
 if(!launch||!panel)return;
 const STORAGE='explorepk_ai_sessions_v1';
 let serverReady=false,history=[],busy=false,agentContext=null,currentId=null,sessions=[];
 try{sessions=JSON.parse(localStorage.getItem(STORAGE)||'[]');if(!Array.isArray(sessions))sessions=[];}catch{sessions=[]}
 const save=()=>{try{localStorage.setItem(STORAGE,JSON.stringify(sessions.slice(0,60)))}catch(e){setStatus('Chat history could not be saved in this browser.')}};
 const stamp=()=>new Date().toLocaleString([], {month:'short',day:'numeric',hour:'2-digit',minute:'2-digit'});
 const titleFor=ctx=>ctx?(ctx.type==='city'?ctx.name+' · '+ctx.region:ctx.name+' · Province'):'Pakistan · General';
 const activeSession=()=>sessions.find(x=>x.id===currentId);
 const updateSession=()=>{const x=activeSession();if(!x)return;x.history=history;x.context=agentContext;x.updated=Date.now();save();renderSessions()};
 const renderSessions=()=>{
  const list=$('aiHistoryList');if(!list)return;
  $('aiHistoryCount').textContent=sessions.length;
  list.innerHTML='';
  if(!sessions.length){list.innerHTML='<div class="aiHistoryEmpty">Your conversations will appear here. Start a chat to build your history.</div>';return}
  sessions.slice().sort((a,b)=>(b.updated||0)-(a.updated||0)).forEach(x=>{
   const b=document.createElement('button');b.type='button';b.className='aiHistoryItem'+(x.id===currentId?' active':'');
   const icon=document.createElement('span');icon.className='historyIcon';icon.textContent=x.context?.type==='city'?'⌖':x.context?.type==='province'?'◈':'✦';
   const txt=document.createElement('span');txt.className='historyText';const strong=document.createElement('strong');strong.textContent=x.title||'New conversation';const small=document.createElement('small');small.textContent=x.context?titleFor(x.context)+' · '+new Date(x.updated||Date.now()).toLocaleDateString():'General chat · '+new Date(x.updated||Date.now()).toLocaleDateString();txt.append(strong,small);b.append(icon,txt);b.addEventListener('click',()=>loadSession(x.id));list.appendChild(b);
  });
 };
 const add=(text,who='bot',tag='')=>{
   const el=document.createElement('div');el.className='aiMsg '+who;if(who==='bot')setMD(el,text);else el.textContent=text;
   if(tag){const t=document.createElement('span');t.className='toolTag';t.textContent=tag;el.appendChild(t)}
   messages.appendChild(el);messages.scrollTop=messages.scrollHeight;
   const x=activeSession();if(x){x.display=x.display||[];x.display.push({text,who,tag});x.updated=Date.now();if(who==='user'&&(!x.userStarted)){x.title=text.slice(0,46)+(text.length>46?'…':'');x.userStarted=true}save();renderSessions()}
   return el;
 };
 const setStatus=t=>status.textContent=t;
 const renderDisplay=items=>{messages.innerHTML='';(items||[]).forEach(m=>{const el=document.createElement('div');el.className='aiMsg '+(m.who||'bot');if((m.who||'bot')==='bot')setMD(el,m.text||'');else el.textContent=m.text||'';if(m.tag){const t=document.createElement('span');t.className='toolTag';t.textContent=m.tag;el.appendChild(t)}messages.appendChild(el)});messages.scrollTop=messages.scrollHeight};
 const setHeader=()=>{
  const title=agentContext?('Ask AI about '+agentContext.name):'Pakistan AI Travel Guide';
  panel.querySelector('.aiHead strong').textContent=title;
  panel.querySelector('.aiHead small').textContent=agentContext?('Place-aware AI guide · '+agentContext.name+(agentContext.type==='city'?' · '+agentContext.region:'')):'Your ExplorePK AI companion · Ask, explore and plan';
  $('aiInput').placeholder=agentContext?'Ask anything about '+agentContext.name+'…':'Ask ExplorePK anything…';
 };
 const createSession=ctx=>{
  agentContext=ctx||null;history=[];currentId='chat-'+Date.now()+'-'+Math.random().toString(36).slice(2,7);
  const x={id:currentId,title:titleFor(agentContext),context:agentContext,history:[],display:[],updated:Date.now(),userStarted:false};sessions.unshift(x);
  setHeader();renderDisplay([]);add(agentContext?('Welcome! This is your dedicated '+agentContext.type+' chat for '+agentContext.name+'. Ask me about its history, geography, culture, languages, food, economy, education, places to visit or travel planning. I will keep this place as the focus of our conversation.'):'Welcome to ExplorePK! Ask me about Pakistan, discover places, compare regions or plan a trip. Your conversations are saved here so you can return to them anytime.');
  renderSessions();save();
 };
 const loadSession=id=>{
  const x=sessions.find(v=>v.id===id);if(!x)return;
  currentId=id;agentContext=x.context||null;history=x.history||[];setHeader();renderDisplay(x.display||[]);renderSessions();setStatus('Conversation restored');
 };
 window.openExploreAgent=ctx=>{
  const match=sessions.find(x=>JSON.stringify(x.context||null)===JSON.stringify(ctx||null)&&x.id===currentId);
  if(!match)createSession(ctx);else loadSession(match.id);
  panel.classList.add('open');panel.setAttribute('role','dialog');panel.setAttribute('aria-modal','true');setTimeout(()=>$('aiInput').focus(),80);
 };
 const openGeneral=()=>{const x=sessions.find(v=>!v.context);if(x)loadSession(x.id);else createSession(null);panel.classList.add('open');panel.setAttribute('role','dialog');panel.setAttribute('aria-modal','true');$('aiInput').focus()};
 launch.addEventListener('click',openGeneral);
 $('newAiChat').addEventListener('click',()=>{createSession(agentContext);$('aiInput').focus()});
 $('aiClose').addEventListener('click',()=>{panel.classList.remove('open');panel.removeAttribute('aria-modal')});
 renderSessions();
 fetch('/api/health').then(r=>r.ok?r.json():Promise.reject()).then(d=>{serverReady=!!d.ready;setStatus(serverReady?'Secure AI connected':'AI service unavailable')}).catch(()=>{serverReady=false;setStatus('Secure AI service not configured')});
 if(sessions.length){loadSession(sessions.slice().sort((a,b)=>(b.updated||0)-(a.updated||0))[0].id)}else createSession(null);
 const tools=[{functionDeclarations:[
  {name:'list_regions',description:'List provinces and administrative regions available in the map.',parameters:{type:'OBJECT',properties:{},required:[]}},
  {name:'search_cities',description:'Search cities by name or within a region.',parameters:{type:'OBJECT',properties:{query:{type:'STRING'},region:{type:'STRING'}},required:[]}},
  {name:'get_region_overview',description:'Get region name, language label and mapped cities.',parameters:{type:'OBJECT',properties:{region:{type:'STRING'}},required:['region']}},
  {name:'show_place_on_map',description:'Move the interactive map to a province or city.',parameters:{type:'OBJECT',properties:{place:{type:'STRING'}},required:['place']}},
  {name:'build_trip_outline',description:'Create a draft route using cities in map data only.',parameters:{type:'OBJECT',properties:{region:{type:'STRING'},days:{type:'INTEGER'},interests:{type:'STRING'}},required:['region','days']}}
 ]}];
 const regionMatch=s=>{const q=String(s||'').toLowerCase().replace(/[^a-z]/g,'');return PROV.features.find(p=>p.properties.id.replace(/-/g,'')===q||p.properties.name.toLowerCase().replace(/[^a-z]/g,'')===q||(q==='kpk'&&p.properties.id==='khyber-pakhtunkhwa')||(q==='gb'&&p.properties.id==='gilgit-baltistan'))};
 function runTool(name,args){
  if(name==='list_regions')return PROV.features.map(p=>({name:p.properties.name,id:p.properties.id}));
  if(name==='search_cities'){const q=String(args.query||'').toLowerCase(),r=args.region?regionMatch(args.region):null;return CITIES.filter(c=>(!q||c[0].toLowerCase().includes(q))&&(!r||c[3]===r.properties.id)).slice(0,35).map(c=>({city:c[0],region:PN[c[3]]}))}
  if(name==='get_region_overview'){const r=regionMatch(args.region);if(!r)return {error:'Region not found. Use list_regions.'};return {region:r.properties.name,language:LANG[r.properties.id]||'Not specified in map data',cities:CITIES.filter(c=>c[3]===r.properties.id).sort((a,b)=>b[5]-a[5]).slice(0,30).map(c=>c[0]),mappedCityCount:CITIES.filter(c=>c[3]===r.properties.id).length}}
  if(name==='show_place_on_map'){const q=String(args.place||'').toLowerCase().trim(),r=regionMatch(q);if(r){show(r.properties.id,'province');return {success:true,opened:r.properties.name+' on map'}}const c=CITIES.find(c=>c[0].toLowerCase()===q)||CITIES.find(c=>c[0].toLowerCase().includes(q));if(c){show(c[3],'city',c[0]);return {success:true,opened:c[0]+', '+PN[c[3]]+' on map'}}return {success:false,message:'Place not found in map data.'}}
  if(name==='build_trip_outline'){const r=regionMatch(args.region);if(!r)return {error:'Region not found in map data.'};const days=Math.max(1,Math.min(7,Number(args.days)||1)),cs=CITIES.filter(c=>c[3]===r.properties.id).sort((a,b)=>b[5]-a[5]);return {region:r.properties.name,days,interests:args.interests||'General exploration',draftStops:cs.slice(0,Math.min(days*2,cs.length)).map(c=>c[0]),note:'Draft based on mapped cities only; attractions, transport, hours and travel times are not verified.'}}
  return {error:'Unknown tool'};
 }
 async function askGemini(userText){
  if(!serverReady){add('The secure AI service is not available yet. Please try again shortly.','bot');setStatus('AI service unavailable');return}
  if(busy)return;busy=true;setStatus('ExplorePK is thinking…');history.push({role:'user',parts:[{text:userText}]});updateSession();let completed=false,toolLog=[];
  try{
   for(let turn=0;turn<10;turn++){
    const res=await fetch('/api/gemini',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({systemInstruction:{parts:[{text:`You are ExplorePK, a polished, knowledgeable, conversational Pakistan guide. Current focus: ${agentContext?JSON.stringify(agentContext):'Pakistan generally'}. Treat this as an ongoing chat, remember prior turns, answer in useful depth, ask clarifying questions when needed and tailor answers to the selected place. Cover history, geography, culture, language, food, economy, education, tourism and practical context. Use map tools when they help. Never invent live opening hours, prices, road conditions, safety alerts, travel times or availability. Clearly label uncertain or changing information.`}]},contents:history,tools,toolConfig:{functionCallingConfig:{mode:turn>=8?'NONE':'AUTO'}}})});
    if(!res.ok){const t=await res.text();throw new Error('Gemini request failed ('+res.status+'): '+t.slice(0,240))}
    const data=await res.json(),parts=data.candidates?.[0]?.content?.parts||[];if(!parts.length)throw new Error('The AI returned an empty response.');history.push({role:'model',parts});
    const calls=parts.filter(p=>p.functionCall);if(calls.length){const responses=[];for(const part of calls){const fc=part.functionCall;let result;try{result=runTool(fc.name,fc.args||{});toolLog.push(fc.name)}catch(err){result={error:String(err)}}responses.push({functionResponse:{name:fc.name,response:{result}}})}history.push({role:'user',parts:responses});setStatus('Using ExplorePK tools…');updateSession();continue}
    const answer=parts.filter(p=>p.text).map(p=>p.text).join('\n').trim();add(answer||'I could not form a clear answer. Please try another question.','bot',toolLog.length?'ExplorePK tools · '+[...new Set(toolLog)].join(', '):'ExplorePK AI');completed=true;break;
   }
   if(!completed)throw new Error('The agent reached its tool-call limit. Please narrow your request.');setStatus('Ready for your next question');
  }catch(err){add(err.message+' Check your API key and internet connection, then try again.','bot');setStatus('Agent error · request not completed')}
  finally{busy=false;updateSession();messages.scrollTop=messages.scrollHeight}
 }
 $('aiForm').addEventListener('submit',e=>{e.preventDefault();const v=$('aiInput').value.trim();if(!v||busy)return;$('aiInput').value='';add(v,'user');askGemini(v)});
 document.querySelectorAll('.aiQuick button').forEach(b=>b.addEventListener('click',()=>{const v=b.dataset.prompt;add(v,'user');askGemini(v)}));
})();
