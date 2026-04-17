// ── CONSTANTS ──
const JIRA_URL='https://jira.vf-eg.internal.vodafone.com';
const SC={'Open':'p-open','Fixed':'p-fixed','Hold':'p-hold','Retest':'p-retest','Blocked':'p-blocked','Out of scope':'p-scope','Question':'p-question'};
const ALL_S=Object.keys(SC);
const SYS_COL={'Tibco':'#2563eb','PE':'#7c3aed','USSD':'#059669','Cash Tribe':'#d97706','Charging':'#db2777','QA':'#16a34a','PO':'#0891b2','Backend':'#4f46e5','Frontend':'#0284c7'};
const AV_COLS=['#e60000','#2563eb','#7c3aed','#059669','#d97706','#db2777','#0891b2','#4f46e5'];

// ── STATE ──
let me = {name:'',role:'',system:'',jiraUrl:'',jiraToken:''};
let jiraOk = false;
let sessions = [
  {
    id:1, name:'CVM With Cash ‖ Data', key:'MKTG-MS-3617', sprint:'Sprint 5 — Dec',
    team:[
      {label:'Tibco (Sara)', system:'Tibco'},
      {label:'PE (Aya)', system:'PE'},
      {label:'USSD (Mohamed)', system:'USSD'},
      {label:'Cash Tribe', system:'Cash Tribe'},
      {label:'PO', system:'PO'}
    ],
    bugs:[
      {id:1,title:'After entering wallet password shows wrong message',jira:'MKTG-1223',status:'Fixed',priority:'',system:'Tibco',msisdn:'',corr:'320664-5822-4c21-a37e-f7d5e2d0e753',tx:'',assign:'Tibco (Sara)',date:'17-Dec',comment:''},
      {id:2,title:'Cash Balance Issue',jira:'MKTG-1224',status:'Fixed',priority:'',system:'Cash Tribe',msisdn:'',corr:'',tx:'',assign:'Cash Tribe',date:'17-Dec',comment:'Waiting for their respond'},
      {id:3,title:'Flex 5 is Eligible for Cash wallet',jira:'MKTG-1225',status:'Fixed',priority:'',system:'PE',msisdn:'',corr:'',tx:'',assign:'PE (Aya)',date:'17-Dec',comment:''},
      {id:4,title:'ACP choice visible when customer not eligible and vice versa',jira:'MKTG-1226',status:'Fixed',priority:'Mid',system:'USSD',msisdn:'',corr:'',tx:'',assign:'USSD (Mohamed)',date:'17-Dec',comment:''},
      {id:5,title:'Mins offer in scope — what cohort will it be on',jira:'MKTG-1227',status:'Fixed',priority:'',system:'PO',msisdn:'',corr:'',tx:'',assign:'PO',date:'17-Dec',comment:'Pilot and not in scope'},
      {id:6,title:'ACP option without agree not adding Grace offer to MSISDN',jira:'MKTG-1228',status:'Fixed',priority:'',system:'USSD',msisdn:'',corr:'',tx:'',assign:'USSD (Mohamed)',date:'17-Dec',comment:'ACP temporarily descoped'},
      {id:7,title:'vf Cash wallet after typing password grace bundle not in el profile',jira:'MKTG-1229',status:'Fixed',priority:'',system:'Tibco',msisdn:'',corr:'',tx:'',assign:'Tibco (Sara)',date:'17-Dec',comment:''},
      {id:8,title:'vf Cash wallet shows wrong message in flex 5 after password',jira:'MKTG-1230',status:'Fixed',priority:'High',system:'PE',msisdn:'',corr:'88432ef40ae655cd4168dcb7cb7f2343',tx:'',assign:'PE (Aya)',date:'4-Jan',comment:'Related to PE and cash pin'},
      {id:9,title:'ACP Redeem flow shows wrong message after confirming',jira:'MKTG-1231',status:'Hold',priority:'',system:'PE',msisdn:'',corr:'45af7d40ae655cd0b096bb89dd38639',tx:'',assign:'PE (Aya)',date:'4-Jan',comment:''},
      {id:10,title:'VF cash wallet password phase cancel — grace bundle not added',jira:'MKTG-1232',status:'Out of scope',priority:'Low',system:'USSD',msisdn:'',corr:'',tx:'',assign:'USSD (Mohamed)',date:'4-Jan',comment:'Need development in MI'},
      {id:11,title:'Out of scope — additional item',jira:'MKTG-1233',status:'Out of scope',priority:'',system:'',msisdn:'',corr:'',tx:'',assign:'',date:'4-Jan',comment:''},
      {id:12,title:'Redeem from cash wallet — bundle deducted from wallet in flex 4',jira:'MKTG-1234',status:'Fixed',priority:'',system:'Tibco',msisdn:'',corr:'30b9ec5f0ae655cd0b096bb89609e3cb',tx:'',assign:'Tibco (Sara)',date:'5-Jan',comment:''},
      {id:13,title:'Cash wallet 0 balance increases after customer subscribes with grace',jira:'MKTG-1235',status:'Fixed',priority:'High',system:'Cash Tribe',msisdn:'',corr:'',tx:'',assign:'Cash Tribe',date:'5-Jan',comment:'Pending on issue 14'},
      {id:14,title:"What cohort will have Renewal EQ — not on 127",jira:'MKTG-1236',status:'Question',priority:'',system:'PE',msisdn:'',corr:'',tx:'',assign:'PE (Aya)',date:'5-Jan',comment:''},
      {id:15,title:'Main balance + zero wallet balance shows wrong bundle',jira:'MKTG-1237',status:'Retest',priority:'',system:'USSD',msisdn:'',corr:'88fda5cb0ae655cd4168dcb740edecdc',tx:'',assign:'USSD (Mohamed)',date:'4-Jan',comment:''},
      {id:16,title:'Existing offer override assigns wrong bundle',jira:'MKTG-1238',status:'Retest',priority:'High',system:'PE',msisdn:'1023480371',corr:'3dc9675d0ae655cd4168dcb740b05d379',tx:'',assign:'PE (Aya)',date:'4-Jan',comment:''},
      {id:17,title:'Flex 5 Wallet redeem done but shows wrong Social message',jira:'MKTG-1239',status:'Blocked',priority:'',system:'Tibco',msisdn:'1010407533',corr:'8f323be30ae655cd4168dcb75be62ae0',tx:'',assign:'Tibco (Sara)',date:'5-Jan',comment:''},
      {id:18,title:'Flex 5 overwrite with CVM offer while Disabled offer state',jira:'MKTG-1240',status:'Blocked',priority:'',system:'Tibco',msisdn:'1010407533',corr:'813e32120ae655cd4168dcb796a05a37',tx:'',assign:'Tibco (Sara)',date:'5-Jan',comment:''},
      {id:19,title:'Hold — pending dev response on integration',jira:'MKTG-1241',status:'Hold',priority:'Mid',system:'Cash Tribe',msisdn:'',corr:'',tx:'',assign:'Cash Tribe',date:'6-Jan',comment:''},
      {id:20,title:'Retest needed after fix deployed to staging',jira:'MKTG-1242',status:'Retest',priority:'',system:'USSD',msisdn:'201040723114',corr:'',tx:'',assign:'USSD (Mohamed)',date:'6-Jan',comment:''},
      {id:21,title:'New regression found in full regression run',jira:'MKTG-1243',status:'Open',priority:'High',system:'Tibco',msisdn:'201040723114',corr:'',tx:'',assign:'Tibco (Sara)',date:'6-Jan',comment:''},
    ]
  },
  {
    id:2, name:'Flex 5 Upgrade', key:'MKTG-MS-3890', sprint:'Sprint 5 — Dec',
    team:[{label:'Mohamed (Dev)',system:'Backend'},{label:'Charging Team',system:'Charging'},{label:'Sara (QA)',system:'QA'}],
    bugs:[
      {id:1,title:'Flex 5 offer not displaying after upgrade',jira:'MKTG-2001',status:'Open',priority:'High',system:'Backend',msisdn:'201010101010',corr:'',tx:'',assign:'Mohamed (Dev)',date:'6-Jan',comment:''},
      {id:2,title:'Balance not refreshing after Flex 5 redeem',jira:'MKTG-2002',status:'Retest',priority:'Mid',system:'Charging',msisdn:'',corr:'abc123def456',tx:'TX-9921',assign:'Charging Team',date:'6-Jan',comment:''},
      {id:3,title:'Wrong tier shown for Flex 5 customers',jira:'MKTG-2003',status:'Blocked',priority:'High',system:'Backend',msisdn:'201020202020',corr:'',tx:'',assign:'Sara (QA)',date:'7-Jan',comment:'Waiting on BE fix'},
    ]
  },
  {
    id:3, name:'MasterCard Integration', key:'MKTG-MS-4102', sprint:'Sprint 5 — Dec',
    team:[{label:'PE (Aya)',system:'PE'},{label:'USSD (Mohamed)',system:'USSD'},{label:'Charging Team',system:'Charging'}],
    bugs:[]
  }
];

