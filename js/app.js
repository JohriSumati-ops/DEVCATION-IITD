/* ================================================================
   API KEY
   ================================================================ */
const GROQ_KEY = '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';

/* ================================================================
   PAGE TRANSITION
   ================================================================ */
function runPageTransition(callback) {
  const pt = document.getElementById('page-transition');
  pt.classList.add('entering');
  setTimeout(() => {
    pt.classList.remove('entering');
    pt.classList.add('exiting');
    if (callback) callback();
    setTimeout(() => pt.classList.remove('exiting'), 700);
  }, 650);
}

/* ================================================================
   LOGIN
   ================================================================ */
const DEMO_USERS = [
  { email: 'student@citadel.in', password: 'citadel123' },
  { email: 'demo@test.com', password: 'demo123' },
  { email: 'admin@citadel.in', password: 'admin123' }
];

function doLogin() {
  const email    = document.getElementById('login-email').value.trim();
  const password = document.getElementById('login-password').value;
  const errEl    = document.getElementById('login-error');
  const btn      = document.getElementById('login-btn');
  const btnText  = document.getElementById('login-btn-text');
  errEl.textContent = '';
  if (!email) { showLoginError('Please enter your email address.'); shakeInput('login-email'); return; }
  if (!password) { showLoginError('Please enter your password.'); shakeInput('login-password'); return; }
  if (!/\S+@\S+\.\S+/.test(email)) { showLoginError('Please enter a valid email address.'); shakeInput('login-email'); return; }
  btn.classList.add('loading');
  btnText.textContent = 'Signing in...';
  setTimeout(() => {
    const user = DEMO_USERS.find(u => u.email === email && u.password === password);
    if (user) {
      btnText.textContent = '✓ Welcome!';
      runPageTransition(() => {
        document.getElementById('login-page').classList.add('hidden');
        setTimeout(() => showToast(`Welcome to The Citadel! 🏰`, '🚀'), 200);
      });
    } else {
      btn.classList.remove('loading');
      btnText.textContent = 'Sign In →';
      showLoginError('Invalid credentials. Try: demo@test.com / demo123');
      shakeInput('login-email'); shakeInput('login-password');
    }
  }, 1200);
}

function enterAsGuest() {
  runPageTransition(() => {
    document.getElementById('login-page').classList.add('hidden');
    // Keep body overflow:hidden for horizontal scroll
    setTimeout(() => showToast('Exploring as guest. Sign in for full access!', '👋'), 200);
  });
}

function showSignup() {
  const loginCard  = document.getElementById('login-card');
  const signupCard = document.getElementById('signup-card');
  loginCard.style.animation  = 'loginCardOut 0.3s var(--ease-out) forwards';
  setTimeout(() => {
    loginCard.style.display  = 'none';
    loginCard.style.animation = '';
    signupCard.style.display = 'flex';
    signupCard.style.flexDirection = 'column';
    signupCard.style.animation = 'loginCardIn 0.4s var(--ease-spring) both';
  }, 280);
}

function showLogin() {
  const loginCard  = document.getElementById('login-card');
  const signupCard = document.getElementById('signup-card');
  signupCard.style.animation = 'loginCardOut 0.3s var(--ease-out) forwards';
  setTimeout(() => {
    signupCard.style.display = 'none';
    signupCard.style.animation = '';
    loginCard.style.display = 'flex';
    loginCard.style.flexDirection = 'column';
    loginCard.style.animation = 'loginCardIn 0.4s var(--ease-spring) both';
  }, 280);
}

function doSignup() {
  const name     = document.getElementById('signup-name').value.trim();
  const email    = document.getElementById('signup-email').value.trim();
  const password = document.getElementById('signup-password').value;
  const stream   = document.getElementById('signup-stream').value;
  const errEl    = document.getElementById('signup-error');
  const btn      = document.getElementById('signup-btn');
  const btnText  = document.getElementById('signup-btn-text');
  errEl.textContent = '';
  if (!name)     { errEl.textContent = 'Please enter your full name.'; shakeInput('signup-name'); return; }
  if (!email)    { errEl.textContent = 'Please enter your email address.'; shakeInput('signup-email'); return; }
  if (!/\S+@\S+\.\S+/.test(email)) { errEl.textContent = 'Please enter a valid email address.'; shakeInput('signup-email'); return; }
  if (!password) { errEl.textContent = 'Please create a password.'; shakeInput('signup-password'); return; }
  if (password.length < 6) { errEl.textContent = 'Password must be at least 6 characters.'; shakeInput('signup-password'); return; }
  btn.classList.add('loading');
  btnText.textContent = 'Creating account...';
  setTimeout(() => {
    DEMO_USERS.push({ email, password });
    btnText.textContent = '✓ Account Created!';
    runPageTransition(() => {
      document.getElementById('login-page').classList.add('hidden');
      setTimeout(() => showToast(`Welcome to The Citadel, ${name.split(' ')[0]}! 🏰`, '🚀'), 200);
    });
  }, 1200);
}

function toggleSignupPw() {
  const inp = document.getElementById('signup-password');
  const tog = document.getElementById('signup-pw-toggle');
  inp.type = inp.type === 'password' ? 'text' : 'password';
  tog.textContent = inp.type === 'password' ? '👁' : '🙈';
}

function showLoginError(msg) {
  document.getElementById('login-error').textContent = msg;
}
function shakeInput(id) {
  const el = document.getElementById(id);
  el.classList.add('error', 'shake');
  setTimeout(() => el.classList.remove('shake'), 500);
  setTimeout(() => el.classList.remove('error'), 2500);
}
function togglePw() {
  const inp = document.getElementById('login-password');
  const tog = document.getElementById('pw-toggle');
  inp.type = inp.type === 'password' ? 'text' : 'password';
  tog.textContent = inp.type === 'password' ? '👁' : '🙈';
}

/* ================================================================
   THEME
   ================================================================ */
function toggleTheme() {
  const html = document.documentElement;
  const cur = html.getAttribute('data-theme');
  html.setAttribute('data-theme', cur === 'dark' ? 'light' : 'dark');
}

/* ================================================================
   DOODLE CANVAS
   ================================================================ */
