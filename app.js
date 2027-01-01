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
  { id:"t-bakery", tags:["bakery","coffee","partnership","local"], name:"Golden Crust Bakery", handle:"goldencrustbakery", industry:"Bakery / café", location:"Online", color:"#f2a81d",
    vibe:["warm","early riser","community-first"], founder:"Started in a home kitchen; still taste-tests every batch.",
    lookingFor:"Partnerships", bring:"Weekend foot traffic, a loyal local following, and very good croissants." },
  { id:"t-gym", tags:["fitness","sponsorship","wellness","community"], name:"Pulse District Gym", handle:"pulsedistrictgym", industry:"Fitness", location:"Online", color:"#2f6bff",
    vibe:["no-ego","coach-led","beginner friendly"], founder:"Former physio who believes strength is for everybody.",
    lookingFor:"Sponsorships", bring:"300+ members, class space for pop-ups, and content-ready training floor." },
  { id:"t-coffee", tags:["coffee","bakery","wholesale","partnership"], name:"Midnight Roast", handle:"midnightroast", industry:"Coffee", location:"Online", color:"#9c6644",
    vibe:["craft","transparent sourcing","quietly nerdy"], founder:"Roasts in small batches and publishes every origin note.",
    lookingFor:"Suppliers", bring:"Wholesale accounts, tasting events, and a subscription list that actually opens emails." },
  { id:"t-vintage", tags:["retail","vintage","sustainable","collab"], name:"Second Story", handle:"secondstory", industry:"Retail", location:"Online", color:"#8338ec",
    vibe:["curated","sustainable","story-driven"], founder:"Every piece gets a card with where it came from.",
    lookingFor:"Collabs", bring:"Styling shoots, a photogenic shop corner, and vintage-obsessed regulars." },
  { id:"t-skincare", tags:["beauty","skincare","partnership","wellness"], name:"Glow Cartel", handle:"glowcartel", industry:"Beauty", location:"Online", color:"#ff5ca8",
    vibe:["minimal","ingredient-honest","calm"], founder:"Formulator who lists percentages on the front label.",
    lookingFor:"Partnerships", bring:"Samples for bundles, an engaged skincare-nerd audience, retail-ready packaging." },
  { id:"t-events", tags:["events","sponsorship","market","local"], name:"Velvet Vine", handle:"velvetvineevents", industry:"Events", location:"Online", color:"#f4532f",
    vibe:["organised chaos","joy-first","reliable"], founder:"Plans markets and launch nights; owns way too many fairy lights.",
    lookingFor:"Sponsorships", bring:"Monthly markets with vendor slots, stage time, and sponsor signage." },
  { id:"t-handyman", tags:["homeservices","local","renovation"], name:"FixFast", handle:"fixfast", industry:"Home services", location:"Online", color:"#606c38",
    vibe:["punctual","plain-spoken","guaranteed work"], founder:"Third-generation tradesperson; quotes in writing, always.",
    lookingFor:"Customers", bring:"A trusted local reputation and before/after content people actually share." },
  { id:"t-studio", tags:["creative","music","collab","video"], name:"Waveform", handle:"waveformstudio", industry:"Creative studio", location:"Online", color:"#22223b",
    vibe:["analog warmth","artist-first","late-night"], founder:"Records local bands to tape, then mixes for streaming.",
    lookingFor:"Collabs", bring:"Studio time, live-session video, and a roster of emerging artists." },
];

const TEST_POSTS = [
  { id:"p1", biz:"t-bakery", type:"Partnership ask", likes:24, tags:["partnership","coffee","bakery","local"], text:"Looking for a coffee partner for Saturday mornings — you pour, we bake, we split the queue. Who's in?", comments:[["midnightroast","We roast 10 minutes away. Pitch incoming."]] },
  { id:"p2", biz:"t-gym", type:"Showcase", likes:41, tags:["fitness","wellness","community"], text:"New 6am beginner strength class is full for the third week running. Small groups, big confidence.", comments:[] },
  { id:"p3", biz:"t-coffee", type:"Behind the scenes", likes:18, tags:["coffee","wholesale","behindthescenes"], text:"Cupping three new origins today. The washed Ethiopian is winning by a landslide.", comments:[["goldencrustbakery","Save us a bag for pastry pairing?"]] },
  { id:"p4", biz:"t-vintage", type:"Milestone", likes:57, tags:["retail","vintage","sustainable"], text:"1,000 pieces rehomed instead of landfilled. Thank you to everyone who shops second story first.", comments:[] },
  { id:"p5", biz:"t-skincare", type:"Partnership ask", likes:15, tags:["beauty","skincare","partnership"], text:"Bundling our travel minis with complementary brands for a spring self-care box. Small runs welcome.", comments:[] },
  { id:"p6", biz:"t-events", type:"Sponsorship ask", likes:33, tags:["events","sponsorship","market"], text:"Spring makers market: two headline sponsor spots left. Your logo on the stage, the map, and 2,000 tote bags.", comments:[["glowcartel","Interested — sending a pitch."]] },
  { id:"p7", biz:"t-handyman", type:"Showcase", likes:29, tags:["homeservices","renovation","local"], text:"Before/after: a 1970s bathroom, back to studs and rebuilt in nine days. Written quote honoured to the cent.", comments:[] },
  { id:"p8", biz:"t-studio", type:"Collab ask", likes:22, tags:["creative","music","collab","video"], text:"Free live-session filming for one local act this month — we want to test the new room. Tag someone ready.", comments:[] },
  { id:"p9", biz:"t-bakery", type:"Milestone", likes:64, tags:["bakery","local","hiring"], text:"Sold out by 11am three Saturdays in a row. Time to hire baker number two.", comments:[["velvetvineevents","Market stall with us next month?"]] },
  { id:"p10", biz:"t-gym", type:"Sponsorship ask", likes:12, tags:["fitness","sponsorship","charity"], text:"Sponsoring our charity lift-a-thon gets your brand on every athlete tee and our livestream overlay.", comments:[] },
  { id:"p11", biz:"t-vintage", type:"Behind the scenes", likes:38, tags:["vintage","retail","behindthescenes"], text:"Estate-sale haul day: 40s workwear, a perfect denim jacket, and one very mysterious hat.", comments:[] },
  { id:"p12", biz:"t-events", type:"Showcase", likes:47, tags:["events","local"], text:"Last night's launch party: 180 guests, zero queues, one unforgettable confetti moment.", comments:[] },
  { id:"p13", biz:"t-studio", type:"Milestone", likes:51, tags:["music","creative","milestone"], text:"First record mixed here just passed 100k streams. Recorded to tape, loved worldwide.", comments:[["secondstory","Wardrobe for the next video? On us."]] },
];