let activeId=1, sel=new Set(), view='all', asgFilter=null, openDD=null, detId=null, nsMems=[];

// ── GETTERS ──
const getSess=()=>sessions.find(s=>s.id===activeId);
const getBugs=()=>getSess()?.bugs||[];
const getTeam=()=>getSess()?.team||[];

// ── COLOR HELPERS ──
function sysColor(sys){return SYS_COL[sys]||'#6b7280';}
function memColor(m){
  if(typeof m==='object') return SYS_COL[m.system]||AV_COLS[Math.abs([...(m.label||'')].reduce((h,c)=>(h<<5)-h+c.charCodeAt(0),0))%AV_COLS.length];
  // m is a raw string (assign value) — try to match against current team
  const found=getTeam().find(t=>t.label===m);
  if(found) return SYS_COL[found.system]||AV_COLS[Math.abs([...(found.label||'')].reduce((h,c)=>(h<<5)-h+c.charCodeAt(0),0))%AV_COLS.length];
  return AV_COLS[Math.abs([...(m||'')].reduce((h,c)=>(h<<5)-h+c.charCodeAt(0),0))%AV_COLS.length];
}
function memIni(m){const lbl=typeof m==='object'?m.label:m;return(lbl||'?').split(' ').map(w=>w[0]).join('').slice(0,2).toUpperCase();}
function memLabel(m){return typeof m==='object'?m.label:m;}