const canvas = document.getElementById('doodle-canvas');
const ctx = canvas.getContext('2d');
const doodles = [];
function resizeCanvas() { canvas.width = window.innerWidth; canvas.height = window.innerHeight; }
resizeCanvas();
window.addEventListener('resize', resizeCanvas);
const doodleSymbols = ['∫','∑','∞','Δ','π','√','≈','⊕','⊗','∂','φ','Ω','★','◆','○','△','□','⬡','dx','dy','v=u+at','F=ma','E=mc²','PV=nRT'];
for (let i = 0; i < 28; i++) {
  doodles.push({ x:Math.random()*window.innerWidth, y:Math.random()*window.innerHeight, symbol:doodleSymbols[Math.floor(Math.random()*doodleSymbols.length)], size:Math.random()*14+8, opacity:Math.random()*0.06+0.02, vx:(Math.random()-0.5)*0.18, vy:(Math.random()-0.5)*0.18, rotation:Math.random()*Math.PI*2, rotSpeed:(Math.random()-0.5)*0.004, color:['#87a7b3','#cae4db','#cdc7be','#766161','#a8bab6'][Math.floor(Math.random()*5)] });
}
function animateDoodles() {
  ctx.clearRect(0,0,canvas.width,canvas.height);
  doodles.forEach(d => {
    ctx.save(); ctx.translate(d.x,d.y); ctx.rotate(d.rotation); ctx.globalAlpha=d.opacity; ctx.fillStyle=d.color;
    ctx.font=`${d.size}px 'DM Mono',monospace`; ctx.fillText(d.symbol,0,0); ctx.restore();
    d.x+=d.vx; d.y+=d.vy; d.rotation+=d.rotSpeed;
    if(d.x<-80)d.x=canvas.width+80; if(d.x>canvas.width+80)d.x=-80;
    if(d.y<-80)d.y=canvas.height+80; if(d.y>canvas.height+80)d.y=-80;
  });
  requestAnimationFrame(animateDoodles);
}
animateDoodles();

/* ================================================================
   DATA
   ================================================================ */
