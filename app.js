"use strict";
/* the exchange — tester build.
   Security notes:
   - No network calls, no trackers, no external assets (see CSP in index.html).
   - All user/test text is rendered with textContent / createElement, never innerHTML,
     so typed markup is shown as text and cannot run as code (XSS-safe by construction).
   - Data lives only in this browser's localStorage. Nothing is sent anywhere. */

const STORE_KEY = "the-exchange-tester-v1";

/* ---------- Fictional test businesses (badged in the UI) ---------- */
const TEST_BUSINESSES = [
  { id:"t-bakery", name:"Crumb & Craft Bakery", handle:"crumbandcraft", industry:"Bakery / café", location:"Online", color:"#e86a92",
    vibe:["warm","early riser","community-first"], founder:"Started in a home kitchen; still taste-tests every batch.",
    lookingFor:"Partnerships", bring:"Weekend foot traffic, a loyal local following, and very good croissants." },
  { id:"t-gym", name:"Northside Strength Club", handle:"northsidestrength", industry:"Fitness", location:"Online", color:"#3a86ff",
    vibe:["no-ego","coach-led","beginner friendly"], founder:"Former physio who believes strength is for everybody.",
    lookingFor:"Sponsorships", bring:"300+ members, class space for pop-ups, and content-ready training floor." },
  { id:"t-coffee", name:"Slow Roast Co.", handle:"slowroastco", industry:"Coffee", location:"Online", color:"#9c6644",
    vibe:["craft","transparent sourcing","quietly nerdy"], founder:"Roasts in small batches and publishes every origin note.",
    lookingFor:"Suppliers", bring:"Wholesale accounts, tasting events, and a subscription list that actually opens emails." },
  { id:"t-vintage", name:"Second Story Vintage", handle:"secondstoryvintage", industry:"Retail", location:"Online", color:"#8338ec",
    vibe:["curated","sustainable","story-driven"], founder:"Every piece gets a card with where it came from.",
    lookingFor:"Collabs", bring:"Styling shoots, a photogenic shop corner, and vintage-obsessed regulars." },
  { id:"t-skincare", name:"Plain & Simple Skin", handle:"plainandsimpleskin", industry:"Beauty", location:"Online", color:"#2a9d8f",
    vibe:["minimal","ingredient-honest","calm"], founder:"Formulator who lists percentages on the front label.",
    lookingFor:"Partnerships", bring:"Samples for bundles, an engaged skincare-nerd audience, retail-ready packaging." },
  { id:"t-events", name:"Gather Round Events", handle:"gatherroundevents", industry:"Events", location:"Online", color:"#fb8500",
    vibe:["organised chaos","joy-first","reliable"], founder:"Plans markets and launch nights; owns way too many fairy lights.",
    lookingFor:"Sponsorships", bring:"Monthly markets with vendor slots, stage time, and sponsor signage." },
  { id:"t-handyman", name:"Fix-It Felix Home Services", handle:"fixitfelixhomes", industry:"Home services", location:"Online", color:"#606c38",
    vibe:["punctual","plain-spoken","guaranteed work"], founder:"Third-generation tradesperson; quotes in writing, always.",
    lookingFor:"Customers", bring:"A trusted local reputation and before/after content people actually share." },
  { id:"t-studio", name:"Basement Tapes Studio", handle:"basementtapesstudio", industry:"Creative studio", location:"Online", color:"#22223b",
    vibe:["analog warmth","artist-first","late-night"], founder:"Records local bands to tape, then mixes for streaming.",
    lookingFor:"Collabs", bring:"Studio time, live-session video, and a roster of emerging artists." },
];

