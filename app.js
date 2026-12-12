window.AST={sign:'assets/sign.webp',shelf:'assets/icons/shelf.webp',star:'assets/icons/star.webp',book:'assets/icons/book.webp',heart:'assets/icons/heart.webp',gear:'assets/icons/gear.webp',mark:'assets/icons/mark.webp',magni:'assets/icons/magni.webp',stamp:'assets/icons/stamp.webp',letter:'assets/icons/letter.webp'};
window.FACES=['smile','love','wow','cry','sleepy','wink','hmm','yay'].map(n=>'assets/faces/bofu-'+n+'.webp');
window.DECO={pop:Array.from({length:22},(_,i)=>'assets/deco/pop'+String(i).padStart(2,'0')+'.webp'),be:Array.from({length:15},(_,i)=>'assets/deco/be'+String(i).padStart(2,'0')+'.webp'),shelf:Array.from({length:12},(_,i)=>'assets/deco/shelf'+String(i).padStart(2,'0')+'.webp'),st:Array.from({length:5},(_,i)=>'assets/deco/stamp'+i+'.webp'),bookmark:'assets/deco/bookmark.webp',polaroid:'assets/deco/polaroid.webp',envelope:'assets/deco/envelope.webp',clipboard:'assets/deco/clipboard.webp',cabinet:'assets/deco/cabinet.webp',magni:'assets/deco/magni.webp',sleep:'assets/deco/sleep.webp',cheer:'assets/deco/cheer.webp',reading:'assets/deco/reading.webp',sprig:'assets/deco/sprig.webp',lantern:'assets/deco/lantern.webp'};
window.BOFU={read:'assets/bofu/bofu-reading.webp',magni:'assets/bofu/bofu-magnifier.webp',letter:'assets/bofu/bofu-letter.webp',peek:'assets/bofu/bofu-peek.webp',cheer:'assets/bofu/bofu-cheer.webp',sleep:'assets/bofu/bofu-sleep.webp',lantern:'assets/bofu/bofu-lantern.webp'};
;