const streamData = {
  PCM: { label:'Science Non-Medical',emoji:'⚙️',tagline:'Maximum scope. Hardest path. JEE is the gateway — not the only door.',exams:[{e:'⚡',n:'JEE Main',d:'Gateway to NITs, IIITs, GFTIs. 2 attempts/year. Highest competition.'},{e:'🏆',n:'JEE Advanced',d:'IITs only. Top 2.5L JEE Main scorers qualify. Most prestigious.'},{e:'🎯',n:'BITSAT',d:'BITS Pilani, Goa, Hyderabad. Online exam. Predictable results.'},{e:'🔬',n:'IISER IAT',d:'Research path. BSc-MS dual degree. Monthly stipend.'},{e:'🏫',n:'VITEEE/SRMJEEE',d:'VIT, SRM — top private colleges. Good placements.'},{e:'🏫',n:'MET (Manipal)',d:'Manipal Institute of Technology. Good private alternative.'},{e:'🧮',n:'NEST',d:'NISER & CEBS. Research-focused. BSc in sciences.'},{e:'📐',n:'ISI Admission Test',d:'Indian Statistical Institute. Best for Maths & Data Science.'},{e:'🔢',n:'CMI Entrance Exam',d:'Chennai Mathematical Institute. Elite maths & CS program.'},{e:'🖥️',n:'UGEE (IIIT-H)',d:'IIIT Hyderabad. Research-based admission. Top CS/AI college.'},{e:'📋',n:'CUET UG',d:'Central Universities. Economics, CS, Data Science pathways.'},{e:'📊',n:'IPMAT',d:'IIM Indore/Rohtak. 5-year integrated MBA. Commerce-PCM crossover.'},{e:'🏛️',n:'NATA',d:'Architecture. National Aptitude Test. Required for B.Arch.'},{e:'🎨',n:'UCEED',d:'Design at IITs & IITB IDC. UI/UX & Product Design.'},{e:'🪖',n:'NDA',d:'National Defence Academy. After 12th PCM. UPSC exam.'}],domains:[{e:'💻',n:'Engineering/Tech',x:'JEE Main · JEE Advanced · BITSAT · VITEEE · MET'},{e:'🔬',n:'Pure Science/Research',x:'IISER IAT · NEST · ISI · CMI · UGEE'},{e:'📊',n:'Data Science/Economics',x:'CUET UG · IPMAT · ISI'},{e:'🪖',n:'Defense/Govt',x:'NDA · TES (via JEE Main)'},{e:'🎨',n:'Design/Architecture',x:'NATA · UCEED · CEED'}],counselling:[{e:'🌍',n:'JoSAA',d:'IITs, NITs, IIITs, GFTIs. 6+ rounds.'},{e:'🏙️',n:'JAC Delhi',d:'DTU, NSUT, IIIT Delhi. 85% seats for Delhi students.'},{e:'🏢',n:'IPU Counselling',d:'USICT, MAIT, MSIT. More seats than JAC.'},{e:'⚡',n:'BITS Pilani',d:'BITSAT score. Pilani/Goa/Hyderabad.'},{e:'🏫',n:'VIT (VITEEE)',d:'VITEEE counselling. Vellore, Chennai, Bhopal campuses.'},{e:'🏫',n:'SRM (SRMJEEE)',d:'SRM counselling. Multiple campuses. Good placements.'},{e:'🏫',n:'Manipal (MET)',d:'MET counselling. Manipal, Jaipur campuses.'},{e:'🔢',n:'UPTAC (AKTU)',d:'All AKTU colleges in UP. 5 rounds + special rounds.'}],strategy:'Apply to ALL simultaneously — JoSAA + JAC Delhi + IPU + Private. Hold a private seat while trying for govt upgrades. Same rank, different college: depends entirely on choice filling order.' },
  PCB: { label:'Science Medical',emoji:'🧬',tagline:'Focused path. NEET is king — but never your only bet.',exams:[{e:'🩺',n:'NEET UG',d:'MBBS, BDS, BAMS. 720 marks. One attempt/year.'},{e:'🔬',n:'IISER IAT',d:'Life sciences research. BS-MS. Stipend.'},{e:'🧮',n:'NEST',d:'NISER & CEBS. Research in life sciences. Strong stipend.'},{e:'📋',n:'CUET UG',d:'DU, BHU, JNU. Psychology, Bio, Biotech.'},{e:'🌾',n:'ICAR AIEEA',d:'Agriculture, Forestry, Food Tech.'},{e:'🏥',n:'AIIMS Paramedical',d:'Radiology, Lab Technology, Optometry. AIIMS institute.'},{e:'💊',n:'State Pharma CETs',d:'BPharm, DPharm. State-level pharmacy entrance exams.'},{e:'🩺',n:'BSc Nursing Exams',d:'AIIMS Nursing, State Nursing Entrances. Hospital & care careers.'},{e:'🧬',n:'Biotechnology Entrances',d:'JNU, BHU, Jamia — specialized BSc Biotech programs.'}],domains:[{e:'🏥',n:'Medical/MBBS',x:'NEET UG → AIIMS, Govt Medical'},{e:'🧬',n:'Life Sciences',x:'IISER IAT · NEST · CUET UG'},{e:'🧠',n:'Psychology/Neuro',x:'CUET UG · TISS · Christ University'},{e:'🌱',n:'Agriculture/Env',x:'ICAR AIEEA · State Ag Entrances'},{e:'💊',n:'Pharmacy/Allied',x:'State CETs · CUET · Private exams'}],counselling:[{e:'🏛️',n:'MCC (AIQ)',d:'15% all-India quota + AIIMS + Deemed.'},{e:'🗺️',n:'State Counselling',d:'85% state quota. Run separately from AIQ.'},{e:'🔬',n:'IISER / NISER',d:'Separate merit-based research institute admissions.'},{e:'🎓',n:'CUET University Portals',d:'DU, BHU, JNU each have own portals. Apply separately.'}],strategy:'Primary: NEET. Backup: CUET UG + IISER IAT. Register CUET before NEET results. MCC AIQ (15%) + State counselling (85%) run separately — apply to BOTH.' },
  Commerce: { label:'Business & Finance',emoji:'📊',tagline:'Most underrated stream. Highest ROI. Multi-application is the strategy.',exams:[{e:'🏛️',n:'IPMAT',d:'IIM Indore/Rohtak. 5-year integrated MBA.'},{e:'💰',n:'CA Foundation',d:'Chartered Accountancy. Start anytime after 12th.'},{e:'🏢',n:'CS Executive Entrance',d:'Company Secretary. Start after 12th. High corporate demand.'},{e:'📊',n:'CMA Foundation',d:'Cost Accountant. Parallel to CA. Strong industry value.'},{e:'📋',n:'CUET UG',d:'DU (SRCC, Hindu), BHU, JNU.'},{e:'⚖️',n:'CLAT',d:'24 NLUs. Integrated LLB.'},{e:'📐',n:'ISI Admission Test',d:'Statistics & Data Science. Only for Commerce with Maths.'},{e:'🏫',n:'NPAT (NMIMS)',d:'NMIMS Mumbai. BBA, BCom, Finance programs.'},{e:'🎓',n:'SET (Symbiosis)',d:'Symbiosis Pune. BBA, BCom, Law programs.'},{e:'⚖️',n:'LSAT India',d:'Jindal, Symbiosis law schools. Corporate law path.'},{e:'⚖️',n:'SLAT',d:'Symbiosis Law Admission Test. Strong placements.'},{e:'🏨',n:'NCHMCT JEE',d:'Hotel Management institutes across India.'},{e:'🌍',n:'SAT',d:'Foreign universities. Profile + SAT opens global doors.'}],domains:[{e:'📈',n:'Management/BBA',x:'IPMAT · CUET · DU JAT · NPAT · SET'},{e:'💰',n:'Finance/CA',x:'CA Foundation · CS Executive · CMA Foundation'},{e:'⚖️',n:'Law',x:'CLAT · AILET · LSAT · SLAT'},{e:'📊',n:'Data Science/Quant',x:'ISI · CUET · IPMAT'},{e:'🏨',n:'Hospitality',x:'NCHMCT JEE · Private hotel mgmt exams'}],counselling:[{e:'🎓',n:'DU CSAS Portal',d:'BCom, Economics, Psychology.'},{e:'⚖️',n:'CLAT Counselling',d:'Centralized for NLUs.'},{e:'🏛️',n:'IPMAT Counselling',d:'IIM Indore/Rohtak separate portals. Interview round.'},{e:'🏢',n:'IPU (BBA/BCom)',d:'More seats. Backup to DU. CUET or IPU CET accepted.'},{e:'🏫',n:'Private University Portals',d:'NMIMS, Symbiosis, Christ — each own portal + interview.'},{e:'🏨',n:'NCHMCT JEE Counselling',d:'Centralized for IHMs. Similar to JoSAA process.'}],strategy:"Unlike PCM, there's no single portal. Apply simultaneously: CUET + CLAT + IPU + private universities. Track all portals — never miss a deadline." },
  Humanities: { label:'Arts & Social Sciences',emoji:'📚',tagline:'Most flexible, most misunderstood. Strategy > exams here.',exams:[{e:'⚖️',n:'CLAT',d:'24 NLUs. ₹20L+ at top firms.'},{e:'🎓',n:'CUET UG',d:'200+ universities. All humanities subjects.'},{e:'📡',n:'IIMC',d:'Premier journalism institute. Top journalism career.'},{e:'🎨',n:'NID DAT',d:'National Institute of Design. Portfolio + test.'},{e:'👗',n:'NIFT Entrance Exam',d:'Fashion & design. Centralized counselling.'},{e:'⚖️',n:'LSAT India',d:'Jindal & Symbiosis law. Corporate law path.'},{e:'⚖️',n:'SLAT',d:'Symbiosis Law Admission Test. Strong placements.'},{e:'🏛️',n:'UPSC CSE',d:'Civil Services. BA + then UPSC after graduation.'},{e:'📰',n:'IPU CET (BJMC)',d:'Delhi journalism & mass comm colleges.'},{e:'🏨',n:'NCHMCT JEE',d:'Hotel Management. IHMs across India.'},{e:'🌍',n:'SAT / ACT',d:'Foreign universities. Profile + scores for abroad.'}],domains:[{e:'⚖️',n:'Law',x:'CLAT · AILET · DU LLB · LSAT · SLAT'},{e:'🧠',n:'Psychology',x:'CUET UG · TISS · Christ University'},{e:'📰',n:'Media/Journalism',x:'IIMC · XIC · IPU CET · CUET'},{e:'🎨',n:'Design/Creative',x:'NID DAT · NIFT · UCEED'},{e:'🏛️',n:'Civil Services',x:'UPSC CSE (post-graduation path)'},{e:'🏨',n:'Hospitality',x:'NCHMCT JEE · Private hotel mgmt exams'}],counselling:[{e:'⚖️',n:'CLAT Counselling',d:'Centralized for all NLUs.'},{e:'🎓',n:'DU CSAS',d:'History, Pol Sci, Psychology.'},{e:'🎨',n:'NID/NIFT Counselling',d:'Portfolio + test. Centralized.'},{e:'🏢',n:'IPU Counselling (BJMC)',d:'Delhi media & journalism colleges.'},{e:'🏫',n:'Private University Portals',d:'Ashoka, Christ, Symbiosis — own portals + interviews.'},{e:'🏨',n:'NCHMCT JEE Counselling',d:'Centralized for IHMs. Similar to JoSAA.'}],strategy:'Multi-application strategy: CUET (DU + BHU + others) + CLAT + IPU + private. For Ashoka/Krea/FLAME: extracurriculars + writing portfolio + interviews matter MORE than marks.' }
};