const TEST_POSTS = [
  { id:"p1", biz:"t-bakery", type:"Partnership ask", likes:24, text:"Looking for a coffee partner for Saturday mornings — you pour, we bake, we split the queue. Who's in?", comments:[["slowroastco","We roast 10 minutes away. Pitch incoming."]] },
  { id:"p2", biz:"t-gym", type:"Showcase", likes:41, text:"New 6am beginner strength class is full for the third week running. Small groups, big confidence.", comments:[] },
  { id:"p3", biz:"t-coffee", type:"Behind the scenes", likes:18, text:"Cupping three new origins today. The washed Ethiopian is winning by a landslide.", comments:[["crumbandcraft","Save us a bag for pastry pairing?"]] },
  { id:"p4", biz:"t-vintage", type:"Milestone", likes:57, text:"1,000 pieces rehomed instead of landfilled. Thank you to everyone who shops second story first.", comments:[] },
  { id:"p5", biz:"t-skincare", type:"Partnership ask", likes:15, text:"Bundling our travel minis with complementary brands for a spring self-care box. Small runs welcome.", comments:[] },
  { id:"p6", biz:"t-events", type:"Sponsorship ask", likes:33, text:"Spring makers market: two headline sponsor spots left. Your logo on the stage, the map, and 2,000 tote bags.", comments:[["plainandsimpleskin","Interested — sending a pitch."]] },
  { id:"p7", biz:"t-handyman", type:"Showcase", likes:29, text:"Before/after: a 1970s bathroom, back to studs and rebuilt in nine days. Written quote honoured to the cent.", comments:[] },
  { id:"p8", biz:"t-studio", type:"Collab ask", likes:22, text:"Free live-session filming for one local act this month — we want to test the new room. Tag someone ready.", comments:[] },
  { id:"p9", biz:"t-bakery", type:"Milestone", likes:64, text:"Sold out by 11am three Saturdays in a row. Time to hire baker number two.", comments:[["gatherroundevents","Market stall with us next month?"]] },
  { id:"p10", biz:"t-gym", type:"Sponsorship ask", likes:12, text:"Sponsoring our charity lift-a-thon gets your brand on every athlete tee and our livestream overlay.", comments:[] },
  { id:"p11", biz:"t-vintage", type:"Behind the scenes", likes:38, text:"Estate-sale haul day: 40s workwear, a perfect denim jacket, and one very mysterious hat.", comments:[] },
  { id:"p12", biz:"t-events", type:"Showcase", likes:47, text:"Last night's launch party: 180 guests, zero queues, one unforgettable confetti moment.", comments:[] },
  { id:"p13", biz:"t-studio", type:"Milestone", likes:51, text:"First record mixed here just passed 100k streams. Recorded to tape, loved worldwide.", comments:[["secondstoryvintage","Wardrobe for the next video? On us."]] },
];

/* Inbox pitches appear once the tester creates a profile (mirrors the prototype). */
const TEST_PITCHES = [
  { id:"pitch-1", from:"t-events", type:"Partnership", text:"We run a monthly makers market and would love a showcase stall + a short stage intro for your business. Interested?" },
  { id:"pitch-2", from:"t-studio", type:"Collab", text:"We film free live sessions for local brands testing new content. Want a 60-second showcase video for your profile?" },
];

const TEST_DMS=[{from:"t-bakery",text:"Hey! Loved your profile — Saturday collab sometime? (test message)"},{from:"t-events",text:"Thanks for checking out the market pitch! (test message)"}];
/* ---------- State (localStorage only) ---------- */
const defaultState = () => ({
  profile:null, userPosts:[], liked:{}, comments:{}, pitchStatus:{}, sentPitches:[],
  theme:null, hideTest:false, thanksDismissed:false, dms:{}, dmRead:{}, blocked:{},
});
function loadState(){
  try{
    const raw = localStorage.getItem(STORE_KEY);
    if(!raw) return defaultState();
    const parsed = JSON.parse(raw);
    return Object.assign(defaultState(), (parsed && typeof parsed === "object") ? parsed : {});
  }catch{ return defaultState(); }
}
let state = loadState();
function save(){ try{ localStorage.setItem(STORE_KEY, JSON.stringify(state)); }catch{ /* private mode: run in-memory */ } }

/* ---------- Safe DOM helpers (no innerHTML anywhere) ---------- */
const $ = (sel) => document.querySelector(sel);
function el(tag, className, text){
  const node = document.createElement(tag);
  if(className) node.className = className;
  if(text !== undefined && text !== null) node.textContent = String(text);
  return node;
}
function toast(msg){
  const t = $("#toast"); t.textContent = msg; t.classList.add("show");
  clearTimeout(toast._timer); toast._timer = setTimeout(()=>t.classList.remove("show"), 2600);
}
const initials = (name) => name.split(/\s+/).filter(Boolean).slice(0,2).map(w=>w[0].toUpperCase()).join("") || "e";
const bizById = (id) => TEST_BUSINESSES.find(b=>b.id===id) ||
  (state.profile && id==="me" ? state.profile : null);