{
const $=s=>document.querySelector(s);
const esc=v=>String(v??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const uid=p=>p+Date.now().toString(36)+Math.random().toString(36).slice(2,6);
const today=()=>{const d=new Date();return `${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}-${String(d.getDate()).padStart(2,'0')}`};
const ZONES=['일반 책','그림책','만화'];const GUEST='손님 책장';
const DEF_G=[['000','총류','총'],['100','철학','철'],['200','종교','종'],['300','사회과학','사'],['400','자연과학','자'],['500','기술과학','기'],['600','예술','예'],['700','언어','언'],['800','문학','문'],['900','역사','역']].map(([code,name,pre])=>({code,name,zone:'일반 책',pre})).concat([{name:'그림책',zone:'그림책',pre:'그',code:''},{name:'만화',zone:'만화',pre:'만',code:''}]);
const OLD_G={'소설·문학':'문학','지식·교양':'사회과학','기타':'총류'};
function migG(){if(typeof S==='undefined'||!S||!S.board)return;
 if(S.books&&S.books.some(b=>b.genre in OLD_G)){S.books.forEach(b=>{if(b.genre in OLD_G){b.genre=OLD_G[b.genre];b.no='';if(typeof put==='function')put('books',b)}})}
 if(!Array.isArray(S.board.genres)||!S.board.genres.some(g=>g.name in OLD_G))return;
 const extra=S.board.genres.filter(g=>!(g.name in OLD_G)&&!DEF_G.some(d=>d.name===g.name));S.board.genres=DEF_G.map(g=>({...g})).concat(extra);
 S.books.forEach(b=>{if(b.genre in OLD_G){b.genre=OLD_G[b.genre];b.no='';if(typeof put==='function')put('books',b)}});if(typeof putBoard==='function')putBoard()}
const GL=()=>(typeof S!=='undefined'&&S.board&&Array.isArray(S.board.genres)&&S.board.genres.length?S.board.genres:DEF_G);
let GENRES=[],GP={},GZ={},GC={};
function syncG(){migG();GENRES=GL().map(g=>g.name);GP={};GZ={};GC={};GL().forEach(g=>{GP[g.name]=g.pre||String(g.name)[0];GZ[g.name]=g.zone;GC[g.name]=g.code||''})}
const ZONE=g=>GZ[g]||(g==='그림책'||g==='만화'?g:'일반 책');
const GH0={'일반 책':270,'그림책':312,'만화':232};
const SPZ=()=>{const v=+(S.settings&&S.settings.spz);return v>=.6&&v<=2?v:1};
const BK=()=>(document.documentElement.classList.contains('big')?1.25:1)*SPZ();
const GH=new Proxy({},{get:(_,g)=>Math.round((GH0[ZONE(g)]||200)*BK())});
const isGuest=b=>b.status==='빌려온 책';
const normT=t=>String(t||'').replace(/[\s·:,.!?'"()\[\]-]/g,'').toLowerCase();
const dupOf=it=>(typeof S!=='undefined'?S.books:[]).find(b=>(it.isbn&&b.isbn&&String(b.isbn)===String(it.isbn))||(normT(b.title)&&normT(b.title)===normT(it.title)));
const serOf=t=>{let x=String(t||'').trim().replace(/\s*\[[^\]]*\]\s*$/,'').replace(/\s*\((?!\d{1,3}\))[^)]*\)\s*$/,'').trim();const m=x.match(/^(.+?)(?:[\s.,:]+|\()(?:제\s*)?(\d{1,3})\s*(?:권|\))?(?:\s*[:\-–].*)?$/);return m&&m[1].trim().length>0?{series:m[1].trim().replace(/[\s.,:]+$/,''),vol:String(+m[2])}:{series:'',vol:''}};
const MANGA_PUB=/대원씨아이|학산문화사|서울미디어코믹스|서울문화사|재담|영상출판미디어|디앤씨|D&C|캐롯툰|삼양|AK커뮤니케이션즈|소미미디어|길찾기|미우|애니북스|시프트코믹스|문학동네\s*코믹|북박스|조은세상|노블엔진|teens|코믹스|comics/i;
const PIC_PUB=/비룡소|시공주니어|보림|길벗어린이|책읽는곰|웅진주니어|사계절\s*어린이|창비\s*어린이|한솔수북|북극곰|국민서관|키다리|그림책공작소|노란상상|모래알|위즈덤하우스\s*어린이|봄볕|주니어RHK|천개의바람|단비|이야기꽃|고래뱃속|웅진다책|보물창고|현북스/i;
const KDC_RULES=[['사회과학',/교육|수업|교사|선생님|교실|학교|학습|문해력|인권|공부|교과|평가|역량|학부모|특수교육|진로/],['총류',/잡지|백과|도서관|저널리즘|컴퓨터\s*일반/],['철학',/철학|심리|윤리|명상/],['종교',/종교|기독교|불교|천주교|성경|신앙/],['역사',/역사|여행|지리|전기|인물|평전|한국사|세계사/],['언어',/외국어|국어|언어|영어|일본어|중국어|어학|토익|사전/],['예술',/예술|대중문화|음악|미술|사진|디자인|영화|건축|공연|스포츠/],['기술과학',/건강|의학|요리|IT|컴퓨터|프로그래밍|공학|기술|살림|육아|취미|원예|농업|반려/],['자연과학',/과학|수학|물리|화학|생물|천문|지구|생명/],['사회과학',/사회|정치|경제|경영|자기계발|교육|법|행정|투자|재테크|마케팅|인문/],['문학',/소설|에세이|시\/|시집|문학|희곡|장르소설|판타지|추리/]];
function zoneGenre(it){const z=R.zone||'auto';if(z==='auto')return autoGenre(it);if(z==='일반 책'){const g=autoGenre(it);return ZONE(g)==='일반 책'?g:(GENRES.includes('문학')?'문학':GENRES.find(x=>ZONE(x)==='일반 책'))}return GENRES.find(x=>ZONE(x)===z)||autoGenre(it)}
function autoGenre(it){const cat=String(it.cat||''),pub=String(it.publisher||''),t=String(it.title||''),pg=+it.pages||0;
 const has=n=>GENRES.includes(n);const inZone=z=>GENRES.find(g=>ZONE(g)===z);
 const pick=(n,z)=>has(n)?n:(inZone(z)||GENRES[0]);
 if(/만화|코믹|웹툰|그래픽노블/.test(cat)||MANGA_PUB.test(pub)||/코믹스|만화/.test(t))return pick('만화','만화');
 if(/그림책|유아|영유아|0~3세|4~7세/.test(cat)||(PIC_PUB.test(pub)&&(!pg||pg<=72))||(/어린이|아동/.test(cat)&&pg&&pg<=60))return pick('그림책','그림책');
 const src=[cat,tagsOf(it).join(' '),t].join(' ');for(const [n,re] of KDC_RULES){if(re.test(src)&&has(n))return n}
 return pick('문학','일반 책')}
const tagsOf=b=>String((b&&b.tags)||'').split(/[,#]/).map(x=>x.trim()).filter(Boolean);
const normTags=v=>[...new Set(String(v||'').split(/[,#\n]/).map(x=>x.trim().replace(/\s+/g,' ').replace(/\s*[\/›>]\s*/g,'/').replace(/^\/|\/$/g,'')).filter(Boolean))].join(',');
const allTags=()=>{const m={};S.books.forEach(b=>tagsOf(b).forEach(t=>m[t]=(m[t]||0)+1));return Object.entries(m).sort((a,c)=>a[0].localeCompare(c[0],'ko'))};
const filterTags=()=>{const m={};S.books.forEach(b=>{const seen=new Set();tagsOf(b).forEach(t=>{const parts=t.split('/').map(x=>x.trim());for(let i=1;i<=parts.length;i++)seen.add(parts.slice(0,i).join('/'))});seen.forEach(t=>m[t]=(m[t]||0)+1)});return Object.entries(m).sort((a,c)=>a[0].localeCompare(c[0],'ko'))};
const TAG_SUGGEST=['교육/독서','교육/사회정서학습','교육/수업','AI'];
const fmtTag=t=>esc(t).replace(/\s*\/\s*/g,' › ');
const topicKey=b=>{const t=tagsOf(b);return t.length?t[0]:'\uffff'};
const TOPIC_RULES=[['교육/사회정서학습',/사회정서|SEL|감정|마음챙김|정서|회복탄력|관계/],['교육/특수교육',/특수교육|장애|학습장애|ADHD|통합교육|난독/],['교육/독서',/독서|읽기|문해력|리터러시|책 읽|한 학기 한 권|그림책 수업|글쓰기|작문/],['교육/인권',/인권|민주시민|시민교육/],['교육/수업',/수업|교실|교사|선생님|학급|평가|교육과정|토론|프로젝트|배움/],['교육',/교육|학교|학습|공부|학부모/]];
const AI_RE=/AI|AGI|인공지능|챗GPT|ChatGPT|GPT|생성형|디지털|에듀테크|코딩|데이터|에이전트/i;
function autoTopic(it){const src=[it.title,it.cat,it.publisher].join(' ');const out=[];for(const [t,re] of TOPIC_RULES){if(re.test(src)){out.push(t);break}}if(AI_RE.test(src))out.push('AI');return out}
const tagPicker=(sel,scope)=>{const all=allTags().map(([t])=>t);const list=[...new Set([...all,...sel,...(all.length<3?TAG_SUGGEST:[])])].sort((a,c)=>a.localeCompare(c,'ko'));
 return `<div class="tpick" data-scope="${scope}">${list.map(t=>`<button type="button" class="tchip${all.includes(t)||sel.includes(t)?'':' sug'}" data-tt="${esc(t)}" aria-pressed="${sel.includes(t)}">#${fmtTag(t)}</button>`).join('')}<span class="tnew"><button type="button" class="tchip add" data-tnew>+ 새 태그</button></span></div>`};
const tagList=()=>`<datalist id="tagList">${allTags().map(([t])=>`<option value="${esc(t)}">`).join('')}</datalist>`;
const TAGC=['#9d8cc4','#E58FAE','#E39B3C','#6FA85A','#4E9BD0','#C9785B','#3E9C9F','#B37ED6','#C9A227','#8A9A5B','#D16A6A','#5C7BC9'];
const SDF=[[136,0],[129,0],[123,0],[133,0],[115,0],[119,0],[148,0],[134,0],[121,0],[130,0],[134,0],[122,0]];
const hashN=t=>[...String(t)].reduce((h,c)=>(h*31+c.charCodeAt(0))%9973,7);
const bookendImg=k=>`<div class="slot bes"><img class="bookend2" src="${DECO.be[hashN(k)%DECO.be.length]}" alt="" aria-hidden="true"></div>`;
const serKey=v=>String(v||'').replace(/[\s.,:·\-–_]/g,'').toLowerCase();
const PAL=['#B8432F','#2F6B4F','#1F5E46','#3B2E2A','#6E2E2A','#5A86B8','#2F7D4F','#E7B7B0','#F1C34B','#E9E1D3','#3F6E8C','#8A5A9E','#C77B30','#4F6D3A'];
const KEY='daechul-v1';

// ---------- sample data (예시) ----------
function seed(){
 const P=[{id:'p1',name:'나',color:'#2E5A4C',face:0},{id:'p2',name:'엄마',color:'#D9A441',face:1},{id:'p3',name:'동생',color:'#3F6E8C',face:5}];
 const B=[];const add=(t,a,pub,pg,g,o,ex={})=>B.push(Object.assign({id:uid('b'),title:t,author:a,publisher:pub,pages:pg,genre:g,owner:o,location:'',status:'소장',cover:'',color:'',isbn:'',series:'',vol:'',seriesTotal:'',added:'2026-02-14'},ex));
 add('화를 참지 못하는 페르갈','','',40,'그림책','p1');
 ['1','2'].forEach(v=>add('요괴어사 '+v,'','',190,'만화','p3',{series:'요괴어사',vol:v,seriesTotal:'4',color:'#6E2E2A'}));
 add('아버지의 해방일지','정지아','창비',268,'문학','p1',{color:'#2F7D4F'});add('사피엔스','유발 하라리','김영사',636,'역사','p2',{color:'#E9E1D3'});
 const by=t=>B.find(b=>b.title===t).id;const R=[];
 const r=(t,p,d,s,n)=>R.push({id:uid('r'),bookId:by(t),person:p,date:d,stars:s,note:n});
 r('아버지의 해방일지','p1','2026-03-02',5,'마지막 장에서 울컥');r('아버지의 해방일지','p1','2026-11-30',5,'두 번째가 더 좋다');r('화를 참지 못하는 페르갈','p3','2026-03-16',4,'');
 const W=[{id:uid('w'),title:'긴긴밤','author':'루리','who':'p3',reason:'친구가 추천',priority:'꼭',status:'희망',cover:'',date:'2026-11-28'}];
 const X=[{id:'xs1',bookId:'',title:'당신이 잘되면 좋겠습니다',author:'김민섭',publisher:'창비교육',year:'2021',cover:'',isbn:'',owner:'벼리',partner:'민디',period:'2026-11',topic:'독서 교육'}];
 const Q=[{id:uid('q'),bookId:by('아버지의 해방일지'),text:'여기에 마음에 남은 문장을 적어 두세요. 보푸가 가끔 꺼내 읽어 줘요.',page:'',person:'p1',date:'2026-12-01'}];
 return {people:P,books:B,reads:R,wishes:W,exchanges:X,exlogs:[],quotes:Q,board:{theme:'12월의 서가',themeBooks:[by('화를 참지 못하는 페르갈'),by('아버지의 해방일지')],picks:[{bookId:by('화를 참지 못하는 페르갈'),text:'화가 날 때 같이 읽기 좋은 그림책.'}]},settings:{api:''},sample:true};
}
let S;
try{S=JSON.parse(localStorage.getItem(KEY)||'null')}catch(e){S=null}
if(!S)S=seed();
if(!S.quotes)S.quotes=[];try{if(S.settings&&!S.settings.bigv2){S.settings.big=true;S.settings.bigv2=1}if(!S.settings||S.settings.big!==false)document.documentElement.classList.add('big')}catch(e){}
try{document.documentElement.dataset.shelf=(S.settings&&S.settings.shelf)||'walnut'}catch(e){document.documentElement.dataset.shelf='walnut'}if(!S.exlogs)S.exlogs=[];S.exchanges=(S.exchanges||[]).map(x=>x.dir?{id:x.id,bookId:x.bookId||'',title:x.title||'',author:'',publisher:'',year:'',cover:'',isbn:'',owner:(S.people[0]||{}).name||'나',partner:x.partner||'',period:(x.sent||'').slice(0,7),topic:''}:x);if(!S.settings)S.settings={api:''};
const save=()=>{try{localStorage.setItem(KEY,JSON.stringify(S))}catch(e){}};
const api=()=>(S.settings&&S.settings.api)||window.CHAEKBANG_API||'';
try{const u=new URL(location.href);const qa=u.searchParams.get('api'),qk=u.searchParams.get('key');S.settings=S.settings||{};if(qa&&/^https:\/\/script\.google(usercontent)?\.com\//.test(qa))S.settings.api=qa;if(qk)S.settings.key=qk.trim();if(qa||qk){save();u.searchParams.delete('api');u.searchParams.delete('key');history.replaceState(null,'',u.pathname+u.search+u.hash)}}catch(e){}
const KEYQ=()=>S.settings&&S.settings.key?'&key='+encodeURIComponent(S.settings.key):'';
if(!S.queue)S.queue=[];
async function send_(body){const r=await fetch(api(),{method:'POST',headers:{'Content-Type':'text/plain;charset=utf-8'},body:JSON.stringify(Object.assign({key:S.settings.key||''},body))});const d=await r.json();if(d&&d.error)throw new Error(d.error);return d}
async function flushQ(){if(!api()||!S.queue.length||flushQ.busy)return;flushQ.busy=true;
 while(S.queue.length){const h=S.queue[0];let n=1;
  try{if(h.action==='put'&&h.kind!=='board'&&!flushQ.noMany){while(n<S.queue.length&&n<40&&S.queue[n].action==='put'&&S.queue[n].kind===h.kind)n++;
    if(n>1){const m=new Map();S.queue.slice(0,n).forEach(q=>m.set(String(q.item.id),q.item));try{await send_({action:'putMany',kind:h.kind,items:[...m.values()]})}catch(e){if(/unknown action/.test(e.message)){flushQ.noMany=true;n=1;await send_(h)}else throw e}}
    else await send_(h)}
   else await send_(h);
   S.queue.splice(0,n);save();qBadge()}catch(e){break}}
 flushQ.busy=false;qBadge()}
function qBadge(){const el=document.getElementById('qb');if(el){el.hidden=!S.queue.length;el.textContent=`저장 대기 ${S.queue.length}건`}}
async function remote(body){if(!api())return null;if(body.action==='upload'){try{return await send_(body)}catch(e){toast('사진을 올리지 못했어요: '+e.message);return null}}
 S.queue.push(body);save();qBadge();await flushQ();if(S.queue.includes(body))toast('지금은 시트에 저장하지 못했어요. 연결되면 다시 보낼게요');return {ok:true}}
setInterval(flushQ,30000);window.addEventListener('online',flushQ);
let ALV=0;async function fetchSpines(bs){bs=bs.filter(b=>b&&b.isbn);if(!api()||!bs.length)return 0;try{const r=await fetch(api()+'?action=spine&isbns='+encodeURIComponent(bs.map(b=>b.isbn).join(','))+KEYQ());const d=await r.json();ALV=+d.v||0;let n=0;bs.forEach(b=>{const raw=(d.spines||{})[String(b.isbn).replace(/[^0-9Xx]/g,'')]||'';const parts=raw.split('|');const [u,alt,pg,sz]=parts;const cur=S.books.find(x=>x.id===b.id);if(!cur)return;let ch=false;if(u&&u!==cur.spine){cur.spine=u;cur.spineAlt=alt||'';cur.spineR='';SPR_TRY.delete(cur.id);ch=true}if(pg&&cur.pagesSrc!=='manual'&&(String(pg)!==String(cur.pages)||cur.pagesSrc!=='aladin')){cur.pages=pg;cur.pagesSrc='aladin';ch=true}else if(!pg&&parts.length>=4&&cur.pagesSrc==='aladin'){cur.pagesSrc='';ch=true}if(sz&&sz!==cur.size&&cur.sizeSrc!=='manual'){cur.size=sz;ch=true}if(ch){put('books',cur);n++}});return n}catch(e){return 0}}
function put(kind,item){const arr=S[kind];const i=arr.findIndex(x=>x.id===item.id);if(i>=0)arr[i]=item;else arr.push(item);save();remote({action:'put',kind,item})}
function del(kind,id){S[kind]=S[kind].filter(x=>x.id!==id);save();remote({action:'del',kind,id})}
function putBoard(){if(Array.isArray(S.board.order)){const ids=new Set(S.books.map(b=>b.id));S.board.order=S.board.order.filter(id=>ids.has(id))}save();remote({action:'put',kind:'board',item:Object.assign({id:'main'},S.board)})}
async function pull(){if(!api())return;try{await flushQ();const r=await fetch(api()+'?action=all'+KEYQ());const d0=await r.clone().json().catch(()=>({}));if(d0&&d0.error){toast('시트 연결: '+d0.error);return}const d=await r.json();['people','books','reads','wishes','quotes','exchanges','exlogs'].forEach(k=>{if(Array.isArray(d[k]))S[k]=d[k]});if(d.board&&d.board[0])S.board=Object.assign({themeBooks:[],picks:[]},d.board[0]);S.queue.forEach(q=>{if(q.action==='put'){if(q.kind==='board')S.board=Object.assign({},S.board,q.item);else if(Array.isArray(S[q.kind])){const i=S[q.kind].findIndex(x=>x.id===q.item.id);if(i>=0)S[q.kind][i]=q.item;else S[q.kind].push(q.item)}}else if(q.action==='del'&&Array.isArray(S[q.kind]))S[q.kind]=S[q.kind].filter(x=>x.id!==q.id)});S.sample=false;save();route()}catch(e){toast('시트에서 불러오지 못했어요')}}

const empty=m=>`<div class="empty"><img src="${DECO.shelf[hashN(m)%DECO.shelf.length]}" alt="" class="emimg"><span>${m}</span></div>`;
const toast=m=>{const t=$('#toast');const ti=$('#toastBofu');if(ti)ti.src=DECO.pop[Math.floor(Math.random()*DECO.pop.length)];t.querySelector('span').textContent=m;t.classList.add('on');clearTimeout(t._h);t._h=setTimeout(()=>t.classList.remove('on'),2200)};
const person=id=>S.people.find(p=>p.id===id)||{name:'?',color:'#999'};
const av=p=>{const i=p.face!=null&&p.face!==''?+p.face:Math.max(0,S.people.indexOf(p));return `<img class="av" src="${FACES[i%FACES.length]}" alt="" style="--c:${p.color}">`};
const book=id=>S.books.find(b=>b.id===id);
const hash=s=>{let h=0;for(const c of s)h=(h*31+c.charCodeAt(0))|0;return Math.abs(h)};
const colorOf=b=>b.color||PAL[hash(b.series||b.title)%PAL.length];
const lum=hex=>{const n=parseInt(hex.slice(1),16);return((n>>16)*299+((n>>8)&255)*587+(n&255)*114)/1000};
const txtOn=hex=>lum(hex)>150?'#2A231E':'#FBF6EA';
const fmtRD=d=>!d?'예전에':/^\d{4}$/.test(d)?d+'년':d.slice(2).replace(/-/g,'.');
const readsOf=id=>S.reads.filter(r=>r.bookId===id).sort((a,b)=>a.date.localeCompare(b.date));
const nextNo=g=>{const pre=GP[g]||'기';const n=Math.max(0,...S.books.filter(x=>(x.no||'').startsWith(pre+'-')).map(x=>+x.no.split('-')[1]||0));return `${pre}-${String(n+1).padStart(4,'0')}`};
const callno=b=>b.no||'—';
const SORTS=[['call','태그순'],['title','가나다순'],['author','작가순'],['new','최근 들여온 순'],['no','등록번호순'],['hand','직접 배열']];
const firstCh=t=>String(t||'').replace(/^[\s\[\(「『<〈"'.,]+/,'').charAt(0)||'?';
const cnLabel=b=>[GP[b.genre]||'기'];
const keyT=b=>(b.series||b.title||'');
const handCmp=()=>{const m=new Map((S.board.order||[]).map((id,i)=>[id,i]));const base=shelfCmp('call');const o=b=>m.has(b.id)?m.get(b.id):1e6;return (a,c)=>o(a)-o(c)||base(a,c)};
const shelfCmp=k=>k==='hand'?handCmp():({
 tag:(a,c)=>(tagsOf(a)[0]||'힣힣').localeCompare(tagsOf(c)[0]||'힣힣','ko')||(tagsOf(a)[1]||'\uffff').localeCompare(tagsOf(c)[1]||'\uffff','ko')||GENRES.indexOf(a.genre)-GENRES.indexOf(c.genre)||keyT(a).localeCompare(keyT(c),'ko'),
 call:(a,c)=>topicKey(a).localeCompare(topicKey(c),'ko')||(tagsOf(a)[1]||'\uffff').localeCompare(tagsOf(c)[1]||'\uffff','ko')||String(a.author||'').localeCompare(String(c.author||''),'ko')||keyT(a).localeCompare(keyT(c),'ko'),
 title:(a,c)=>keyT(a).localeCompare(keyT(c),'ko'),
 author:(a,c)=>String(a.author||'힣').localeCompare(String(c.author||'힣'),'ko')||keyT(a).localeCompare(keyT(c),'ko'),
 new:(a,c)=>String(c.added||'').localeCompare(String(a.added||''))||keyT(a).localeCompare(keyT(c),'ko'),
 no:(a,c)=>callno(a).localeCompare(callno(c),'ko',{numeric:true})
})[k]||((a,c)=>0);
function arrange(gs){if(F.sort==='tag'&&!arrange.inner){const parts={};gs.forEach(b=>{const k=tagsOf(b)[0]||'';(parts[k]=parts[k]||[]).push(b)});const keys=Object.keys(parts).sort((a,c)=>!a?1:!c?-1:a.localeCompare(c,'ko'));
  arrange.inner=true;const out=keys.map(k=>{const h=Math.max(...parts[k].map(bookH));return `<div class="tgrp"><div class="slot"><span class="sdiv tagdiv" style="height:${h+14}px" title="${k?'#'+esc(k):'태그 없음'} ${parts[k].length}권"><i class="eyes" aria-hidden="true"></i><em>${parts[k].length}권</em><b>${k?'#'+fmtTag(k):'태그 없음'}</b></span></div>${arrange(parts[k])}</div>`}).join('');arrange.inner=false;return out}const cmp=shelfCmp(F.sort);const groups={};const units=[];gs.forEach(b=>{const sv=b.series?{series:b.series,vol:b.vol}:serOf(b.title);const k=serKey(sv.series);if(k){if(!groups[k]){groups[k]=[];units.push({s:sv.series,bs:groups[k]})}groups[k].push(b)}else units.push({b})});
 units.forEach(u=>{if(u.bs){u.bs.sort((a,c)=>(+(a.vol||serOf(a.title).vol)||0)-(+(c.vol||serOf(c.title).vol)||0));u.rep=F.sort==='new'?[...u.bs].sort(cmp)[0]:u.bs[0]}else u.rep=u.b});units.sort((x,y)=>cmp(x.rep,y.rep));const gcnt={};units.forEach(u=>{const g=u.rep.genre||'';gcnt[g]=(gcnt[g]||0)+(u.bs?u.bs.length:1)});
 let prevT=null,prevG=null;units.forEach(u=>{const g=u.rep.genre||'';const tk=topicKey(u.rep);u.part=false;u.flag=F.sort==='call'&&tk!=='\uffff'&&tk!==prevT;u.gap=!u.flag&&F.sort==='call'&&prevT!==null&&tk!==prevT;u.brk=u.part&&(gcnt[prevG]>=6||gcnt[g]>=6);u.gcard=u.part&&!u.brk;u.tk=tk;prevT=tk;prevG=g});{let cur=null;units.forEach(u=>{const n=u.bs?u.bs.length+(u.bs.length>1?1:0):1;if(u.flag||u.part||u.gap||!cur){cur=u;u.gw=0}cur.gw+=n})}{const fl=units.filter(u=>u.flag||u.part);const lastF=[...units].reverse().find(u=>u.flag);if(lastF&&units.indexOf(lastF)>=units.indexOf(fl[fl.length-1]))lastF.gw=99}
 return units.map(u=>{const gp=(u.brk?'<span class="rowbrk" aria-hidden="true"></span>':'')+(u.gcard?`<span class="gfw" aria-hidden="true"><span class="gflag">${GC[u.rep.genre]?`<b>${GC[u.rep.genre]}</b>`:''}${esc(u.rep.genre)}</span></span>`:'')+(u.flag?`<span class="tfw" style="--tc:${TAGC[hashN(u.tk)%TAGC.length]}"><button class="tflag" style="max-width:${Math.max(56,(u.gw||1)*36+14)}px" data-tag="${esc(u.tk)}" title="#${esc(u.tk)} 책만 보기">${fmtTag(u.tk)}</button></span>`:u.gap?'<span class="tbreak"></span>':'');if(!u.bs||u.bs.length<2)return gp+(u.bs?spineHTML(u.bs[0]):spineHTML(u.b));if(ZONE(u.bs[0].genre)!=='만화'){u.bs.forEach(x=>SH.delete(x.id));const h0=Math.max(...u.bs.map(bookH));u.bs.forEach(x=>SH.set(x.id,h0));return gp+u.bs.map(spineHTML).join('')}const tot=u.bs[0].seriesTotal;u.bs.forEach(x=>SH.delete(x.id));const h=Math.max(...u.bs.map(bookH));u.bs.forEach(x=>SH.set(x.id,h));const lab=`${u.bs.length}${tot?'/'+esc(tot):'권'}`;return gp+`<div class="series" style="--h:${h}px"><div class="slot sdivs">${(()=>{const fi=hashN(u.s)%SDF.length,f=SDF[fi],H=h+12;return `<span class="sdiv lbl${f[1]?' dk':''}" draggable="true" data-ids="${u.bs.map(x=>x.id).join(',')}" style="height:${H}px;width:${Math.round(H*f[0]/480)}px;background-image:url(assets/deco/sd${String(fi).padStart(2,'0')}.webp)" title="${esc(u.s)} · ${lab}${tot&&+tot===u.bs.length?' 완질':''}"><span class="lbt"><em>${lab}</em><b>${esc(u.s)}</b></span></span>`})()}</div>${u.bs.map(spineHTML).join('')}</div>`}).join('')}
function fixNos(){let ch=false;[...S.books].sort((a,c)=>(a.added||'').localeCompare(c.added||'')||a.title.localeCompare(c.title,'ko')).forEach(b=>{const pre=GP[b.genre]||'기';if(!b.no||!b.no.startsWith(pre+'-')){b.no='';b.no=nextNo(b.genre);ch=true;if(api())remote({action:'put',kind:'books',item:b})}});if(ch)save()}
const perPerson=id=>{const m={};readsOf(id).forEach(r=>m[r.person]=(m[r.person]||0)+1);return m};
const rereadTotal=id=>Object.values(perPerson(id)).reduce((a,n)=>a+Math.max(0,n-1),0);
function zoomCover(it,extra){let z=document.getElementById('zoomD');if(!z){z=document.createElement('dialog');z.id='zoomD';z.className='zoomd';document.body.appendChild(z);z.addEventListener('click',e=>{if(e.target===z||e.target.closest('[data-zx]'))z.close()})}
 z.innerHTML=`<button class="zx" data-zx aria-label="닫기">×</button><div class="zb">${cover(it,'zpic')}<div class="zt"><b>${esc(it.title)}</b><span>${esc(it.author||'')}${it.publisher?' · '+esc(it.publisher):''}${it.pages?' · '+esc(it.pages)+'쪽':''}</span>${it.link?`<a href="${esc(it.link)}" target="_blank" rel="noopener">${it.src==='aladin'?'알라딘':'교보문고'}에서 자세히 보기</a>`:''}${extra||''}</div></div>`;
 if(!z.open)z.showModal();return z}
function cover(b,cls=''){
 const c=colorOf(b),t=txtOn(c);const gen=`<div class="gc" style="background:${c};color:${t}"><span>${esc(b.title)}</span><i>${esc(b.author||'')}</i></div>`;
 if(b.cover)return `<div class="pic ${cls}"><img src="${esc(b.cover)}" alt="${esc(b.title)} 표지" loading="lazy" data-fb="1">${''}</div>`;
 return `<div class="pic ${cls}">${gen}</div>`;
}
document.addEventListener('error',e=>{const im=e.target;if(im.tagName==='IMG'&&im.dataset.fb){const b=S.books.find(x=>x.cover===im.getAttribute('src'))||S.wishes.find(x=>x.cover===im.getAttribute('src'))||{title:im.alt.replace(' 표지','')};const c=colorOf(b);im.parentNode.innerHTML=`<div class="gc" style="background:${c};color:${txtOn(c)}"><span>${esc(b.title)}</span><i>${esc(b.author||'')}</i></div>`}},true);
const chosung=s=>{const c=(s||'').trim().charCodeAt(0)-0xAC00;if(c<0||c>11171)return'기타';const i=Math.floor(c/588);return i<=4?'ㄱ–ㄷ':i<=10?'ㄹ–ㅅ':i<=14?'ㅇ–ㅊ':'ㅋ–ㅎ'};

// ---------- filter state ----------
const F={q:'',owner:'',zones:[],tags:[],sort:(()=>{try{const v=localStorage.getItem('chaek-sort');return !v||v==='tag'?'call':v}catch(e){return 'call'}})(),mode:'spine',drawer:'',lg:{genre:'',owner:'',reader:'',re:false,sort:'no',q:''}};
const match=b=>(!F.q||(b.title+b.author+b.publisher+(b.series||'')).toLowerCase().includes(F.q.toLowerCase()))&&(!F.owner||b.owner===F.owner)&&(!F.zones.length||F.zones.includes(isGuest(b)?GUEST:ZONE(b.genre)))&&(!F.tags.length||F.tags.some(t=>tagsOf(b).some(x=>x===t||x.startsWith(t+'/'))));
const ownerChips=()=>`<button class="chip" data-own="" aria-pressed="${!F.owner}">전체</button>`+S.people.map(p=>`<button class="chip" data-own="${p.id}" aria-pressed="${F.owner===p.id}">${av(p)}${esc(p.name)}</button>`).join('');
const sampleNote=()=>'';

// ---------- 서가 (2안) ----------
// 책 크기(mm): 알라딘·교보에서 받은 '가로*세로*두께'. 있으면 실제 크기 비율로 꽂아요.
const SH=new Map(); // 시리즈는 키를 맞춰요
function sizeMM(b){const a=String(b.size||'').split('*').map(Number);return a[1]>=100?a:[0,0,0]}
function baseH(b){return bookWH(b).h}
// 책 한 권의 폭·높이 — 책마다 자기 크기대로. 높이와 두께를 같은 비율(1mm = K px)로 그려서 책등 사진이 찌그러지지 않아요.
// 높이: ① 실제 크기(mm) ② 알라딘 책등 사진 비율 × 두께 ③ 기본(일반 225mm, 그림책 260mm). 두께: 실제 두께 → 없으면 쪽수로 짐작. 만화는 모두 같은 크기.
const KMM=()=>1.4*BK();
function bookWH(b){const zn=ZONE(b.genre),pg=+b.pages||(zn==='그림책'?40:zn==='만화'?190:250);const cl=(v,a,c)=>Math.max(a,Math.min(c,v));
 if(zn==='만화'){return {w:Math.round(cl(22+pg*.1,28,52)*BK()),h:Math.round(GH0['만화']*BK()),exact:false}}
 const K=KMM(),sz=sizeMM(b),R=+b.spineR,hasSp=!!b.spine&&R>0;
 const tmm=sz[2]>0?sz[2]:(zn==='그림책'?pg*.1+3:pg*.055+2);
 let hmm=sz[1]||(hasSp&&zn!=='그림책'?tmm/R:(zn==='그림책'?260:225));hmm=cl(hmm,150,330);
 let h=Math.round(hmm*K);const sh=SH.get(b.id);if(sh)h=sh;
 let w=hasSp&&!sz[2]?h*R:tmm*K;
 const wmin=Math.round((zn==='그림책'?24:16)*BK());let exact=hasSp,sp=!!b.spine;
 // 그림책 책등 사진이 너무 얇으면(글씨가 안 읽힘) 사진 대신 표지 끝 + 큰 제목 글씨로 보여 줘요
 let pad=false;
 // 그림책 진짜 책등은 사진 비율 그대로(얇으면 얇게) — 미지의 세계 서가처럼
 if(zn==='그림책'&&hasSp){w=Math.max(Math.round(8*BK()),h*R);exact=true}
 else if(w<wmin){w=wmin;exact=false}
 if(sp&&hasSp&&Math.abs(w-h*R)>2)exact=false;
 return {w:Math.round(w),h,exact,sp,pad}}
function bookH(b){return bookWH(b).h}
function spineHTML(b){
 const c=colorOf(b);const zn=ZONE(b.genre),pg=+b.pages||(zn==='그림책'?40:zn==='만화'?190:250);const cl=(v,a,c)=>Math.max(a,Math.min(c,Math.round(v)));let {w,h,exact,sp,pad}=bookWH(b);const isSp=!!b.spine&&zn!=='만화'&&sp!==false;const isPic=zn==='그림책'&&(!!b.cover||pad)&&!isSp;
 const rn=rereadTotal(b.id);const rr=rn>0?`<span class="rr" title="다시 읽은 횟수 ${rn}번">${rn>99?'99+':rn}</span>`:'';const rrH=rn>0?18:0;
 if(zn==='그림책'&&S.settings.picFace===true){const hh=Math.round(h*.66),cr=COVR[b.id]||.8,ww=Math.round(Math.max(hh*.6,Math.min(hh*1.25,hh*cr)));return `<div class="slot"><button draggable="true" class="spine faceo${b.cover?' img':''}${isGuest(b)?' guest':''}" data-open="${b.id}" title="${esc(b.title)} · 책방지기 ${esc(person(b.owner).name)}" style="width:${ww}px;height:${hh}px;background:${b.cover?`url(&quot;${esc(b.cover)}&quot;) center/cover no-repeat, `:''}${c};color:${txtOn(c)}">${b.cover?'':`<span class="ftt">${esc(b.title)}</span>`}<span class="band" style="background:${person(b.owner).color}"></span>${rr}</button></div>`}
 const dsv=b.series?{series:b.series,vol:b.vol}:serOf(b.title);const inLab=!!(dsv.vol&&ZONE(b.genre)==='일반 책'&&b.genre);const vol=dsv.vol&&!inLab?`<span class="vol">${esc(dsv.vol)}</span>`:'';const volH=dsv.vol&&!inLab?20:0;
 const gl='';const gcode=gl?(GC[b.genre]||''):'';
 const t=String(dsv.series&&dsv.vol?dsv.series:b.title||'');const len=[...t].reduce((n,ch)=>n+(ch===' '?.45:1),0)||1;
 const lab=lw=>{if(!gl)return 0;const per=Math.max(1,Math.floor((lw-6)/10.5));return (gl.split(/[·\/,]/).reduce((n,x)=>n+Math.ceil(x.trim().length/per),0)+(gcode?Math.ceil(3/Math.max(1,Math.floor((lw-6)/7))):0))*12+6};
 const fsMax=Math.min(zn==='만화'?19:21,Math.max(9,Math.floor(w*.62)));const thin=w<26;let fs=fsMax,cols=1,labH=lab(w);
 for(cols=1;cols<=(thin?1:3);cols++){const avail=h-12-rrH-18-volH-labH-6;fs=Math.min(fsMax,Math.floor(avail/(Math.ceil(len/cols)*1.08+.2)));if(fs>=12||cols===3)break}
 cols=Math.min(cols,thin?1:3);fs=Math.max(thin?8:10,fs);if(cols>1&&!isSp&&!b.cover){w=Math.max(w,Math.ceil(cols*fs*1.22+8));labH=lab(w)}
 const pb=18+volH+labH+(inLab?16:0);
 return `<div class="slot"><button draggable="true" class="spine${isSp?' img realsp':pad?' img picsp spbg':b.cover?(isPic?' img picsp':' img'):''}${isGuest(b)?' guest':''}" data-open="${b.id}" title="${esc(b.title)} · ${isGuest(b)?'빌린 곳 '+esc(b.from||'')+(b.due?' · 반납 '+esc(b.due):''):'책방지기 '+esc(person(b.owner).name)}" style="width:${w}px;height:${h}px;background:${pad?'':isSp?`url(&quot;${esc(b.spine)}&quot;) center/${exact?'100% 100%':'contain'} no-repeat, `:b.cover?(isPic?`url(&quot;${esc(b.cover)}&quot;) 0% 50%/auto 100% no-repeat, `:`url(&quot;${esc(b.cover)}&quot;) center/cover no-repeat, `):''}${c};color:${txtOn(c)};font-size:${fs}px;padding-top:${12+rrH}px;padding-bottom:${pb}px">${pad?`<span class="spbgi" style="background-image:url(&quot;${esc(b.spine)}&quot;)"></span>`:''}<span class="stt">${esc(t)}</span>${vol}${isPic?`<span class="sau">${esc(String(b.author||'').split(/[,(·]/)[0].trim().slice(0,8))}</span><span class="spub">${esc(String(b.publisher||'').slice(0,5))}</span>`:''}${gl?`<span class="cnl" style="bottom:14px">${gcode?`<i>${esc(gcode)}</i>`:''}${gl.split(/[·\/,]/).map(x=>{x=x.trim();return x.length===4?esc(x.slice(0,2))+'<br>'+esc(x.slice(2)):esc(x)}).join('<br>')}${inLab?`<b class="cvol">${esc(dsv.vol)}</b>`:''}</span>`:''}<span class="band" style="background:${person(b.owner).color}"></span>${rr}</button></div>`;
}
const FOLD=new Set((()=>{try{return JSON.parse(localStorage.getItem('chaek-fold')||'[]')}catch(e){return[]}})());
function vShelf(){
 const list=S.books.filter(match);
 let body='';
 if(!list.length)body=empty(S.books.length?'조건에 맞는 책이 없어요. 보푸가 책 속에서 낮잠 중…':'아직 책이 없어요! 첫 책을 등록해 보세요.');
 else if(F.mode==='cover')body=`<div class="covers">${[...list].sort(shelfCmp(F.sort)).map(b=>`<button class="cv" data-open="${b.id}">${cover(b)}<b>${esc(b.title)}</b><small>${esc(person(b.owner).name)} · ${esc(b.genre)}</small></button>`).join('')}</div>`;
 else{
  body=ZONES.filter(z=>list.some(b=>!isGuest(b)&&ZONE(b.genre)===z)).map((g,gi)=>{
   const gs=list.filter(b=>!isGuest(b)&&ZONE(b.genre)===g);
   const fd=FOLD.has(g);return `<section class="case${fd?' folded':''}" aria-label="서가 ${'ABC'[ZONES.indexOf(g)]} ${esc(g)}"><div class="shelf" data-zone="${esc(g)}" style="--rh:${Math.max(...gs.map(bookH))+46}px">`+arrange(gs)+bookendImg(g+gs.length)+`</div><div class="rail"><span class="plate"><img src="${FACES[[0,4,5][ZONES.indexOf(g)]||0]}" alt=""><small>서가 ${'ABC'[ZONES.indexOf(g)]}</small><b>${esc(g)}</b><em>${gs.length}권</em></span><button class="foldb" data-fold="${esc(g)}" aria-expanded="${!fd}">${fd?'펼치기 ▾':'접기 ▴'}</button></div></section>`;
  }).join('')+(()=>{const gs=list.filter(isGuest);return gs.length?`<section class="case gcase${FOLD.has('guest')?' folded':''}" aria-label="${GUEST}"><div class="shelf guest" data-zone="guest" style="--rh:${Math.max(...gs.map(bookH))+46}px">${arrange(gs)}${bookendImg('guest'+gs.length)}</div><div class="rail"><span class="plate"><img src="${FACES[6]}" alt=""><small>잠시</small><b>${GUEST}</b><em>${gs.length}권</em></span><span class="rnote">도서관이나 친구에게 빌린 책</span><button class="foldb" data-fold="guest" aria-expanded="${!FOLD.has('guest')}">${FOLD.has('guest')?'펼치기 ▾':'접기 ▴'}</button></div></section>`:''})();
 }
 const mon=S.reads.filter(r=>(r.date||'').slice(0,7)===today().slice(0,7)).length;
 return `<div class="greet"><img src="${DECO.reading}" alt=""><p><b>오늘은 어떤 책을 꺼내 볼까요?</b><span>${S.books.filter(b=>!isGuest(b)).length}권 꽂혀 있어요 · 이번 달 ${mon}번 읽음 · 희망도서 ${S.wishes.filter(w=>w.status!=='구매함').length}권</span></p><a class="rec" href="#board"><img src="${AST.star}" alt=""><span>보푸의 추천</span></a>${viewSw(F.mode)}</div>
 <section class="toolbox"><div class="tb1"><input class="search" id="q" placeholder="제목·저자·시리즈 찾기" value="${esc(F.q)}" aria-label="서가 검색"><label class="sortw"><span>정렬</span><select id="sortSel" aria-label="서가 정렬">${SORTS.map(([k,n])=>`<option value="${k}"${F.sort===k?' selected':''}>${n}</option>`).join('')}</select></label></div>
 <div class="tb2"><div class="fg2" role="group" aria-label="구역"><span class="blab">구역</span><button class="chip" data-gen="" aria-pressed="${!F.zones.length}">모두</button>${[...ZONES,GUEST].map(z=>`<button class="chip" data-gen="${z}" aria-pressed="${F.zones.includes(z)}">${z}</button>`).join('')}</div><div class="fg2" role="group" aria-label="책방지기"><span class="blab">책방지기</span>${ownerChips()}</div>${F.tags.length?`<div class="fg2 tagf"><span class="blab">태그</span>${F.tags.map(t=>`<button class="chip tg" data-tag="${esc(t)}" aria-pressed="true">#${fmtTag(t)} ✕</button>`).join('')}<button class="chip" data-tag="">모두 보기</button></div>`:''}</div></section>${body}`;
}

// ---------- 게시판 (4안) ----------
let unreadPick=null;
function vBoard(){
 const tb=S.board.themeBooks.map(book).filter(Boolean);
 const unread=S.books.filter(b=>!readsOf(b.id).length);
 if(!unreadPick||unreadPick.some(id=>!book(id)))unreadPick=[...unread].sort(()=>Math.random()-.5).slice(0,4).map(b=>b.id);
 const fame=S.books.map(b=>({b,n:readsOf(b.id).length,re:rereadTotal(b.id)})).filter(x=>x.re>0).sort((a,c)=>c.re-a.re||c.n-a.n).slice(0,5);
 const mini=ids=>`<div class="mini">${ids.map(id=>{const b=book(id);return b?`<button class="cv" data-open="${b.id}">${cover(b)}<b>${esc(b.title)}</b></button>`:''}).join('')}</div>`;
 const forP=S.people.map(p=>{const fav={};S.reads.filter(r=>r.person===p.id).forEach(r=>{const g=(book(r.bookId)||{}).genre;if(g)fav[g]=(fav[g]||0)+1});const g=Object.entries(fav).sort((a,c)=>c[1]-a[1])[0]?.[0];const cand=S.books.filter(b=>(!g||b.genre===g)&&!S.reads.some(r=>r.bookId===b.id&&r.person===p.id));const b=cand[hash(p.id+today())%Math.max(1,cand.length)];return b?`<li>${av(p)} ${esc(p.name)}에게 · <button class="linkb" data-open="${b.id}">${esc(b.title)}</button></li>`:''}).join('');
 const ex=S.exchanges.filter(x=>!x.back);
 const wish=S.wishes.filter(w=>w.status!=='구매함').slice(0,4);
 return `<a class="back" href="#shelf">← 서가로</a><div class="vhead" style="margin-top:4px!important"><h2>보푸의 추천</h2><p>보푸와 책방지기가 먼저 책을 권하는 곳. 메모를 누르면 바로 대출카드로.</p>${sampleNote()}</div>
 <div class="board">
  <div class="note bofu wide" style="--r:-.4deg"><img src="${BOFU.lantern}" alt="등불을 든 보푸"><div><span class="lab">책방 요정</span><h3>보푸</h3><p>책방 구석구석에 쌓인 종이의 보풀처럼 작고 포근한 유령이에요. 책이 있는 곳이면 어디든 나타나요.</p><ul class="likes"><li>오래된 책 냄새</li><li>책갈피 모으기</li><li>책 속에서 낮잠</li><li>읽는 사람 곁에 조용히 떠다니기</li></ul></div></div>
  ${(()=>{const qs=S.quotes.filter(q=>book(q.bookId));if(!qs.length)return '';const q=qs[hash(today())%qs.length];const b=book(q.bookId);return `<div class="note y wide" style="--r:.5deg;--tape:#d8c8ef"><span class="lab">오늘의 문장 · 책갈피에서</span><h3 style="font-family:'Gowun Batang',serif;font-size:19px;line-height:1.7">“${esc(q.text)}”</h3><p>『<button class="linkb" data-open="${b.id}">${esc(b.title)}</button>』${q.page?' '+esc(q.page)+'쪽':''} · ${esc(person(q.person).name)}</p></div>`})()}
  <div class="note wide m" style="--r:-.6deg"><span class="lab">이달의 전시대 · 직접</span><h3 id="themeT">${esc(S.board.theme)}</h3>${tb.length?mini(tb.map(b=>b.id)):'<p>아직 고른 책이 없어요.</p>'}<div class="acts"><button class="sbtn" id="editTheme">주제·책 바꾸기</button></div></div>
  <div class="note y" style="--r:1.4deg;--pin:#3F6E8C"><span class="lab">사서의 추천 · 직접</span>${S.board.picks.map((p,i)=>{const b=book(p.bookId);return b?`<h3><button class="linkb" data-open="${b.id}">『${esc(b.title)}』</button></h3><p style="margin:0 0 10px">${esc(p.text)}</p>`:''}).join('')||'<p>추천을 적어 보세요.</p>'}<button class="sbtn" id="addPick">+ 추천 쓰기</button></div>
  <div class="note" style="--r:-1.8deg;--pin:#2E5A4C"><span class="lab">아직 아무도 안 읽은 책 · 자동</span><h3><span style="font-size:40px;color:#A8372B">${unread.length}</span>권</h3>${mini(unreadPick)}<div class="acts"><button class="sbtn" id="reroll">다시 꺼내기</button></div></div>
  <div class="note m" style="--r:1deg"><span class="lab">재독 명예의 전당 · 자동</span><h3>여러 번 읽힌 책</h3>${fame.length?`<ol class="rank">${fame.map(x=>`<li><button class="linkb" data-open="${x.b.id}">${esc(x.b.title)}</button> · 재독 ${x.re}회</li>`).join('')}</ol>`:'<p>아직 재독 기록이 없어요.</p>'}</div>
  <div class="note" style="--r:-1deg;--pin:#D9A441"><span class="lab">이 사람에게 권하기 · 자동</span><h3>즐겨 읽는 구역에서 아직 안 읽은 책</h3><ul class="rank" style="list-style:none;padding:0">${forP}</ul></div>
  <div class="note y" style="--r:2deg;--pin:#8A5A9E"><span class="lab">희망도서 · 살 책</span><h3>신청함 ${S.wishes.filter(w=>w.status!=='구매함').length}장</h3><ul class="rank">${wish.map(w=>`<li>${esc(w.title)} <small>(${esc(person(w.who).name)})</small></li>`).join('')}</ul><a href="#wish" class="linkb">신청함 열기</a></div>
 </div>`;
}

// ---------- 목록함 (3안) ----------
function vDrawer(){
 const keys=[];GENRES.forEach(g=>['ㄱ–ㄷ','ㄹ–ㅅ','ㅇ–ㅊ','ㅋ–ㅎ','기타'].forEach(c=>{const n=S.books.filter(b=>b.genre===g&&chosung(b.title)===c).length;if(n)keys.push({g,c,n})}));
 const open=keys.find(k=>k.g+'|'+k.c===F.drawer);
 const cards=open?S.books.filter(b=>b.genre===open.g&&chosung(b.title)===open.c).sort((a,c)=>a.title.localeCompare(c.title,'ko')):[];
 return `<div class="vswrow">${viewSw('drawer')}</div><div class="vhead"><h2><img class="vhic" src="${DECO.cabinet}" alt="">카드 목록함</h2><p>구역과 첫 글자로 나눈 서랍. 색인 카드에 표지와 읽은 사람이 함께 적혀 있어요.</p>${sampleNote()}</div>
 <div class="cab">${keys.map(k=>`<button class="drw" data-drw="${k.g}|${k.c}" aria-expanded="${F.drawer===k.g+'|'+k.c}"><span class="pl">${esc(k.g)}<br>${k.c}</span><span class="hd"></span><span class="ct">${k.n}장</span></button>`).join('')}</div>
 ${open?`<div class="tray">${cards.map(b=>{const pp=perPerson(b.id);return `<button class="ic" data-open="${b.id}">${cover(b)}<span><b>${esc(b.title)}</b><small>${esc(b.author||'저자 미상')} · 책방지기 ${esc(person(b.owner).name)}</small><small>읽은 사람 ${Object.keys(pp).map(p=>esc(person(p).name)+(pp[p]>1?` (${pp[p]}회)`:'')).join(', ')||'아직 없음'}</small></span><span class="no">${callno(b)}</span></button>`}).join('')}</div>`:'<div class="hint"><img src="${BOFU.magni}" alt=""><span>서랍을 하나 열면 보푸가 카드를 찾아 줄 거예요.</span></div>'}`;
}

// ---------- 원부 (5안) ----------
let LEDIT=false,LSEL=new Set();
function vLedger(){
 const L=F.lg;
 let list=S.books.filter(b=>(!L.genre||b.genre===L.genre)&&(!L.owner||b.owner===L.owner)&&(!L.reader||S.reads.some(r=>r.bookId===b.id&&r.person===L.reader))&&(!L.re||rereadTotal(b.id)>0)&&(!L.q||(b.title+b.author).toLowerCase().includes(L.q.toLowerCase())));
 const sorts={no:(a,c)=>callno(a).localeCompare(callno(c)),title:(a,c)=>a.title.localeCompare(c.title,'ko'),reads:(a,c)=>readsOf(c.id).length-readsOf(a.id).length};
 list.sort(sorts[L.sort]);
 const sel=(id,cur,opts)=>`<select class="chip" id="${id}">${opts.map(([v,t])=>`<option value="${esc(v)}"${v===cur?' selected':''}>${esc(t)}</option>`).join('')}</select>`;
 return `<div class="vswrow">${viewSw('ledger')}</div><div class="vhead"><h2><img class="vhic" src="${DECO.clipboard}" alt="">도서 원부</h2><p>모든 책을 한 줄씩. 줄을 누르면 대출카드, 위 버튼으로 표로 복사.</p>${sampleNote()}</div>
 <div class="bar">${sel('lgG',L.genre,[['','장르 전체'],...GENRES.map(g=>[g,g])])}${sel('lgO',L.owner,[['','책방지기 전체'],...S.people.map(p=>[p.id,p.name+'의 책'])])}${sel('lgR',L.reader,[['','읽은 사람 전체'],...S.people.map(p=>[p.id,p.name+'이(가) 읽은 책'])])}
 <button class="chip" id="lgRe" aria-pressed="${L.re}">재독만</button><input class="search" id="lgQ" placeholder="도서명·저자" value="${esc(L.q)}" aria-label="원부 검색"><button class="chip" id="copyCsv">표로 복사</button><button class="chip bulkb" id="lbToggle" aria-pressed="${LEDIT}">${LEDIT?'고치기 끝내기':'✎ 여러 권 한꺼번에 고치기'}</button></div>
 ${LEDIT?`<p class="lbhelp">고칠 책의 줄을 눌러 고르세요. 맨 위 칸을 누르면 지금 보이는 ${list.length}권을 모두 골라요.</p>`:''}
 <div class="ledger"><div class="lhead"><h3>도 서 원 부</h3><span class="mono">${list.length} / ${S.books.length}권 · ${today()}</span></div><div class="scroll"><table class="lg"><thead><tr>${LEDIT?`<th class="lck"><button id="lbAll" aria-label="모두 고르기" class="ckb${list.length&&list.every(b=>LSEL.has(b.id))?' on':''}"></button></th>`:''}<th>표지</th><th><button data-sort="no">등록번호 ↕</button></th><th><button data-sort="title">도서명 ↕</button></th><th>저자</th><th>장르</th><th>책방지기</th><th><button data-sort="reads">읽은 사람 · 재독 ↕</button></th><th>상태</th></tr></thead><tbody>
 ${list.map(b=>{const pp=perPerson(b.id);return `<tr data-open="${b.id}"${LEDIT&&LSEL.has(b.id)?' class="lsel"':''}>${LEDIT?`<td class="lck"><span class="ckb${LSEL.has(b.id)?' on':''}" aria-hidden="true"></span></td>`:''}<td><div class="th">${cover(b).replace('class="pic ','class="pic ')}</div></td><td class="mono">${callno(b)}</td><td><b>${esc(b.title)}</b></td><td>${esc(b.author)}</td><td>${esc(b.genre)}</td><td><span class="rs">${av(person(b.owner))}${esc(person(b.owner).name)}</span></td><td>${Object.keys(pp).map(p=>`<span class="rs">${esc(person(p).name)}${pp[p]>1?`<em>재독 ${pp[p]-1}</em>`:''}</span>`).join('')||'<span style="color:var(--soft)">—</span>'}</td><td>${esc(b.status)}</td></tr>`}).join('')}
 </tbody></table></div></div>
 ${LEDIT?`<div class="lbar"><b>${LSEL.size}권 골랐어요</b>
  <label>책방지기 <select id="lbOwnSel">${S.people.map(p=>`<option value="${p.id}">${esc(p.name)}</option>`).join('')}</select><button class="btn sm" id="lbOwn"${LSEL.size?'':' disabled'}>로 바꾸기</button></label>
  <label>장르 <select id="lbGenSel">${ZONES.map(z=>`<optgroup label="${z}">${GENRES.filter(g=>ZONE(g)===z).map(g=>`<option value="${esc(g)}">${z==='일반 책'&&GC[g]?GC[g]+' ':''}${esc(g)}</option>`).join('')}</optgroup>`).join('')}</select><button class="btn sm" id="lbGen"${LSEL.size?'':' disabled'}>로 바꾸기</button></label>
  <label>태그 <input id="lbTagIn" placeholder="예: 교육" list="tagList">${tagList()}<button class="btn sm" id="lbTag"${LSEL.size?'':' disabled'}>붙이기</button></label>
  <label>높이 기준 <select id="lbHRef">${[...LSEL].map(id=>book(id)).filter(b=>b&&ZONE(b.genre)!=='만화').map(b=>`<option value="${b.id}">${esc(b.title.slice(0,18))} (${Math.round(bookWH(b).h/KMM())}mm)</option>`).join('')}<option value="__mm">직접 적기 (mm)</option></select><input id="lbHIn" inputmode="numeric" placeholder="mm" style="width:80px"><button class="btn sm" id="lbHgt"${LSEL.size?'':' disabled'}>에 맞추기</button></label>
 </div>`:''}`;
}

// ---------- 희망도서 ----------
function vWish(){
 const ws=[...S.wishes].sort((a,c)=>(a.status==='구매함')-(c.status==='구매함')||(a.priority==='꼭'?-1:1)-(c.priority==='꼭'?-1:1));
 return `<div class="vhead"><h2>희망도서 신청함</h2><p>읽고 싶은 책, 살 책을 적어 두는 곳. 사면 서가로 옮겨요.</p>${sampleNote()}</div>
 <div class="wishg"><form class="form" id="wishF"><img class="fb" src="${BOFU.letter}" alt=""><h3>희 망 도 서 신 청 서</h3>
 <label>신청인<select name="who">${S.people.map(p=>`<option value="${p.id}">${esc(p.name)}</option>`).join('')}</select></label>
 <button type="button" class="lbtn" id="wishSearch">교보문고에서 찾기</button>
 <p style="margin:6px 0 0;text-align:center;color:#6b5640;font-size:14px">찾는 책이 없으면 직접 적어 주세요</p>
 <label>도서명<input name="title" required></label><label>저자<input name="author"></label>
 <label>얼마나<select name="priority"><option>꼭</option><option>언젠가</option></select></label>
 <label>왜 읽고 싶나요<textarea name="reason" rows="2"></textarea></label>
 <button class="lbtn g">신청서 넣기</button></form>
 <div class="slips">${ws.map(w=>`<div class="slip ${w.status==='구매함'?'done':''}">${cover(w)}<div><h4>${esc(w.title)}</h4><p>${esc(w.author||'저자 미상')} · ${esc(person(w.who).name)} 신청 · ${esc(w.date||'')}${w.reason?' · '+esc(w.reason):''}</p>
 <div class="acts">${w.status!=='구매함'?`<button class="sbtn" data-buy="${w.id}">샀어요 → 서가에 꽂기</button>`:''}<button class="sbtn" data-wdel="${w.id}">지우기</button></div></div>
 <span class="stamp ${w.status==='구매함'?'g':w.priority==='꼭'?'':'br'}">${w.status==='구매함'?'구매<br>완료':w.priority==='꼭'?'꼭<br>읽기':'접수'}</span></div>`).join('')||empty('신청서가 없어요.')}</div></div>`;
}

// ---------- 교환독서 ----------
function vExchange(){
 return `<div class="vhead"><h2><img class="vhic" src="${DECO.envelope}" alt="">교환독서</h2><p>외부 상대와 주고받는 책과 교환 일지. 실제 운영에서는 교환 코드로 들어오는 별도 페이지로 열려요.</p>${sampleNote()}</div>
 <form class="form" id="exF" style="max-width:760px;margin-bottom:22px"><h3>교 환 기 록</h3>
 <div class="row2"><label>방향<select name="dir"><option>보냄</option><option>빌려옴</option></select></label><label>상대<input name="partner" required></label></div>
 <div class="row2"><label>우리 책 (보낼 때)<select name="bookId"><option value="">— 빌려온 책이면 비워 두기</option>${S.books.map(b=>`<option value="${b.id}">${esc(b.title)}</option>`).join('')}</select></label><label>빌려온 책 제목<input name="title"></label></div>
 <div class="row2"><label>보낸/받은 날<input type="date" name="sent" value="${today()}"></label><label>반납 예정일<input type="date" name="due"></label></div>
 <button class="lbtn">교환 시작</button></form>
 <div class="ex">${S.exchanges.slice().reverse().map(x=>{const b=x.bookId&&book(x.bookId);const t=b?b.title:x.title;return `<div class="exi">${b?cover(b):cover({title:t||'?',author:''})}<div><b class="serif" style="font-size:18px">${esc(t)}</b><div style="color:var(--soft);font-size:14px">${esc(x.dir)} · ${esc(x.partner)} · ${esc(x.sent)} → ${x.back?esc(x.back)+' 반납 완료':esc(x.due||'')+' 반납 예정'}</div>
 <div class="logs">${(x.logs||[]).map(l=>`<div><b>${esc(l.who)}</b> · ${esc(l.date)} — ${esc(l.text)}</div>`).join('')}</div>
 ${x.back?'':`<form class="bar" data-log="${x.id}" style="margin:8px 0 0"><input class="search" name="t" placeholder="교환 일지 한 줄" aria-label="교환 일지"><button class="sbtn">남기기</button></form>`}</div>
 <div>${x.back?'<span class="stamp br">반납<br>완료</span>':`<button class="sbtn" data-back="${x.id}">돌려받음/돌려줌</button>`}</div></div>`}).join('')||empty('교환 기록이 없어요.')}</div>`;
}

// ---------- 설정 ----------
let PDEL='';
function vSettings(){
 const sw=(id,on,label,desc)=>`<div class="srow"><div><b>${label}</b><small>${desc}</small></div><button class="sw" id="${id}" aria-pressed="${on}">${on?'켜짐':'꺼짐'}</button></div>`;
 return `<div class="vhead"><h2>설정</h2><p>책방 살림에 필요한 것들을 한 화면에서 고쳐요.</p></div><div class="set2">
 <div class="scol">
 <section class="sc"><h3><img src="${AST.gear}" alt="">구글 시트 연결</h3><p class="sd">앱스 스크립트 웹앱 주소를 넣으면 기록이 시트에 저장되고 교보문고 검색이 켜져요. 비워 두면 이 브라우저에만 저장돼요.</p>
  <div class="row2"><input id="apiU" type="password" autocomplete="off" placeholder="https://script.google.com/macros/s/…/exec" value="${esc(S.settings.api||'')}" aria-label="앱스 스크립트 웹앱 주소"><button class="btn ghost sm" type="button" id="apiShow">보기</button></div><div class="row2" style="margin-top:6px"><input id="apiK" type="password" placeholder="연결 열쇠 (setup 실행 로그에 있어요)" value="${esc(S.settings.key||'')}" aria-label="연결 열쇠" autocomplete="off"><button class="btn" id="apiSave">저장</button></div>
  ${window.CHAEKBANG_API?'<p class="sd" style="margin:6px 0 0">✓ <b>config.js</b>에 주소가 적혀 있어서 어느 기기에서 열어도 자동으로 연결돼요. 칸은 비워 둬도 돼요.</p>':''}${api()?'<button class="btn ghost sm" id="apiLink" style="margin-top:8px">휴대폰·다른 컴퓨터용 연결 링크 복사 (열쇠 포함)</button>':''}${api()&&!S.settings.key?'<p class="sd" style="margin:6px 0 0;color:var(--red)">연결 열쇠가 없어요. 앱스 스크립트에서 setup을 한 번 실행하고, 실행 로그의 열쇠를 위 칸에 넣어 주세요.</p>':''}<p class="stat"><span class="dot${api()?' on':''}"></span>${api()?'시트와 연결돼 있어요':'이 브라우저에만 저장 중'}${S.queue.length?` · <b style="color:var(--red)">보내지 못한 기록 ${S.queue.length}건</b>`:''}</p><span id="qb2" hidden></span></section>
 <section class="sc"><h3><img src="${AST.mark}" alt="">화면</h3>
  ${sw('bigT',S.settings.big!==false,'크게 보기','화면 전체 글씨와 버튼을 키워요')}
  ${sw('popT',S.settings.popup!==false,'보푸 문장 팝업','처음 들어올 때 한 번 문장을 꺼내 보여 줘요')}${sw('picFaceT',S.settings.picFace===true,'그림책은 표지가 보이게','그림책을 책등 대신 표지가 보이게 세워 둬요')}<div class="srow"><div><b>서가 책 크기</b><small>책등 글씨가 작으면 키워 보세요</small></div><div style="display:flex;align-items:center;gap:8px"><input type="range" id="spzR" min="0.7" max="1.8" step="0.05" value="${SPZ()}" aria-label="서가 책 크기" style="width:150px"><b id="spzV" style="min-width:46px">${Math.round(SPZ()*100)}%</b></div></div><div class="srow" style="display:block"><b>책장 모양</b><small style="display:block;color:var(--soft)">서가 책장의 나무와 색을 골라요</small><div class="shthm">${[['walnut','원목 책장'],['picture','보푸 그림책'],['library','도서관 서가'],['attic','하얀 다락방']].map(([k,n])=>`<button class="t-${k}" data-shthm="${k}" aria-pressed="${(S.settings.shelf||'walnut')===k}"><i></i>${n}</button>`).join('')}</div></div></section>
 <section class="sc"><h3><img src="${AST.stamp}" alt="">책방지기</h3><p class="sd">이름 칸을 눌러 고치고, ×로 지울 수 있어요. 얼굴을 누르면 보푸 표정이, 색을 누르면 책등 띠 색이 바뀌어요.</p><div class="ppl" id="ppl">${S.people.map(p=>{const n=S.books.filter(b=>b.owner===p.id).length;return `<div class="prow"><button class="avb" data-face="${p.id}" title="눌러서 보푸 표정 바꾸기">${av(p)}</button><input value="${esc(p.name)}" data-pn="${p.id}" aria-label="이름"><input type="color" value="${esc(p.color)}" data-pc="${p.id}" aria-label="${esc(p.name)} 색"><small>${n}권</small>${S.people.length>1?`<button class="gx" data-pdel="${p.id}" aria-label="${esc(p.name)} 지우기">×</button>`:''}</div>${PDEL===p.id?`<div class="pconf" role="alert"><b>‘${esc(p.name)}’을(를) 지울까요?</b>${n?`<label>${esc(p.name)}의 책 ${n}권은 <select id="pTo">${S.people.filter(x=>x.id!==p.id).map(x=>`<option value="${x.id}">${esc(x.name)}</option>`).join('')}</select> 에게 넘겨요</label>`:''}<div><button class="btn sm danger" data-pdelok="${p.id}">지우기</button><button class="btn ghost sm" data-pdelno>그만두기</button></div></div>`:''}`}).join('')}</div><button class="btn ghost sm" id="addP">+ 책방지기 더하기</button></section>
 <details class="sc"><summary><h3><img src="${AST.book}" alt="">백업과 되살리기</h3><span class="chev"></span></summary>
  <div class="acts"><button class="btn ghost sm" id="copyJ">전체 기록 복사</button><button class="btn ghost sm" id="clearS">예시 데이터 지우기</button></div>
  <textarea id="impT" rows="3" placeholder="복사해 둔 기록을 붙여 넣고 되살리기를 누르세요"></textarea><div class="acts"><button class="btn ghost sm" id="impB">되살리기</button></div></details>
 </div>
 <section class="sc"><h3><img src="${AST.shelf}" alt="">책 정리 도우미</h3><p class="sd">서가는 태그와 구역(일반 책·그림책·만화)으로 정리돼요. 한꺼번에 바로잡을 때 쓰세요.</p>
  <div class="regen"><p>자동으로 분류된 책을 태그·분야·제목을 보고 <b>다시 분류</b>해요. 직접 고치거나 끌어서 옮긴 책은 그대로 둬요.</p><button class="btn ghost sm" id="reAuto">보푸에게 다시 분류 맡기기</button></div>
  <div class="regen"><p>태그가 없는 책에 제목을 보고 <b>주제 태그</b>(교육 › 독서, 교육 › 사회정서학습, AI …)를 붙여요. 같은 주제끼리 서가에 나란히 꽂혀요.</p><button class="btn ghost sm" id="reTopic">주제 태그 자동으로 붙이기</button></div>
  <div class="regen"><p>들여온 책의 <b>쪽수·표지</b>를 다시 가져와 바로잡아요. 쪽수는 알라딘 것을 먼저 써요. 책이 많으면 몇 분 걸려요.</p><button class="btn ghost sm" id="rePages"${api()?'':' disabled title="시트 연결이 필요해요"'}>쪽수 다시 가져오기</button></div>
  <div class="regen"><p>알라딘에서 <b>진짜 책등 사진</b>을 찾아 서가에 꽂아요(만화 제외). 책등 사진이 없는 책은 지금 모습 그대로예요.</p><button class="btn ghost sm" id="reSpine"${api()?'':' disabled title="시트 연결이 필요해요"'}>책등 가져오기</button></div></section>
 </div>`;
}


// ---------- 교환독서 ----------
const EX={who:'',tab:'quote',f:'all',only:false};
const ym=v=>v?String(v).replace('-','.'):'—';
const exColor=(x,n)=>n===x.owner?'#E58FAE':'#E7C64A';
function exBook(x){const b=x.bookId&&book(x.bookId);return b?{title:b.title,author:b.author,publisher:b.publisher,cover:b.cover,color:b.color,isbn:b.isbn,year:x.year||''}:{title:x.title||'제목 없음',author:x.author,publisher:x.publisher,cover:x.cover,isbn:x.isbn,year:x.year}}
const kyoboLink=b=>`https://search.kyobobook.co.kr/search?keyword=${encodeURIComponent(b.isbn||b.title||'')}`;
const xtiles=x=>`<div class="xtiles"><div><small>책 주인</small><b>${esc(x.owner||'—')}</b></div><div><small>교환 상대</small><b>${esc(x.partner||'—')}</b></div><div><small>교환 시기</small><b>${esc(ym(x.period))}</b></div></div>`;
function vExchange(){
 return `<div class="vhead"><h2>교환독서</h2><p>한 권을 함께 읽으며 책갈피·사진·글을 파일 하나에 모아요.</p>${sampleNote()}<span class="grow"></span><button class="btn" id="exNew">+ 교환 책 추가</button></div>
 <div class="exgrid">${S.exchanges.map(x=>{const b=exBook(x);const L=S.exlogs.filter(l=>l.exId===x.id);const c=t=>L.filter(l=>l.type===t).length;
  return `<article class="envc"><a class="fcard" style="--fc:${['#F2B8C6','#F5D36B','#D8CDA6','#B5D47E','#8CC9E6'][S.exchanges.indexOf(x)%5]}" data-tab="교환 · ${esc(ym(x.period))}" href="#ex-${x.id}" aria-label="${esc(b.title)} 교환 파일 열기">
   <span class="fpaper" aria-hidden="true"></span><img class="fghost" src="${DECO.pop[hashN(x.id)%DECO.pop.length]}" alt="" aria-hidden="true">
   <span class="fcov">${cover(b)}</span>
   <span class="fbody"><span class="flab"><b>${esc(b.title)}</b><small>${esc(b.author||'')}</small></span>
    <span class="flab sm"><span><i>From</i>${esc(x.owner||'—')}</span><span><i>To</i>${esc(x.partner||'—')}</span></span>
    <span class="fcnt">책갈피 ${c('quote')} · 사진 ${c('photo')} · 편지 ${c('text')}</span></span>
   <span class="fidx" aria-hidden="true">${esc(b.title)}</span></a>
   <div class="envact">${x.bookId?`<button class="linkb" data-open="${x.bookId}">${isGuest(book(x.bookId)||{})?GUEST:'서가'}에 있어요</button>`:`<button class="linkb" data-exshelf="${x.id}">${GUEST}에 꽂기</button>`}<a class="envopen" href="#ex-${x.id}">파일 열기</a></div></article>`}).join('')||empty('아직 교환 책이 없어요. 교환 책을 추가해 보세요.')}</div></div>`;
}
function vExDetail(id){
 const x=S.exchanges.find(y=>y.id===id);if(!x)return empty('교환 책을 찾지 못했어요.');const b=exBook(x);
 if(EX.who!==x.owner&&EX.who!==x.partner)EX.who=x.owner;
 const logs=S.exlogs.filter(l=>l.exId===id).sort((a,c)=>String(c.ts||c.date).localeCompare(String(a.ts||a.date)));
 const cnt=t=>logs.filter(l=>l.type===t).length;
 const list=logs.filter(l=>(EX.f==='all'||l.type===EX.f)&&(!EX.only||l.who===EX.who));
 const form=EX.tab==='quote'?`<textarea name="text" rows="3" placeholder="마음에 남은 문장을 옮겨 적어 주세요 (Ctrl+Enter 저장)" required aria-label="문장"></textarea><div class="xrow"><input name="page" placeholder="쪽" inputmode="numeric" aria-label="쪽" style="width:110px;flex:none"><input name="thought" placeholder="이 문장에 대한 내 생각 (선택)" aria-label="내 생각"></div><div class="xact"><button class="btn">책갈피 꽂기</button></div>`
  :EX.tab==='photo'?`<label class="xfile">책 사진 고르기<input type="file" name="file" accept="image/*" required></label><input name="text" placeholder="사진에 남길 한마디 (선택)" aria-label="한마디"><div class="xact"><button class="btn">사진 붙이기</button></div>`
  :`<input name="title" placeholder="글 제목 (선택)" aria-label="글 제목"><textarea name="text" rows="6" placeholder="이 책을 읽고 떠오른 이야기를 써 주세요 (Ctrl+Enter 저장)" required aria-label="글"></textarea><div class="xact"><button class="btn">편지 넣기</button></div>`;
 const item=l=>`<article class="xlog t-${l.type}"><header><span class="dot" style="background:${exColor(x,l.who)}"></span><b>${esc(l.who)}</b><span class="xty">${{quote:'책갈피',photo:'사진',text:'편지'}[l.type]}</span><time>${esc(l.date)}</time><button class="linkb" data-xdel="${l.id}" aria-label="기록 지우기" style="text-decoration:none">×</button></header>
  ${l.type==='quote'?`<blockquote>${esc(l.text)}</blockquote>${l.page?`<small class="xpg">${esc(l.page)}쪽</small>`:''}${l.thought?`<p class="xth">${esc(l.thought)}</p>`:''}`:l.type==='photo'?`<img src="${esc(l.photo)}" alt="${esc(l.text||'책 사진')}">${l.text?`<p>${esc(l.text)}</p>`:''}`:`${l.title?`<h4>${esc(l.title)}</h4>`:''}<p class="xtext">${esc(l.text)}</p>`}</article>`;
 return `<a class="back" href="#exchange">← 교환독서 목록</a>
 <div class="xd" style="--fc:${['#F2B8C6','#F5D36B','#D8CDA6','#B5D47E','#8CC9E6'][Math.max(0,S.exchanges.indexOf(x))%5]}"><aside class="xl"><div class="envbig fold" data-tab="교환 · ${esc(ym(x.period))}"><span class="fpaper" aria-hidden="true"></span><span class="fcov big">${cover(b)}</span>
  <div class="flab"><h2 class="xdt">${esc(b.title)}</h2><p class="xau">${esc(b.author||'')}${b.publisher?' · '+esc(b.publisher):''}${b.year?' · '+esc(b.year):''}</p></div>
  <div class="flab sm"><span><i>From</i>${esc(x.owner||'—')}</span><span><i>To</i>${esc(x.partner||'—')}</span></div>
  <button class="linkb" id="exEdit" data-ex="${x.id}">파일 정보 고치기</button></div>
  <div class="xcnt"><div><b>${cnt('quote')}</b><small>책갈피</small></div><div><b>${cnt('photo')}</b><small>사진</small></div><div><b>${cnt('text')}</b><small>편지</small></div></div>
  ${x.bookId?`<button class="xgo" data-open="${x.bookId}">대출카드 열기</button>`:`<button class="xgo" data-exshelf="${x.id}">${GUEST}에 꽂기 <small>(빌려 읽은 책으로)</small></button>`}</aside>
 <section class="xr"><div class="bar"><span class="blab">기록하는 사람</span>${[x.owner,x.partner].filter(Boolean).map(n=>`<button class="chip" data-exwho="${esc(n)}" aria-pressed="${EX.who===n}"><span class="dot" style="background:${exColor(x,n)}"></span>${esc(n)}</button>`).join('')}</div>
  <div class="xpanel"><div class="xtabs" role="tablist">${[['quote','책갈피 · 문장',DECO.bookmark],['photo','사진',DECO.polaroid],['text','편지 · 글',DECO.envelope]].map(([k,l,ic])=>`<button type="button" role="tab" data-extab="${k}" aria-selected="${EX.tab===k}"><img class="tbic" src="${ic}" alt="">${l}</button>`).join('')}</div>
  <form id="exF" class="xform" data-ex="${x.id}">${form}</form></div>
  <div class="bar" style="margin-top:18px">${[['all','전체',logs.length],['quote','책갈피',cnt('quote')],['photo','사진',cnt('photo')],['text','편지',cnt('text')]].map(([k,l,n])=>`<button class="chip" data-exf="${k}" aria-pressed="${EX.f===k}">${l} ${n}</button>`).join('')}<span class="grow"></span><label class="xonly"><input type="checkbox" id="exOnly"${EX.only?' checked':''}> ${esc(EX.who)} 기록만</label></div>
  <div class="xlogs">${list.map(item).join('')||`<div class="empty"><img src="${BOFU.sleep}" alt=""><span>파일이 아직 비어 있어요.<br>마음에 남은 문장을 책갈피로 꽂거나, 사진을 붙이거나, 편지를 써 보세요.</span></div>`}</div></section></div>`;
}
function exEditor(pre){
 const isNew=!pre||!pre.id||!S.exchanges.some(y=>y.id===pre.id);
 const x=Object.assign({id:uid('x'),bookId:'',title:'',author:'',publisher:'',year:'',cover:'',isbn:'',owner:(S.people[0]||{}).name||'',partner:'',period:today().slice(0,7),topic:''},pre||{});
 const f=(n,l,ex='')=>`<label>${l}<input name="${n}" value="${esc(x[n]||'')}" ${ex}></label>`;
 const names=[...new Set([...S.people.map(p=>p.name),...S.exchanges.flatMap(y=>[y.owner,y.partner]),x.owner,x.partner].filter(v=>v&&!/^\[.*\]$/.test(v)))];
 if(isNew&&!x.partner)x.partner=names.find(v=>v!==x.owner)||'';
 const sel=(n,l)=>`<label>${l}<select name="${n}" data-newsel="${n}">${names.map(v=>`<option${v===x[n]?' selected':''}>${esc(v)}</option>`).join('')}<option value="__new"${x[n]&&names.includes(x[n])?'':' selected'}>+ 새 이름 입력</option></select><input name="${n}_new" placeholder="새 이름" ${x[n]&&names.includes(x[n])?'hidden':''} aria-label="${l} 새 이름"></label>`;
 dlg.innerHTML=`<button class="x" id="xb" aria-label="닫기">×</button><div class="reg"><h2>${isNew?'교환 책 추가':'교환 정보 고치기'}</h2>
 ${isNew?`<div class="acts"><button class="btn" id="exKyobo" type="button"><img class="ti" src="${AST.magni}" alt="">교보문고에서 찾기</button></div>`:''}
 <form id="exE" class="fg" style="margin-top:14px"><label>우리 서가 책에서 고르기<select name="bookId"><option value="">— 서가에 없는 책</option>${S.books.map(b=>`<option value="${b.id}"${b.id===x.bookId?' selected':''}>${esc(b.title)}</option>`).join('')}</select></label>
 ${f('title','도서명')}${f('author','저자')}${f('publisher','출판사')}${f('year','출간 연도','inputmode="numeric"')}${f('cover','표지 주소')}${f('topic','분류·주제','placeholder="독서 교육"')}${sel('owner','책 주인')}${sel('partner','교환 상대')}${f('period','교환 시기','type="month"')}
 <div style="grid-column:1/-1" class="acts"><button class="btn">${isNew?'교환 시작':'고치기'}</button>${isNew?'':'<button type="button" class="btn ghost" id="exDel">교환 책 지우기</button>'}</div></form></div>`;
 ov.classList.add('on');$('#xb').onclick=close;
 const k=$('#exKyobo');if(k)k.onclick=()=>{R.res=[];R.tab='search';R.to='ex';openReg({to:'ex'})};
 const fm=$('#exE');
 fm.querySelectorAll('[data-newsel]').forEach(sl=>sl.onchange=()=>{const inp=fm.querySelector(`[name="${sl.dataset.newsel}_new"]`);inp.hidden=sl.value!=='__new';if(!inp.hidden)inp.focus()});
 fm.bookId.onchange=()=>{const b=book(fm.bookId.value);if(!b)return;fm.title.value=b.title||'';fm.author.value=b.author||'';fm.publisher.value=b.publisher||'';fm.cover.value=b.cover&&!b.cover.startsWith('data:')?b.cover:''};
 fm.onsubmit=e=>{e.preventDefault();const o={};for(const [a,v] of new FormData(e.target).entries())o[a]=String(v).trim();
  for(const n of ['owner','partner']){if(o[n]==='__new')o[n]=o[n+'_new'];delete o[n+'_new'];if(!o[n]){toast((n==='owner'?'책 주인':'교환 상대')+'을 골라 주세요');return}}if(!o.bookId&&!o.title){toast('도서명을 적거나 서가 책을 골라 주세요');return}
  const y=Object.assign({},x,o);put('exchanges',y);ov.classList.remove('on');dlg.innerHTML='';toast(isNew?'교환독서를 시작했어요':'고쳤어요');const h='#ex-'+y.id;if(location.hash===h)route();else location.hash=h};
 const dl=$('#exDel');if(dl)dl.onclick=e=>{if(e.target.dataset.sure){del('exchanges',x.id);S.exlogs.filter(l=>l.exId===x.id).forEach(l=>del('exlogs',l.id));ov.classList.remove('on');dlg.innerHTML='';location.hash='exchange';toast('교환 책을 지웠어요')}else{e.target.dataset.sure=1;e.target.textContent='정말 지울까요? 한 번 더 누르기'}};
}
document.addEventListener('keydown',e=>{if(e.key==='Enter'&&(e.ctrlKey||e.metaKey)&&e.target.closest&&e.target.closest('#exF')){e.preventDefault();e.target.closest('form').requestSubmit()}});

const viewSw=cur=>`<div class="vsw" role="tablist" aria-label="서가 보기">${[['spine','책등','shelf'],['cover','표지','shelf'],['drawer','목록함','drawer'],['ledger','원부','ledger']].map(([k,l,h])=>`<button type="button" role="tab" data-vsw="${k}" data-h="${h}" aria-selected="${cur===k}">${l}</button>`).join('')}</div>`;
const views={shelf:vShelf,board:vBoard,drawer:vDrawer,ledger:vLedger,wish:vWish,exchange:vExchange,settings:vSettings};
const SPR_TRY=new Set();let sprT=0;let UPG=false;function upgradeSpines(){if(UPG||!api())return;UPG=true;let chk=[];try{chk=JSON.parse(localStorage.getItem('chaek-alchk4')||'[]')}catch(e){}const bs=S.books.filter(b=>b.isbn&&!chk.includes(b.id)&&(/aladin\.co\.kr/.test(b.spine||'')||!b.spine||!b.size||b.pagesSrc!=='aladin'));(async()=>{let n=0;for(let i=0;i<bs.length;i+=8){n+=await fetchSpines(bs.slice(i,i+8));if(ALV<2)break;chk.push(...bs.slice(i,i+8).map(b=>b.id));try{localStorage.setItem('chaek-alchk4',JSON.stringify(chk.slice(-2000)))}catch(e){}}if(n&&(!location.hash||location.hash==='#shelf'))route()})()}
const COVR={};const COVT=new Set();
function measureCovers(){S.books.filter(b=>b.cover&&ZONE(b.genre)==='그림책'&&!COVT.has(b.id)).forEach(b=>{COVT.add(b.id);const im=new Image();im.onload=()=>{if(!im.naturalHeight)return;COVR[b.id]=im.naturalWidth/im.naturalHeight;clearTimeout(sprT);sprT=setTimeout(()=>{if(!location.hash||location.hash==='#shelf')route()},300)};im.src=b.cover})}

function measureSpines(){S.books.filter(b=>b.spine&&ZONE(b.genre)!=='만화'&&!SPR_TRY.has(b.id)).forEach(b=>{SPR_TRY.add(b.id);const im=new Image();im.onerror=()=>{const cur=S.books.find(x=>x.id===b.id);if(cur&&cur.spineAlt&&cur.spine!==cur.spineAlt){cur.spine=cur.spineAlt;cur.spineAlt='';cur.spineR='';SPR_TRY.delete(cur.id);put('books',cur);clearTimeout(sprT);sprT=setTimeout(()=>{if(!location.hash||location.hash==='#shelf')route()},400)}};im.onload=()=>{if(!im.naturalHeight)return;const cur=S.books.find(x=>x.id===b.id);if(!cur)return;const nr=+(im.naturalWidth/im.naturalHeight).toFixed(4);if(+cur.spineR>0&&Math.abs(nr-cur.spineR)/nr<.02)return;cur.spineR=nr;put('books',cur);clearTimeout(sprT);sprT=setTimeout(()=>{if(!location.hash||location.hash==='#shelf')route()},400)};im.src=b.spine})}
function route(){syncG();fixNos();const v=(location.hash||'#shelf').slice(1);const isEx=v.startsWith('ex-');const k=isEx?'exchange':(views[v]?v:'shelf');document.querySelectorAll('#tabs a, .gearb').forEach(a=>a.setAttribute('aria-current',a.getAttribute('href')==='#'+({drawer:'shelf',ledger:'shelf',board:'shelf'}[k]||k)?'page':'false'));$('#view').innerHTML=isEx?vExDetail(v.slice(3)):views[k]();{const vh=$('#view .vhead');if(vh&&!vh.querySelector('.vhpeek')){const pi={wish:3,board:9,settings:8,drawer:17,ledger:15,exchange:12}[k];if(pi!==undefined){vh.insertAdjacentHTML('beforeend',`<img class="vhpeek" src="${DECO.pop[pi]}" alt="" aria-hidden="true">`)}}}if(k==='shelf')setTimeout(()=>{measureSpines();measureCovers();upgradeSpines()},50)}
function bofuSay(){
 if(S.settings.popup===false||ov.classList.contains('on'))return;
 const el=$('#say');const qs=S.quotes.filter(q=>book(q.bookId));
 let inner;
 if(qs.length){const q=qs[Math.floor(Math.random()*qs.length)];const b=book(q.bookId);
  inner=`<div class="bub"><button class="cl" aria-label="닫기">×</button><span class="who">보푸가 책갈피에서 꺼낸 문장</span><q>${esc(q.text)}</q><span class="src">『${esc(b.title)}』${q.page?' '+esc(q.page)+'쪽':''} · ${av(person(q.person))} ${esc(person(q.person).name)} <button class="linkb" data-open="${b.id}">대출카드 열기</button></span></div>`}
 else inner=`<div class="bub"><button class="cl" aria-label="닫기">×</button><span class="who">보푸</span><q>대출카드에 인상 깊은 문장을 남기면, 제가 가끔 꺼내 읽어 드릴게요.</q></div>`;
 const pk=(()=>{let i;try{const last=+localStorage.getItem('chaek-pop');do{i=Math.floor(Math.random()*DECO.pop.length)}while(i===last&&DECO.pop.length>1);localStorage.setItem('chaek-pop',i)}catch(e){i=Math.floor(Math.random()*DECO.pop.length)}return DECO.pop[i]})();
 el.innerHTML=inner+`<img src="${pk}" alt="문장을 건네는 보푸">`;
 el.classList.add('on');el.querySelector('.cl').onclick=()=>el.classList.remove('on');
 clearTimeout(el._t);el._t=setTimeout(()=>el.classList.remove('on'),8000);
}
window.addEventListener('hashchange',()=>{route();window.scrollTo(0,0)});

// ---------- 대출카드 (1안) ----------
const ov=$('#ov'),dlg=$('#dlg');
function close(){ov.classList.remove('on');dlg.innerHTML='';dlg.style.zoom='';dlg.classList.remove('lcd');route()}
function fitCard(){if(!dlg.classList.contains('lcd'))return;dlg.style.zoom='';if(innerWidth<=760)return;const hz=document.documentElement.classList.contains('big')?1.18:1;const w=dlg.offsetWidth,h=dlg.offsetHeight;const z=Math.min(1.4,(innerHeight/hz*0.92-10)/h,(innerWidth/hz-40)/w);if(z>1.02)dlg.style.zoom=z.toFixed(3)}
addEventListener('resize',()=>fitCard());
ov.addEventListener('click',e=>{if(e.target===ov)close()});
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&ov.classList.contains('on'))close()});
let LT='rec',RFO=false,QFO=false,LCID='';
function bindTags(box,get,set){if(!box)return;
 box.querySelectorAll('[data-tt]').forEach(x=>x.onclick=()=>{const t=x.dataset.tt;const cur=get();set(cur.includes(t)?cur.filter(z=>z!==t):[...cur,t])});
 const nb=box.querySelector('[data-tnew]');if(nb)nb.onclick=()=>{const w=nb.parentNode;w.innerHTML='<input class="tnin" maxlength="20" placeholder="예: 교육/독서" aria-label="새 태그 (주제/세부주제)">';const i=w.firstChild;i.focus();let done=false;
  const fin=()=>{if(done)return;done=true;const v=i.value.split(/[,#]/).map(z=>z.trim()).filter(Boolean);if(v.length)set([...get(),...v]);else w.innerHTML='<button type="button" class="tchip add" data-tnew>+ 새 태그</button>',bindTags(box,get,set)};
  i.addEventListener('keydown',e=>{if(e.key==='Enter'&&!e.isComposing){e.preventDefault();fin()}if(e.key==='Escape'){e.stopPropagation();i.value='';fin()}});i.addEventListener('blur',()=>setTimeout(fin,0))}}
function loanCard(id,play=true,fresh=''){if(id!==LCID){LT='rec';RFO=false;QFO=false;LCID=id}
 const b=book(id);if(!b)return;const rs=readsOf(id);const cnt={};
 const rows=rs.map(r=>{cnt[r.person]=(cnt[r.person]||0)+1;const n=cnt[r.person];const p=person(r.person);
  return `<li class="rc"><span class="rd">${esc(fmtRD(r.date))}</span><span class="rp">${av(p)}${esc(p.name)}</span><span class="rs" aria-label="별점 ${+r.stars||0}점">${'★'.repeat(+r.stars||0)}<i>${'★'.repeat(5-(+r.stars||0))}</i></span><span class="rst">${n>1?`<span class="stamp g ${r.id===fresh?'new':''}">재독<br>${n-1}회</span>`:''}</span><button class="rx" data-rdel="${r.id}" aria-label="기록 지우기">×</button>${r.note?`<p class="rn">${esc(r.note)}</p>`:''}</li>`}).reverse().join('');
 const pp=perPerson(id);
 dlg.innerHTML=`<button class="x" id="xb" aria-label="닫기">×</button>
 <div class="stage ${play?'play':''}" id="stage">
  <div class="book"><div class="flip" id="flip"><div class="face front">${cover(b)}</div><div class="face back"><span>뒤표지 · ${esc(b.publisher||'')}</span></div></div></div>
  <div class="pocket"><div class="env"></div><div class="pk"><b class="lno">${esc(callno(b))}</b><span class="lbt">${esc(b.title)}</span><span class="pkst" aria-hidden="true"><img src="${DECO.st[hashN(b.id)%DECO.st.length]}" alt=""></span></div></div>
  <img class="bofu-l" src="${BOFU.cheer}" alt=""><div class="flipb"><button class="lbtn g" id="replay" style="background:var(--panel);color:var(--ink);border-color:var(--ink)">봉투에서 다시 꺼내기</button></div>
  <img class="lcpeek" src="${DECO.pop[hashN(b.id)%DECO.pop.length]}" alt="" aria-hidden="true"><div class="lcard">
   <p class="lc-t">책방살림 대출카드<span>No. ${callno(b)}</span></p>
   <div class="lc-h"><button class="zbtn" id="lcZoom" aria-label="표지 크게 보기">${cover(b)}<span class="zmag" aria-hidden="true"></span></button><div style="flex:1;min-width:0"><h3 style="font-size:22px">${esc(b.title)}${b.status&&b.status!=='소장'?`<span class="stpill">${esc(b.status)}</span>`:''}</h3>
    <dl class="meta"><dt>지은이</dt><dd>${esc(b.author||'—')}</dd><dt>출판사</dt><dd>${esc(b.publisher||'—')}</dd><dt>등록번호</dt><dd>${callno(b)}</dd><dt>장르</dt><dd>${GC[b.genre]&&ZONE(b.genre)==='일반 책'?GC[b.genre]+' ':''}${esc(b.genre)}</dd><dt>책방지기</dt><dd>${esc(person(b.owner).name)}</dd><dt>쪽수</dt><dd>${esc(b.pages||'—')}${b.series?` · ${esc(b.vol)}권`:''}${b.size?`<small style="display:block;font-size:12px;opacity:.75">${esc(String(b.size).split('*').join('×'))}mm</small>`:''}</dd>${isGuest(b)?`<dt>빌린 곳</dt><dd>${esc(b.from||'—')}</dd><dt>반납일</dt><dd>${esc(b.due||'—')}</dd>`:''}<dt class="tagdt">태그</dt><dd class="tagdd">${tagPicker(tagsOf(b),'lc')}</dd></dl></div></div>
   <div class="lctabs" role="tablist"><button role="tab" data-lt="rec" aria-selected="${LT!=='q'}"><img class="tbic" src="${DECO.st[0]}" alt="">읽은 기록 <b>${rs.length}</b></button><button role="tab" data-lt="q" aria-selected="${LT==='q'}"><img class="tbic" src="${DECO.bookmark}" alt="">인상 깊은 문장 <b>${S.quotes.filter(q=>q.bookId===id).length}</b></button></div>
   <section class="lcp" ${LT==='q'?'hidden':''}>
    <div class="persons">${Object.keys(pp).map(p=>`<span>${av(person(p))}${esc(person(p).name)} ${pp[p]}회${pp[p]>1?' · 재독':''}</span>`).join('')}</div>
    ${RFO?'':'<button class="addbig" id="rfOpen">+ 읽은 기록 남기기 (도장 찍기)</button>'}
    <form class="addr" id="rf"${RFO?"":" hidden"}><label>읽은 사람<select name="person">${S.people.map(p=>`<option value="${p.id}">${esc(p.name)}</option>`).join('')}</select></label><div class="dwrap"><div class="dhead"><span>다 읽은 날</span></div><input type="date" name="date" value="${today()}" max="${today()}" aria-label="다 읽은 날짜"><select name="year" hidden aria-label="읽은 연도">${Array.from({length:60},(_,i)=>+today().slice(0,4)-i).map(y=>`<option value="${y}">${y}년쯤</option>`).join('')}<option value="?">언제인지 모름</option></select><span class="dmode" role="group" aria-label="날짜 적는 방법"><button type="button" data-dm="day" aria-pressed="true">날짜로</button><button type="button" data-dm="year" aria-pressed="false">예전 책 · 연도만</button></span></div><label>별점<select name="stars"><option value="5">★★★★★</option><option value="4">★★★★</option><option value="3">★★★</option><option value="2">★★</option><option value="1">★</option></select></label><span></span><button class="lbtn">도장 찍기</button><label class="nt">한줄평<input name="note" placeholder="한 줄 남기기"></label></form>
    <div class="recs">${rows?`<ol class="rcl">${rows}</ol>${rs.length>3?`<button class="morer" id="moreR">지난 기록 ${rs.length-3}개 더 보기</button>`:''}`:'<p class="rempty">아직 읽은 기록이 없어요.<br><b>+ 읽은 기록 남기기</b>를 눌러 첫 도장을 찍어 보세요.</p>'}</div>
   </section>
   <section class="lcp qs" ${LT==='q'?'':'hidden'}>${S.quotes.filter(q=>q.bookId===id).map(q=>`<blockquote>${esc(q.text)}<cite>${q.page?esc(q.page)+'쪽 · ':''}${av(person(q.person))} ${esc(person(q.person).name)} · ${esc(q.date||'')} <button class="linkb" data-qdel="${q.id}" aria-label="문장 지우기" style="text-decoration:none;color:#6b5640">×</button></cite></blockquote>`).join('')||'<p class="qe">아직 남긴 문장이 없어요. 남겨 두면 보푸가 가끔 꺼내 읽어 줘요.</p>'}
    ${QFO?'':'<button class="addbig" id="qfOpen">+ 문장 남기기</button>'}
    <form class="qf" id="qf"${QFO?"":" hidden"}><textarea name="text" rows="2" placeholder="마음에 남은 문장" required aria-label="인상 깊은 문장"></textarea><div><select name="person" aria-label="남긴 사람">${S.people.map(p=>`<option value="${p.id}">${esc(p.name)}</option>`).join('')}</select><input name="page" placeholder="쪽" inputmode="numeric" aria-label="쪽"><button class="lbtn">문장 남기기</button></div></form>
   </section>
   <div class="acts"><button class="lbtn g" data-edit="${b.id}">책 정보 고치기</button><button class="lbtn g" data-del="${b.id}">책 빼기</button></div>
  </div>
 </div>`;
 ov.classList.add('on');dlg.classList.add('lcd');fitCard();
 $('#xb').onclick=close;
 $('#replay').onclick=()=>{const s=$('#stage');s.classList.remove('play');void s.offsetWidth;s.classList.add('play')};
 dlg.querySelectorAll('[data-lt]').forEach(x=>x.onclick=()=>{LT=x.dataset.lt;dlg.querySelectorAll('[data-lt]').forEach(z=>z.setAttribute('aria-selected',z===x));const ps=dlg.querySelectorAll('.lcp');ps[0].hidden=LT==='q';ps[1].hidden=LT!=='q'});
 const mr=dlg.querySelector('#moreR');if(mr)mr.onclick=()=>{dlg.querySelector('.rcl').classList.add('all');mr.remove()};
 const ro=dlg.querySelector('#rfOpen');if(ro)ro.onclick=()=>{RFO=true;ro.remove();const f=$('#rf');f.hidden=false;f.person.focus()};
 const qo=dlg.querySelector('#qfOpen');if(qo)qo.onclick=()=>{QFO=true;qo.remove();const f=$('#qf');f.hidden=false;f.text.focus()};
 dlg.querySelectorAll('[data-dm]').forEach(x=>x.onclick=()=>{const y=x.dataset.dm==='year';const f=$('#rf');f.date.hidden=y;f.year.hidden=!y;dlg.querySelectorAll('[data-dm]').forEach(z=>z.setAttribute('aria-pressed',z===x));(y?f.year:f.date).focus()});
 $('#rf').onsubmit=e=>{e.preventDefault();RFO=false;const f=new FormData(e.target);const ym=e.target.year&&!e.target.year.hidden;const r={id:uid('r'),bookId:id,person:f.get('person'),date:ym?(f.get('year')==='?'?'':f.get('year')):(f.get('date')||today()),stars:+f.get('stars'),note:f.get('note').trim()};put('reads',r);const n=S.reads.filter(x=>x.bookId===id&&x.person===r.person).length;toast(n>1?`${person(r.person).name} 재독 ${n-1}회 도장 쾅!`:'대출카드에 적었어요');loanCard(id,false,r.id)};
 $('#qf').onsubmit=e=>{e.preventDefault();QFO=false;LT='q';const f=new FormData(e.target);const t=f.get('text').trim();if(!t)return;put('quotes',{id:uid('q'),bookId:id,text:t,page:f.get('page').trim(),person:f.get('person'),date:today()});toast('문장을 책갈피처럼 꽂아 두었어요');loanCard(id,false)};
 dlg.querySelectorAll('[data-qdel]').forEach(x=>x.onclick=()=>{del('quotes',x.dataset.qdel);loanCard(id,false)});
 dlg.querySelectorAll('[data-rdel]').forEach(x=>x.onclick=()=>{del('reads',x.dataset.rdel);loanCard(id,false)});
 const lz=dlg.querySelector('#lcZoom');if(lz)lz.onclick=()=>zoomCover(b);
 const setTags=v=>{b.tags=normTags(v.join(','));if(b.autoG===true&&ZONE(b.genre)==='일반 책'){const g=autoGenre(b);if(g!==b.genre){b.genre=g;toast('태그를 보고 '+(GC[g]?GC[g]+' ':'')+g+'(으)로 옮겼어요')}}put('books',b);loanCard(id,false)};
 bindTags(dlg.querySelector('.tpick[data-scope=lc]'),()=>tagsOf(b),setTags);
 dlg.querySelector('[data-del]').onclick=e=>{if(e.target.dataset.sure){del('books',id);S.reads.filter(r=>r.bookId===id).forEach(r=>del('reads',r.id));close();toast('서가에서 뺐어요')}else{e.target.dataset.sure=1;e.target.textContent='정말 뺄까요? 한 번 더 누르기'}};
 dlg.querySelector('[data-edit]').onclick=()=>openReg({edit:b});
}

// ---------- 책 등록 (교보 검색) ----------
const DEMO=[['찌니주의보','정지아','창비',312,'9788936439743'],['아버지의 해방일지','정지아','창비',268,''],['긴긴밤','루리','문학동네',144,''],['채식주의자','한강','창비',248,''],['소년이 온다','한강','창비',216,''],['사피엔스','유발 하라리','김영사',636,''],['모순','양귀자','쓰다',304,''],['이상한 과자 가게 전천당 2','히로시마 레이코','길벗스쿨',180,'']];
let R={done:new Set(),sel:new Set(),tab:'search',type:'일반 책',sub:'__auto',owner:'',to:'shelf',res:[],busy:false};
function openReg(o={}){R.sel=new Set();dlg.style.zoom='';dlg.classList.remove('lcd');
 R.owner=R.owner||S.people[0]?.id;if(o.to)R.to=o.to;
 if(o.edit){R.tab='direct';R.editing=o.edit;R.owner=o.edit.owner;R.type=ZONE(o.edit.genre);R.sub=o.edit.genre;R.tags=tagsOf(o.edit).join(', ')}else{R.editing=null;R.sub='__auto';R.tags=''}
 if(o.prefill){R.tab='direct';R.pre=o.prefill}else R.pre=null;
 drawReg();ov.classList.add('on');
}
function drawRegKeep(){const r=document.querySelector('#dlg .res')||document.querySelector('.res');const y=r?r.scrollTop:0;drawReg();const r2=document.querySelector('#dlg .res')||document.querySelector('.res');if(r2)r2.scrollTop=y}
function drawReg(){
 const e=R.editing||R.pre||{};
 syncG();if(!ZONES.includes(R.type))R.type='일반 책';const gz=GENRES.filter(g=>ZONE(g)===R.type);const AUTO=R.sub==='__auto'&&!R.editing;const genre=AUTO?'__auto':gz.includes(R.sub)?R.sub:(gz[0]||R.type);
 dlg.innerHTML=`<button class="x" id="xb" aria-label="닫기">×</button><div class="reg"><div class="reghead"><img class="rghost" src="${DECO.magni}" alt="" aria-hidden="true"><h2 style="font-size:24px;margin:0">${R.editing?'책 정보 고치기':'책 들여오기'}</h2>
 ${R.editing?'':`<div class="tabsb"><button class="chip" data-rt="search" aria-pressed="${R.tab==='search'}">${R.zone==='그림책'?'알라딘 검색':'교보문고 검색'}</button><button class="chip" data-rt="direct" aria-pressed="${R.tab==='direct'}">직접 등록</button></div>`}</div>
 <div class="opts3">
  ${R.editing?'':`<label class="osel"><span>어디에</span><select id="oTo">${[['shelf','우리 서가'],['guest',GUEST+' (빌린 책)'],['ex','교환독서'],['wish','희망도서 (살 책)']].map(([k,l])=>`<option value="${k}"${R.to===k?' selected':''}>${l}</option>`).join('')}</select></label>`}
  ${(R.to==='shelf'||R.to==='guest')&&!R.editing?`<div class="osel ozone"><span>구역</span><div class="zseg" role="group" aria-label="구역">${[['auto','보푸가 알아서'],['일반 책','일반 책'],['그림책','그림책'],['만화','만화']].map(([k,l])=>`<button type="button" data-rz="${k}" aria-pressed="${(R.zone||'auto')===k}">${k==='그림책'?'<img src="'+DECO.pop[1]+'" alt="">':''}${l}</button>`).join('')}</div></div>`:''}<label class="osel"><span>${R.to==='wish'&&!R.editing?'신청인':R.to==='guest'?'읽는 사람':'책방지기'}</span><select id="oOw">${S.people.map(p=>`<option value="${p.id}"${R.owner===p.id?' selected':''}>${esc(p.name)}</option>`).join('')}</select></label>
  ${R.to==='shelf'||R.to==='guest'||R.editing?`<div class="osel otag"><span>태그</span>${tagPicker(tagsOf({tags:R.tags}),'reg')}</div>`:''}
  ${!R.editing?'':`<label class="osel"><span>장르</span><select id="oG">${ZONES.map(z=>`<optgroup label="${z}">${GENRES.filter(g=>ZONE(g)===z).map(g=>`<option value="${esc(g)}"${g===genre?' selected':''}>${z==='일반 책'&&GC[g]?GC[g]+' '+esc(g):esc(g)}</option>`).join('')}</optgroup>`).join('')}</select></label>`}
 </div>
 ${R.tab==='search'&&!R.editing?`<form class="bar" id="ks" style="margin-top:14px"><input class="search" name="q" placeholder="제목, 저자, ISBN" aria-label="교보문고 검색" value="${esc(R.q||'')}" autofocus><button class="btn">${R.busy?'찾는 중…':'검색'}</button></form>
  ${api()?'':'<p class="sample" style="display:inline-block">미리보기에서는 예시 목록에서만 찾아요. 설정에 앱스 스크립트 주소를 넣으면 교보문고에서 검색합니다.</p>'}
  <div class="res">${R.busy&&!R.res.length?`<div class="kload" role="status"><img src="${DECO.magni}" alt=""><b>${R.zone==='그림책'?'알라딘':'교보문고'}에서 책을 찾고 있어요</b><span>책이 많으면 10초쯤 걸려요. 조금만 기다려 주세요.</span><i class="spin" aria-hidden="true"></i></div>`:''}${R.res.length?`<p class="rcount">‘<b>${esc(R.q)}</b>’ 검색 결과 <b>${R.res.length}권</b>. ${R.to==='ex'?'교환할 책을 누르세요.':'담을 책을 <b>눌러서 여러 권</b> 고르세요. 표지를 누르면 크게 보여요.'}</p><label class="rfilt"><span>결과 안에서 다시 찾기</span><input id="rF" type="search" placeholder="제목이나 작가 이름 (예: 2권, 세르반테스)" value="${esc(R.f||'')}" autocomplete="off"><em id="rFn"></em></label>`:''}<div class="rgrid">${R.res.map((x,i)=>{const have=(R.to==='shelf'||R.to==='guest')&&(dupOf(x)||R.done.has(x.isbn||x.title));const sel=R.sel.has(i);return `<div class="rcard${have?' have':''}${sel?' on':''}" data-k="${esc((x.title+' '+(x.author||'')+' '+(x.publisher||'')).replace(/\s+/g,'').toLowerCase())}"><button type="button" class="rz" data-zoom="${i}" aria-label="${esc(x.title)} 표지 크게 보기">${cover({title:x.title,author:x.author,cover:x.cover})}<span class="zmag" aria-hidden="true"></span></button><button type="button" class="rpick" data-tog="${i}" aria-pressed="${sel}"${have?' disabled':''}><b>${esc(x.title)}${x.author?`<span class="rau"> - ${esc(x.author)}</span>`:''}</b><small>${esc(x.publisher||'')}${x.pages?' · '+esc(x.pages)+'쪽':''}</small>${AUTO&&(R.to==='shelf'||R.to==='guest')&&!have?(g=>`<i class="gpred">${ZONE(g)==='일반 책'?'일반 책':esc(g)} 서가</i>`)(zoneGenre(x)):''}<em>${have?'이미 서가에 있어요':R.to==='ex'?'이 책으로 교환하기':sel?'✓ 골랐어요':'눌러서 고르기'}</em></button></div>`}).join('')}</div>${R.more&&api()?`<button class="btn ghost morek" id="moreK"${R.busy?' disabled':''}>${R.busy?'<i class="spin sm"></i> 더 찾는 중… (10초쯤)':'검색 결과 더 보기'}</button>`:''}</div>
  ${R.res.length&&R.to!=='ex'?`<div class="selbar"><span><b id="selN">${R.sel.size}</b>권 골랐어요</span>${R.sel.size?'<button type="button" class="chip" id="selClr">고른 것 지우기</button>':''}<button type="button" class="btn" id="bulkAdd"${R.sel.size?'':' disabled'}>${R.to==='wish'?'희망도서에 담기':R.to==='guest'?GUEST+'에 꽂기':'서가에 꽂기'}</button></div>`:''}`
 :`<form id="df" class="fg" style="margin-top:14px">
  <label>도서명<input name="title" required value="${esc(e.title||'')}"></label><label>저자<input name="author" value="${esc(e.author||'')}"></label><label>출판사<input name="publisher" value="${esc(e.publisher||'')}"></label><label>쪽수<input name="pages" inputmode="numeric" value="${esc(e.pages||'')}"></label><label>크기(mm)<input name="size" placeholder="가로*세로*두께  예: 152*225*20" value="${esc(e.size||'')}"></label>
  <label>시리즈<input name="series" value="${esc(e.series||'')}"></label><label>권<input name="vol" value="${esc(e.vol||'')}"></label><label>시리즈 전체 권수<input name="seriesTotal" value="${esc(e.seriesTotal||'')}"></label>
  <label>상태<select name="status">${['소장','빌려줌','빌려온 책'].map(s=>`<option${s===(e.status||(R.to==='guest'?'빌려온 책':'소장'))?' selected':''}>${s}</option>`).join('')}</select></label><label>빌린 곳 (${GUEST})<input name="from" placeholder="○○도서관, 친구 이름" value="${esc(e.from||'')}"></label><label>반납일<input type="date" name="due" value="${esc(e.due||'')}"></label><label>책등 색<input type="color" name="color" value="${esc(e.color||colorOf({title:e.title||'새 책'}))}"></label>
  <label>표지 사진<input type="file" name="file" accept="image/*"></label><label>표지 주소(선택)<input name="cover" value="${esc(e.cover&&!e.cover.startsWith('data:')?e.cover:'')}"></label>
  <div style="grid-column:1/-1" class="acts"><button class="btn">${R.editing?'고치기':R.to==='wish'?'희망도서에 넣기':R.to==='guest'?GUEST+'에 꽂기':'서가에 꽂기'}</button></div></form>`}
 </div>`;
 $('#xb').onclick=close;
 dlg.querySelectorAll('[data-rt]').forEach(x=>x.onclick=()=>{R.tab=x.dataset.rt;drawReg()});
 dlg.querySelectorAll('[data-ty]').forEach(x=>x.onclick=()=>{R.type=x.dataset.ty;drawReg()});
 dlg.querySelectorAll('[data-ow]').forEach(x=>x.onclick=()=>{R.owner=x.dataset.ow;drawReg()});
 dlg.querySelectorAll('[data-to]').forEach(x=>x.onclick=()=>{R.to=x.dataset.to;drawReg()});
 const sub=$('#sub');if(sub)sub.onchange=()=>{R.sub=sub.value;drawReg()};
 const oTo=$('#oTo');if(oTo)oTo.onchange=()=>{R.to=oTo.value;drawRegKeep()};const oOw=$('#oOw');if(oOw)oOw.onchange=()=>{R.owner=oOw.value};dlg.querySelectorAll('[data-rz]').forEach(x=>x.onclick=()=>{const was=R.zone;R.zone=x.dataset.rz;if(R.zone!=='auto'&&R.to==='shelf'){F.zones=[R.zone];F.mode='spine'}else if(R.zone==='auto'){F.zones=[]}drawRegKeep();if(R.q&&((was==='그림책')!==(R.zone==='그림책'))){const f=$('#ks');if(f)setTimeout(()=>f.requestSubmit(),0)}});
 const regGet=()=>tagsOf({tags:R.tags});const regSet=v=>{R.tags=normTags(v.join(','));const box=dlg.querySelector('.otag');if(box){box.innerHTML='<span>태그</span>'+tagPicker(regGet(),'reg');bindTags(box.querySelector('.tpick'),regGet,regSet)}};bindTags(dlg.querySelector('.tpick[data-scope=reg]'),regGet,regSet);const oG=$('#oG');if(oG)oG.onchange=()=>{R.sub=oG.value;if(oG.value!=='__auto')R.type=ZONE(oG.value);drawRegKeep()};
 const ks=$('#ks');if(ks){const qi=ks.querySelector('input[name=q]');let pend=false;
  qi.addEventListener('keydown',e=>{if(e.key==='Enter'&&(e.isComposing||e.keyCode===229))pend=true});
  qi.addEventListener('compositionend',()=>{if(pend){pend=false;setTimeout(()=>ks.requestSubmit(),0)}});
  ks.onsubmit=async ev=>{ev.preventDefault();const q=qi.value.trim();if(!q)return;if(R.busy&&R.q===q)return;
   const my=R.seq=(R.seq||0)+1;R.busy=true;R.q=q;R.page=1;R.res=[];R.more=false;R.sel=new Set();R.f='';drawReg();
   let res=[],more=false;
   if(api()){const al=R.zone==='그림책';try{const r=await fetch(api()+'?action='+(al?'aladin':'kyobo')+'&page=1&q='+encodeURIComponent(q)+KEYQ());const d=await r.json();res=d.items||[];more=!!d.more;R.src=al?'aladin':'kyobo';if(al&&!res.length){const r2=await fetch(api()+'?action=kyobo&page=1&q='+encodeURIComponent(q)+KEYQ());const d2=await r2.json();res=d2.items||[];more=!!d2.more;R.src='kyobo';if(res.length&&my===R.seq)toast('알라딘에서 못 찾아서 교보문고 결과를 보여 줘요')}}catch(e){if(my===R.seq)toast((al?'알라딘':'교보문고')+' 검색에 실패했어요')}}
   else res=DEMO.filter(d=>(d[0]+d[1]+d[4]).includes(q)).map(d=>({title:d[0],author:d[1],publisher:d[2],pages:d[3],isbn:d[4],cover:''}));
   if(my!==R.seq)return;R.res=res;R.more=more;R.busy=false;if(!R.res.length)toast('검색 결과가 없어요. 직접 등록을 써 보세요');drawReg()}}
 const mk=$('#moreK');if(mk)mk.onclick=async()=>{if(R.busy)return;const my=R.seq=(R.seq||0)+1;const q=R.q;R.busy=true;drawRegKeep();let d=null;try{const r=await fetch(api()+'?action='+(R.src||'kyobo')+'&page='+(R.page+1)+'&q='+encodeURIComponent(q)+KEYQ());d=await r.json()}catch(e){if(my===R.seq)toast('더 불러오지 못했어요')}
  if(my!==R.seq||q!==R.q)return;if(d){const seen=new Set(R.res.map(x=>x.isbn||x.title));(d.items||[]).forEach(x=>{if(!seen.has(x.isbn||x.title))R.res.push(x)});R.page++;R.more=!!d.more&&(d.items||[]).length>0}R.busy=false;drawRegKeep()};
 const addIt=(it,quiet)=>{
  if(R.to==='wish'){put('wishes',{id:uid('w'),title:it.title,author:it.author,who:R.owner,priority:'언젠가',reason:'',status:'희망',cover:it.cover||'',isbn:it.isbn||'',date:today()});if(!quiet)toast('희망도서 신청함에 넣었어요');return true}
  if(dupOf(it)){if(!quiet)toast(`『${it.title}』은(는) 이미 서가에 있어요`);return false}
  const sv=serOf(it.title);
  put('books',{id:uid('b'),title:it.title,author:it.author||'',publisher:it.publisher||'',pages:it.pages||'',pagesSrc:it.src==='aladin'&&it.pages?'aladin':'',size:it.size||'',spine:it.spine||'',spineAlt:it.spineAlt||'',isbn:it.isbn||'',cover:it.cover||'',cat:it.cat||'',tags:normTags(R.tags)||autoTopic(it).join(','),genre:AUTO?zoneGenre({...it,tags:normTags(R.tags)}):genre,autoG:AUTO,owner:R.owner,status:R.to==='guest'?'빌려온 책':'소장',from:'',due:'',color:'',series:sv.series,vol:sv.vol,seriesTotal:'',added:today()});
  {const nb=S.books[S.books.length-1];if(nb&&nb.isbn)fetchSpines([nb]).then(n=>{if(n&&(!location.hash||location.hash==='#shelf'))route()})}
  R.done.add(it.isbn||it.title);
  if(!quiet)toast(R.to==='guest'?`『${it.title}』 ${GUEST}에 꽂았어요`:`『${it.title}』 서가에 꽂았어요`);return true};
 dlg.querySelectorAll('[data-zoom]').forEach(x=>x.onclick=()=>{const i=+x.dataset.zoom;const it=R.res[i];const have=(R.to==='shelf'||R.to==='guest')&&(dupOf(it)||R.done.has(it.isbn||it.title));
  const z=zoomCover(it,have?'<p class="zhave">이미 서가에 있어요</p>':R.to==='ex'?'<button class="btn" data-zp>이 책으로 교환하기</button>':`<button class="btn" data-zp>${R.sel.has(i)?'고르기 취소':'이 책 고르기'}</button>`);
  const zp=z.querySelector('[data-zp]');if(zp)zp.onclick=()=>{z.close();if(R.to==='ex'){exEditor({title:it.title,author:it.author||'',publisher:it.publisher||'',cover:it.cover||'',isbn:it.isbn||''});return}R.sel.has(i)?R.sel.delete(i):R.sel.add(i);drawRegKeep()}});
 dlg.querySelectorAll('[data-tog]').forEach(x=>x.onclick=()=>{const i=+x.dataset.tog;const it=R.res[i];
  if(R.to==='ex'){exEditor({title:it.title,author:it.author||'',publisher:it.publisher||'',cover:it.cover||'',isbn:it.isbn||''});return}
  R.sel.has(i)?R.sel.delete(i):R.sel.add(i);drawRegKeep()});
 const rF=$('#rF');const applyF=()=>{const v=(R.f||'').replace(/\s+/g,'').toLowerCase();let m=0;dlg.querySelectorAll('.rcard').forEach(c=>{const ok=!v||c.dataset.k.includes(v);c.hidden=!ok;if(ok)m++});const n=$('#rFn');if(n)n.textContent=v?`${m}권`:''};if(rF){rF.oninput=()=>{R.f=rF.value;applyF()};applyF()}
 const sc=$('#selClr');if(sc)sc.onclick=()=>{R.sel.clear();drawRegKeep()};
 const ba=$('#bulkAdd');if(ba)ba.onclick=()=>{const ids=[...R.sel];if(!ids.length){toast('담을 책을 골라 주세요');return}let n=0;ids.forEach(i=>{if(addIt(R.res[i],true))n++});R.sel.clear();toast(R.to==='wish'?`${n}권을 희망도서에 담았어요`:`${n}권을 ${R.to==='guest'?GUEST:'서가'}에 꽂았어요`+(n<ids.length?` (이미 있는 ${ids.length-n}권 빼고)`:''));drawRegKeep()};
 const df=$('#df');if(df)df.onsubmit=async ev=>{ev.preventDefault();const f=new FormData(df);const o=Object.fromEntries(['title','author','publisher','pages','series','vol','seriesTotal','status','color','from','due'].map(k=>[k,(f.get(k)||'').trim()]));
  let cv=(f.get('cover')||'').trim()||(R.editing?.cover||'');const file=f.get('file');if(file&&file.size)cv=await shrink(file);
  if(cv.startsWith('data:')&&api()){const up=await remote({action:'upload',name:o.title,data:cv});if(up&&up.url)cv=up.url}
  if(R.to==='ex'&&!R.editing){exEditor({title:o.title,author:o.author,publisher:o.publisher,cover:cv});return}
  if(R.to==='wish'&&!R.editing){put('wishes',{id:uid('w'),title:o.title,author:o.author,who:R.owner,priority:'언젠가',reason:'',status:'희망',cover:cv,date:today()});toast('희망도서에 넣었어요');close();return}
  if(!R.editing){const d=dupOf({title:o.title,isbn:(R.pre||{}).isbn});if(d){toast(`『${d.title}』은(는) 이미 서가에 있어요`);return}if(!o.series){const sv=serOf(o.title);o.series=sv.series;o.vol=o.vol||sv.vol}}
  const b=Object.assign(R.editing?{...R.editing}:{id:uid('b'),added:today(),isbn:(R.pre||{}).isbn||''},o,{cover:cv,tags:normTags(R.tags),genre:AUTO?zoneGenre({...o,tags:normTags(R.tags)}):genre,autoG:AUTO,owner:R.owner});if(R.editing&&String(o.pages||'')!==String(R.editing.pages||''))b.pagesSrc='manual';b.size=String(b.size||'').replace(/\s|mm/gi,'').replace(/[x×X]/g,'*');if(R.editing&&b.size!==String(R.editing.size||''))b.sizeSrc='manual';
  put('books',b);if(R.pre&&R.pre.wishId){const w=S.wishes.find(x=>x.id===R.pre.wishId);if(w){w.status='구매함';put('wishes',w)}}
  toast(R.editing?'고쳤어요':`『${b.title}』 서가에 꽂았어요`);R.editing?loanCard(b.id,false):close()};
}
function shrink(file,W=320){return new Promise(res=>{const fr=new FileReader();fr.onload=()=>{const im=new Image();im.onload=()=>{const w=Math.min(W,im.width),h=Math.round(im.height*w/im.width);const c=document.createElement('canvas');c.width=w;c.height=h;c.getContext('2d').drawImage(im,0,0,w,h);res(c.toDataURL('image/jpeg',.82))};im.onerror=()=>res('');im.src=fr.result};fr.readAsDataURL(file)})}

// ---------- events ----------
$('#addBtn').onclick=()=>{R.res=[];R.tab='search';openReg({to:'shelf'})};
(()=>{const pk=document.createElement('div');pk.id='spPeek';pk.setAttribute('aria-hidden','true');document.body.appendChild(pk);let cur=null;
 const show=sp=>{const b=book(sp.dataset.open);if(!b){return}cur=sp;pk.innerHTML=cover(b)+`<b>${esc(b.title)}</b><small>${esc(b.author||'')}</small>`;const r=sp.getBoundingClientRect();pk.style.left='0px';pk.style.top='0px';pk.classList.add('on');const pr=pk.getBoundingClientRect();const z=pr.width/(pk.offsetWidth||1)||1;const w=pr.width,h=pr.height;let x=r.left+r.width/2-w/2;x=Math.max(8,Math.min(innerWidth-w-8,x));let y=r.top-h-10;if(y<8)y=r.bottom+10;if(y+h>innerHeight-8)y=Math.max(8,innerHeight-h-8);pk.style.left=(x/z)+'px';pk.style.top=(y/z)+'px'};
 const hide=()=>{cur=null;pk.classList.remove('on')};
 document.addEventListener('mouseover',e=>{const sp=e.target.closest('.spine');if(sp){if(sp!==cur)show(sp)}else if(cur)hide()});
 document.addEventListener('focusin',e=>{const sp=e.target.closest&&e.target.closest('.spine');sp?show(sp):hide()});
 addEventListener('scroll',hide,{passive:true});addEventListener('hashchange',hide);document.addEventListener('click',hide,true)})();
(()=>{let ids=[];const zoneOf=b=>isGuest(b)?'guest':ZONE(b.genre);
 const clear=()=>document.querySelectorAll('.dropok,.dropbefore,.dropend').forEach(x=>x.classList.remove('dropok','dropbefore','dropend'));
 const dropTarget=t=>{const sd=t&&t.closest&&t.closest('.sdiv[data-ids]');if(sd)return sd;const sp=t&&t.closest&&t.closest('.spine[data-open]');if(!sp)return null;const se=sp.closest('.series');if(se){const d=se.querySelector('.sdiv[data-ids]');if(d)return d}return sp};
 const pick=t=>{const sd=t.closest&&t.closest('.sdiv[data-ids]');const sp=!sd&&t.closest&&t.closest('.spine[data-open]');if(sd)return{ids:sd.dataset.ids.split(','),el:sd.closest('.series')||sd};if(sp)return{ids:[sp.dataset.open],el:sp};return null};
 // 끌고 있는 동안 놓일 자리 표시. 놓을 수 있으면 true
 const hover=t=>{const sh=t&&t.closest&&t.closest('.shelf[data-zone]');if(!sh||!ids.length){clear();return false}const z=sh.dataset.zone;const b=book(ids[0]);if(!b)return false;
  if(zoneOf(b)===z){const tg=dropTarget(t);document.querySelectorAll('.dropok,.dropend').forEach(x=>x.classList.remove('dropok','dropend'));document.querySelectorAll('.dropbefore').forEach(x=>x!==tg&&x.classList.remove('dropbefore'));if(tg)tg.classList.add('dropbefore');else sh.classList.add('dropend');return true}
  if(!sh.classList.contains('dropok')){clear();sh.classList.add('dropok');sh.dataset.drop=`여기에 놓으면 ${z==='guest'?GUEST:z+' 서가'}로 옮겨요`}return true};
 // 놓기: 같은 서가면 순서 바꾸기(직접 배열), 다른 서가면 구역 옮기기
 const dropAt=t=>{const sh=t&&t.closest&&t.closest('.shelf[data-zone]');const mv=ids.slice();ids=[];clear();if(!sh||!mv.length)return;const z=sh.dataset.zone;const b0=book(mv[0]);if(!b0)return;
  if(zoneOf(b0)===z){const tg=dropTarget(t);const tid=tg?(tg.dataset.open||(tg.dataset.ids||'').split(',')[0]):'';if(tid&&mv.includes(tid))return;
   const dom=[...document.querySelectorAll('.shelf[data-zone] .spine[data-open]')].map(x=>x.dataset.open);const old=(F.sort==='hand'?(S.board.order||[]):[]).filter(id=>!dom.includes(id));
   let ord=dom.filter(id=>!mv.includes(id));const at=tid?ord.indexOf(tid):-1;if(at>=0)ord.splice(at,0,...mv);else{const last=[...sh.querySelectorAll('.spine[data-open]')].map(x=>x.dataset.open).filter(id=>!mv.includes(id)).pop();const li=last?ord.indexOf(last)+1:ord.length;ord.splice(li,0,...mv)}
   S.board.order=[...ord,...old.filter(id=>!ord.includes(id))];putBoard();if(F.sort!=='hand'){F.sort='hand';try{localStorage.setItem('chaek-sort','hand')}catch(_){}toast('정렬을 ‘직접 배열’로 바꾸고 옮겼어요')}route();return}
  const gz=z==='guest'?[]:GENRES.filter(g=>ZONE(g)===z);const ng=z==='일반 책'&&gz.includes('문학')?'문학':gz[0];
  let n=0,first='';mv.forEach(id=>{const b=book(id);if(!b||zoneOf(b)===z)return;if(z==='guest')b.status='빌려온 책';else{if(isGuest(b))b.status='소장';if(ZONE(b.genre)!==z&&ng){b.genre=ng;b.autoG=false}}put('books',b);n++;first=first||b.title});
  if(n){toast(`『${first}』${n>1?` 외 ${n-1}권`:''}을(를) ${z==='guest'?GUEST:z+' 서가'}로 옮겼어요`);route()}};
 const endDrag=()=>{document.querySelectorAll('.dragging').forEach(x=>x.classList.remove('dragging'));clear()};
 // 마우스
 document.addEventListener('dragstart',e=>{const p=pick(e.target);if(!p)return;ids=p.ids;e.dataTransfer.effectAllowed='move';e.dataTransfer.setData('text/plain',ids.join(','));p.el.classList.add('dragging');const pk=document.getElementById('spPeek');if(pk)pk.classList.remove('on')});
 document.addEventListener('dragend',()=>{endDrag();ids=[]});
 document.addEventListener('dragover',e=>{if(!ids.length)return;if(hover(e.target)){e.preventDefault();e.dataTransfer.dropEffect='move'}});
 document.addEventListener('dragleave',e=>{const sh=e.target.closest&&e.target.closest('.shelf');if(sh&&!sh.contains(e.relatedTarget))sh.classList.remove('dropok')});
 document.addEventListener('drop',e=>{if(!ids.length)return;const sh=e.target.closest&&e.target.closest('.shelf[data-zone]');if(!sh)return;e.preventDefault();dropAt(e.target);endDrag()});
 // 손가락: 길게 눌러서 옮기기
 let tm=0,sx=0,sy=0,lx=0,ly=0,drag=false,ghost=null,cand=null,eat=0;
 const reset=()=>{clearTimeout(tm);tm=0;cand=null;drag=false;if(ghost){ghost.remove();ghost=null}document.body.classList.remove('tdrag')};
 document.addEventListener('touchstart',e=>{if(e.touches.length!==1)return;const p=pick(e.target);if(!p||!e.target.closest('.shelf[data-zone]'))return;const t=e.touches[0];sx=lx=t.clientX;sy=ly=t.clientY;cand=p;
  tm=setTimeout(()=>{if(!cand)return;drag=true;ids=cand.ids;cand.el.classList.add('dragging');document.body.classList.add('tdrag');const pk=document.getElementById('spPeek');if(pk)pk.classList.remove('on');
   const b=book(ids[0]);ghost=document.createElement('div');ghost.className='tghost';ghost.textContent=(b?b.series&&ids.length>1?b.series+' '+ids.length+'권':b.title:'책');document.body.appendChild(ghost);ghost.style.left=Math.max(115,Math.min(innerWidth-115,lx))+'px';ghost.style.top=ly+'px';try{navigator.vibrate&&navigator.vibrate(15)}catch(_){}hover(document.elementFromPoint(lx,ly))},450)},{passive:true});
 document.addEventListener('touchmove',e=>{const t=e.touches[0];if(!t)return;lx=t.clientX;ly=t.clientY;
  if(!drag){if(cand&&Math.hypot(lx-sx,ly-sy)>10){clearTimeout(tm);cand=null}return}
  e.preventDefault();if(ghost){ghost.style.left=Math.max(115,Math.min(innerWidth-115,lx))+'px';ghost.style.top=ly+'px'}
  if(ly<60)scrollBy(0,-14);else if(ly>innerHeight-60)scrollBy(0,14);hover(document.elementFromPoint(lx,ly))},{passive:false});
 document.addEventListener('touchend',e=>{if(drag){e.preventDefault();const el=document.elementFromPoint(lx,ly);endDrag();dropAt(el);eat=Date.now()}else ids=ids;reset()},{passive:false});
 document.addEventListener('touchcancel',()=>{if(drag){endDrag();ids=[]}reset()});
 document.addEventListener('contextmenu',e=>{if((cand||drag)&&e.target.closest&&e.target.closest('.shelf'))e.preventDefault()});
 document.addEventListener('click',e=>{if(Date.now()-eat<500){e.stopPropagation();e.preventDefault()}},true);
})();
document.addEventListener('click',e=>{
 const t=e.target.closest('button,[data-open],tr');if(!t)return;const d=t.dataset;
 if(LEDIT&&t.matches&&t.matches('tr[data-open]')&&!ov.classList.contains('on')){const id=d.open;LSEL.has(id)?LSEL.delete(id):LSEL.add(id);const y=scrollY;route();scrollTo(0,y);return}
 if(d.open&&!ov.classList.contains('on')){$('#say').classList.remove('on');loanCard(d.open);return}
 if(d.open&&ov.contains(t)){loanCard(d.open);return}
 if('own' in d){F.owner=d.own;route()}
 if('tag' in d&&d.tag!==undefined&&e.target.closest('[data-tag]')){if(!d.tag)F.tags=[];else F.tags=F.tags.includes(d.tag)?F.tags.filter(t=>t!==d.tag):[...F.tags,d.tag];route();return}
 if('gen' in d){if(!d.gen)F.zones=[];else F.zones=F.zones.includes(d.gen)?F.zones.filter(z=>z!==d.gen):[...F.zones,d.gen];route()}
 if(d.mode){F.mode=d.mode;route()}
 if(d.vsw){if(d.h==='shelf'){F.mode=d.vsw;if(location.hash==='#shelf'||!location.hash)route();else location.hash='shelf'}else location.hash=d.h}
 if(d.drw){F.drawer=F.drawer===d.drw?'':d.drw;route()}
 if(d.sort){F.lg.sort=d.sort;route()}
 if(d.buy){const w=S.wishes.find(x=>x.id===d.buy);R.type='일반 책';openReg({prefill:{title:w.title,author:w.author,cover:w.cover,isbn:w.isbn,wishId:w.id}})}
 if(d.wdel){del('wishes',d.wdel);route()}
 if(d.back){const x=S.exchanges.find(y=>y.id===d.back);x.back=today();put('exchanges',x);const b=x.bookId&&book(x.bookId);if(b){b.status='소장';put('books',b)}toast('반납 처리했어요');route()}
 if(t.id==='reroll'){unreadPick=null;route()}
 if(t.id==='editTheme')themeEditor();
 if(t.id==='addPick')pickEditor();
 if(t.id==='lgRe'){F.lg.re=!F.lg.re;route()}
 if(t.id==='copyCsv'){const rows=[['등록번호','도서명','저자','출판사','쪽수','장르','책방지기','읽은 사람','재독 합계','상태']].concat(S.books.map(b=>{const pp=perPerson(b.id);return[callno(b),b.title,b.author,b.publisher,b.pages,b.genre,person(b.owner).name,Object.keys(pp).map(p=>person(p).name+pp[p]+'회').join(' '),rereadTotal(b.id),b.status]}));navigator.clipboard.writeText(rows.map(r=>r.join('\t')).join('\n')).then(()=>toast('복사했어요. 시트에 붙여 넣으세요'),()=>toast('복사가 막혔어요'))}
 if(d.exwho){EX.who=d.exwho;route()}
 if(d.extab){EX.tab=d.extab;route()}
 if(d.exf){EX.f=d.exf;route()}
 if(d.xdel){del('exlogs',d.xdel);route()}
 if(t.id==='exNew')exEditor();
 if(d.exshelf){const x=S.exchanges.find(y=>y.id===d.exshelf);if(x&&!x.bookId){const me=S.people.find(p=>p.name===x.owner)||S.people.find(p=>p.name===x.partner)||S.people[0]||{};const g=GENRES.find(n=>ZONE(n)==='일반 책')||GENRES[0];const nb={id:uid('b'),title:x.title,author:x.author||'',publisher:x.publisher||'',pages:'',isbn:x.isbn||'',cover:x.cover||'',genre:g,owner:me.id||'',location:'',status:'빌려온 책',from:x.owner===me.name?x.partner:x.owner,due:'',color:'',series:'',vol:'',seriesTotal:'',added:today()};put('books',nb);x.bookId=nb.id;put('exchanges',x);toast(`『${nb.title}』 ${GUEST}에 꽂았어요`);route()}}
 if(t.id==='exEdit'){exEditor(S.exchanges.find(y=>y.id===d.ex))}
 if(t.id==='wishSearch'){const wsel=document.querySelector('#wishF select[name=who]');if(wsel)R.owner=wsel.value;R.res=[];R.tab='search';R.to='wish';openReg({to:'wish'})}
 if(t.id==='apiLink'){const l=location.origin+location.pathname+'?api='+encodeURIComponent(api())+(S.settings.key?'&key='+encodeURIComponent(S.settings.key):'');(navigator.clipboard?navigator.clipboard.writeText(l):Promise.reject()).then(()=>toast('링크를 복사했어요. 다른 기기에서 이 링크로 한 번만 열면 돼요')).catch(()=>{const ta=$('#impT');if(ta){ta.value=l;ta.closest('details').open=true;ta.select()}toast('아래 칸의 링크를 복사해 주세요')});return}
 if(t.id==='apiSave'){S.settings.api=$('#apiU').value.trim();S.settings.key=(($('#apiK')||{}).value||'').trim();save();toast(S.settings.api?'연결했어요. 시트에서 불러오는 중':'연결을 껐어요');pull()}
 if(d.face){const p=S.people.find(x=>x.id===d.face);const cur=p.face!=null&&p.face!==''?+p.face:S.people.indexOf(p);p.face=(cur+1)%FACES.length;put('people',p);route()}
 if(t.id==='apiShow'){const sh=t.textContent==='보기';['apiU','apiK'].forEach(id=>{const x=$('#'+id);if(x)x.type=sh?'text':'password'});t.textContent=sh?'가리기':'보기';return}
 if(t.id==='picFaceT'){S.settings.picFace=S.settings.picFace!==true;save();route();return}
 if(t.id==='bigT'){S.settings.big=S.settings.big===false;document.documentElement.classList.toggle('big',S.settings.big);save();route()}
 if(t.id==='popT'){S.settings.popup=S.settings.popup===false;save();route()}
 if(t.id==='lbToggle'){LEDIT=!LEDIT;LSEL=new Set();route();return}
 if(t.id==='lbAll'){const ids=[...document.querySelectorAll('table.lg tr[data-open]')].map(r=>r.dataset.open);const all=ids.every(i=>LSEL.has(i));ids.forEach(i=>all?LSEL.delete(i):LSEL.add(i));const y=scrollY;route();scrollTo(0,y);return}
 if(t.id==='lbHgt'){const ids=[...LSEL].filter(i=>{const b=book(i);return b&&ZONE(b.genre)!=='만화'});if(!ids.length){toast('만화는 원래 모두 같은 높이예요');return}
  const ref=($('#lbHRef')||{}).value;let H=0;if(ref&&ref!=='__mm'&&book(ref)){SH.delete(ref);H=Math.round(bookWH(book(ref)).h/KMM())}else H=parseInt(($('#lbHIn')||{}).value,10);if(!(H>=100&&H<=420)){toast('높이(mm)를 100~420 사이로 적어 주세요');return}
  ids.forEach(i=>{const b=book(i);const a=String(b.size||'').split('*').map(Number);b.size=`${a[0]>0?a[0]:Math.round(H*.68)}*${H}${a[2]>0?'*'+a[2]:''}`;b.sizeSrc='manual';put('books',b)});
  toast(`${ids.length}권을 ${H}mm 높이로 맞췄어요`);const y=scrollY;route();scrollTo(0,y);return}
 if(t.id==='lbOwn'||t.id==='lbGen'||t.id==='lbTag'){const ids=[...LSEL];if(!ids.length)return;let msg='';
  if(t.id==='lbOwn'){const o=$('#lbOwnSel').value;ids.forEach(i=>{const b=book(i);if(b){b.owner=o;put('books',b)}});msg=`${ids.length}권의 책방지기를 ${person(o).name}(으)로 바꿨어요`}
  if(t.id==='lbGen'){const g=$('#lbGenSel').value;ids.forEach(i=>{const b=book(i);if(b){b.genre=g;b.autoG=false;put('books',b)}});msg=`${ids.length}권을 ${g}(으)로 옮겼어요`}
  if(t.id==='lbTag'){const v=normTags($('#lbTagIn').value);if(!v){toast('붙일 태그를 적어 주세요');return}ids.forEach(i=>{const b=book(i);if(b){b.tags=normTags(tagsOf(b).join(',')+','+v);put('books',b)}});msg=`${ids.length}권에 #${v.replace(/,/g,' #')} 태그를 붙였어요`}
  toast(msg);const y=scrollY;route();scrollTo(0,y);return}
 if(t.dataset.shthm){S.settings.shelf=t.dataset.shthm;save();document.documentElement.dataset.shelf=t.dataset.shthm;toast('책장을 바꿨어요');route();return}
 if(t.id==='rePages'){if(!api())return;const bs=S.books.filter(b=>b.isbn);if(!bs.length){toast('ISBN이 있는 책이 없어요');return}t.disabled=true;let n=0,ch=0;
  (async()=>{for(const b of bs){n++;t.textContent=`가져오는 중… ${n}/${bs.length}`;try{const r=await fetch(api()+'?action=kyobo&page=1&q='+encodeURIComponent(b.isbn)+KEYQ());const d=await r.json();const it=(d.items||[]).find(x=>x.isbn===b.isbn);if(it){let c=false;if(it.pages&&b.pagesSrc!=='manual'&&(b.pagesSrc!=='aladin'||String(b.pages)==='120')&&String(it.pages)!==String(b.pages)){b.pages=it.pages;b.pagesSrc='';c=true}if(it.size&&!b.size){b.size=it.size;c=true}if(it.cover&&!b.cover){b.cover=it.cover;c=true}if(c){ch++;put('books',b)}}}catch(e){}}
  t.textContent='알라딘 쪽수 확인 중…';for(let i=0;i<bs.length;i+=8)ch+=await fetchSpines(bs.slice(i,i+8));t.disabled=false;t.textContent='쪽수 다시 가져오기';toast(`${bs.length}권을 확인해서 ${ch}권을 고쳤어요`);route()})();return}
 if(d.fold!==undefined){const z=d.fold;FOLD.has(z)?FOLD.delete(z):FOLD.add(z);try{localStorage.setItem('chaek-fold',JSON.stringify([...FOLD]))}catch(e){}const c=t.closest('.case');if(c){const f=FOLD.has(z);c.classList.toggle('folded',f);t.setAttribute('aria-expanded',!f);t.textContent=f?'펼치기 ▾':'접기 ▴'}return}
 if(t.id==='reSpine'){if(!api())return;const bs=S.books.filter(b=>b.isbn&&ZONE(b.genre)!=='만화');if(!bs.length){toast('ISBN이 있는 책이 없어요');return}t.disabled=true;
  (async()=>{let ch=0;for(let i=0;i<bs.length;i+=8){const part=bs.slice(i,i+8);t.textContent=`찾는 중… ${Math.min(i+8,bs.length)}/${bs.length}`;ch+=await fetchSpines(part)}
  t.disabled=false;t.textContent='책등 가져오기';toast(ch?`${bs.length}권 중 ${ch}권의 책등을 찾았어요`:'알라딘에 책등 사진이 있는 책이 없었어요');route()})();return}
 if(t.id==='reTopic'){let n=0;S.books.forEach(b=>{if(tagsOf(b).length)return;const tp=autoTopic(b);if(tp.length){b.tags=tp.join(',');n++;put('books',b)}});toast(n?`${n}권에 주제 태그를 붙였어요`:'붙일 책이 없어요');route();return}
 if(t.id==='reAuto'){let n=0;S.books.forEach(b=>{if(b.autoG===false||ZONE(b.genre)!=='일반 책')return;const g=autoGenre(b);if(ZONE(g)!=='일반 책'&&!b.cat)return;if(g&&g!==b.genre){b.genre=g;n++;put('books',b)}});toast(n?`${n}권을 다시 분류했어요`:'바꿀 책이 없어요');route();return}
 if(t.id==='gAdd'){const n=($('#gNew').value||'').trim();if(!n)return;if(GENRES.includes(n)){toast('이미 있는 장르예요');return}S.board.genres=[...GL(),{name:n,zone:$('#gZone').value,pre:n[0]}];putBoard();syncG();toast(`'${n}' 장르를 더했어요`);route()}
 if(d.gdel){const g=GL()[+d.gdel];if(S.books.some(b=>b.genre===g.name)){toast('이 장르의 책이 있어서 뺄 수 없어요');return}S.board.genres=GL().filter((_,i)=>i!==+d.gdel);putBoard();syncG();route()}
 if(t.dataset.pdel){PDEL=t.dataset.pdel;route();return}
 if('pdelno' in t.dataset){PDEL='';route();return}
 if(t.dataset.pdelok){const id=t.dataset.pdelok;const to=($('#pTo')||{}).value||(S.people.find(x=>x.id!==id)||{}).id;const nm=person(id).name;S.books.filter(b=>b.owner===id).forEach(b=>{b.owner=to;put('books',b)});del('people',id);PDEL='';if(F.owner===id)F.owner='';toast(`‘${nm}’을(를) 지웠어요`);route();return}
 if(t.id==='addP'){put('people',{id:uid('p'),name:'새 책방지기',color:PAL[S.people.length%PAL.length],face:S.people.length%FACES.length});route()}
 if(t.id==='copyJ'){navigator.clipboard.writeText(JSON.stringify(S)).then(()=>toast('전체 기록을 복사했어요'),()=>toast('복사가 막혔어요'))}
 if(t.id==='clearS'){if(t.dataset.sure){S=Object.assign(seed(),{books:[],reads:[],wishes:[],exchanges:[],board:{theme:'이달의 전시대',themeBooks:[],picks:[]},sample:false,settings:S.settings});save();toast('예시 데이터를 지웠어요');route()}else{t.dataset.sure=1;t.textContent='정말 지울까요? 한 번 더 누르기'}}
 if(t.id==='impB'){try{const v=JSON.parse($('#impT').value);if(v.books){S=v;save();toast('되살렸어요');route()}}catch(err){toast('붙여 넣은 내용을 읽지 못했어요')}}
});
const qInput=t=>{if(t.id==='q'){F.q=t.value;const pos=t.selectionStart;route();const n=$('#q');n.focus();n.setSelectionRange(pos,pos)}
 if(t.id==='lgQ'){F.lg.q=t.value;const pos=t.selectionStart;route();const n=$('#lgQ');n.focus();n.setSelectionRange(pos,pos)}};
// 한글 입력 중(조합 중)에는 화면을 다시 그리지 않아요 → 글자가 'ㅁㅗㄷㅜ'처럼 풀리지 않게
document.addEventListener('compositionend',e=>{const t=e.target;if(t.id==='q'||t.id==='lgQ')qInput(t)});
document.addEventListener('input',e=>{const t=e.target;
 if(t.id==='spzR'){const v=$('#spzV');if(v)v.textContent=Math.round(+t.value*100)+'%';return}
 if((t.id==='q'||t.id==='lgQ')&&(e.isComposing||e.inputType==='insertCompositionText'))return;
 if(t.id==='sortSel'){F.sort=t.value;try{localStorage.setItem('chaek-sort',t.value)}catch(e){}route();return}
 if(t.id==='q'){F.q=t.value;const pos=t.selectionStart;route();const n=$('#q');n.focus();n.setSelectionRange(pos,pos)}
 if(t.id==='lgQ'){F.lg.q=t.value;const pos=t.selectionStart;route();const n=$('#lgQ');n.focus();n.setSelectionRange(pos,pos)}
});
document.addEventListener('change',e=>{const t=e.target;
 if(t.id==='spzR'){S.settings.spz=+t.value;save();toast(`서가 책 크기 ${Math.round(+t.value*100)}%`);return}
 if(t.dataset.gn||t.dataset.gz||t.dataset.gp||t.dataset.gc){const i=+(t.dataset.gn||t.dataset.gz||t.dataset.gp||t.dataset.gc);const arr=GL().map(g=>({...g}));const g=arr[i];if(t.dataset.gn!=null&&t.dataset.gn!==undefined&&'gn' in t.dataset){const nn=t.value.trim();if(nn&&nn!==g.name){S.books.filter(b=>b.genre===g.name).forEach(b=>{b.genre=nn;put('books',b)});g.name=nn}}if('gz' in t.dataset)g.zone=t.value;if('gc' in t.dataset)g.code=t.value.trim();if('gp' in t.dataset)g.pre=t.value.trim()||g.name[0];S.board.genres=arr;putBoard();syncG();route()}
 if(t.id==='exOnly'){EX.only=t.checked;route()}
 if(t.id==='lgG'){F.lg.genre=t.value;route()}if(t.id==='lgO'){F.lg.owner=t.value;route()}if(t.id==='lgR'){F.lg.reader=t.value;route()}
 if(t.dataset.pc){const p=S.people.find(x=>x.id===t.dataset.pc);p.color=t.value;put('people',p)}
 if(t.dataset.pn){const p=S.people.find(x=>x.id===t.dataset.pn);p.name=t.value.trim()||p.name;put('people',p)}
});
document.addEventListener('submit',e=>{const f=e.target;
 if(f.id==='exF'){e.preventDefault();(async()=>{const d=new FormData(f);const exId=f.dataset.ex;let photo='';
  if(EX.tab==='photo'){const file=d.get('file');if(!file||!file.size)return;photo=await shrink(file,900);if(api()){const up=await remote({action:'upload',name:'교환독서',data:photo});if(up&&up.url)photo=up.url;else{toast('사진을 드라이브에 올리지 못했어요');return}}}
  const l={id:uid('l'),exId,type:EX.tab,who:EX.who,text:String(d.get('text')||'').trim(),page:String(d.get('page')||'').trim(),thought:String(d.get('thought')||'').trim(),title:String(d.get('title')||'').trim(),photo,date:today(),ts:String(Date.now())};
  if(EX.tab!=='photo'&&!l.text)return;put('exlogs',l);toast({quote:'책갈피를 꽂았어요',photo:'사진을 붙였어요',text:'편지를 넣었어요'}[EX.tab]);route()})();return}
 if(f.id==='wishF'){e.preventDefault();const d=new FormData(f);put('wishes',{id:uid('w'),title:d.get('title').trim(),author:d.get('author').trim(),who:d.get('who'),priority:d.get('priority'),reason:d.get('reason').trim(),status:'희망',cover:'',date:today()});toast('신청서를 넣었어요');route()}
 if(f.id==='exF'){e.preventDefault();const d=new FormData(f);const x={id:uid('x'),dir:d.get('dir'),partner:d.get('partner').trim(),bookId:d.get('bookId'),title:d.get('title').trim(),sent:d.get('sent'),due:d.get('due'),back:'',logs:[]};if(!x.bookId&&!x.title){toast('책을 고르거나 제목을 적어 주세요');return}put('exchanges',x);const b=x.bookId&&book(x.bookId);if(b){b.status='교환중';put('books',b)}toast('교환을 시작했어요');route()}
 if(f.dataset.log){e.preventDefault();const x=S.exchanges.find(y=>y.id===f.dataset.log);const v=new FormData(f).get('t').trim();if(!v)return;x.logs=x.logs||[];x.logs.push({who:S.people[0]?.name||'나',date:today(),text:v});put('exchanges',x);route()}
});
function themeEditor(){
 dlg.innerHTML=`<button class="x" id="xb" aria-label="닫기">×</button><h2 style="font-size:24px">이달의 전시대</h2><form id="tf" class="form" style="margin-top:14px"><label>주제<input name="theme" value="${esc(S.board.theme)}"></label><p style="margin:0;font-size:14px">전시할 책 고르기</p><div style="display:grid;grid-template-columns:repeat(auto-fill,minmax(200px,1fr));gap:6px;max-height:40vh;overflow:auto">${S.books.map(b=>`<label style="flex-direction:row;display:flex;gap:8px;align-items:center;font-family:'Gowun Batang',serif;font-size:15px;color:var(--cink)"><input type="checkbox" name="b" value="${b.id}" style="min-height:auto"${S.board.themeBooks.includes(b.id)?' checked':''}> ${esc(b.title)}</label>`).join('')}</div><button class="lbtn">전시하기</button></form>`;
 ov.classList.add('on');$('#xb').onclick=close;
 $('#tf').onsubmit=e=>{e.preventDefault();const f=new FormData(e.target);S.board.theme=f.get('theme').trim()||'이달의 전시대';S.board.themeBooks=f.getAll('b');putBoard();close()};
}
function pickEditor(){
 dlg.innerHTML=`<button class="x" id="xb" aria-label="닫기">×</button><h2 style="font-size:24px">사서의 추천</h2><form id="pf" class="form" style="margin-top:14px"><label>책<select name="b">${S.books.map(b=>`<option value="${b.id}">${esc(b.title)}</option>`).join('')}</select></label><label>추천 한 줄<input name="t" required></label><button class="lbtn">붙이기</button>${S.board.picks.length?`<button type="button" class="lbtn g" id="clrP">추천 모두 떼기</button>`:''}</form>`;
 ov.classList.add('on');$('#xb').onclick=close;
 $('#pf').onsubmit=e=>{e.preventDefault();const f=new FormData(e.target);S.board.picks.unshift({bookId:f.get('b'),text:f.get('t').trim()});S.board.picks=S.board.picks.slice(0,3);putBoard();close()};
 const c=$('#clrP');if(c)c.onclick=()=>{S.board.picks=[];putBoard();close()};
}
document.getElementById('signImg').src=AST.sign;document.querySelectorAll('img[data-ic]').forEach(i=>i.src=AST[i.dataset.ic]);
['signBofu','footBofu','toastBofu'].forEach((id,i)=>{const e=document.getElementById(id);if(e)e.src=BOFU[['cheer','sleep','cheer'][i]]});
route();flushQ().then(pull);qBadge();setTimeout(bofuSay,900);
}