/* ================================================================
   STREAM CARDS
   ================================================================ */
const accentMap = { PCM:'sc-pcm', PCB:'sc-pcb', Commerce:'sc-comm', Humanities:'sc-hum' };
function buildStreamCards() {
  const grid = document.getElementById('streams-grid');
  const streams = [
    { key:'PCM', emoji:'⚙️', name:'PCM', sub:'Science Non-Medical', tags:['JEE','BITSAT','IISER','NDA','NEST','ISI','CMI','UGEE','VITEEE','CUET','IPMAT','NATA','UCEED','MET'] },
    { key:'PCB', emoji:'🧬', name:'PCB', sub:'Science Medical', tags:['NEET','IISER IAT','CUET','ICAR','NEST','AIIMS Paramedical','BSc Nursing','Biotechnology'] },
    { key:'Commerce', emoji:'📊', name:'Commerce', sub:'Business & Finance', tags:['IPMAT','CA Foundation','CS Executive','CMA Foundation','CUET','CLAT','ISI','NPAT','SET','LSAT','SLAT','NCHMCT JEE','SAT'] },
    { key:'Humanities', emoji:'📚', name:'Humanities', sub:'Arts & Social Sciences', tags:['CLAT','CUET','IIMC','NID DAT','NIFT','LSAT','SLAT','UPSC','NCHMCT JEE','SAT','IPU CET'] },
  ];
  streams.forEach(s => {
    const card = document.createElement('div');
    card.className = 'stream-card';
    card.innerHTML = `
      <div class="sc-accent ${accentMap[s.key]}"></div>
      <span class="sc-emoji">${s.emoji}</span>
      <div class="sc-title">${s.name}</div>
      <div class="sc-sub">${s.sub}</div>
      <div class="sc-tagline">${streamData[s.key].tagline}</div>
      <div class="sc-tags">${s.tags.map(t=>`<span class="sc-tag">${t}</span>`).join('')}</div>
      <button class="sc-btn" onclick="showModal('${s.key}');event.stopPropagation()">Explore Details <span class="sc-arrow">→</span></button>
    `;
    card.onclick = () => showModal(s.key);
    grid.appendChild(card);
    requestAnimationFrame(() => requestAnimationFrame(() => card.classList.add('in')));
  });
}

/* ================================================================
   MODAL
   ================================================================ */
function showModal(key) {
  const d = streamData[key];
  document.getElementById('modal-body').innerHTML = `
    <span class="modal-tag">${d.emoji} ${d.label}</span>
    <h2 class="modal-h">${d.emoji} ${key}</h2>
    <p class="modal-sub">${d.tagline}</p>
    <div class="d-section">
      <div class="d-title">📝 Key Exams <small style="font-weight:400;font-family:var(--ff-body);font-size:0.75rem;opacity:0.6;margin-left:0.5rem;">— click any to ask AI</small></div>
      <div class="cards-grid">${d.exams.map(e=>`
        <div class="detail-card" onclick="askAI('${key}','${e.n.replace(/'/g,"\\'")}');closeModal();">
          <span class="card-emoji">${e.e}</span>
          <div class="card-title">${e.n}</div>
          <div class="card-desc">${e.d}</div>
        </div>`).join('')}
      </div>
    </div>
    <div class="d-section">
      <div class="d-title">🎯 Career Domains</div>
      <div class="cards-grid">${d.domains.map(dm=>`
        <div class="detail-card" onclick="askAI('${key}','${dm.n.replace(/'/g,"\\'")} career path');closeModal();">
          <span class="card-emoji">${dm.e}</span>
          <div class="card-title">${dm.n}</div>
          <div class="card-desc">${dm.x}</div>
        </div>`).join('')}
      </div>
    </div>
    <div class="d-section">
      <div class="d-title">🏛️ Counselling Systems</div>
      <div class="cards-grid">${d.counselling.map(c=>`
        <div class="detail-card" onclick="askAI('${key}','${c.n.replace(/'/g,"\\'")} counselling');closeModal();">
          <span class="card-emoji">${c.e}</span>
          <div class="card-title">${c.n}</div>
          <div class="card-desc">${c.d}</div>
        </div>`).join('')}
      </div>
    </div>
    <div class="strat-box">
      <div class="strat-label">⚡ Gold Strategy</div>
      <div class="strat-text">${d.strategy}</div>
    </div>
    <div style="margin-top:1.8rem;display:flex;gap:0.8rem;flex-wrap:wrap;">
      <button class="btn-main btn-filled" onclick="askAI('${key}','complete strategy and career roadmap');closeModal();">Ask AI about ${key} →</button>
      <button class="btn-main btn-ghost" onclick="closeModal()">Close</button>
    </div>
  `;
  document.getElementById('modal').classList.add('open');
  // body stays overflow:hidden for horizontal scroll engine
}
function closeModal() {
  document.getElementById('modal').classList.remove('open');
  // body stays overflow:hidden for horizontal scroll engine
}
document.addEventListener('keydown', e => { if(e.key==='Escape') closeModal(); });