function bizHeader(biz, isTest){
  const head = el("div","biz-head");
  const av = el("div","avatar", initials(biz.name));
  av.style.background = `linear-gradient(135deg, ${biz.color}, ${biz.color}99)`;
  av.setAttribute("aria-hidden","true");
  const mid = el("div");
  mid.append(el("p","biz-name", biz.name));
  mid.append(el("p","biz-meta", `@${biz.handle || "yourbusiness"} · ${biz.industry}${biz.location ? " · "+biz.location : ""}`));
  head.append(av, mid);
  if(isTest) head.append(el("span","test-badge","Test profile"));
  return head;
}
function cover(biz, label){
  const c = el("div","cover");
  c.style.background = `linear-gradient(120deg, ${biz.color}, ${biz.color}55 60%, var(--surface-2))`;
  c.append(el("span", null, label));
  return c;
}
function tagsRow(tags){
  const row = el("div","tags");
  (tags||[]).forEach(t=>row.append(el("span","tag", t)));
  return row;
}

/* ---------- Views ---------- */
function switchView(name){
  document.querySelectorAll(".tab").forEach(t=>t.classList.toggle("is-active", t.dataset.view===name));
  document.querySelectorAll(".view").forEach(v=>v.classList.toggle("is-active", v.id==="view-"+name));
}
document.querySelectorAll(".tab").forEach(t=>t.addEventListener("click", ()=>switchView(t.dataset.view)));

/* ---------- Feed ---------- */
function allPosts(){
  const mine = state.userPosts.map(p=>({ ...p, biz:"me" }));
  return [...mine, ...TEST_POSTS];
}
function renderFeed(){
  const list = $("#feedList"); list.replaceChildren();
  const posts = allPosts().filter(p => !(state.hideTest && p.biz!=="me"));
  if(!posts.length){ list.append(el("div","empty","Nothing here yet. Create a profile and post, or un-hide test profiles in Discover.")); return; }
  posts.forEach(post=>{
    const biz = bizById(post.biz); if(!biz) return;
    const card = el("article","card");
    card.append(bizHeader(biz, post.biz!=="me"));
    card.append(cover(biz, post.type));
    card.append(el("p","post-text", post.text));
    const liked = !!state.liked[post.id];
    const actions = el("div","actions");
    const likeBtn = el("button","btn btn-small", `${liked?"♥":"♡"} ${post.likes + (liked?1:0)}`);
    likeBtn.type="button"; likeBtn.setAttribute("aria-pressed", String(liked));
    likeBtn.addEventListener("click", ()=>{ state.liked[post.id]=!liked; save(); renderFeed(); });
    actions.append(likeBtn);
    if(post.biz!=="me"){
      const pitchBtn = el("button","btn btn-small","Pitch this business"); pitchBtn.type="button";
      pitchBtn.addEventListener("click", ()=>openPitch(biz));
      actions.append(pitchBtn);
    }
    card.append(actions);
    const seedComments = post.comments || [];
    const myComments = state.comments[post.id] || [];
    [...seedComments.map(c=>({who:c[0],text:c[1]})), ...myComments].forEach(c=>{
      const row = el("p","comment"); row.append(el("b",null,"@"+c.who), document.createTextNode(c.text));
      card.append(row);
    });
    const form = el("form","comment-form");
    const input = el("input"); input.placeholder="Add a comment…"; input.maxLength=240; input.setAttribute("aria-label","Add a comment");
    const send = el("button","btn btn-small","Comment"); send.type="submit";
    form.append(input, send);
    form.addEventListener("submit", (e)=>{
      e.preventDefault();
      const text = input.value.trim(); if(!text) return;
      (state.comments[post.id] ||= []).push({ who: state.profile?.handle || "tester", text });
      save(); renderFeed(); toast("Comment saved locally");
    });
    card.append(form);
    list.append(card);
  });
  $("#postHint").textContent = state.profile ? `Posting as ${state.profile.name}` : "Create a profile first (Profile tab)";
}