// ── UI COMPONENTS ──
function sysChip(sys){
  if(!sys)return`<span style="color:var(--text3);font-size:11px">—</span>`;
  const c=sysColor(sys);
  return`<span style="display:inline-flex;align-items:center;background:${c}15;color:${c};border:1px solid ${c}30;border-radius:4px;padding:2px 8px;font-size:10.5px;font-weight:600;white-space:nowrap">${sys}</span>`;
}

function pill(status,id,click=true){
  const sc=SC[status]||'p-open';
  if(!click)return`<span class="pill ${sc}" style="pointer-events:none"><span class="dot" style="background:currentColor"></span>${status}</span>`;
  const items=ALL_S.map(s=>`<div class="sdd-i" onmousedown="chgStatus(event,${id},'${s}')"><span class="pill ${SC[s]}" style="pointer-events:none;padding:2px 7px;font-size:10.5px"><span class="dot" style="background:currentColor"></span>${s}</span></div>`).join('');
  return`<button class="pill ${sc}" onclick="togDD(event,'dd${id}')"><span class="dot" style="background:currentColor"></span>${status}<div class="sdd" id="dd${id}">${items}</div></button>`;
}

function priC(p){
  if(!p)return`<span style="color:var(--text3)">—</span>`;
  const c=p==='High'?'H':p==='Mid'?'M':'L';
  const i=p==='High'?'▲':p==='Mid'?'■':'▼';
  return`<span class="pri ${c}">${i} ${p}</span>`;
}

function asgnC(a,id){
  const team=getTeam();
  const col=a?memColor(team.find(m=>memLabel(m)===a)||a):'#ccc';
  const ini=a?a.split(' ').map(w=>w[0]).join('').slice(0,2).toUpperCase():'?';
  const chip=`<div class="mav" style="background:${col}">${ini}</div><span>${a?a.split('(')[0].trim():'Unassigned'}</span>`;
  const items=team.map(m=>`<div class="sdd-i" style="${memLabel(m)===a?'background:var(--surface3)':''}" onmousedown="chgAssignRow(event,${id},'${memLabel(m).replace(/'/g,"\\'")}')">
    <div class="mav" style="background:${memColor(m)};margin-right:7px">${memIni(m)}</div>
    <div><div style="font-size:12px">${memLabel(m).split('(')[0].trim()}</div>${m.system?`<div style="font-size:10px;color:var(--text3)">${m.system}</div>`:''}</div>
  </div>`).join('');
  return`<button class="asgn-btn" onclick="togDD(event,'ad${id}')">
    ${chip}
    <svg width="9" height="9" viewBox="0 0 9 9" fill="none" style="margin-left:2px;opacity:.4"><path d="M1.5 3L4.5 6L7.5 3" stroke="currentColor" stroke-width="1.2" stroke-linecap="round"/></svg>
    <div class="sdd" id="ad${id}" style="min-width:180px">${items}</div>
  </button>`;
}