/* ================================================================
   COUNSELLING TABS — FIXED (all 6 tabs properly handled)
   ================================================================ */
const TAB_NAMES = ['engineering','medical','law','design','commerce','state'];

function setTab(tab) {
  document.querySelectorAll('.c-tab').forEach((btn, i) => {
    btn.classList.toggle('active', TAB_NAMES[i] === tab);
  });
  document.querySelectorAll('.counselling-panel').forEach(p => p.classList.remove('active'));
  const panel = document.getElementById('panel-' + tab);
  if (panel) panel.classList.add('active');
}

function toggleCard(card) {
  const isOpen = card.classList.contains('open');
  document.querySelectorAll('.c-card.open').forEach(c => { if(c!==card) c.classList.remove('open'); });
  card.classList.toggle('open', !isOpen);
}
function openCounsellingCard(id) {
  const card = document.getElementById('card-'+id);
  if (card) { card.classList.add('open'); card.scrollIntoView({behavior:'smooth',block:'start'}); }
}

/* ================================================================
   AI CHAT
   ================================================================ */
const SYSTEM_PROMPT = `You are the Citadel Counselor — a sharp, warm AI guide for Indian Class 12 students figuring out their next step.

Rules:
- Give clear, structured, India-specific advice on exams, streams, colleges, and counselling
- Always explain WHY a path fits — not just what it is
- Mention 3-5 specific exams/colleges when relevant
- Keep answers concise but insightful — no fluff, no platitudes
- Use short paragraphs, and bullet points where helpful
- End with a punchy follow-up question to keep the student engaged

India context:
STREAMS: PCM (JEE/BITSAT/IISER/NDA/NEST/ISI/CMI/UGEE/VITEEE/SRMJEEE/MET/CUET/IPMAT/NATA/UCEED), PCB (NEET/IISER/CUET/ICAR/NEST/AIIMS Paramedical/BSc Nursing/Biotech Entrances), Commerce (IPMAT/CA Foundation/CS Executive/CMA Foundation/CUET/CLAT/ISI/NPAT/SET/LSAT/SLAT/NCHMCT JEE/SAT), Humanities (CLAT/CUET/IIMC/NID DAT/NIFT/LSAT/SLAT/UPSC/NCHMCT JEE/IPU CET/SAT)
COUNSELLING: JoSAA (IITs/NITs/IIITs) + JAC Delhi (DTU/NSUT) + IPU + UPTAC + Private — apply simultaneously.
Medical: MCC AIQ = 15% | State = 85% — both are mandatory. CUET: no central portal — each university (DU CSAS, BHU, JNU) has own system.`;

let history = [];
let isStreaming = false;
let qpHidden = false;

function askAI(stream, topic) {
  const q = `I'm in ${stream} stream. Tell me about ${topic} — what should I know, strategy, and career outcomes?`;
  document.getElementById('user-input').value = q;
  scrollToSection('ai-section');
  setTimeout(sendMsg, 600);
}

async function sendMsg() {
  const input = document.getElementById('user-input');
  const btn   = document.getElementById('send-btn');
  const text  = input.value.trim();
  if (!text || isStreaming) return;
  if (!qpHidden) { document.getElementById('quick-prompts').style.display='none'; qpHidden=true; }
  const ph = document.getElementById('chat-placeholder');
  if (ph) ph.remove();
  addMsg('user', text);
  input.value = '';
  history.push({ role:'user', content:text });
  isStreaming = true; btn.disabled=true; btn.textContent='…';
  const bubble = createStreamBubble();
  try {
    const res = await fetch('https://api.groq.com/openai/v1/chat/completions', {
      method:'POST',
      headers:{ 'Content-Type':'application/json', 'Authorization':`Bearer ${GROQ_KEY}` },
      body:JSON.stringify({ model:'llama-3.3-70b-versatile', messages:[{role:'system',content:SYSTEM_PROMPT},...history], stream:true, max_tokens:900, temperature:0.72 })
    });
    if (!res.ok) { const err=await res.json().catch(()=>({})); throw new Error(err?.error?.message||`HTTP ${res.status}`); }
    const reader=res.body.getReader(); const decoder=new TextDecoder(); let fullText='',buffer='';
    while(true) {
      const {done,value}=await reader.read(); if(done)break;
      buffer+=decoder.decode(value,{stream:true});
      const lines=buffer.split('\n'); buffer=lines.pop();
      for(const line of lines) {
        const t=line.trim();
        if(!t||t==='data: [DONE]'||!t.startsWith('data: '))continue;
        try { const chunk=JSON.parse(t.slice(6)); const delta=chunk.choices?.[0]?.delta?.content; if(delta){fullText+=delta;bubble.innerHTML=fmt(fullText)+'<span class="cursor-blink">▍</span>';scrollBottom();} }
        catch{}
      }
    }
    bubble.innerHTML=fmt(fullText);
    history.push({role:'assistant',content:fullText});
  } catch(err) {
    bubble.innerHTML=`<span style="color:var(--copper)">⚠️ ${err.message||'Connection error'}. Check API key in code.</span>`;
  }
  isStreaming=false; btn.disabled=false; btn.textContent='Send ↗'; scrollBottom();
}

function quickSend(el) { document.getElementById('user-input').value=el.textContent.trim(); sendMsg(); }