/* ---------- Discover ---------- */
function fillFilters(){
  const industries = [...new Set(TEST_BUSINESSES.map(b=>b.industry))];
  const looking = [...new Set(TEST_BUSINESSES.map(b=>b.lookingFor))];
  const iSel = $("#industryFilter"), lSel = $("#lookingFilter");
  industries.forEach(v=>{ const o=el("option",null,v); o.value=v; iSel.append(o); });
  looking.forEach(v=>{ const o=el("option",null,v); o.value=v; lSel.append(o); });
}
function businessCard(biz, isTest){
  const card = el("article","card");
  card.append(bizHeader(biz, isTest));
  card.append(cover(biz, biz.industry));
  if(biz.founder) card.append(el("p",null,biz.founder));
  card.append(tagsRow(biz.vibe));
  const kv = el("div","kv");
  const a = el("div"); a.append(el("b",null,"Looking for"), document.createTextNode(biz.lookingFor||"—"));
  const b = el("div"); b.append(el("b",null,"Brings to the table"), document.createTextNode(biz.bring||"—"));
  kv.append(a,b); card.append(kv);
  if(isTest){
    const actions = el("div","actions");
    const pitchBtn = el("button","btn btn-primary btn-small","Send a pitch"); pitchBtn.type="button";
    pitchBtn.addEventListener("click", ()=>openPitch(biz));
    const reportBtn = el("button","btn btn-small","Report / block (test)"); reportBtn.type="button";
    reportBtn.addEventListener("click", ()=>toast("In the real app this reports/blocks. Here, nothing is sent anywhere."));
    actions.append(pitchBtn, reportBtn); card.append(actions);
  }
  return card;
}
function renderDiscover(){
  const q = $("#searchInput").value.trim().toLowerCase();
  const ind = $("#industryFilter").value, look = $("#lookingFilter").value;
  const list = $("#discoverList"); list.replaceChildren();
  let items = TEST_BUSINESSES.map(b=>({biz:b,isTest:true}));
  if(state.profile) items.unshift({biz:state.profile,isTest:false});
  items = items.filter(({biz,isTest})=>{
    if(state.hideTest && isTest) return false;
    if(ind && biz.industry!==ind) return false;
    if(look && biz.lookingFor!==look) return false;
    if(q && !JSON.stringify(biz).toLowerCase().includes(q)) return false;
    return true;
  });
  if(!items.length){ list.append(el("div","empty","No businesses match. Try clearing a filter.")); return; }
  items.forEach(({biz,isTest})=>list.append(businessCard(biz,isTest)));
}
["searchInput","industryFilter","lookingFilter"].forEach(id=>
  document.getElementById(id).addEventListener("input", renderDiscover));
$("#hideTest").addEventListener("change", (e)=>{ state.hideTest=e.target.checked; save(); renderAll(); });

/* ---------- Pitches ---------- */
let pitchTarget = null;
function openPitch(biz){
  if(!state.profile){ toast("Create your profile first, then pitch"); switchView("profile"); return; }
  pitchTarget = biz;
  $("#pitchTo").textContent = `To ${biz.name} (@${biz.handle}) · saved locally only in this tester build`;
  $("#pitchMessage").value = "";
  const dlg = $("#pitchDialog");
  if(typeof dlg.showModal === "function") dlg.showModal(); else dlg.setAttribute("open","");
}
$("#pitchForm").addEventListener("submit", (e)=>{
  const action = e.submitter && e.submitter.value;
  if(action !== "send" || !pitchTarget) return;
  const message = $("#pitchMessage").value.trim();
  if(!message) return;
  state.sentPitches.unshift({ id:"sent-"+Date.now(), to:pitchTarget.id, toName:pitchTarget.name,
    type:$("#pitchType").value, text:message, status:"Saved locally (test)" });
  save(); renderPitches(); toast("Pitch saved locally — nothing was sent");
});
function renderPitches(){
  const list = $("#pitchList"); list.replaceChildren();
  const pending = state.profile ? TEST_PITCHES.filter(p=>!state.pitchStatus[p.id]) : [];
  $("#pitchCount").textContent = pending.length ? String(pending.length) : "";
  if(!state.profile){
    list.append(el("div","empty","Create a profile (Profile tab) and two test businesses will pitch you here."));
  } else if(!TEST_PITCHES.length){
    list.append(el("div","empty","No pitches yet."));
  } else {
    TEST_PITCHES.forEach(p=>{
      const biz = bizById(p.from); if(!biz) return;
      const card = el("article","card");
      card.append(bizHeader(biz, true));
      card.append(el("p","post-type", p.type + " pitch"));
      card.append(el("p","post-text", p.text));
      const status = state.pitchStatus[p.id];
      const actions = el("div","actions");
      if(status){
        const s = el("span","status status-"+status, status==="accepted"?"Accepted ✓":"Passed");
        actions.append(s);
      } else {
        const accept = el("button","btn btn-primary btn-small","Accept"); accept.type="button";
        const pass = el("button","btn btn-small","Pass"); pass.type="button";
        accept.addEventListener("click", ()=>{ state.pitchStatus[p.id]="accepted"; save(); renderPitches(); toast("Accepted (locally)"); });
        pass.addEventListener("click", ()=>{ state.pitchStatus[p.id]="passed"; save(); renderPitches(); toast("Passed (locally)"); });
        actions.append(accept, pass);
      }
      card.append(actions); list.append(card);
    });
  }
  const sent = $("#sentList"); sent.replaceChildren();
  if(!state.sentPitches.length){ sent.append(el("div","empty","No pitches sent yet. Find a business in Discover and pitch it.")); return; }
  state.sentPitches.forEach(p=>{
    const card = el("article","card");
    card.append(el("p","post-type", `${p.type} pitch to ${p.toName}`));
    card.append(el("p","post-text", p.text));
    card.append(el("span","status", p.status));
    sent.append(card);
  });
}