function editCell(id,field,val,extra=''){
  const isCmt=field==='comment';
  const display=val
    ?`<span class="ec-val ${isCmt?'':'ec-mono'}">${!isCmt&&val.length>14?val.slice(0,14)+'…':val}</span>`
    :`<span class="ec-empty">+ add</span>`;
  return`<div class="ec ${extra}" onclick="startEdit(event,${id},'${field}')" title="${val||''}">
    ${display}
    ${val?`<button class="cpb ec-cp" onmousedown="cpIt(event,'${val.replace(/'/g,"\\'")}')">copy</button>`:''}
  </div>`;
}

// ── INTERACTIONS ──
function togDD(e,ddId){
  e.stopPropagation();
  const dd=document.getElementById(ddId);
  if(!dd)return;
  if(openDD&&openDD!==dd)openDD.classList.remove('open');
  dd.classList.toggle('open');
  openDD=dd.classList.contains('open')?dd:null;
}
document.addEventListener('click',()=>{if(openDD){openDD.classList.remove('open');openDD=null;}});

function chgStatus(e,id,s){
  e.stopPropagation();
  const b=getBugs().find(x=>x.id===id);if(b)b.status=s;
  if(openDD){openDD.classList.remove('open');openDD=null;}
  render();if(detId===id)openDet(id);
}
function chgAssignRow(e,id,val){
  e.stopPropagation();
  const b=getBugs().find(x=>x.id===id);if(b)b.assign=val;
  if(openDD){openDD.classList.remove('open');openDD=null;}
  render();if(detId===id)openDet(id);
}
function cpIt(e,v){
  e.stopPropagation();
  navigator.clipboard.writeText(v).catch(()=>{});
  e.target.textContent='✓';setTimeout(()=>e.target.textContent='copy',1200);
}
function startEdit(e,id,field){
  e.stopPropagation();
  const b=getBugs().find(x=>x.id===id);if(!b)return;
  const cell=e.currentTarget,isCmt=field==='comment',cur=b[field]||'';
  cell.innerHTML=`<input class="ec-input${isCmt?'':' ec-mono'}" value="${cur.replace(/"/g,'&quot;')}"
    placeholder="${isCmt?'Add note…':field==='msisdn'?'MSISDN…':'Value…'}"
    ${isCmt?'style="width:150px"':''}
    onblur="saveCell(${id},'${field}',this.value)"
    onkeydown="if(event.key==='Enter'||event.key==='Escape')this.blur()">`;
  const inp=cell.querySelector('input');inp.focus();inp.select();
}
function saveCell(id,field,val){
  const b=getBugs().find(x=>x.id===id);if(!b)return;
  b[field]=val.trim();render();if(detId===id)openDet(id);
}

// ── SELECTION ──
function togSel(id){sel.has(id)?sel.delete(id):sel.add(id);updBulk();render();}
function toggleAll(cb){getBugs().forEach(b=>cb.checked?sel.add(b.id):sel.delete(b.id));updBulk();render();}
function clearSel(){sel.clear();updBulk();render();}
function bulkSet(s){sel.forEach(id=>{const b=getBugs().find(x=>x.id===id);if(b)b.status=s;});clearSel();}
function updBulk(){
  const bar=document.getElementById('bulk');
  document.getElementById('bcnt').textContent=`${sel.size} selected`;
  sel.size>0?bar.classList.add('show'):bar.classList.remove('show');
}

// ── FILTERS / SORT ──
function setView(el,v){
  view=v;asgFilter=null;
  document.querySelectorAll('.si[data-view]').forEach(x=>x.classList.remove('on'));
  el.classList.add('on');render();
}
function setViewByName(v){
  view=v;asgFilter=null;
  document.querySelectorAll('.si[data-view]').forEach(x=>x.classList.toggle('on',x.dataset.view===v));
  render();
}
function setAsgFilter(el,a){
  asgFilter=asgFilter===a?null:a;
  document.querySelectorAll('#team-sec .si').forEach(x=>x.classList.remove('on'));
  if(asgFilter)el.classList.add('on');render();
}
function sortBy(el,v){
  const bugs=getBugs();
  document.querySelectorAll('.chip').forEach(c=>c.classList.remove('on'));el.classList.add('on');
  if(v==='high')bugs.sort((a,b)=>(a.priority==='High'?0:1)-(b.priority==='High'?0:1));
  else if(v==='mid')bugs.sort((a,b)=>(a.priority==='Mid'?0:1)-(b.priority==='Mid'?0:1));
  else bugs.sort((a,b)=>a.id-b.id);
  render();
}

// ── SESSION MANAGEMENT ──
function switchSess(id){
  activeId=id;sel.clear();view='all';asgFilter=null;detId=null;
  document.getElementById('dp').classList.remove('open');
  if(openDD){openDD.classList.remove('open');openDD=null;}
  renderAll();
}

function openNewSess(){
  nsMems=[];
  ['ns-name','ns-key','ns-sprint','ns-mem-name'].forEach(i=>document.getElementById(i).value='');
  document.getElementById('ns-mem-sys').value='';
  renderNsMems();
  document.getElementById('ov-sess').classList.add('open');
  if(openDD){openDD.classList.remove('open');openDD=null;}
}
function renderNsMems(){
  document.getElementById('ns-team-list').innerHTML=nsMems.map((m,i)=>`
    <div class="tag-pill">
      <div class="mav" style="background:${memColor(m)};width:16px;height:16px;font-size:7px">${memIni(m)}</div>
      <span>${m.label}</span>
      ${m.system?`<span style="font-size:9.5px;color:var(--text3)">${m.system}</span>`:''}
      <button onclick="nsMems.splice(${i},1);renderNsMems()" style="background:none;border:none;color:var(--text3);cursor:pointer;font-size:14px;line-height:1;padding:0 0 0 2px">×</button>
    </div>`).join('');
}
function addMember(){
  const name=document.getElementById('ns-mem-name').value.trim();
  const sys=document.getElementById('ns-mem-sys').value;
  if(!name)return;
  const label=sys?`${name} (${sys})`:name;
  if(nsMems.find(m=>m.label===label))return;
  nsMems.push({label,system:sys});
  document.getElementById('ns-mem-name').value='';
  document.getElementById('ns-mem-sys').value='';
  renderNsMems();
  document.getElementById('ns-mem-name').focus();
}
function createSess(){
  const name=document.getElementById('ns-name').value.trim();
  if(!name){document.getElementById('ns-name').focus();return;}
  const s={
    id:Math.max(...sessions.map(s=>s.id))+1,
    name,
    key:document.getElementById('ns-key').value.trim()||'—',
    sprint:document.getElementById('ns-sprint').value.trim()||'—',
    team:[...nsMems],
    bugs:[]
  };
  sessions.push(s);
  document.getElementById('ov-sess').classList.remove('open');
  switchSess(s.id);
}

// ── RENDER HELPERS ──
function renderSessDD(){
  document.getElementById('sess-dd-list').innerHTML=sessions.map(s=>`
    <div class="sdd-i" style="${s.id===activeId?'background:var(--surface3)':''}"
      onmousedown="switchSess(${s.id});document.getElementById('sess-dd').classList.remove('open')">
      <div style="flex:1;min-width:0">
        <div style="font-size:12px;font-weight:${s.id===activeId?600:400};color:${s.id===activeId?'var(--accent)':'var(--text)'}">${s.name}</div>
        <div style="font-size:10px;color:var(--text3);font-family:'IBM Plex Mono',monospace;margin-top:1px">${s.key} · ${s.sprint}</div>
      </div>
      <span style="font-size:10px;color:var(--text3);margin-left:8px;flex-shrink:0">${s.bugs.length||'empty'}</span>
    </div>`).join('');
}
function renderSessList(){
  document.getElementById('sess-list').innerHTML=sessions.map(s=>`
    <div class="si ${s.id===activeId?'on':''}" onclick="switchSess(${s.id})">
      <svg width="12" height="12" viewBox="0 0 12 12" fill="none"><circle cx="6" cy="6" r="5" stroke="currentColor" stroke-width="1.1"/><path d="M6 3.5V6l1.5 1.5" stroke="currentColor" stroke-width="1.1" stroke-linecap="round"/></svg>
      <span style="flex:1;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;font-size:11.5px">${s.name}</span>
      <span class="scnt">${s.bugs.length||'—'}</span>
    </div>`).join('');
}
function renderTeamSidebar(){
  const bugs=getBugs(),team=getTeam();
  document.getElementById('team-sec').innerHTML=`<div class="s-lbl">Team</div>`+
    team.map(m=>`
      <div class="si" onclick="setAsgFilter(this,'${memLabel(m).replace(/'/g,"\\'")}')">
        <div class="mav" style="background:${memColor(m)}">${memIni(m)}</div>
        <div style="flex:1;min-width:0">
          <div style="overflow:hidden;text-overflow:ellipsis;white-space:nowrap">${memLabel(m).split('(')[0].trim()}</div>
          ${m.system?`<div style="font-size:9.5px;color:var(--text3)">${m.system}</div>`:''}
        </div>
        <span class="scnt">${bugs.filter(b=>b.assign===memLabel(m)).length||'—'}</span>
      </div>`).join('');
}
function renderTopbarTeam(){
  const team=getTeam();
  document.getElementById('tb-team').innerHTML=
    team.slice(0,4).map(m=>`<div class="av" style="background:${memColor(m)}" title="${memLabel(m)}">${memIni(m)}</div>`).join('')+
    (team.length>4?`<div class="av" style="background:rgba(255,255,255,0.2);font-size:9px">+${team.length-4}</div>`:'');
}
function renderAssignDropdowns(){
  const team=getTeam();
  const opts=`<option value="">— Unassigned —</option>`+team.map(m=>`<option value="${memLabel(m)}">${memLabel(m)}</option>`).join('');
  ['f-assign','d-as'].forEach(id=>{const el=document.getElementById(id);if(el)el.innerHTML=opts;});
}

function renderEmptyState(){
  return`<tr><td colspan="12" style="text-align:center;padding:70px 20px">
    <div style="display:flex;flex-direction:column;align-items:center;gap:12px">
      <div style="width:52px;height:52px;border-radius:12px;background:var(--accent-dim);border:2px solid rgba(230,0,0,0.15);display:flex;align-items:center;justify-content:center">
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none"><path d="M12 5v14M5 12h14" stroke="var(--accent)" stroke-width="1.8" stroke-linecap="round"/></svg>
      </div>
      <div style="font-family:'Syne',sans-serif;font-weight:700;font-size:15px;color:var(--text2)">No bugs yet</div>
      <div style="font-size:12px;color:var(--text3);max-width:250px;line-height:1.6;text-align:center">This session has no bugs. Hit <strong style="color:var(--text2)">Add Bug</strong> to log the first issue.</div>
      <button class="btn btn-p" style="margin-top:4px" onclick="document.getElementById('ov-bug').classList.add('open')">
        <svg width="12" height="12" viewBox="0 0 12 12" fill="none"><path d="M6 1v10M1 6h10" stroke="#fff" stroke-width="1.5" stroke-linecap="round"/></svg>
        Add First Bug
      </button>
    </div>
  </td></tr>`;
}

// ── MAIN RENDER ──
function render(){
  const bugs=getBugs();
  const q=document.getElementById('q').value.toLowerCase();
  const f=bugs.filter(b=>{
    if(view==='open'&&b.status!=='Open')return false;
    if(view==='blocked'&&b.status!=='Blocked')return false;
    if(view==='retest'&&b.status!=='Retest')return false;
    if(view==='hold'&&b.status!=='Hold')return false;
    if(view==='fixed'&&b.status!=='Fixed')return false;
    if(asgFilter&&b.assign!==asgFilter)return false;
    if(q&&!b.title.toLowerCase().includes(q)&&!(b.msisdn||'').includes(q)&&!(b.corr||'').toLowerCase().includes(q)&&!(b.jira||'').toLowerCase().includes(q)&&!(b.system||'').toLowerCase().includes(q))return false;
    return true;
  });

  document.getElementById('tb').innerHTML=
    bugs.length===0 ? renderEmptyState() :
    f.length===0 ? `<tr><td colspan="12" style="text-align:center;padding:40px;color:var(--text3);font-size:12px">No bugs match the current filter</td></tr>` :
    f.map(b=>`
      <tr class="${sel.has(b.id)?'sel':''}" onclick="openDet(${b.id})">
        <td class="tc" onclick="event.stopPropagation()"><input type="checkbox" ${sel.has(b.id)?'checked':''} onchange="togSel(${b.id})"></td>
        <td class="tn">${b.id}</td>
        <td><div class="bname">${b.title}</div><div class="bkey">${b.jira}</div></td>
        <td onclick="event.stopPropagation()" style="position:relative">${pill(b.status,b.id)}</td>
        <td>${priC(b.priority)}</td>
        <td>${sysChip(b.system||'')}</td>
        <td onclick="event.stopPropagation()">${editCell(b.id,'msisdn',b.msisdn||'')}</td>
        <td onclick="event.stopPropagation()">${editCell(b.id,'corr',b.corr||'')}</td>
        <td onclick="event.stopPropagation()">${editCell(b.id,'tx',b.tx||'')}</td>
        <td onclick="event.stopPropagation()" style="position:relative">${asgnC(b.assign,b.id)}</td>
        <td class="ts">${b.date}</td>
        <td onclick="event.stopPropagation()">${editCell(b.id,'comment',b.comment||'','cmt-cell')}</td>
      </tr>`).join('');

  const cnt=s=>bugs.filter(b=>b.status===s).length;
  document.getElementById('c-all').textContent=bugs.length;
  document.getElementById('c-open').textContent=cnt('Open');
  document.getElementById('c-blocked').textContent=cnt('Blocked');
  document.getElementById('c-retest').textContent=cnt('Retest');
  document.getElementById('c-hold').textContent=cnt('Hold');
  ['open','blocked','retest','hold','fixed'].forEach(s=>document.getElementById('s-'+s).textContent=cnt(s[0].toUpperCase()+s.slice(1)));
  document.getElementById('s-total').textContent=bugs.length;

  renderTeamSidebar();
  renderSessList();
  renderSessDD();
}

function renderAll(){
  const sess=getSess();
  document.getElementById('tb-sess-name').textContent=`${sess.name} — ${sess.sprint}`;
  document.getElementById('tb-title').textContent=sess.name;
  document.getElementById('tb-sub').textContent=`${sess.key} · ${sess.sprint}`;
  document.getElementById('bug-sub').textContent=`Creates Jira issue in ${sess.key} · ${sess.sprint}`;
  renderTopbarTeam();
  renderAssignDropdowns();
  render();
}

// ── DETAIL PANEL ──
function openDet(id){
  detId=id;
  const b=getBugs().find(x=>x.id===id);if(!b)return;
  document.getElementById('d-key').textContent=b.jira;
  document.getElementById('d-title').textContent=b.title;
  document.getElementById('d-status').innerHTML=pill(b.status,b.id,false);
  document.getElementById('d-pri').textContent=b.priority||'—';
  document.getElementById('d-sys').innerHTML=sysChip(b.system||'');
  document.getElementById('d-ms').innerHTML=b.msisdn?`${b.msisdn}<button class="cpb" style="opacity:1" onclick="cpIt(event,'${b.msisdn}')">copy</button>`:'—';
  document.getElementById('d-co').innerHTML=b.corr?`${b.corr}<button class="cpb" style="opacity:1" onclick="cpIt(event,'${b.corr}')">copy</button>`:'—';
  document.getElementById('d-tx').innerHTML=b.tx?`${b.tx}<button class="cpb" style="opacity:1" onclick="cpIt(event,'${b.tx}')">copy</button>`:'—';
  renderAssignDropdowns();
  document.getElementById('d-as').value=b.assign||'';
  document.getElementById('d-ji').innerHTML=`<span class="jtag" onclick="window.open('${me.jiraUrl}/browse/${b.jira}','_blank')">🔗 ${b.jira} ↗</span>`;
  document.getElementById('d-act').innerHTML=[
    `<div class="ai"><span class="at">${b.date}</span><span class="ax"><strong>${me.name||'QA'}</strong> created this bug</span></div>`,
    `<div class="ai"><span class="at">${b.date}</span><span class="ax">Status → <strong>${b.status}</strong></span></div>`,
    b.assign?`<div class="ai"><span class="at">${b.date}</span><span class="ax">Assigned to <strong>${b.assign}</strong></span></div>`:'',
    b.comment?`<div class="ai"><span class="at">${b.date}</span><span class="ax">Note: ${b.comment}</span></div>`:'',
  ].join('');
  document.getElementById('dp').classList.add('open');
}
function chgAssign(val){
  const b=getBugs().find(x=>x.id===detId);if(!b)return;
  const prev=b.assign;b.assign=val;
  const now=new Date().toLocaleTimeString('en-GB',{hour:'2-digit',minute:'2-digit'});
  document.getElementById('d-act').innerHTML+=`<div class="ai"><span class="at">${now}</span><span class="ax"><strong>${me.name||'You'}</strong> reassigned: <strong>${prev||'Unassigned'}</strong> → <strong>${val||'Unassigned'}</strong></span></div>`;
  render();
}
function closeDet(){document.getElementById('dp').classList.remove('open');detId=null;}

// ── BUG FORM ──
function updPrev(){
  const t=document.getElementById('f-title').value;
  const s=document.getElementById('f-status').value;
  const p=document.getElementById('f-priority').value;
  const sys=document.getElementById('f-system').value;
  const a=document.getElementById('f-assign').value;
  const m=document.getElementById('f-msisdn').value;
  const c=document.getElementById('f-corr').value;
  const tx=document.getElementById('f-tx').value;
  const n=document.getElementById('f-notes').value;
  const sess=getSess();
  if(!t&&!m&&!c){document.getElementById('prev').innerHTML='<span style="color:var(--text3)">Fill in fields above to preview…</span>';return;}
  document.getElementById('prev').innerHTML=
    `<span class="lb">*Bug Title:*</span> ${t||'—'}\n`+
    `<span class="lb">*Status:*</span> ${s}\n`+
    (p?`<span class="lb">*Priority:*</span> ${p}\n`:'')+
    (sys?`<span class="lb">*System:*</span> ${sys}\n`:'')+
    (m?`<span class="lb">*MSISDN:*</span> ${m}\n`:'')+
    (c?`<span class="lb">*Correlation ID:*</span> ${c}\n`:'')+
    (tx?`<span class="lb">*TX:*</span> ${tx}\n`:'')+
    (a?`<span class="lb">*Assigned To:*</span> ${a}\n`:'')+
    (n?`\n<span class="lb">*Steps/Notes:*</span>\n${n}\n`:'')+
    `\n<span class="lb">*Reported by:*</span> ${me.name||'QA'} · ${sess?.sprint||'—'}`;
}
async function submitBug(){
  const t=document.getElementById('f-title').value.trim();
  if(!t){document.getElementById('f-title').focus();return;}
  const btn=document.getElementById('submit-btn');
  btn.textContent='Creating…';btn.disabled=true;
  const bugs=getBugs();
  const newId=(bugs.length?Math.max(...bugs.map(b=>b.id)):0)+1;
  const sess=getSess();
  const proj=sess.key&&sess.key!=='—'?sess.key.split('-')[0]:'MKTG';
  const allIds=sess.bugs.map(b=>parseInt((b.jira||'').split('-').pop())||0);
  const nextNum=(allIds.length?Math.max(...allIds):1000)+1;
  const bugData={
    title:t,
    status:document.getElementById('f-status').value,
    priority:document.getElementById('f-priority').value,
    system:document.getElementById('f-system').value,
    msisdn:document.getElementById('f-msisdn').value,
    corr:document.getElementById('f-corr').value,
    tx:document.getElementById('f-tx').value,
    assign:document.getElementById('f-assign').value,
  };
  // Try real Jira first, fall back to local key
  let jiraKey=`${proj}-${nextNum}`;
  try {
    const realKey=await createJiraIssue(bugData,sess);
    if(realKey) jiraKey=realKey;
  } catch(e){ console.warn('Jira create failed, using local key:',e.message); }

  sess.bugs.unshift({
    id:newId,
    title:t,
    jira:jiraKey,
    status:document.getElementById('f-status').value,
    priority:document.getElementById('f-priority').value,
    system:document.getElementById('f-system').value,
    msisdn:document.getElementById('f-msisdn').value,
    corr:document.getElementById('f-corr').value,
    tx:document.getElementById('f-tx').value,
    assign:document.getElementById('f-assign').value,
    date:new Date().toLocaleDateString('en-GB',{day:'numeric',month:'short'}),
    comment:''
  });
  btn.innerHTML=`<svg width="12" height="12" viewBox="0 0 12 12" fill="none"><path d="M1.5 6l3 3L10.5 2" stroke="#fff" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg> Create Bug in Jira`;
  btn.disabled=false;
  document.getElementById('ov-bug').classList.remove('open');
  ['f-title','f-msisdn','f-corr','f-tx','f-notes'].forEach(id=>document.getElementById(id).value='');
  document.getElementById('f-status').value='Open';
  document.getElementById('f-priority').value='';
  document.getElementById('f-system').value='';
  document.getElementById('f-assign').value='';
  updPrev();render();
}

// ── LOGIN ──
function doLogin(){
  const username=document.getElementById('login-username').value.trim();
  const password=document.getElementById('login-password').value;
  const errEl=document.getElementById('login-error');
  const btn=document.getElementById('login-btn');

  if(!username||!password){
    errEl.textContent='Username and password are required.';
    errEl.style.display='block';return;
  }
  errEl.style.display='none';
  btn.textContent='Signing in…';btn.disabled=true;

  const basicToken=btoa(`${username}:${password}`);
  fetch(`${JIRA_URL}/rest/api/2/myself`,{
    method:'GET',
    headers:{'Authorization':`Basic ${basicToken}`,'Accept':'application/json'}
  })
  .then(r=>{
    if(r.status===401) throw new Error('401');
    if(!r.ok) throw new Error(`HTTP ${r.status}`);
    return r.json();
  })
  .then(data=>{
    me={
      name: data.displayName||username,
      username,
      jiraUrl: JIRA_URL,
      basicToken,
      system:'',
      displayName: data.displayName||username
    };
    jiraOk=true;
    document.getElementById('jira-dot').style.background='#4ade80';
    document.getElementById('ov-login').classList.remove('open');
    const ini=me.name.split(' ').map(w=>w[0]).join('').slice(0,2).toUpperCase();
    const av=document.getElementById('me-av');
    av.textContent=ini;av.title=`${me.name} · ${me.username}`;
    av.style.background=me.system?sysColor(me.system):'#e60000';
    btn.textContent='Sign In →';btn.disabled=false;
    renderAll();
  })
  .catch(err=>{
    btn.textContent='Sign In →';btn.disabled=false;
    if(err.message==='401'){
      errEl.textContent='Wrong username or password.';
    } else if(err.message.includes('Failed to fetch')||err.message.includes('NetworkError')){
      errEl.textContent='Cannot reach Jira. Make sure you are on the Vodafone network.';
    } else {
      errEl.textContent=`Login failed: ${err.message}`;
    }
    errEl.style.display='block';
  });
}

// ── JIRA CONFIG ──
function openJiraCfg(){
  document.getElementById('jira-url').value=me.jiraUrl||'';
  document.getElementById('jira-username').value=me.username||'';
  document.getElementById('jira-password').value='';
  const dot=document.getElementById('jira-banner-dot');
  const txt=document.getElementById('jira-banner-txt');
  dot.style.background=jiraOk?'var(--fixed)':'var(--text3)';
  txt.textContent=jiraOk?`Connected as ${me.username} @ ${me.jiraUrl}`:'Not connected';
  document.getElementById('ov-jira').classList.add('open');
}
function saveJira(){
  const url=document.getElementById('jira-url').value.trim();
  const user=document.getElementById('jira-username').value.trim();
  const pass=document.getElementById('jira-password').value;
  if(!url||!user||!pass){
    document.getElementById('jira-banner-txt').textContent='Please fill in all fields.';
    document.getElementById('jira-banner-dot').style.background='var(--blocked)';return;
  }
  me.jiraUrl=url;me.username=user;
  me.basicToken=btoa(`${user}:${pass}`);
  jiraOk=true;
  document.getElementById('jira-dot').style.background='#4ade80';
  document.getElementById('ov-jira').classList.remove('open');
}
async function testJira(){
  const dot=document.getElementById('jira-banner-dot');
  const txt=document.getElementById('jira-banner-txt');
  const url=document.getElementById('jira-url').value.trim();
  const user=document.getElementById('jira-username').value.trim();
  const pass=document.getElementById('jira-password').value;
  dot.style.background='var(--retest)';txt.textContent='Testing connection…';
  if(!url||!user||!pass){dot.style.background='var(--blocked)';txt.textContent='Fill in all fields first.';return;}
  try {
    const token=btoa(`${user}:${pass}`);
    const r=await fetch(`${url}/rest/api/2/myself`,{
      method:'GET',
      headers:{'Authorization':`Basic ${token}`,'Accept':'application/json','Content-Type':'application/json'}
    });
    if(!r.ok) throw new Error(`HTTP ${r.status} — check credentials`);
    const data=await r.json();
    dot.style.background='var(--fixed)';
    txt.textContent=`✓ Connected as ${data.displayName||user}`;
  } catch(e){
    dot.style.background='var(--blocked)';
    txt.textContent=e.message.includes('fetch')?'Cannot reach Jira (check VPN/network)':e.message;
  }
}

// ── JIRA API ──
function jiraFetch(path, options={}){
  return fetch(`${me.jiraUrl}/rest/api/2${path}`,{
    ...options,
    headers:{
      'Authorization':`Basic ${me.basicToken}`,
      'Content-Type':'application/json',
      'Accept':'application/json',
      ...(options.headers||{})
    }
  });
}
async function jiraGet(path){
  const r=await jiraFetch(path,{method:'GET'});
  if(!r.ok) throw new Error(`HTTP ${r.status}`);
  return r.json();
}
async function jiraPost(path,body){
  const r=await jiraFetch(path,{method:'POST',body:JSON.stringify(body)});
  if(!r.ok){const t=await r.text();throw new Error(`HTTP ${r.status} — ${t}`);}
  return r.json();
}
async function jiraPut(path,body){
  const r=await jiraFetch(path,{method:'PUT',body:JSON.stringify(body)});
  if(!r.ok){const t=await r.text();throw new Error(`HTTP ${r.status}`);}
  return r.status===204?null:r.json();
}

async function createJiraIssue(bug, sess){
  if(!jiraOk||!me.basicToken) return null;
  const projKey=document.getElementById('jira-proj')?.value?.trim()||sess.key.split('-')[0]||'MKTG';
  const desc=
    `*MSISDN:* ${bug.msisdn||'—'}\n`+
    `*Correlation ID:* ${bug.corr||'—'}\n`+
    `*TX:* ${bug.tx||'—'}\n`+
    `*System:* ${bug.system||'—'}\n`+
    `*Assigned To:* ${bug.assign||'—'}\n`+
    `*Session:* ${sess.name} · ${sess.sprint}\n`+
    `*Reported by:* ${me.displayName||me.name}`;
  const payload={
    fields:{
      project:{key:projKey},
      summary:bug.title,
      description:desc,
      issuetype:{name:'Bug'},
      priority:bug.priority?{name:bug.priority==='Mid'?'Medium':bug.priority}:{name:'Medium'}
    }
  };
  const data=await jiraPost('/issue',payload);
  return data.key; // e.g. "MKTG-1244"
}
document.addEventListener('keydown',e=>{
  if(['INPUT','TEXTAREA','SELECT'].includes(document.activeElement.tagName))return;
  if(e.key==='n'){document.getElementById('ov-bug').classList.add('open');setTimeout(()=>document.getElementById('f-title').focus(),100);}
  if(e.key==='Escape'){
    ['ov-bug','ov-sess','ov-jira'].forEach(id=>document.getElementById(id).classList.remove('open'));
    closeDet();
  }
});

// ── INIT ──
window.addEventListener('load',()=>{
  // Show login — don't render table until user logs in
  const login=document.getElementById('ov-login');
  login.classList.add('open');
  setTimeout(()=>document.getElementById('login-username').focus(),300);
});
// Initial render (behind login modal — data loads but login is on top)
renderAll();