function fmt(text) {
  return text.replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;')
    .replace(/\*\*(.+?)\*\*/g,'<strong>$1</strong>').replace(/\*(.+?)\*/g,'<em>$1</em>')
    .replace(/`(.+?)`/g,'<code style="font-family:var(--ff-mono);background:var(--bg3);padding:0.1em 0.35em;border-radius:4px;font-size:0.85em;">$1</code>')
    .replace(/\n/g,'<br>');
}
function addMsg(role,text) {
  const box=document.getElementById('chat-box'); const wrap=document.createElement('div');
  wrap.className=`msg${role==='user'?' user':''}`;
  wrap.innerHTML=`<div class="msg-av ${role==='ai'?'av-ai':'av-me'}">${role==='ai'?'AI':'ME'}</div><div class="msg-bubble ${role==='ai'?'bubble-ai':'bubble-me'}">${fmt(text)}</div>`;
  box.appendChild(wrap); scrollBottom();
}
function createStreamBubble() {
  const box=document.getElementById('chat-box'); const wrap=document.createElement('div'); wrap.className='msg';
  const av=document.createElement('div'); av.className='msg-av av-ai'; av.textContent='AI';
  const bubble=document.createElement('div'); bubble.className='msg-bubble bubble-ai'; bubble.innerHTML='<span class="cursor-blink">▍</span>';
  wrap.appendChild(av); wrap.appendChild(bubble); box.appendChild(wrap); scrollBottom(); return bubble;
}
function scrollBottom() { const box=document.getElementById('chat-box'); box.scrollTop=box.scrollHeight; }

/* ================================================================
   NAVIGATION
   ================================================================ */
// scrollToSection is overridden by the horizontal scroll engine below
function scrollToSection(id) {
  const el = document.getElementById(id);
  if (el) el.scrollIntoView({behavior:'smooth'});
}
function toggleMobileMenu() {
  document.getElementById('hamburger').classList.toggle('open');
  document.getElementById('mobile-menu').classList.toggle('open');
}

/* scroll bar and nav handled by VerticalScroll IIFE below */

/* ================================================================
   COUNTER ANIMATION
   ================================================================ */
function animateCounters() {
  document.querySelectorAll('.hstat-n[data-target]').forEach(el => {
    const target=parseInt(el.dataset.target); const suffix=el.innerHTML.match(/<span>(.*?)<\/span>/)?.[1]||'';
    let current=0; const step=target/50;
    const timer=setInterval(()=>{ current=Math.min(current+step,target); el.innerHTML=Math.floor(current)+`<span>${suffix}</span>`; if(current>=target)clearInterval(timer); },30);
  });
}

/* ================================================================
   TOAST
   ================================================================ */
function showToast(msg, emoji='✅') {
  const toast=document.createElement('div'); toast.className='toast';
  toast.innerHTML=`<span>${emoji}</span>${msg}`;
  document.body.appendChild(toast);
  setTimeout(()=>{ toast.classList.add('out'); setTimeout(()=>toast.remove(),350); },3200);
}

/* ================================================================
   REVEAL ON SCROLL
   ================================================================ */
const revealObs=new IntersectionObserver(entries=>{
  entries.forEach(e=>{ if(e.isIntersecting)e.target.classList.add('in'); });
},{threshold:0.1});

function observeAll() {
  document.querySelectorAll('.reveal,.reveal-left,.reveal-right,.stream-card').forEach(el=>revealObs.observe(el));
}

/* ================================================================
   INIT
   ================================================================ */
buildStreamCards();
observeAll();
setTimeout(observeAll, 250);

const heroObs=new IntersectionObserver(entries=>{
  if(entries[0].isIntersecting){animateCounters();heroObs.disconnect();}
},{threshold:0.3});
heroObs.observe(document.getElementById('hero'));

/* ================================================================
   VERTICAL SCROLL ENGINE — replaces horizontal scroll
   ================================================================ */

/* Progress bar driven by window scroll */
(function VerticalScroll() {
  const barEl = document.getElementById('scroll-bar');

  function updateBar() {
    const doc = document.documentElement;
    const scrollTop = window.scrollY || doc.scrollTop;
    const scrollHeight = doc.scrollHeight - doc.clientHeight;
    const pct = scrollHeight > 0 ? (scrollTop / scrollHeight) * 100 : 0;
    if (barEl) barEl.style.width = pct + '%';
  }

  window.addEventListener('scroll', updateBar, { passive: true });
  updateBar();

  /* Section entrance via IntersectionObserver */
  const sectionObs = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('in-view');
      }
    });
  }, { threshold: 0.08 });

  document.querySelectorAll('section').forEach(s => sectionObs.observe(s));
  // Mark hero in-view immediately
  const hero = document.getElementById('hero');
  if (hero) hero.classList.add('in-view');

  /* scrollToSection — smooth scroll to element by id */
  window.scrollToSection = function(id) {
    const el = document.getElementById(id);
    if (el) {
      const top = el.getBoundingClientRect().top + window.scrollY - 70;
      window.scrollTo({ top, behavior: 'smooth' });
    }
  };

  /* Nav scrolled class */
  window.addEventListener('scroll', () => {
    const nav = document.getElementById('main-nav');
    if (nav) nav.classList.toggle('scrolled', window.scrollY > 40);
  }, { passive: true });

})();

/* 3D card hover ripple */
document.querySelectorAll('.detail-card, .step-card, .stream-card').forEach(card => {
  card.addEventListener('mousemove', e => {
    const r = card.getBoundingClientRect();
    const x = ((e.clientX - r.left) / r.width  - 0.5) * 10;
    const y = ((e.clientY - r.top)  / r.height - 0.5) * 10;
    card.style.transform = `translateY(-6px) rotateX(${-y * 0.4}deg) rotateY(${x * 0.4}deg)`;
  });
  card.addEventListener('mouseleave', () => {
    card.style.transform = '';
    card.style.transition = 'transform 0.5s var(--ease-out), border-color 0.25s, box-shadow 0.25s';
    setTimeout(() => { card.style.transition = ''; }, 500);
  });
});
</script>
/* CALENDAR FUNCTIONALITY */
let currentDate = new Date();
const examData = {
    'JEE Main': { dates: [5, 15, 25], status: 'eligible' },
    'JEE Advanced': { dates: [12], status: 'eligible' },
    'BITSAT': { dates: [8, 18], status: 'applied' },
    'VITEEE': { dates: [3, 13, 23], status: 'eligible' },
    'NEET': { dates: [10, 20], status: 'appeared' },
    'CAT': { dates: [14, 24], status: 'eligible' }
};