/* ---------- Profile + composer ---------- */
function renderProfile(){
  const wrap = $("#profileCard"); wrap.replaceChildren();
  if(state.profile) wrap.append(businessCard(state.profile, false));
  else wrap.append(el("div","empty","No profile yet — create one below. It never leaves this browser."));
  const p = state.profile || {};
  $("#pName").value=p.name||""; $("#pHandle").value=p.handle||"";
  if(p.industry) $("#pIndustry").value=p.industry;
  $("#pLocation").value=p.location||""; $("#pColor").value=p.color||"#e86a92";
  $("#pVibe").value=(p.vibe||[]).join(", "); $("#pFounder").value=p.founder||"";
  if(p.lookingFor) $("#pLooking").value=p.lookingFor;
  $("#pBring").value=p.bring||"";
}
$("#profileForm").addEventListener("submit", (e)=>{
  e.preventDefault();
  const name = $("#pName").value.trim(); if(!name) return;
  const handle = ($("#pHandle").value.trim() || name).toLowerCase().replace(/[^a-z0-9_]/g,"").slice(0,30) || "mybusiness";
  state.profile = {
    id:"me", name, handle, industry:$("#pIndustry").value,
    location:$("#pLocation").value.trim(), color:$("#pColor").value,
    vibe:$("#pVibe").value.split(",").map(s=>s.trim()).filter(Boolean).slice(0,6),
    founder:$("#pFounder").value.trim(), lookingFor:$("#pLooking").value,
    bring:$("#pBring").value.trim(),
  };
  save(); renderAll(); toast("Profile saved locally — check Pitches, two test businesses pitched you");
});
$("#composer").addEventListener("submit", (e)=>{
  e.preventDefault();
  if(!state.profile){ toast("Create a profile first"); switchView("profile"); return; }
  const text = $("#postText").value.trim(); if(!text) return;
  state.userPosts.unshift({ id:"mine-"+Date.now(), type:$("#postType").value, text, likes:0, comments:[] });
  $("#postText").value=""; save(); renderFeed(); toast("Posted locally");
});
$("#clearData").addEventListener("click", ()=>{
  if(!confirm("Erase your profile, posts, pitches and likes from this browser?")) return;
  const theme = state.theme, thanksDismissed = state.thanksDismissed;
  state = defaultState(); state.theme = theme; state.thanksDismissed = thanksDismissed;
  try{ localStorage.removeItem(STORE_KEY); }catch{}
  save(); renderAll(); toast("Local data erased");
});

/* ---------- Theme ---------- */
function applyTheme(){
  const preferred = window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
  document.documentElement.dataset.theme = state.theme || preferred;
}
$("#themeToggle").addEventListener("click", ()=>{
  state.theme = document.documentElement.dataset.theme === "dark" ? "light" : "dark";
  save(); applyTheme();
});