/* Inbox pitches appear once the tester creates a profile (mirrors the prototype). */
const TEST_PITCHES = [
  { id:"pitch-1", from:"t-events", type:"Partnership", text:"We run a monthly makers market and would love a showcase stall + a short stage intro for your business. Interested?" },
  { id:"pitch-2", from:"t-studio", type:"Collab", text:"We film free live sessions for local brands testing new content. Want a 60-second showcase video for your profile?" },
];

/* ---------- Hashtags (filter Discover, feed posts, and reels) ----------
   Owners tag posts/profiles/reels themselves, so search stays specific
   without hundreds of fixed categories. Tags are validated to lowercase
   letters/numbers/underscore only and rendered with textContent (XSS-safe). */
const TAG_RE=/^[a-z0-9_]{2,30}$/;
const normalizeTag=(raw)=>String(raw||"").trim().replace(/^#+/,"").toLowerCase().replace(/\s+/g,"").replace(/[^a-z0-9_]+$/,"");
const validTag=(tag)=>TAG_RE.test(tag);
function parseTags(input,max=8){
  const seen=new Set(), out=[];
  String(input||"").split(/[\s,]+/).forEach(part=>{
    const tag=normalizeTag(part);
    if(validTag(tag)&&!seen.has(tag)&&out.length<max){seen.add(tag);out.push(tag);}
  });
  return out;
}
const tagsInText=(text)=>parseTags((String(text||"").match(/#[A-Za-z0-9_]+/g)||[]).join(" "));
const tagsOfBiz=(biz)=>biz?parseTags((biz.tags||[]).join(" ")):[];
const tagsOfPost=(post)=>parseTags([...(post.tags||[]),...tagsInText(post.text)].join(" "));
const bizHasTag=(biz,tag)=>!tag||tagsOfBiz(biz).includes(tag);
const postHasTag=(post,tag)=>!tag||tagsOfPost(post).includes(tag)||bizHasTag(bizById(post.biz),tag);

const TEST_DMS=[{from:"t-bakery",text:"Hey! Loved your profile — Saturday collab sometime? (test message)"},{from:"t-events",text:"Thanks for checking out the market pitch! (test message)"}];
/* ---------- State (localStorage only) ---------- */
const defaultState = () => ({
  profile:null, userPosts:[], liked:{}, comments:{}, pitchStatus:{}, sentPitches:[],
  theme:null, hideTest:false, thanksDismissed:false, dms:{}, dmRead:{}, blocked:{}, reelLiked:{}, reelComments:{}, selectedTag:"", liveChat:{}, liveHearts:0, invites:[],
});
function loadState(){
  try{
    const raw = localStorage.getItem(STORE_KEY);
    if(!raw) return defaultState();
    const parsed = JSON.parse(raw);
    const merged=Object.assign(defaultState(), (parsed && typeof parsed === "object") ? parsed : {});
    delete merged.selectedCategory; // categories replaced by hashtags
    if(!validTag(merged.selectedTag||"")) merged.selectedTag="";
    if(merged.profile) merged.profile.tags=tagsOfBiz(merged.profile);
    merged.userPosts=(merged.userPosts||[]).map(p=>({...p,tags:tagsOfPost(p)}));
    return merged;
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
  document.querySelectorAll(".tab,.mnav").forEach(t=>{const on=t.dataset.view===name;t.classList.toggle("is-active",on);t.setAttribute("aria-selected",String(on));});
  document.querySelectorAll(".view").forEach(v=>v.classList.toggle("is-active", v.id==="view-"+name));
  if(name==="reels") startReels(); else stopReels();
}
document.querySelectorAll(".tab,.mnav").forEach(t=>t.addEventListener("click", ()=>{switchView(t.dataset.view);window.scrollTo({top:0,behavior:reducedMotion()?"auto":"smooth"});}));
document.querySelectorAll("[data-nav]").forEach(b=>b.addEventListener("click",e=>{e.preventDefault();switchView(b.dataset.nav);}));
let selectedKind="";
document.querySelectorAll(".kind-chip").forEach(c=>c.addEventListener("click",()=>{selectedKind=c.dataset.kind;document.querySelectorAll(".kind-chip").forEach(x=>x.classList.toggle("is-active",x===c));renderFeed();}));
function openComposer(){if(!state.profile){toast("Create your profile first");switchView("profile");return;}const d=$("#composerDialog");if(typeof d.showModal==="function")d.showModal();else d.setAttribute("open","");$("#postText")?.focus();}
$("#composeBtn")?.addEventListener("click",openComposer);
$("#heroCompose")?.addEventListener("click",openComposer);
$("#composerCancel")?.addEventListener("click",()=>$("#composerDialog").close());
$("#goLiveBtn")?.addEventListener("click",()=>startGoLive());
function setSegment(pitch){$("#segDm").classList.toggle("is-active",!pitch);$("#segPitch").classList.toggle("is-active",pitch);$("#segDm").setAttribute("aria-selected",String(!pitch));$("#segPitch").setAttribute("aria-selected",String(pitch));$("#pane-dm").hidden=pitch;$("#pane-pitches").hidden=!pitch;}
$("#segDm")?.addEventListener("click",()=>setSegment(false));
$("#segPitch")?.addEventListener("click",()=>setSegment(true));
document.querySelector(".tabs")?.addEventListener("keydown",e=>{
  if(!["ArrowLeft","ArrowRight","Home","End"].includes(e.key)) return;
  const tabs=[...document.querySelectorAll(".tab")], i=tabs.indexOf(document.activeElement); if(i<0) return;
  e.preventDefault();
  const n=e.key==="Home"?0:e.key==="End"?tabs.length-1:(i+(e.key==="ArrowRight"?1:-1)+tabs.length)%tabs.length;
  tabs[n].focus(); switchView(tabs[n].dataset.view);
});

/* ---------- Feed ---------- */
function allPosts(){
  const mine = state.userPosts.map(p=>({ ...p, biz:"me" }));
  return [...mine, ...TEST_POSTS];
}
function renderFeed(){
  const list = $("#feedList"); list.replaceChildren();
  const posts = allPosts().filter(p => !(state.hideTest && p.biz!=="me") && postHasTag(p,state.selectedTag) && (!selectedKind || p.type===selectedKind || (selectedKind==="Partnership ask"&&p.type==="Collab ask")));
  if(!posts.length){ list.append(el("div","empty", state.selectedTag?`No #${state.selectedTag} posts yet. Tap All tags to see everything.`:"Nothing here yet. Create a profile and post, or un-hide test profiles in Discover.")); return; }
  posts.forEach(post=>{
    const biz = bizById(post.biz); if(!biz) return;
    const card = el("article","card");
    card.append(bizHeader(biz, post.biz!=="me"));
    card.append(cover(biz, post.type));
    card.append(el("p","post-text", post.text));
    card.append(hashtagRow(tagsOfPost(post)));
    const liked = !!state.liked[post.id];
    const actions = el("div","actions");
    const likeBtn = el("button","btn btn-small", `${liked?"♥":"♡"} ${post.likes + (liked?1:0)}`);
    likeBtn.type="button"; likeBtn.setAttribute("aria-pressed", String(liked));
    likeBtn.addEventListener("click", ()=>{ likeBtn.classList.add("like-pop"); state.liked[post.id]=!liked; save(); setTimeout(renderFeed, reducedMotion()?0:160); });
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
  const ph=$("#postHint"); if(ph) ph.textContent = state.profile ? `Posting as ${state.profile.name}` : "Create a profile first (Profile tab)";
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
  card.append(hashtagRow(tagsOfBiz(biz)));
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
function tagCounts(){
  const counts={};
  const add=(tag)=>{counts[tag]=(counts[tag]||0)+1;};
  if(!state.hideTest){
    TEST_BUSINESSES.forEach(b=>tagsOfBiz(b).forEach(add));
    TEST_POSTS.forEach(p=>tagsOfPost(p).forEach(add));
  }
  if(state.profile) tagsOfBiz(state.profile).forEach(add);
  state.userPosts.forEach(p=>tagsOfPost(p).forEach(add));
  return counts;
}
const trendingTags=()=>Object.entries(tagCounts()).sort((a,b)=>b[1]-a[1]||a[0].localeCompare(b[0]));
function setTag(tag){
  const clean=normalizeTag(tag);
  state.selectedTag = state.selectedTag===clean ? "" : (validTag(clean)?clean:"");
  save(); renderAll();
  if(document.querySelector("#view-reels")?.classList.contains("is-active")) startReels();
  toast(state.selectedTag?`Showing #${state.selectedTag}`:"Showing all tags");
}
function tagChip(tag,count,grid){
  const active=tag?state.selectedTag===tag:!state.selectedTag;
  const btn=el("button","tag-chip"+(grid?" tag-card":"")+(active?" is-active":""));
  btn.type="button"; btn.setAttribute("aria-pressed",String(active));
  btn.append(el("span","tag-label",tag?"#"+tag:"All tags"));
  if(count!==undefined) btn.append(el("span","tag-count",String(count)));
  btn.addEventListener("click",()=>setTag(tag));
  return btn;
}
function hashtagRow(tags){
  const row=el("div","hashtags");
  (tags||[]).forEach(tag=>{
    const btn=el("button","hashtag"+(state.selectedTag===tag?" is-active":""),"#"+tag);
    btn.type="button"; btn.setAttribute("aria-label","Filter by #"+tag);
    btn.addEventListener("click",()=>setTag(tag));
    row.append(btn);
  });
  return row;
}
function renderTags(){
  const trending=trendingTags();
  document.querySelectorAll("[data-tag-bar]").forEach(bar=>{
    bar.replaceChildren(tagChip("",undefined,false),
      ...trending.slice(0,14).map(([tag,count])=>tagChip(tag,count,false)));
  });
  const query=normalizeTag($("#tagSearch")?.value||"");
  const shown=query?trending.filter(([tag])=>tag.includes(query)):trending;
  const grid=$("#tagGrid");
  if(grid){
    grid.replaceChildren(tagChip("",undefined,true),
      ...shown.map(([tag,count])=>tagChip(tag,count,true)));
    if(query&&!shown.length) grid.append(el("div","empty",`No tags match #${query} yet — post with it and start the tag.`));
  }
  const status=$("#tagStatus");
  if(status) status.textContent=state.selectedTag
    ? `Filtering Discover, feed, and reels: #${state.selectedTag}. Tap it again or All tags to clear.`
    : "Tap a trending tag to filter Discover, feed, and reels — or search for a specific one.";
}
function renderDiscover(){
  const q = $("#searchInput").value.trim().toLowerCase();
  const ind = $("#industryFilter").value, look = $("#lookingFilter").value;
  const list = $("#discoverList"); list.replaceChildren();
  let items = TEST_BUSINESSES.map(b=>({biz:b,isTest:true}));
  if(state.profile) items.unshift({biz:state.profile,isTest:false});
  items = items.filter(({biz,isTest})=>{
    if(state.hideTest && isTest) return false;
    if(!bizHasTag(biz,state.selectedTag)) return false;
    if(ind && biz.industry!==ind) return false;
    if(look && biz.lookingFor!==look) return false;
    if(q && !JSON.stringify(biz).toLowerCase().includes(q)) return false;
    return true;
  });
  if(!items.length){ list.append(el("div","empty", state.selectedTag?`No businesses tagged #${state.selectedTag} yet — add it to your profile, or tap All tags.`:"No businesses match. Try clearing a filter.")); return; }
  items.forEach(({biz,isTest})=>list.append(businessCard(biz,isTest)));
}
["searchInput","industryFilter","lookingFilter"].forEach(id=>
  document.getElementById(id).addEventListener("input", renderDiscover));
$("#tagSearch").addEventListener("input", renderTags);
$("#tagSearch").addEventListener("keydown",(e)=>{
  if(e.key!=="Enter") return;
  const tag=normalizeTag(e.target.value);
  if(validTag(tag)&&tagCounts()[tag]) setTag(tag);
});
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
const PITCH_TEMPLATES={
 partner:(b)=>`Hi ${b.name} — I love what you're building. Idea: a small partnership where we each bring something clear (audience, space, product, or content) and test it once, low-risk. I bring: ${state.profile?.bring||"[what you bring]"}. Open to a 15-minute chat this week?`,
 sponsor:(b)=>`Hi ${b.name} — sponsorship idea with clear value both ways: visibility to our audience, content, and a simple recap after. Budget/timing flexible for a first test. I bring: ${state.profile?.bring||"[audience / reach]"}. Worth a quick look?`,
 collab:(b)=>`Hi ${b.name} — collab idea: we create one piece of content / one bundle together, post it to both audiences, and see what happens. I bring: ${state.profile?.bring||"[skills / audience]"}. Want to try a small first version?`,
 intro:(b)=>`Hi ${b.name} — fellow owner here. I'm looking for ${String(state.profile?.lookingFor||"partners").toLowerCase()} and your profile stood out (${(b.vibe||[]).join(", ")}). No hard pitch — just wanted to connect and see if there's a fit.`,
};
$("#pitchTemplate")?.addEventListener("change",e=>{
  const make=PITCH_TEMPLATES[e.target.value];
  if(make&&pitchTarget){$("#pitchMessage").value=make(pitchTarget);$("#pitchMessage").focus();}
});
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
  if(state.profile){const p0=state.profile,hero=el("article","card profile-hero"),cov=el("div","profile-cover");cov.style.background=`linear-gradient(120deg,${p0.color},${p0.color}66)`;const body=el("div","profile-body");const av=el("div","avatar",initials(p0.name));av.style.background=p0.color;body.append(av,el("h2",null,p0.name),el("p","biz-meta","@"+p0.handle+" · "+p0.industry));const st=profileStrength();const str=el("div","strength");str.append(el("p","hint",`Profile strength ${st.score}%${st.missing.length?" — add: "+st.missing.join(", "):""}`));const bar=el("div","progress");const fill=el("span");fill.style.width=st.score+"%";bar.append(fill);str.append(bar);body.append(str);hero.append(cov,body);wrap.append(hero,businessCard(p0,false));}
  else wrap.append(el("div","empty","No profile yet — create one below. It never leaves this browser."));
  const p = state.profile || {};
  $("#pName").value=p.name||""; $("#pHandle").value=p.handle||"";
  if(p.industry) $("#pIndustry").value=p.industry;
  $("#pTags").value=tagsOfBiz(p).join(", ");
  $("#pLocation").value=p.location||""; $("#pColor").value=p.color||"#f2a81d";
  $("#pVibe").value=(p.vibe||[]).join(", "); $("#pFounder").value=p.founder||"";
  if(p.lookingFor) $("#pLooking").value=p.lookingFor;
  $("#pBring").value=p.bring||"";
}
$("#profileForm").addEventListener("submit", (e)=>{
  e.preventDefault();
  const name = $("#pName").value.trim(); if(!name) return;
  const handle = ($("#pHandle").value.trim() || name).toLowerCase().replace(/[^a-z0-9_]/g,"").slice(0,30) || "mybusiness";
  state.profile = {
    id:"me", name, handle, tags:parseTags($("#pTags").value), industry:$("#pIndustry").value,
    location:$("#pLocation").value.trim(), color:$("#pColor").value,
    vibe:$("#pVibe").value.split(",").map(s=>s.trim()).filter(Boolean).slice(0,6),
    founder:$("#pFounder").value.trim(), lookingFor:$("#pLooking").value,
    bring:$("#pBring").value.trim(),
  };
  save(); renderAll(); toast("Profile saved locally — check Pitches, two test businesses pitched you");
});
$("#postTags").addEventListener("input",(e)=>{
  const tags=parseTags(e.target.value,5);
  $("#postTagsPreview").textContent=tags.length?tags.map(t=>"#"+t).join(" "):"Letters, numbers, underscores — 2–30 characters each, up to 5.";
});
$("#composer").addEventListener("submit", (e)=>{
  e.preventDefault();
  if(!state.profile){ toast("Create a profile first"); switchView("profile"); return; }
  const text = $("#postText").value.trim(); if(!text) return;
  const tags=parseTags([...parseTags($("#postTags").value,5),...tagsInText(text)].join(" "),5);
  state.userPosts.unshift({ id:"mine-"+Date.now(), type:$("#postType").value, text, tags, likes:0, comments:[] });
  $("#postText").value=""; $("#postTags").value=""; $("#postTagsPreview").textContent=""; save(); renderAll(); $("#composerDialog")?.close(); toast("Posted locally");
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
  ["#dmCount","#dmCountDesk"].forEach(sel=>{const b=$(sel); if(b) b.textContent=dmUnread()?String(dmUnread()):"";});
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


/* ---------- Reels (animated canvas, no external video, XSS-safe) ---------- */
const REEL_HOOKS={
 "t-bakery":"Saturday queue, meet your coffee partner ☕🥐",
 "t-gym":"6am. Beginners. Full house. Sponsors welcome 💪",
 "t-coffee":"Three origins. One winner. Wholesale open.",
 "t-vintage":"1,000 pieces rehomed, not landfilled ♻️",
 "t-skincare":"Percentages on the front label. Bundle with us.",
 "t-events":"2,000 tote bags. Your logo here 🎪",
 "t-handyman":"1970s bathroom → rebuilt in nine days.",
 "t-studio":"Recorded to tape. 100k streams 🎙️",
};
const REEL_LIKES={"t-bakery":128,"t-gym":204,"t-coffee":96,"t-vintage":311,"t-skincare":87,"t-events":176,"t-handyman":143,"t-studio":229};
let reelObserver=null, reelRaf=null, activeReelCanvas=null;
const reducedMotion=()=>window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
function drawReel(canvas,biz,t){
  const ctx=canvas.getContext("2d"); if(!ctx) return;
  const w=canvas.width,h=canvas.height; if(!w||!h) return;
  const g=ctx.createLinearGradient(0,0,w,h);
  g.addColorStop(0,biz.color); g.addColorStop(.55,biz.color+"cc"); g.addColorStop(1,"#141210");
  ctx.fillStyle=g; ctx.fillRect(0,0,w,h);
  // slow drifting soft blobs = satisfying motion, no video file
  for(let i=0;i<5;i++){
    const speed=reducedMotion()?0:0.00022*(i+1);
    const x=w*(0.5+0.42*Math.sin(t*speed+i*1.7));
    const y=h*(0.5+0.44*Math.cos(t*speed*0.83+i*2.3));
    const r=Math.min(w,h)*(0.34+0.07*Math.sin(t*0.0004+i));
    const rg=ctx.createRadialGradient(x,y,0,x,y,r);
    rg.addColorStop(0,"rgba(255,255,255,0.34)"); rg.addColorStop(1,"rgba(255,255,255,0)");
    ctx.fillStyle=rg; ctx.beginPath(); ctx.arc(x,y,r,0,Math.PI*2); ctx.fill();
  }
  // gentle rising dots
  ctx.fillStyle="rgba(255,255,255,0.5)";
  for(let i=0;i<26;i++){
    const x=(i*97)%w, prog=((t*0.00003*(1+(i%5)*0.18)+i/26)%1);
    const y=h-(prog*h); const r=1.6+(i%3);
    ctx.globalAlpha=reducedMotion()?0.35:0.16+0.4*Math.sin(prog*Math.PI);
    ctx.beginPath(); ctx.arc(x+Math.sin(t*0.001+i)*8,y,r,0,Math.PI*2); ctx.fill();
  }
  ctx.globalAlpha=1;
}
function reelLoop(t){
  if(activeReelCanvas) drawReel(activeReelCanvas.canvas,activeReelCanvas.biz,t||0);
  reelRaf=requestAnimationFrame(reelLoop);
}
function startReels(){
  document.querySelectorAll(".reel canvas").forEach(c=>{
    const r=c.getBoundingClientRect();
    c.width=Math.max(320,Math.round(r.width*0.75)); c.height=Math.max(480,Math.round(r.height*0.75));
    const biz=bizById(c.dataset.biz); if(biz) drawReel(c,biz,performance.now());
  });
  if(!reelRaf && !reducedMotion()) reelRaf=requestAnimationFrame(reelLoop);
}
function stopReels(){ if(reelRaf) cancelAnimationFrame(reelRaf); reelRaf=null; activeReelCanvas=null; }
function renderReels(){
  const feed=$("#reelFeed"); if(!feed) return; feed.replaceChildren();
  const reelBiz=TEST_BUSINESSES.filter(b=>bizHasTag(b,state.selectedTag)&&!state.hideTest);
  if(!reelBiz.length){ feed.append(el("div","empty reel-empty", state.selectedTag?`No #${state.selectedTag} reels yet. Tap All tags above to see every reel.`:"Reels are hidden while test profiles are hidden.")); }
  reelBiz.forEach(biz=>{
    const card=el("article","reel"); card.dataset.biz=biz.id;
    card.setAttribute("aria-label",`Reel from ${biz.name}, looking for ${biz.lookingFor}`);
    const canvas=document.createElement("canvas"); canvas.dataset.biz=biz.id; canvas.setAttribute("aria-hidden","true");
    const shade=el("div","reel-shade");
    const big=el("div","reel-big"); big.append(el("span",null,initials(biz.name)));
    const overlay=el("div","reel-overlay");
    overlay.append(bizHeader(biz,true));
    overlay.append(el("p","reel-ask",REEL_HOOKS[biz.id]||biz.founder));
    overlay.append(el("span","reel-looking","Looking for: "+biz.lookingFor));
    overlay.append(hashtagRow(tagsOfBiz(biz)));
    const tags=el("div","reel-tags"); (biz.vibe||[]).forEach(v=>tags.append(el("span",null,v)));
    overlay.append(tags);
    // right rail
    const rail=el("div","reel-rail");
    const liked=!!state.reelLiked[biz.id];
    const like=el("button","reel-btn",liked?"♥":"♡"); like.type="button";
    like.setAttribute("aria-pressed",String(liked)); like.setAttribute("aria-label","Like reel from "+biz.name);
    like.addEventListener("click",()=>{state.reelLiked[biz.id]=!liked; save(); renderReels(); startReels();});
    const count=el("span","reel-count",String((REEL_LIKES[biz.id]||0)+(liked?1:0)));
    const commentBtn=el("button","reel-btn","💬"); commentBtn.type="button";
    commentBtn.setAttribute("aria-label","Comments on reel from "+biz.name);
    const pitch=el("button","reel-btn","✦"); pitch.type="button";
    pitch.setAttribute("aria-label","Pitch "+biz.name); pitch.title="Pitch this business";
    pitch.addEventListener("click",()=>openPitch(biz));
    rail.append(like,count,commentBtn,pitch);
    card.append(canvas,shade,big,overlay,rail);
    // comments panel (toggled)
    commentBtn.addEventListener("click",()=>{
      const existing=card.querySelector(".reel-comments");
      if(existing){existing.remove(); return;}
      const panel=el("div","reel-comments");
      panel.append(el("h3",null,"Comments · "+biz.name));
      const list=el("div");
      const seed=TEST_POSTS.filter(p=>p.biz===biz.id).flatMap(p=>p.comments||[]);
      const mine=state.reelComments[biz.id]||[];
      [...seed.map(c=>({who:c[0],text:c[1]})),...mine].forEach(c=>{
        const row=el("p","comment"); row.append(el("b",null,"@"+c.who),document.createTextNode(c.text)); list.append(row);
      });
      if(!seed.length&&!mine.length) list.append(el("p","hint","No comments yet — be first."));
      panel.append(list);
      const form=el("form","comment-form");
      const input=el("input"); input.placeholder="Add a comment…"; input.maxLength=240; input.setAttribute("aria-label","Add a comment");
      const send=el("button","btn btn-small","Comment"); send.type="submit";
      const close=el("button","btn btn-small","Close"); close.type="button";
      close.addEventListener("click",()=>panel.remove());
      form.append(input,send,close); panel.append(form);
      form.addEventListener("submit",e=>{e.preventDefault(); const text=input.value.trim(); if(!text)return;
        (state.reelComments[biz.id]||=[]).push({who:state.profile?.handle||"tester",text}); save(); renderReels(); startReels(); toast("Comment saved locally");});
      card.append(panel); input.focus();
    });
    feed.append(card);
  });
  if(reelObserver) reelObserver.disconnect();
  reelObserver=new IntersectionObserver(entries=>{
    entries.forEach(en=>{
      en.target.classList.toggle("is-active",en.isIntersecting&&en.intersectionRatio>0.6);
      if(en.isIntersecting&&en.intersectionRatio>0.6){
        const canvas=en.target.querySelector("canvas"); const biz=bizById(en.target.dataset.biz);
        if(canvas&&biz){activeReelCanvas={canvas,biz}; drawReel(canvas,biz,performance.now());}
      }
    });
  },{root:feed,threshold:[0.6]});
  feed.querySelectorAll(".reel").forEach(r=>reelObserver.observe(r));
}

/* ---------- Onboarding, profile strength, suggested matches ----------
   Research-backed: short 3-5 step checklists with progress beat long tours;
   complete profiles + explained matches build trust (Alignable/LinkedIn patterns). */
function profileStrength(p=state.profile){
  if(!p) return {score:0,missing:["Create your profile"]};
  const checks=[[!!p.name,"Business name"],[!!p.handle,"Handle"],[tagsOfBiz(p).length>=2,"2+ hashtags"],[!!p.founder,"Founder note"],[!!p.lookingFor,"Looking for"],[!!p.bring,"Bring to the table"],[(p.vibe||[]).length>=2,"Vibe tags"],[!!p.location,"Location (general)"]];
  const done=checks.filter(c=>c[0]).length;
  return {score:Math.round(done/checks.length*100),missing:checks.filter(c=>!c[0]).map(c=>c[1])};
}
function onboardingSteps(){
  const accepted=Object.values(state.pitchStatus).includes("accepted");
  return [
    {label:"Create your business profile",done:!!state.profile,view:"profile",cta:"Create profile"},
    {label:"Add #tags + what you bring",done:profileStrength().score>=75,view:"profile",cta:"Strengthen profile"},
    {label:"Send or accept a pitch",done:state.sentPitches.length>0||accepted,view:"discover",cta:"Find a match"},
    {label:"Say hello in Messages",done:Object.keys(state.dms).length>0,view:"messages",cta:"Open messages"},
  ];
}
function renderOnboarding(){
  const wrap=$("#onboarding"); if(!wrap) return; wrap.replaceChildren();
  const steps=onboardingSteps(), done=steps.filter(s=>s.done).length, pct=Math.round(done/steps.length*100);
  const head=el("div","onboard-head");
  head.append(el("h2",null,done===steps.length?"You're in 💛":"Your first moves"));
  head.append(el("span","status",pct+"%"));
  wrap.append(head);
  const bar=el("div","progress"); bar.setAttribute("role","progressbar"); bar.setAttribute("aria-valuenow",String(pct)); bar.setAttribute("aria-valuemin","0"); bar.setAttribute("aria-valuemax","100"); bar.setAttribute("aria-label","First moves progress");
  const fill=el("span"); fill.style.width=pct+"%"; bar.append(fill); wrap.append(bar);
  if(done===steps.length){wrap.append(el("p","hint","Checklist complete. Thank you for testing — tell us what felt confusing in a GitHub issue."));return;}
  const list=el("ol","onboard-list");
  steps.forEach(step=>{
    const li=el("li","onboard-item"+(step.done?" is-done":""));
    li.append(el("span","onboard-check",step.done?"✓":"○"),el("span",null,step.label));
    if(!step.done){const b=el("button","btn btn-small",step.cta);b.type="button";b.addEventListener("click",()=>switchView(step.view));li.append(b);}
    list.append(li);
  });
  wrap.append(list);
  const st=profileStrength();
  if(state.profile) wrap.append(el("p","hint",`Profile strength ${st.score}%${st.missing.length?" — add: "+st.missing.join(", "):" — looking strong."}`));
}
function matchScore(biz){
  if(!state.profile) return {score:0,why:["Create a profile for personalised matches"]};
  const mine=new Set(tagsOfBiz(state.profile)), theirs=tagsOfBiz(biz);
  const shared=theirs.filter(t=>mine.has(t));
  let score=shared.length*30; const why=[];
  if(shared.length) why.push("Shared "+shared.map(t=>"#"+t).join(" "));
  const want=String(state.profile.lookingFor||"").toLowerCase(), offers=String(biz.lookingFor||"").toLowerCase();
  if(want&&offers&&(want.includes(offers.slice(0,6))||offers.includes(want.slice(0,6)))){score+=25;why.push("Both looking for "+biz.lookingFor);}
  if(biz.bring&&state.profile.lookingFor){score+=15;why.push("Brings: "+biz.bring.split(",")[0]);}
  if((biz.vibe||[]).some(v=>(state.profile.vibe||[]).includes(v))){score+=10;why.push("Similar vibe");}
  if(!why.length) why.push("Different niche — often where partnerships work best");
  return {score,why};
}
function renderMatches(){
  const wrap=$("#matchList"); if(!wrap) return; wrap.replaceChildren();
  if(state.hideTest){wrap.append(el("div","empty","Test profiles hidden — un-hide them to see suggested matches."));return;}
  const ranked=[...TEST_BUSINESSES].map(biz=>({biz,...matchScore(biz)})).sort((a,b)=>b.score-a.score).slice(0,3);
  ranked.forEach(({biz,why})=>{
    const card=businessCard(biz,true);
    const box=el("div","match-why"); box.append(el("b",null,"Why this match")); why.forEach(w=>box.append(el("p","hint","• "+w)));
    card.append(box); wrap.append(card);
  });
}

/* ---------- Live (mock room, local only) ----------
   Research basis: Instagram hides Live inside the + create menu (no extra
   tab); TikTok/IG pre-live screens set title/audience + safety reminders;
   Ofcom found end-stream + safety tools too hard to find, so End/report/
   block stay visible here; pinned chat rules + keyword/link caution are
   standard live moderation. No camera/network in this tester build. */
const LIVE_NOW={biz:"t-bakery",title:"Saturday bake-along — meet your coffee partner ☕",viewers:128};
const LIVE_SEED=[["midnightroast","That crumb!! Saving you a bag ☕"],["velvetvineevents","Market stall next month? 👀"],["glowcartel","Bundle idea: minis + croissant box?"]];
const LIVE_INCOMING=[["pulsedistrictgym","Post-workout pastries when? 💪"],["secondstory","That apron is vintage, right?"],["waveformstudio","Live session in the bakery??"],["fixfast","New oven install looks clean"]];
let liveSession=null, liveTimers=[];
function renderLiveStrip(){
  const wrap=$("#liveStrip"); if(!wrap) return; wrap.replaceChildren();
  const biz=bizById(LIVE_NOW.biz); if(!biz||state.hideTest||state.blocked[biz.id]){wrap.hidden=true;return;}
  wrap.hidden=false;
  const join=el("button","live-now"); join.type="button";
  join.setAttribute("aria-label",biz.name+" is live: "+LIVE_NOW.title+". Tap to join.");
  const ring=el("span","live-ring",initials(biz.name)); ring.style.background=`linear-gradient(135deg, ${biz.color}, ${biz.color}99)`;
  const mid=el("span","live-now-mid");
  mid.append(el("b",null,biz.name+" is live"),el("span",null,LIVE_NOW.title));
  join.append(ring,mid,el("span","live-badge","● LIVE"));
  join.addEventListener("click",()=>openLive(biz,LIVE_NOW.title,false));
  wrap.append(join);
}
function startGoLive(){
  if(!state.profile){toast("Create your profile first, then go live");switchView("profile");return;}
  const dlg=$("#liveSetupDialog");
  if(typeof dlg.showModal==="function") dlg.showModal(); else dlg.setAttribute("open","");
  $("#liveTitle").focus();
}
function liveChatRow(who,text){
  const row=el("p","live-msg"); row.append(el("b",null,"@"+who),document.createTextNode(text)); return row;
}
function scrollLiveChat(){const c=$("#liveChat"); if(c) c.scrollTop=c.scrollHeight;}
function spawnHeart(){
  const wrap=$("#liveHearts"); if(!wrap||reducedMotion()) return;
  const h=el("span","live-heart","♥"); h.style.left=(58+Math.random()*34)+"%";
  h.style.fontSize=(16+Math.random()*18)+"px"; wrap.append(h);
  setTimeout(()=>h.remove(),2600);
}
function openLive(biz,title,isOwn){
  liveSession={biz,title,isOwn,viewers:isOwn?3:LIVE_NOW.viewers};
  const host=$("#liveHost"); host.replaceChildren(bizHeader(biz,!isOwn));
  $("#liveRoomTitle").textContent=title;
  $("#liveViewers").textContent="👁 "+liveSession.viewers;
  $("#livePitch").hidden=isOwn;
  const chat=$("#liveChat"); chat.replaceChildren();
  const saved=state.liveChat[biz.id]||[];
  [...LIVE_SEED.map(c=>({who:c[0],text:c[1]})),...saved].forEach(m=>chat.append(liveChatRow(m.who,m.text)));
  const dlg=$("#liveDialog");
  if(typeof dlg.showModal==="function"&&!dlg.open) dlg.showModal(); else dlg.setAttribute("open","");
  const canvas=$("#liveCanvas");
  const size=()=>{const r=canvas.getBoundingClientRect();canvas.width=Math.max(320,Math.round(r.width*.75));canvas.height=Math.max(480,Math.round(r.height*.75));drawReel(canvas,biz,performance.now());};
  requestAnimationFrame(size); scrollLiveChat();
  liveTimers.forEach(clearInterval); liveTimers=[];
  if(!reducedMotion()){
    liveTimers.push(setInterval(()=>drawReel(canvas,biz,performance.now()),80));
    let i=0;
    liveTimers.push(setInterval(()=>{
      if(!liveSession) return;
      liveSession.viewers=Math.max(1,liveSession.viewers+Math.round(Math.random()*9-3));
      $("#liveViewers").textContent="👁 "+liveSession.viewers;
      if(i<LIVE_INCOMING.length&&Math.random()>.35){const m=LIVE_INCOMING[i++];chat.append(liveChatRow(m[0],m[1]));scrollLiveChat();}
      if(Math.random()>.5) spawnHeart();
    },4200));
  }
  $("#liveChatInput").focus();
}
function closeLive(){
  liveTimers.forEach(clearInterval); liveTimers=[];
  const wasOwn=liveSession?.isOwn; liveSession=null;
  const dlg=$("#liveDialog"); if(dlg.open) dlg.close(); else dlg.removeAttribute("open");
  toast(wasOwn?"Live ended — thank you for testing 💛":"Left live — thank you for testing 💛");
}

$("#liveHeart")?.addEventListener("click",()=>{state.liveHearts=(state.liveHearts||0)+1;save();spawnHeart();spawnHeart();});
$("#liveEnd")?.addEventListener("click",closeLive);
$("#liveDialog")?.addEventListener("close",()=>{liveTimers.forEach(clearInterval);liveTimers=[];liveSession=null;});
$("#livePitch")?.addEventListener("click",()=>{if(liveSession){const biz=liveSession.biz;closeLive();openPitch(biz);}});
$("#liveReport")?.addEventListener("click",()=>{
  if(!liveSession) return;
  if(!liveSession.isOwn){state.blocked[liveSession.biz.id]=true;save();}
  closeLive(); renderAll();
  toast("Blocked locally — in the real app this reports to moderation too");
});


/* ---------- Grow ---------- */
function renderGrow(){const w=$("#growWrap");if(!w)return;w.replaceChildren();
 const contacted=3+(state.invites?.length||0);
 const hero=el("div","card");hero.append(el("h2",null,"Founding cohort — first 50 owners"),el("p","hint",`${contacted}/50 contacted · 0 replies yet · founding badge for first 50 real businesses`));
 const bar=el("div","progress");const f=el("span");f.style.width=Math.min(100,contacted/50*100)+"%";bar.append(f);hero.append(bar);w.append(hero);
 const stats=el("div","grow-stats");
 [[contacted,"Contacted"],[state.sentPitches.length,"Pitches sent"],[Object.values(state.pitchStatus).filter(v=>v==="accepted").length,"Accepted"],[profileStrength().score+"%","Profile strength"]].forEach(([n,l])=>{const c=el("div","card");c.append(el("b",null,String(n)),el("span","hint",l));stats.append(c);});
 w.append(stats);
 const play=el("div","card");play.append(el("h2",null,"Invite playbook"));
 ["Personalise first line — mention their actual post","Disclose: AI-built tester demo, fictional test profiles","One follow-up only, 5–10 touches/day, no spam","Thank every tester, log replies honestly"].forEach(t=>play.append(el("p","hint","• "+t)));w.append(play);
 const inv=el("div","card");inv.append(el("h2",null,"Invites"));
 const form=el("form","comment-form");const input=el("input");input.placeholder="@handle or business name";input.maxLength=60;input.setAttribute("aria-label","Invite handle");
 const add=el("button","btn btn-lime btn-small","Add invite");add.type="submit";form.append(input,add);
 form.addEventListener("submit",e=>{e.preventDefault();const v=input.value.trim();if(!v)return;(state.invites||=[]).unshift({who:v,status:"Queued",at:Date.now()});save();renderGrow();toast("Invite queued locally");});
 inv.append(form);
 (state.invites||[]).forEach(i=>inv.append(el("p","comment",`${i.who} — ${i.status}`)));
 if(!(state.invites||[]).length) inv.append(el("p","hint","No queued invites yet."));
 const copy=el("button","btn btn-small","Copy invite message");copy.type="button";
 copy.addEventListener("click",async()=>{const msg="Hi! We're testing the exchange — a social app for business owners to showcase, network, and find partnerships/sponsorships. AI-built tester demo, fictional profiles, nothing collected: https://lotusfromzero.github.io/the-exchange/ Thank you for testing 💛";try{await navigator.clipboard.writeText(msg);toast("Invite copied");}catch{toast(msg);}});
 inv.append(copy);w.append(inv);}

/* ---------- Init ---------- */
function renderAll(){
  $("#hideTest").checked = !!state.hideTest;
  renderThanks();
  renderTags();
  renderOnboarding(); renderGrow(); renderMatches(); renderLiveStrip(); renderFeed(); renderReels(); renderDiscover(); renderPitches(); renderProfile(); renderMessages();
}
fillFilters(); applyTheme(); renderAll();