function renderCalendar() {
    const year = currentDate.getFullYear();
    const month = currentDate.getMonth();
    document.getElementById('monthYear').textContent = currentDate.toLocaleDateString('en-US', { month: 'long', year: 'numeric' });
    
    const firstDay = new Date(year, month, 1).getDay();
    const daysInMonth = new Date(year, month + 1, 0).getDate();
    const daysInPrevMonth = new Date(year, month, 0).getDate();
    
    const calendarGrid = document.getElementById('calendarGrid');
    calendarGrid.innerHTML = '';
    
    const days = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
    days.forEach(day => {
        const header = document.createElement('div');
        header.className = 'cal-day-header';
        header.textContent = day;
        calendarGrid.appendChild(header);
    });
    
    for (let i = firstDay - 1; i >= 0; i--) {
        const day = document.createElement('div');
        day.className = 'cal-day other-month';
        day.textContent = daysInPrevMonth - i;
        calendarGrid.appendChild(day);
    }
    
    for (let i = 1; i <= daysInMonth; i++) {
        const day = document.createElement('div');
        day.className = 'cal-day';
        day.textContent = i;
        
        let examStatus = null;
        for (const [examName, examInfo] of Object.entries(examData)) {
            if (examInfo.dates.includes(i)) {
                examStatus = examInfo.status;
                day.title = examName;
                break;
            }
        }
        
        if (examStatus) day.classList.add(examStatus);
        calendarGrid.appendChild(day);
    }
    
    const totalCells = calendarGrid.children.length - 7;
    const remainingCells = 42 - totalCells;
    for (let i = 1; i <= remainingCells; i++) {
        const day = document.createElement('div');
        day.className = 'cal-day other-month';
        day.textContent = i;
        calendarGrid.appendChild(day);
    }
}

function previousMonth() {
    currentDate.setMonth(currentDate.getMonth() - 1);
    renderCalendar();
}

function nextMonth() {
    currentDate.setMonth(currentDate.getMonth() + 1);
    renderCalendar();
}

/* EXAM DATA & FILTERING */
const allExams = [
    { name: 'JEE Main', type: 'national', deadline: '2025-01-15', website: 'https://jeemain.nta.ac.in' },
    { name: 'JEE Advanced', type: 'national', deadline: '2025-02-20', website: 'https://jeeadv.ac.in' },
    { name: 'NEET UG', type: 'national', deadline: '2025-03-10', website: 'https://neet.nta.ac.in' },
    { name: 'BITSAT', type: 'university', deadline: '2025-03-05', website: 'https://www.bitsadmission.com' },
    { name: 'VITEEE', type: 'university', deadline: '2025-03-15', website: 'https://viteee.ac.in' },
    { name: 'SRMJEEE', type: 'university', deadline: '2025-03-20', website: 'https://www.srmist.edu.in' },
    { name: 'MET (Manipal)', type: 'university', deadline: '2025-04-20', website: 'https://manipal.edu' },
    { name: 'IISER IAT', type: 'national', deadline: '2025-04-10', website: 'https://www.iiseradmission.in' },
    { name: 'NEST', type: 'national', deadline: '2025-03-25', website: 'https://www.nestexam.in' },
    { name: 'ISI Admission Test', type: 'national', deadline: '2025-02-10', website: 'https://www.isical.ac.in' },
    { name: 'CMI Entrance Exam', type: 'university', deadline: '2025-03-31', website: 'https://www.cmi.ac.in' },
    { name: 'UGEE (IIIT Hyderabad)', type: 'university', deadline: '2025-03-15', website: 'https://ugee.iiit.ac.in' },
    { name: 'CUET UG', type: 'national', deadline: '2025-03-25', website: 'https://cuet.samarth.ac.in' },
    { name: 'IPMAT', type: 'national', deadline: '2025-04-05', website: 'https://ipmat.iimindore.ac.in' },
    { name: 'NATA', type: 'national', deadline: '2025-02-28', website: 'https://www.nata.in' },
    { name: 'UCEED', type: 'national', deadline: '2025-10-31', website: 'https://www.uceed.iitb.ac.in' },
    { name: 'NDA', type: 'national', deadline: '2025-01-28', website: 'https://www.upsc.gov.in' },
    { name: 'ICAR AIEEA', type: 'national', deadline: '2025-04-15', website: 'https://icar.nta.ac.in' },
    { name: 'AIIMS Paramedical', type: 'national', deadline: '2025-04-30', website: 'https://aiimsexams.ac.in' },
    { name: 'CA Foundation', type: 'national', deadline: '2025-01-01', website: 'https://icai.org' },
    { name: 'CS Executive Entrance', type: 'national', deadline: '2025-02-28', website: 'https://www.icsi.edu' },
    { name: 'CMA Foundation', type: 'national', deadline: '2025-01-31', website: 'https://icmai.in' },
    { name: 'NPAT (NMIMS)', type: 'university', deadline: '2025-04-25', website: 'https://www.nmims.edu' },
    { name: 'SET (Symbiosis)', type: 'university', deadline: '2025-04-20', website: 'https://www.set-test.org' },
    { name: 'LSAT India', type: 'university', deadline: '2025-01-20', website: 'https://discoverlaw.in' },
    { name: 'SLAT', type: 'university', deadline: '2025-04-20', website: 'https://www.set-test.org' },
    { name: 'NCHMCT JEE', type: 'national', deadline: '2025-03-31', website: 'https://nchmjee.nta.ac.in' },
    { name: 'CLAT', type: 'national', deadline: '2025-05-15', website: 'https://consortiumofnlus.ac.in' },
    { name: 'AILET', type: 'university', deadline: '2025-03-31', website: 'https://www.nlud.ac.in' },
    { name: 'IIMC Entrance', type: 'national', deadline: '2025-03-20', website: 'https://iimc.nic.in' },
    { name: 'NID DAT', type: 'national', deadline: '2025-10-15', website: 'https://admissions.nid.edu' },
    { name: 'NIFT Entrance Exam', type: 'national', deadline: '2025-12-15', website: 'https://nift.ac.in' },
    { name: 'CAT', type: 'national', deadline: '2025-09-20', website: 'https://iimcat.ac.in' },
    { name: 'GATE', type: 'national', deadline: '2025-01-30', website: 'https://gate.iitb.ac.in' },
    { name: 'UPSC PRELIMS', type: 'national', deadline: '2025-03-01', website: 'https://www.upsc.gov.in' },
    { name: 'UGC NET', type: 'national', deadline: '2025-02-28', website: 'https://ugcnet.nta.ac.in' },
    { name: 'Delhi University (CUET/CSAS)', type: 'state', deadline: '2025-06-30', website: 'https://du.ac.in' },
    { name: 'BSc Nursing Entrance', type: 'state', deadline: '2025-05-31', website: 'https://www.aiims.edu' }
];