/* ---------- Tester thank-you banner ----------
   Static text in index.html (no user input is ever inserted here),
   shown until dismissed; dismissal persists in localStorage only. */
function renderThanks(){
  const banner = $("#thanksBanner");
  if(banner) banner.hidden = !!state.thanksDismissed;
}
const thanksDismiss = $("#thanksDismiss");
if(thanksDismiss) thanksDismiss.addEventListener("click", ()=>{
  state.thanksDismissed = true; save(); renderThanks();
  toast("Thank you for testing 💛");
});


/* ---------- Direct Messages (local only, XSS-safe) ---------- */
let activeDm=null;
function dmEligible(bizId){
  if(state.blocked[bizId]) return false;
  if(TEST_BUSINESSES.some(b=>b.id===bizId)) return true; // test profiles messageable in tester
  return false;
}
function dmMessages(bizId){
  const seed=TEST_DMS.filter(m=>m.from===bizId).map(m=>({from:"them",text:m.text,seed:true}));
  return [...seed, ...(state.dms[bizId]||[])];
}
function dmUnread(){
  if(!state.profile) return 0;
  return TEST_DMS.filter(m=>!state.dmRead[m.from] && !state.blocked[m.from]).length;
}
function renderMessages(){
  const badge=$("#dmCount"); if(badge) badge.textContent=dmUnread()?String(dmUnread()):"";
  const list=$("#dmList"); if(!list) return; list.replaceChildren();
  const thread=$("#dmThread");
  if(!state.profile){ list.append(el("div","empty","Create a profile first, then message accepted connections and test profiles here.")); thread.replaceChildren(); return; }
  const acceptedIds=TEST_PITCHES.filter(p=>state.pitchStatus[p.id]==="accepted").map(p=>p.from);
  const ids=[...new Set([...acceptedIds, ...TEST_DMS.map(m=>m.from), ...Object.keys(state.dms)])].filter(id=>!state.blocked[id]);
  if(!ids.length){ list.append(el("div","empty","No conversations yet. Accept a pitch to start messaging.")); }
  ids.forEach(id=>{
    const biz=bizById(id); if(!biz) return;
    const msgs=dmMessages(id); const last=msgs[msgs.length-1];
    const row=el("button","card dm-row"); row.type="button";
    row.append(bizHeader(biz,true));
    row.append(el("p","dm-preview", last?last.text:"Say hello"));
    if(TEST_DMS.some(m=>m.from===id) && !state.dmRead[id]) row.append(el("span","badge","new"));
    row.addEventListener("click",()=>{activeDm=id; state.dmRead[id]=true; save(); renderMessages();});
    list.append(row);
  });
  thread.replaceChildren();
  if(activeDm && dmEligible(activeDm)){
    const biz=bizById(activeDm);
    const card=el("article","card dm-thread");
    card.append(bizHeader(biz,true));
    const actions=el("div","actions");
    const block=el("button","btn btn-small","Block / report (test)"); block.type="button";
    block.addEventListener("click",()=>{state.blocked[activeDm]=true; activeDm=null; save(); renderMessages(); toast("Blocked locally — in the real app this reports too");});
    actions.append(block); card.append(actions);
    const bubbles=el("div","dm-bubbles");
    dmMessages(activeDm).forEach(m=>{ const b=el("p","dm-bubble "+(m.from==="me"?"dm-me":"dm-them"), m.text); bubbles.append(b); });
    card.append(bubbles);
    const form=el("form","comment-form");
    const input=el("input"); input.placeholder="Message… (stays in this browser)"; input.maxLength=500; input.setAttribute("aria-label","Message");
    const send=el("button","btn btn-primary btn-small","Send"); send.type="submit";
    form.append(input,send);
    form.addEventListener("submit",e=>{e.preventDefault(); const text=input.value.trim(); if(!text)return;
      (state.dms[activeDm]||=[]).push({from:"me",text}); save(); renderMessages(); toast("Saved locally — nothing sent");});
    card.append(form); thread.append(card);
  }
}

/* ---------- Init ---------- */
function renderAll(){
  $("#hideTest").checked = !!state.hideTest;
  renderThanks();
  renderFeed(); renderDiscover(); renderPitches(); renderProfile(); renderMessages();
}
fillFilters(); applyTheme(); renderAll();