function renderExams(examsToShow) {
    if (!examsToShow) examsToShow = allExams;
    const examGrid = document.getElementById('examGrid');
    examGrid.innerHTML = '';
    examsToShow.forEach(exam => {
        const card = document.createElement('div');
        card.className = 'exam-card';
        card.innerHTML = '<span class="exam-badge ' + exam.type + '">' + exam.type + '</span><h3 class="exam-name">' + exam.name + '</h3><div class="exam-details"><div>📅 <strong>Deadline:</strong> ' + exam.deadline + '</div></div><a href="' + exam.website + '" target="_blank" class="exam-link">Visit Official Website →</a>';
        examGrid.appendChild(card);
    });
}

function filterExams() {
    const searchTerm = document.getElementById('examSearch').value.toLowerCase();
    const typeFilter = document.getElementById('examType').value;
    const filtered = allExams.filter(exam => {
        const matchesSearch = exam.name.toLowerCase().includes(searchTerm);
        const matchesType = !typeFilter || exam.type === typeFilter;
        return matchesSearch && matchesType;
    });
    renderExams(filtered);
}

/* SCHOLARSHIP DATA & FILTERING */
const allScholarships = [
    { name: 'National Scholarship Scheme', amount: '₹12,000/year', state: 'all', website: 'https://scholarships.gov.in' },
    { name: 'Pradhan Mantri Scholarship', amount: '₹25,000/year', state: 'all', website: 'https://pmsss.gov.in' },
    { name: 'Merit Cum Means Scholarship', amount: '₹15,000/year', state: 'all', website: 'https://scholarships.gov.in' },
    { name: 'Delhi Merit Scholarship', amount: '₹10,000/year', state: 'delhi', website: 'https://delsed.in' },
    { name: 'Delhi Post-Matric Scholarship', amount: '₹18,000/year', state: 'delhi', website: 'https://delsed.in' },
    { name: 'Maharashtra Scholarship', amount: '₹20,000/year', state: 'maharashtra', website: 'https://scholarships.maharashtra.gov.in' },
    { name: 'Karnataka Merit Scholarship', amount: '₹16,000/year', state: 'karnataka', website: 'https://www.dss.iisc.ac.in' },
    { name: 'Tamil Nadu Scholarship', amount: '₹12,000/year', state: 'tamilnadu', website: 'https://www.tnscholarships.gov.in' },
    { name: 'West Bengal Scholarship', amount: '₹14,000/year', state: 'westbengal', website: 'https://wbscholarship.gov.in' },
    { name: 'NTS Scholarship for Girls', amount: '₹30,000/year', state: 'all', website: 'https://pib.gov.in' },
    { name: 'Poorest of Poor Scholarship', amount: '₹40,000/year', state: 'all', website: 'https://scholarships.gov.in' }
];

function renderScholarships(scholarshipsToShow) {
    if (!scholarshipsToShow) scholarshipsToShow = allScholarships;
    const scholarshipGrid = document.getElementById('scholarshipGrid');
    scholarshipGrid.innerHTML = '';
    scholarshipsToShow.forEach(scholarship => {
        const card = document.createElement('div');
        card.className = 'scholarship-card';
        const stateDisplay = scholarship.state === 'all' ? 'All India' : scholarship.state.toUpperCase();
        card.innerHTML = '<span class="scholarship-badge">National</span><h3 class="scholarship-name">' + scholarship.name + '</h3><div class="scholarship-details"><div class="scholarship-amount">💰 ' + scholarship.amount + '</div><div>📍 <strong>State:</strong> ' + stateDisplay + '</div></div><a href="' + scholarship.website + '" target="_blank" class="scholarship-link">Learn More & Apply →</a>';
        scholarshipGrid.appendChild(card);
    });
}

function filterScholarships() {
    const searchTerm = document.getElementById('scholarshipSearch').value.toLowerCase();
    const stateFilter = document.getElementById('stateFilter').value;
    const filtered = allScholarships.filter(scholarship => {
        const matchesSearch = scholarship.name.toLowerCase().includes(searchTerm);
        const matchesState = !stateFilter || scholarship.state === 'all' || scholarship.state === stateFilter;
        return matchesSearch && matchesState;
    });
    renderScholarships(filtered);
}

/* NOTIFICATION SYSTEM */
function showNotification(title, message, type) {
    if (!type) type = 'info';
    const center = document.getElementById('notification-center');
    const notification = document.createElement('div');
    notification.className = 'notification ' + type;
    const iconMap = { success: '✅', warning: '⚠️', info: 'ℹ️', exam: '📅', scholarship: '💰' };
    const icon = iconMap[type] || iconMap['info'];
    notification.innerHTML = '<div class="notification-icon">' + icon + '</div><div class="notification-content"><div class="notification-title">' + title + '</div><div class="notification-message">' + message + '</div></div><button class="notification-close" onclick="this.parentElement.remove()">✕</button>';
    center.appendChild(notification);
    setTimeout(() => { if (notification.parentElement) notification.remove(); }, 4000);
}

function scheduleReminders() {
    showNotification('Exam Reminder', 'JEE Main application deadline is approaching!', 'exam');
    setTimeout(() => showNotification('Scholarship Alert', 'New scholarship window opened for your state', 'scholarship'), 3000);
    setTimeout(() => showNotification('Quick Tip', 'Complete your exam application before the deadline', 'info'), 6000);
}

/* INITIALIZATION */
document.addEventListener('DOMContentLoaded', function() {
    if (document.getElementById('calendarGrid')) renderCalendar();
    if (document.getElementById('examGrid')) renderExams();
    if (document.getElementById('scholarshipGrid')) renderScholarships();
    setTimeout(scheduleReminders, 2000);
});
