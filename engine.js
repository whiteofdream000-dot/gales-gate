/* 게일의 오디세이 — 엔진. 막별 내용은 act1.js, act2.js ...에서 GALE_ACTS에 등록한다.
   이벤트 = 여러 페이지(노드)로 된 장면. 선택지의 go가 다음 노드를 가리키면 장면이 이어지고, 없으면 장면이 끝난다. */
{
const TAROT = [
  {n:'0',nm:'바보',img:'the_fool',ef:'행운 · 금화 +80',fn:()=>{gain('행운');gold(80)},story:`바보. 절벽 끝에서 한 발을 내딛는 여행자의 카드예요.\n\n어린 당신은 겁이 없었어요. 열두 살에 블랙스태프의 금지된 서고에 몰래 들어갔다가, 하필 그날 서고 관리인이 낮잠을 잤죠. 그 뒤로도 당신은 늘 그랬어요. 아슬아슬하게, 그런데 어쩐지 매번 살아남았죠.`},
  {n:'I',nm:'마법사',img:'the_magician',ef:'마법적 재능',fn:()=>gain('마법적 재능'),story:`마법사. 하늘과 땅 사이에서 위브를 손에 쥔 자의 카드예요.\n\n열 살 때였죠. 당신은 처음으로 위브를 ‘만졌어요’. 책에서 배운 게 아니었어요. 그냥, 손을 뻗었더니 거기 있었죠. 워터딥의 대마법사들이 당신을 신동이라 불렀어요. 그 말이 틀리지 않았고요.`},
  {n:'II',nm:'여사제',img:'the_high_priestess',ef:'강력한 직감',fn:()=>gain('강력한 직감'),story:`여사제. 장막 너머를 보는 자의 카드예요.\n\n당신은 늘 남들보다 먼저 알아챘어요. 시험장의 함정, 친구의 거짓말, 스승의 실망. 설명할 수는 없지만 틀린 적은 거의 없었죠. 딱 한 번만 빼고요. 그 한 번이 지금 당신 가슴에 박혀 있지만요.`},
  {n:'III',nm:'여황제',img:'the_empress',ef:'약초학 · 버섯 2',fn:()=>{gain('약초학');gain('버섯',2)},story:`여황제. 꽃과 열매 사이에 앉은 여인의 카드예요.

탑 정원의 약초밭을 기억해요? 오브가 잠잠한 날이면 당신은 흙을 만졌어요. 어떤 잎이 열을 내리고 어떤 뿌리가 독인지, 책이 아니라 손으로 배웠죠. 그 손은 아직 기억하고 있어요.`},
  {n:'IV',nm:'황제',img:'the_emperor',ef:'야망 · 금화 +40',fn:()=>{gain('야망');gold(40)},story:`황제. 돌 왕좌에 앉은 자의 카드예요.

블랙스태프 탑의 높은 창문에서 워터딥을 내려다보던 소년을 기억해요. 저 도시가 언젠가 당신 이름을 알게 될 거라고 믿었죠. 그 믿음은 꺾였지만, 뿌리까지 뽑히지는 않았어요.`},
  {n:'V',nm:'교황',img:'the_hierophant',ef:'미스트라의 메아리',fn:()=>gain('미스트라의 메아리'),story:`교황. 신과 사람 사이에 선 자의 카드예요.

여신은 등을 돌렸어요. 그런데도 당신은 매일 밤 일곱 개의 별을 향해 짧은 기도를 했죠. 아무 대답이 없어도요. 그 기도가 완전히 헛되지는 않았던 모양이에요. 오브의 허기가 조금 느려졌으니까.`},
  {n:'VI',nm:'연인',img:'the_lovers',ef:'낭만주의자',fn:()=>gain('낭만주의자'),story:`연인. 서로를 향해 손을 뻗는 두 사람의 카드예요.\n\n당신은 여신을 사랑했어요. 시를 썼고, 별을 엮어 꽃을 만들었고, 밤새 위브의 노래를 함께 들었죠. 어리석을 만큼 진심이었어요. 그 진심은 아직 당신 안 어딘가에 남아 있고요.`},
  {n:'VII',nm:'전차',img:'the_chariot',ef:'강인함',fn:()=>gain('강인함'),story:`전차. 두 마리 짐승을 한 손에 쥐고 달리는 자의 카드예요.

오브가 처음 폭주하려던 날, 당신은 무릎을 꿇지 않았어요. 이를 악물고, 위브를 붙들고, 끝까지 버텼죠. 그런 사람은 한 번쯤 쓰러지기 직전에도 다시 일어서요.`},
  {n:'VIII',nm:'힘',img:'strength',ef:'동물 교감 · 산딸기 2',fn:()=>{gain('동물 교감');gain('산딸기',2)},story:`힘. 사자의 입을 맨손으로 다무는 여인의 카드예요.\n\n탑에 혼자 지내는 동안 당신의 말동무는 창가의 새들이었어요. 처음엔 장난이었는데, 어느 날 새들이 정말로 대답하기 시작했죠. 타라는 지금도 그 일로 조금 질투해요.`},
  {n:'IX',nm:'은둔자',img:'the_hermit',ef:'고대 네더릴 지식',fn:()=>gain('고대 네더릴 지식'),story:`은둔자. 등불 하나를 들고 홀로 걷는 자의 카드예요.\n\n탑에 틀어박힌 그 1년 동안, 당신은 잠들지 못하는 밤마다 네더릴의 고문서를 읽었어요. 오브를 고칠 방법을 찾으려고요. 방법은 못 찾았지만, 잊힌 제국의 문자는 이제 모국어처럼 읽히죠.`},
  {n:'X',nm:'운명의 수레바퀴',img:'wheel_of_fortune',ef:'교활함 · 금화 +30',fn:()=>{gain('교활함');gold(30)},story:`운명의 수레바퀴. 돌고 도는 운명의 카드예요.\n\n학원 시절 당신은 카드 게임에서 진 적이 없었어요. 운이 아니었죠. 상대의 손이 떨리는 순간, 눈이 깜빡이는 순간을 당신은 다 보고 있었으니까요. 그 버릇은 아직 남아 있어요.`},
  {n:'XI',nm:'정의',img:'justice',ef:'강력한 직감 · 금화 +20',fn:()=>{gain('강력한 직감');gold(20)},story:`정의. 저울과 칼을 든 자의 카드예요.

학원 시절 당신은 시험관이었어요. 누가 주문서를 베꼈는지, 누가 실력으로 풀었는지 단번에 알아봤죠. 공정했고, 조금 깐깐했어요. 그 눈은 지금도 거짓말을 잘 골라내요.`},
  {n:'XII',nm:'매달린 사람',img:'the_hanged_man',ef:'고대 네더릴 지식 · 위브의 축복',fn:()=>{gain('고대 네더릴 지식');gain('위브의 축복')},story:`매달린 사람. 거꾸로 매달려 세상을 다르게 보는 자의 카드예요.

오브가 박힌 뒤로 당신은 세상을 거꾸로 보게 됐어요. 고통 속에서만 보이는 것들이 있었죠. 잊힌 제국의 문자, 그리고 위브의 가장 깊은 결. 비싼 수업료였지만, 배운 건 진짜예요.`},
  {n:'XIII',nm:'죽음',img:'death',ef:'사령술',fn:()=>gain('사령술'),story:`죽음. 끝이자 시작의 카드예요.\n\n오브를 달래기 위해 당신은 죽은 마법사들의 유품을 모았어요. 그러다 보니 유품의 주인들과 대화하는 법까지 익히게 됐죠. 워터딥의 점잖은 동료들은 그 사실을 몰라요. 몰라야 하고요.`},
  {n:'XIV',nm:'절제',img:'temperance',ef:'요리 실력 · 치유 물약',fn:()=>{gain('요리 실력');gain('치유 물약')},story:`절제. 두 잔 사이로 물을 옮겨 붓는 천사의 카드예요.

마법도 요리도 결국 균형이라고, 당신은 늘 말했죠. 소금 한 꼬집, 마력 한 줄기. 넘치지도 모자라지도 않게. 그 감각은 냄비 앞에서도, 상처 앞에서도 쓸모가 있어요.`},
  {n:'XV',nm:'악마',img:'the_devil',ef:'야망 · 금화 +50 · 오브 +1',fn:()=>{gain('야망');gold(50);orb(1)},story:`악마. 사슬에 묶인 채 웃는 자의 카드예요.\n\n솔직해져 봐요. 당신은 여신의 연인으로 만족하지 않았어요. 여신 곁이 아니라, 여신과 나란히 서고 싶었죠. 그 마음이 당신을 여기까지 데려왔어요. 그리고 그 마음은 아직 사라지지 않았고요.`},
  {n:'XVI',nm:'탑',img:'the_tower',ef:'위브의 축복 · 오브 +1',fn:()=>{gain('위브의 축복');orb(1)},story:`탑. 번개에 맞아 무너지는 탑의 카드예요.\n\n그날, 당신의 세계는 무너졌어요. 그런데 이상하죠. 무너진 잔해 속에서도 위브는 당신을 놓지 않았어요. 여신이 등을 돌린 뒤에도, 마법은 여전히 당신 손끝에서 노래해요. 대가로 오브는 조금 더 굶주려졌지만요.`},
  {n:'XVII',nm:'별',img:'the_star',ef:'강인함 · 치유 물약',fn:()=>{gain('강인함');gain('치유 물약')},story:`별. 폐허 위로 쏟아지는 희망의 카드예요.\n\n가장 어두웠던 밤을 기억해요? 오브가 처음 폭주하려던 밤. 그때 창문으로 은빛 날개 하나가 날아들었죠. 타라. 그 작은 트레심이 당신을 붙잡아 줬어요. 그날부터 당신은 쉽게 쓰러지지 않게 됐어요. 한 번쯤은, 쓰러지기 직전에 버텨 낼 수 있을 거예요.`},
  {n:'XVIII',nm:'달',img:'the_moon',ef:'교활함',fn:()=>gain('교활함'),story:`달. 물 위로 흔들리는 달빛의 카드예요.

탑에 틀어박힌 1년 동안, 찾아오는 사람들에게 당신은 늘 괜찮다고 말했어요. 웃으면서, 농담을 섞어서. 아무도 눈치채지 못했죠. 진실을 감추는 데 당신은 생각보다 능숙해요.`},
  {n:'XIX',nm:'태양',img:'the_sun',ef:'요리 실력 · 산딸기 2',fn:()=>{gain('요리 실력');gain('산딸기',2)},story:`태양. 아이가 웃으며 말을 타는 카드예요.\n\n어머니의 부엌을 기억해요? 마법 학원보다 먼저 당신을 가르친 곳이에요. 양파를 써는 법, 불을 다루는 법, 수프에 마지막 한 꼬집을 넣는 법. 탑에 혼자 있던 1년 동안 당신을 살린 것도 결국 그 부엌의 기억이었죠.`},
  {n:'XX',nm:'심판',img:'judgement',ef:'위브의 축복',fn:()=>gain('위브의 축복'),story:`심판. 나팔 소리에 다시 깨어나는 자들의 카드예요.

모든 걸 잃었다고 생각한 밤에도, 손끝에서 작은 불꽃 하나는 꺼지지 않았어요. 위브는 당신을 심판하지 않았어요. 아직 당신을 부르고 있죠.`},
  {n:'XXI',nm:'세계',img:'the_world',ef:'행운 · 마법적 재능',fn:()=>{gain('행운');gain('마법적 재능')},story:`세계. 월계관 안에서 춤추는 자의 카드예요.

당신 안에는 아직 끝나지 않은 이야기가 있어요. 재능도, 운도, 다 갖춘 채로요. 문제는 그걸로 무엇을 하느냐겠죠. 세계는 넓고, 길은 아직 많아요.`}
];

/* ---------- state ---------- */
let s=null, codex, ui={sheet:null,tab:'all',sel:null,confirm:false}, fx=[], animate=false, lastStats=null;
const fresh = () => ({v:6,equip:{},act:1,hp:3,maxHp:3,orb:0,gold:40,tags:{'위저드':1,'치유 물약':1},party:['타라'],appr:{'타라':10},flags:{},rtrust:0,rstage:0,prog:0,steps:0,page:0,seen:[],last:{},cur:null,phase:'title',view:null,log:[],recent:[],cards:[],flipped:[false,false]});

/* ---------- API given to act files ---------- */
const has = x => s.party.includes(x) || (s.tags[x]||0) > 0;
const fl = k => s.flags[k];
const flag = (k,v=true) => { s.flags[k]=v };
function gain(x,n=1){s.tags[x]=(s.tags[x]||0)+n; fx.push(['up',`+ ${x}${n>1?' ×'+n:''}`,1]); s.recent=[x,...s.recent.filter(r=>r!==x)].slice(0,4); if(x==='저주'){s.maxHp--; s.hp=Math.min(s.hp,s.maxHp)}}
function lose(x,n=1){if(!s.tags[x])return; s.tags[x]=Math.max(0,s.tags[x]-n); if(!s.tags[x]){delete s.tags[x]; s.recent=s.recent.filter(r=>r!==x); if(Object.values(EQ()).includes(x)) unequip(EQUIP[x].slot)} fx.push(['down',`− ${x}`])}
const half=n=>Math.sign(n)*Math.ceil(Math.abs(n)/2);
function hp(n,raw){ if(!raw) n=n>0?half(n):(n<=-9?-9:n<=-4?-2:-1); const b=s.hp; s.hp=Math.max(0,Math.min(s.maxHp,s.hp+n)); if(s.hp!==b) fx.push([n>0?'up':'down',`체력 ${n>0?'+':''}${s.hp-b}`])}
function maxhp(n){s.maxHp=Math.max(1,s.maxHp+n); s.hp=Math.min(s.maxHp,s.hp+Math.max(0,n)); fx.push([n>0?'up':'down',`최대 체력 ${n>0?'+':''}${n}`,n>0?1:0])}
const ORB_MAX=3;
function orb(n,raw){ if(!raw) n=half(n); const b=s.orb; s.orb=Math.max(0,Math.min(ORB_MAX,s.orb+n)); if(s.orb!==b) fx.push([n>0?'down':'up',`오브 불안정 ${n>0?'+':''}${s.orb-b}`])}
function gold(n){s.gold=Math.max(0,s.gold+n); fx.push([n>0?'up':'down',`금화 ${n>0?'+':''}${n}`])}
function appr(w,n){if(!s.party.includes(w))return; const RMx=RMc(); const lv=RMx&&w===RMx.who; const d=n*2; const b=s.appr[w]||0; s.appr[w]=Math.max(0,Math.min(100,b+d)); const r=s.appr[w]-b; if(lv&&n) s.astMood=n>=3?'blush':n>0?'smile':'angry'; if(r) fx.push([r>0?'up':'down',`${w} ${lv?'호감':'신뢰도'} ${r>0?'+':''}${r}`])}
function trust(n){ const RMx=RMc(); if(!RMx||!s.party.includes(RMx.who)) return; const b=s.rtrust||0; s.rtrust=Math.max(0,Math.min(100,b+n*2)); const r=s.rtrust-b; if(r) fx.push([r>0?'up':'down',`${RMx.who} 신뢰 ${r>0?'+':''}${r}`]) }
const mood=m=>{ s.astMood=m };
let ROM=null; const RMc=()=>(s&&ACTS[s.act]&&ACTS[s.act].romance)||(s&&s.pov==='ast'?null:ROM);
function join(w){if(s.party.includes(w))return; s.party.push(w); s.appr[w]=s.appr[w]||0; fx.push(['up',`${w} 합류`,1])}
function leave(w){if(!s.party.includes(w))return; s.party=s.party.filter(p=>p!==w); fx.push(['down',`${w} 떠남`])}
const note = t => fx.push(['',t]);
let pendingImg=null;
const pic = x => { pendingImg = (pendingImg&&pendingImg.startsWith('card:')&&x.startsWith('card:')) ? pendingImg+'|'+x : x };

/* ---------- 아스타리온의 타로 (같은 카드, 다른 특성) ---------- */
const AST_TAROT=[
 {ef:'무모한 미소 · 행운 · 금화 +80',fn:()=>{gain('행운');gold(80)},story:`바보. 절벽 끝에서 한 발을 내딛는 여행자.\n\n살아 있던 시절의 당신은 겁이 없었다. 법정에서 귀족의 비리를 웃으며 폭로하던 젊은 치안판사. 그 무모함이 당신을 죽였다. 그리고 지금, 이상하게도 그 무모함이 그립다.`},
 {ef:'도둑의 손',fn:()=>gain('도둑의 손'),story:`마법사. 손끝으로 세상을 바꾸는 자.\n\n당신의 마법은 주문이 아니라 손가락이었다. 지갑, 열쇠, 반지. 이백 년 동안 손에 들어오지 않은 건 자유뿐이었다.`},
 {ef:'거짓말을 듣는 귀',fn:()=>gain('치안판사의 기억'),story:`여사제. 장막 너머를 보는 자.\n\n치안판사였던 시절, 당신은 거짓말이 들렸다. 목소리가 반 음 높아지는 순간을. 그 귀는 아직 살아 있다. 몸은 죽었는데도.`},
 {ef:'귀족의 품위',fn:()=>gain('귀족의 품위'),story:`여황제. 아름다움과 풍요의 카드.\n\n샹들리에 아래, 비단과 웃음. 당신은 그 방에서 가장 아름다운 사람이었다. 그 기억만은 카자도르도 빼앗지 못했다.`},
 {ef:'지휘의 목소리',fn:()=>gain('지휘의 목소리'),story:`황제. 명령하는 자의 카드.\n\n이백 년 동안 명령을 들었다. 그래서 명령하는 법도 배웠다. 주인의 목소리를 흉내 내는 건, 생각보다 쉬웠다. 그게 제일 싫었다.`},
 {ef:'남은 기도 · 고급 치유 물약',fn:()=>gain('고급 치유 물약'),story:`교황. 믿음의 카드.\n\n어머니는 매일 밤 기도했다. 당신은 그 기도를 비웃었다. 죽고 나서야 알았다. 그 기도 중 하나쯤은 당신을 위한 것이었다는 걸.`},
 {ef:'유혹의 기술',fn:()=>gain('달변'),story:`연인. 선택과 마음의 카드.\n\n유혹은 당신의 일이었다. 미소, 손끝, 속삭임. 전부 계산이었다. 이 카드가 뒤집힐 때마다 당신은 웃었다. 사랑이라니. 그런 건 연기로만 해 봤다.`},
 {ef:'도망자의 다리',fn:()=>gain('도망자의 다리'),story:`전차. 앞으로 나아가는 의지.\n\n도망은 당신의 특기였다. 단 한 번도 성공하지 못했다는 점만 빼면. 이번에는 다를지도 모른다.`},
 {ef:'사냥꾼의 본능',fn:()=>gain('사냥꾼의 본능'),story:`힘. 짐승을 길들이는 손.\n\n카자도르의 사냥개로 이백 년. 짐승을 길들이는 법보다 짐승이 되는 법을 먼저 배웠다.`},
 {ef:'그림자 걸음',fn:()=>gain('그림자 걸음'),story:`은둔자. 홀로 등불을 든 자.\n\n당신의 등불은 늘 꺼져 있었다. 그림자 속을 걷는 게 더 편했다. 아무도 당신을 보지 않는 곳.`},
 {ef:'도박꾼의 운 · 행운',fn:()=>gain('행운'),story:`운명의 수레바퀴. 도는 바퀴.\n\n이백 년 동안 바퀴는 한 번도 당신 쪽으로 돌지 않았다. 그런데 오늘, 노틸로이드가 추락했다. 바퀴가 조금 삐걱인 것 같다.`},
 {ef:'냉정한 판결',fn:()=>gain('냉정한 판결'),story:`정의. 저울을 든 자.\n\n한때 당신은 저울을 들었다. 그리고 뇌물 한 주머니에 저울을 기울였다. 그날 밤 카자도르가 찾아왔다. 정의는 그렇게 당신을 심판했다.`},
 {ef:'이백 년의 인내',fn:()=>gain('카자도르의 그림자'),story:`매달린 사람. 거꾸로 매달려 기다리는 자.\n\n기다리는 데는 도가 텄다. 무덤 속에서, 지하실에서, 주인의 발밑에서. 인내는 미덕이 아니었다. 그냥 살아남는 방법이었다.`},
 {ef:'이미 한 번 죽은 몸 · 강인함',fn:()=>gain('강인함'),story:`죽음. 끝과 시작의 카드.\n\n당신은 이미 죽었다. 이백 년 전에. 그러니 다시 죽는 건 그렇게 무섭지 않다. 아마도. 조금은.`},
 {ef:'허기 견디기',fn:()=>gain('허기 견디기'),story:`절제. 두 잔 사이로 물을 옮기는 천사.\n\n썩은 쥐의 피로 일 년을 버틴 적이 있다. 카자도르의 벌이었다. 덕분에 배고픔을 참는 법은 누구보다 잘 안다.`},
 {ef:'계약의 냄새 · 금화 +120',fn:()=>gold(120),story:`악마. 사슬과 계약의 카드.\n\n당신 등에는 계약서가 새겨져 있다. 당신이 서명하지 않은. 그래서 악마의 냄새는 멀리서도 맡는다. 그리고 돈 냄새도.`},
 {ef:'무너진 탑의 분노',fn:()=>gain('분노'),story:`탑. 무너지는 것들의 카드.\n\n언젠가 자르 궁전이 무너지는 꿈을 꾼다. 돌 하나하나가 떨어질 때마다 웃는 꿈. 그 분노가 당신을 아직 움직이게 한다.`},
 {ef:'햇빛 아래의 첫걸음 · 최대 체력 +1',fn:()=>maxhp(1),story:`별. 희망의 카드.\n\n오늘 아침, 해가 떴다. 당신은 타지 않았다. 이 카드를 볼 때마다 그 햇빛이 생각날 것이다.`},
 {ef:'밤의 눈',fn:()=>gain('밤의 눈'),story:`달. 환상과 밤의 카드.\n\n밤은 당신의 시간이었다. 어둠 속에서도 모든 것이 보인다. 다만 거울 속의 당신 얼굴만 빼고.`},
 {ef:'햇빛의 온기',fn:()=>gain('햇빛의 온기'),story:`태양. 빛과 기쁨의 카드.\n\n이백 년 만의 햇빛은 따뜻했다. 따뜻하다는 게 뭔지 잊고 있었다. 그 온기가 허기를 조금 달래 준다.`},
 {ef:'되돌아본 이백 년',fn:()=>gain('강력한 직감'),story:`심판. 무덤에서 일어나는 자들.\n\n당신도 무덤에서 기어 나왔다. 두 번째 생일이었다. 이백 년을 돌아보면, 배운 건 하나다. 사람을 읽는 법.`},
 {ef:'자유 · 행운 · 금화 +50',fn:()=>{gain('행운');gold(50)},story:`세계. 완성과 자유의 카드.\n\n자유. 이 단어를 입 밖에 낸 게 언제였더라. 아직 완전하지는 않다. 그래도 지금, 머릿속은 조용하다. 주인의 목소리 없이.`}
];
function drawCard(){
  const left=[...TAROT.keys()].filter(k=>!s.cards.includes(k));
  const k=left[Math.floor(Math.random()*left.length)];
  s.cards.push(k); if(!codex.tarot.includes(k)) codex.tarot.push(k);
  const c=(s.pov==='ast'&&AST_TAROT[k])?Object.assign({},TAROT[k],AST_TAROT[k]):TAROT[k]; c.fn(); pic(`card:${c.img}:${c.nm}`); return c;
}
const API = {warn:t=>fx.push(['down',t,1]),aiOn:()=>aiOn(),openChat:()=>openChat(),feedAll:()=>FEED,mood,trust,rt:()=>s.rtrust||0,has,fl,flag,gain,lose,hp,maxhp,orb,gold,appr,join,leave,note,drawCard,pic,S:()=>s,cnt:x=>s.tags[x]||0,seen:id=>s.seen.includes(id),ap:w=>s.appr[w]||0};

/* ---------- load acts ---------- */
const SLOTS=[['hand','무기'],['armor','갑옷'],['ring','반지'],['charm','장신구']];
const EQ=()=>s.equip||(s.equip={});
const eqSum=f=>Object.values(EQ()).reduce((a,k)=>a+((EQUIP[k]||{})[f]||0),0);
function unequip(slot){ const k=EQ()[slot]; if(!k) return; delete EQ()[slot]; const m=(EQUIP[k]||{}).maxHp||0; if(m){ s.maxHp-=m; s.hp=Math.max(1,Math.min(s.hp,s.maxHp)) } }
function equip(k){ const E=EQUIP[k]; if(!E||!s.tags[k]) return; unequip(E.slot); EQ()[E.slot]=k; if(E.maxHp){ s.maxHp+=E.maxHp } }
const trustBonus=w=>{const a=s.appr[w]||0; return a>=45?2:a>=20?1:0};
const GUARD={'카를라크':'카를라크가 당신 앞을 막아섰다. 엔진이 굉음을 냈다. “이번 한 번만이야, 위저드!”',
 '섀도하트':'섀도하트의 기도가 꺼져 가던 숨을 붙잡았다. “...죽지 마. 아직 할 이야기가 남았잖아.”',
 '레이젤':'레이젤의 칼이 당신을 향하던 일격을 쳐냈다. “이스틱이 여기서 죽으면 내 체면이 뭐가 되나.”',
 '윌':'윌이 당신을 끌어안고 굴렀다. 대신 맞은 그의 등에서 피가 흘렀다. “영웅은... 친구를 버리지 않아.”',
 '할신':'곰으로 변한 할신이 당신을 등에 태우고 내달렸다. “아직이야, 게일. 아직 숲이 너를 놓지 않았네.”',
 '아스타리온':'아스타리온이 당신을 끌어당겼다. 칼날이 대신 그의 팔을 그었다. “다시는... 다시는 내 앞에서 죽지 마.”'};
const HUNGERB={'황제의 보호':2,'자연의 고요':1,'마녀의 봉인':3,'잠든 오브':5};
const ACTS = {};
for(const f of (window.GALE_ACTS||[])){ const a=f(API);
  if(a.extend && ACTS[a.extend]){ const b=ACTS[a.extend]; b.events.push(...a.events); b.len+=a.addLen||0; b.endCount=(b.endingCount||0); b.endx=(b.endx||[]).concat(a.end?[a.end]:[]); if(a.part) b.part=a.part; for(const k of ['kinds','desc','feed','mates','dice','uses','equip']) if(a[k]) b[k]=Object.assign({},b[k]||{},a[k]); continue }
  ACTS[a.num]=a }
const KIND={}, DESC={}, FEED={}, MATES={}, DICE={}, USES={}, EQUIP={}; const ONESHOT=['가면의 힘','레이젤의 일격'];
for(const a of Object.values(ACTS)){ if(a.romance&&a.num<100) ROM=a.romance; Object.assign(KIND,a.kinds); Object.assign(DESC,a.desc); Object.assign(FEED,a.feed||{}); Object.assign(MATES,a.mates||{}); Object.assign(DICE,a.dice||{}); Object.assign(USES,a.uses||{}); Object.assign(EQUIP,a.equip||{}) }
/* ---------- 위더스의 잡화점 (회차 보상) ---------- */
const WSHOP=[
 {id:'jar',nm:'위더스의 빈 단지',p:3,d:'금화 +120으로 시작. 단지는 분명 비어 있었는데 금화가 들어 있었다.',fn:()=>gold(120)},
 {id:'band',nm:'덜 마른 미라 붕대',p:2,d:'치유 물약 둘을 들고 시작. 붕대가 왜 축축한지는 묻지 않기로 한다.',fn:()=>{gain('치유 물약');gain('치유 물약')}},
 {id:'cat',nm:'고양이 모양 해골 장식',p:2,d:'오브 허기가 1걸음 느려진다. 타라는 이걸 몹시 불쾌해한다.',fn:()=>gain('고양이 해골 장식')},
 {id:'receipt',nm:'반품된 지옥 영수증',p:2,d:'한 번만 판정 +3. 라파엘의 서명이 있다. 아마 위조다.',fn:()=>gain('지옥 영수증')},
 {id:'egg',nm:'“먹지 마시오”라고 적힌 알',p:2,d:'아울베어 알을 들고 시작한다. 아마도 아울베어 알이다.',fn:()=>gain('아울베어 알')},
 {id:'ring',nm:'이름 모를 망자의 반지',p:3,d:'판정 +1 반지. 전 주인이 아직 이걸 찾아다닌다는 소문이 있다.',fn:()=>gain('망자의 반지')},
 {id:'letters',nm:'죽은 음유시인의 연애편지 묶음',p:3,d:'낭만주의자로 시작. 첫 장부터 표절이다.',fn:()=>gain('낭만주의자')},
 {id:'lid',nm:'관 뚜껑 방패',p:4,d:'최대 체력 +1 갑옷. 위더스의 관 뚜껑을 잘라 만들었다. 본인은 모르는 척한다.',fn:()=>gain('관 뚜껑 방패')},
 {id:'coffin',nm:'두 번째 관 예약권',p:5,d:'위더스의 가호를 받고 시작. 쓰러지면 한 번 일으켜 준다.',fn:()=>gain('위더스의 가호')},
 {id:'bone',nm:'위더스의 새끼발가락뼈',p:6,d:'모든 판정 +1. 그가 왜 이걸 파는지는 묻지 마라.',fn:()=>gain('위더스의 뼈')}
];
Object.assign(KIND,{'망자의 반지':'item','관 뚜껑 방패':'item','고양이 해골 장식':'status','지옥 영수증':'status','위더스의 뼈':'status'});
Object.assign(DESC,{'망자의 반지':'위더스에게 산 반지. 전 주인이 아직 찾아다닌다. 판정 +1.','관 뚜껑 방패':'위더스의 관 뚜껑을 잘라 만든 방패. 최대 체력 +1.','고양이 해골 장식':'고양이 모양 해골. 오브가 이걸 무서워하는 것 같다. 오브 허기 1걸음 느려짐.','지옥 영수증':'라파엘의 서명이 든 반품 영수증. 한 번만 판정 +3.','위더스의 뼈':'위더스의 새끼발가락뼈. 모든 판정 +1. 그는 아직 걸을 수 있다.'});
Object.assign(EQUIP,{'망자의 반지':{slot:'ring',dice:1,txt:'판정 +1'},'관 뚜껑 방패':{slot:'armor',maxHp:1,txt:'최대 체력 +1'}});
Object.assign(DICE,{'지옥 영수증':3,'위더스의 뼈':1}); ONESHOT.push('지옥 영수증'); HUNGERB['고양이 해골 장식']=1; HUNGERB['허기 견디기']=2; HUNGERB['햇빛의 온기']=1;
const coins=n=>{ codex.coins=(codex.coins||0)+n; if(s) s.coinGain=(s.coinGain||0)+n };


/* ---------- 엔딩 도감 (힌트) ---------- */
const ENDS=[
 ['1막 · 살아남은 자','특별한 일 없이, 그저 살아서 숲을 지켜 냈을 때.'],
 ['1막 · 모닥불이 넓어진 밤','모닥불 둘레가 비좁을 만큼 많은 동료와 함께 숲을 지켰을 때.'],
 ['1막 · 천천히, 그러나 분명하게','그는 서두르지 않았다. 당신도. 축제의 밤, 빠져나가자는 그의 손짓에 응하지 않고 천천히 가기로 했다면.'],
 ['1막 · 달빛 아래의 약속','축제의 불빛이 닿지 않는 숲 가장자리. 그가 “여기 있었으면 좋겠어”라고 말하는 곳까지 따라갔다면.'],
 ['1막 · 마녀와의 거래','늪가 찻집의 다정한 노파에게 오브를 맡겨 본 적이 있다면.'],
 ['1막 · 금이 간 봉인','고블린 부락의 결전을 오브의 힘으로 끝냈다면.'],
 ['1막 · 금지된 길의 입구','금지된 지식과 야망, 그리고 네더릴의 길. 위저드가 가지 말아야 할 문을 열었다면.'],
 ['1막 · 마지막 순간의 배신자','고블린 편에 섰다가, 마지막 순간 등을 돌렸다면.'],
 ['1막 · 절대자의 축배','고블린 편에 서서 숲을 불태웠다면.'],
 ['1막 · 공범의 축배','숲을 불태운 밤, 그 잔을 아스타리온과 부딪쳤다면.'],
 ['2막 · 그림자를 걷어 낸 자','케더릭 토름을 쓰러뜨리고, 그림자를 걷어 냈을 때.'],
 ['2막 · 달빛을 풀어 준 밤','탑 꼭대기에 갇힌 밤의 노래를 풀어 주었다면.'],
 ['2막 · 밤의 노래를 끊은 손','탑 꼭대기의 밤의 노래를 죽였다면.'],
 ['2막 · 다크 저스티시아의 동료','밤의 노래를 죽인 손이 섀도하트의 것이었다면.'],
 ['2막 · 왕관을 본 위저드','군체 깊은 곳에서 카서스의 왕관을 보고, 눈을 떼지 못했다면.'],
 ['2막 · 금이 간 심장','오브가 한 번 터질 뻔했다면.'],
 ['2막 · 싫다고 해도 괜찮은 사이','달빛 언덕에서 그가 처음으로 무언가를 원한다고 말했을 때, 그 마음에 답했다면.'],
 ['세계 · 새로운 새벽','두뇌를 무너뜨리고, 아무것도 지배하지 않았다면.'],
 ['세계 · 마지막 별빛','누군가 별이 되어 하늘을 밝혔다면.'],
 ['세계 · 새로운 절대자','두뇌 대신 누군가 왕관 아래 섰다면.'],
 ['세계 · 저무는 세계','마지막 싸움에서 끝내 일어서지 못했다면.'],
 ['게일 · 필멸자의 삶','왕관을 부수고, 오브 없는 삶을 받아들였다면.'],
 ['게일 · 워터딥의 교수','모든 게 끝난 뒤, 탑으로 돌아가자고 했다면.'],
 ['게일 · 야망의 신','왕관을 쓰고, 곁에 누군가 남아 있었다면.'],
 ['게일 · 뒤틀린 야망','왕관을 쓰고, 아무도 붙잡지 않았다면.'],
 ['게일 · 끝나지 않은 갈망','왕관을 부쉈지만 그 속삭임은 끝내 놓지 못했다면.'],
 ['게일 · 이름 없는 영웅','가슴의 오브를 스스로 놓아 버렸다면.'],
 ['게일 · 낯선 육신','두뇌를 막기 위해 스스로 촉수를 받아들였다면.'],
 ['게일 · 절대자의 왕좌','왕관으로 두뇌의 남은 조각을 움켜쥐었다면.'],
 ['관계 · 우리의 집','인간으로 남은 당신, 승천하지 않은 그. 돌아갈 곳이 한 곳이라면.'],
 ['관계 · 너와 함께라면','인간으로 남은 당신, 승천하지 않은 그. 햇빛을 찾아 길을 떠났다면.'],
 ['관계 · 붉은 서약','그는 영원을 묻고, 당신은 매일 아니라고 대답한다. 승천한 그 곁에 인간으로 남았다면.'],
 ['관계 · 영원의 연인','신이 된 당신과 햇빛을 걷는 그. 영원히 곁에 있어 달라고 했다면.'],
 ['관계 · 별들의 왕좌','신이 된 당신이 그에게 손을 내밀어 함께 올라왔다면.'],
 ['관계 · 닿을 수 없는 별','당신이 더는 같은 세상에 있지 않게 되었다면.'],
 ['관계 · 네가 없는 새벽','당신이 별이 되었고, 그는 남았다. 그만큼 깊은 사이였다면.'],
 ['관계 · 오래된 친구','끝까지 함께했지만, 친구 이상은 아니었다면.'],
 ['관계 · 갈라진 길','그가 곁에 없었거나, 서로를 믿지 못했다면.'],
 ['히든 · 태양의 기적','새벽의 신의 피와 위저드의 고집. 함께 햇빛을 찾아 떠난 길 끝에서.'],
 ['히든 · 신들의 황혼','카서스의 기록을 끝까지 품고, 신성을 나눠 가졌다면.'],
 ['히든 · 영원한 밤','신이 된 위저드와 햇빛을 걷는 흡혈귀. 둘 다 더는 누구의 말도 듣지 않는다면.'],
 ['히든 · 운명의 수레바퀴','처음 뒤집은 카드가 수레바퀴였고, 곁의 카드가 연인이나 별이었다면.'],
 ['히든 · 아무도 잃지 않은 세계','누구 하나 잃지 않고, 구할 수 있는 모두를 구했다면.'],
 ['히든 · 두 사람의 세계','끝까지 곁에 남은 사람이 단 한 명이었다면.'],
 ['아스타리온 1막 · 햇빛 아래의 첫날','아스타리온으로, 무난하게 첫 막을 넘겼다면.'],
 ['아스타리온 1막 · 허락받은 피','몰래가 아니라, 깨워서 물었다면.'],
 ['아스타리온 1막 · 가면 아래의 얼굴','가면을 거의 다 내려놓았다면.'],
 ['아스타리온 1막 · 가면을 쓴 채로','북소리가 울리는 밤, 혼자 숲을 빠져나왔다면.']
];
const REL_ENDS=ENDS.filter(([k])=>k.startsWith('관계 · ')).map(([k])=>k);
const astUnlocked=()=>REL_ENDS.every(k=>codex.endings.includes(k)||codex.endings.includes(k+' ★'))||codex.astUnlock;
function hintModal(i){ const [k,h]=ENDS[i]; const d=document.createElement('div'); d.className='hintm'; d.innerHTML=`<div class="hintbox"><p class="loc">〈${esc(k.split(' · ')[0])}〉</p><h3>???</h3><p>${esc(h)}</p><button class="obtn pri">닫기</button></div>`; d.onclick=ev=>{ if(ev.target===d||ev.target.tagName==='BUTTON') d.remove() }; document.body.appendChild(d) }

/* ---------- 회차 목표 ---------- */
const CHAL=[
 ['맨손의 위저드','위더스의 짐 없이 시작해서 2막을 끝내라',(w,r)=>w==='end'&&s.act===2&&!s.flags._cart],
 ['체력 만점의 귀환','체력이 가득 찬 채로 1막을 끝내라',(w)=>w==='end'&&s.act===1&&s.hp>=s.maxHp],
 ['싫다고 해도 괜찮아','2막에서 아스타리온과 첫 입맞춤을 하라',(w)=>w==='end'&&s.act===2&&s.flags.astKiss],
 ['그의 선택을 존중하라','달오름 탑에서 아스타리온의 거절을 존중하라',(w)=>s.flags.arajRefused],
 ['무릎 꿇지 마','카자도르의 명령을 아스타리온과 함께 끊어 내라',(w)=>s.flags.cazBroken],
 ['아무도 죽이지 않은 밤','자르 궁전에서 굶주린 형제들을 죽이지 않고 밀어내라',(w)=>s.flags.spawnSpared],
 ['살아서 끝낸다','오브를 터뜨리지 않고 최종 엔딩에 닿아라',(w)=>w==='end'&&A().final&&!s.flags.galeSacrifice&&!s.flags.worldFall],
 ['모닥불이 비좁도록','최종 엔딩에서 동료를 넷 이상 곁에 둬라',(w)=>w==='end'&&A().final&&s.party.filter(p=>p!=='타라').length>=4],
 ['볼로의 열성 독자','사인된 볼로의 책을 손에 넣어라',()=>has('사인된 볼로의 책')],
 ['파도 어머니의 이름으로','파도 어머니의 예복을 받아라',()=>has('파도의 어머니 예복')],
 ['할신의 벗','할신의 신뢰를 얻어라',()=>has('할신의 신뢰')],
 ['동료의 힘으로','마지막 전투에서 동료 기술을 두 번 이상 써라',()=>Object.keys(s.flags).filter(k=>k.startsWith('sk_')).length>=2]
];
const CHAL_AST=[
 ['허락받은 첫 피','게일을 깨워서 피를 청하라',()=>s.flags.asked],
 ['가면을 벗고','가면을 3 이하로 낮춘 채 1막을 끝내라',(w)=>w==='end'&&(s.flags.mask??8)<=3],
 ['책 도둑','게일의 책을 빌렸다가 돌려줘라',()=>s.seen.includes('x_returnbook')]
];
function pickChal(){ const pool=s.pov==='ast'?CHAL_AST:CHAL; const done=codex.chal||[]; const left=pool.filter(([n])=>!done.includes(n)); const p=(left.length?left:pool)[Math.floor(Math.random()*(left.length||pool.length))]; s.chal=p[0] }
function checkChal(w){ if(!s.chal||s.flags._chalDone) return; const pool=s.pov==='ast'?CHAL_AST:CHAL; const c=pool.find(([n])=>n===s.chal); if(!c) return; let ok=false; try{ok=!!c[2](w)}catch(_){}; if(ok){ s.flags._chalDone=1; codex.chal=(codex.chal||[]).concat(codex.chal&&codex.chal.includes(c[0])?[]:[c[0]]); coins(3); s.newAch=(s.newAch||[]).concat(['회차 목표 달성 · '+c[0]]); fx.push(['up',`회차 목표 달성 · ${c[0]}`,1]) } }
/* ---------- 칭호 ---------- */
const F=k=>s.flags[k], EL=t=>(s.endLines||[]).some(l=>l.includes(t));
const ACH=[
 ['야생지를 건넌 자','1막을 끝냈다',w=>w==='end'&&s.act>=1],
 ['그림자를 걷어 낸 자','2막을 끝냈다',w=>w==='end'&&s.act>=2],
 ['발더스 게이트의 영웅','새로운 새벽을 열었다',w=>w==='end'&&EL('세계 · 새로운 새벽')],
 ['별이 된 위저드','오브를 터뜨려 세상을 구했다',()=>F('galeSacrifice')],
 ['새 마법의 신','카서스의 왕관을 썼다',()=>F('galeGod')],
 ['카자도르를 쓰러뜨린 자','자르 궁전의 주인을 끌어내렸다',()=>F('cazDown')],
 ['칠천의 형제를 살린 자','아스타리온이 승천하지 않았다',()=>F('astNoAscend')],
 ['세 번째 생일','무덤가에서 밤을 보냈다',()=>F('astBond5')&&F('astNoAscend')],
 ['매일 묻고 매일 거절하는','붉은 서약을 맺었다',()=>F('redVow')],
 ['피를 강요하지 않은 자','아라즈 앞에서 그의 선택을 존중했다',()=>F('arajRefused')],
 ['파도 어머니','파도의 어머니 예복을 얻었다',()=>has('파도의 어머니 예복')],
 ['볼로의 독자','사인된 볼로의 책을 손에 넣었다',()=>has('사인된 볼로의 책')],
 ['아울베어 아빠','새끼 아울베어를 데려왔다',()=>F('cub')||has('새끼 아울베어')],
 ['버나드의 벗','비전의 탑의 시를 완성했다',()=>F('bernFriend')],
 ['엘민스터에게는 비밀','엘민스터의 도서관에 들어갔다',()=>s.seen.includes('r3_elmroom')],
 ['보랏빛 섬광','오브의 허기에 삼켜졌다',w=>w==='death'&&s.deadBy==='orb'],
 ['열 번 쓰러진 위저드','열 번 쓰러졌다',()=>codex.deaths>=10],
 ['위더스의 단골','잡화점에서 동전 15개를 썼다',()=>(codex.spent||0)>=15],
 ['아무도 잃지 않은 세계','아무도 잃지 않았다',w=>w==='end'&&EL('히든 · 아무도 잃지 않은 세계')],
 ['카서스의 시험대','하드 모드로 1막을 끝냈다',w=>w==='end'&&s.hard&&s.act>=1],
 ['카서스를 넘어선 자','하드 모드로 최종 엔딩에 닿았다',w=>w==='end'&&s.hard&&A().final]
];
function checkAch(w){ codex.ach=codex.ach||[]; const got=[]; for(const [nm,,t] of ACH){ if(!codex.ach.includes(nm)&&t(w)){ codex.ach.push(nm); got.push(nm); coins(1) } } if(got.length) s.newAch=(s.newAch||[]).concat(got); return got }

function rewardHTML(){ const a=[]; if(s.coinGain) a.push(`위더스의 동전 +${s.coinGain}`); if(s.newAch&&s.newAch.length) a.push('새 칭호: '+s.newAch.join(', ')); return a.length?`<div class="up">${esc(a.join(' · '))}</div>`:'' }

/* ---------- 동료들의 한마디 ---------- */
const QUIP={
 '타라':{ok:['타라가 꼬리를 한 번 흔들었다. “운이 좋았네요. 실력이라고 착각하지 마요.”','“잘했어요.” 타라가 말했다. 그리고 덧붙였다. “제 덕분이죠.”','타라가 하품을 했다. 박수 대신이었다.'],bad:['“제가 말렸잖아요.” 타라가 말했다. 타라는 아무것도 말리지 않았다.','타라가 당신 상처를 핥아 주었다. “맛없어요. 다음엔 다치지 마요.”','“워터딥에 있을 때가 좋았죠.” 타라가 한숨을 쉬었다. 고양이도 한숨을 쉴 수 있다.'],any:['타라가 당신 어깨 위에서 자리를 고쳐 잡았다. “계속해요. 듣고 있어요. 자는 거 아니에요.”']},
 '아스타리온':{ok:['아스타리온이 느리게 박수를 쳤다. “와. 위저드가 쓸모 있을 때도 있네.”','“나쁘지 않았어.” 아스타리온이 손톱을 살폈다. “내가 했으면 더 우아했겠지만.”','아스타리온이 당신 어깨를 툭 쳤다. “방금 그거, 조금 멋있었어. 조금.”'],bad:['“음.” 아스타리온이 당신을 내려다보았다. “방금 그건 전략이었어? 아니면 그냥 넘어진 거야?”','아스타리온이 당신 피를 보고 잠깐 굳었다가, 혀를 찼다. “아깝게 흘리지 좀 마.”','“이론상으로는 됐을 거라고 말하려는 거지?” 아스타리온이 먼저 말했다. 맞았다.'],any:['아스타리온이 하품을 했다. 송곳니가 보였다. 일부러 보여 준 것 같았다.']},
 '섀도하트':{ok:['섀도하트가 작게 웃었다. “방금 그건 좀 인정.”','“기도할 필요도 없었네.” 섀도하트가 말했다. 조금 아쉬운 얼굴이었다.'],bad:['섀도하트가 말없이 치유 주문을 걸어 주었다. 그리고 말했다. “설명은 듣고 싶지 않아.”','“여신들은 당신을 참 좋아하나 봐.” 섀도하트가 말했다. “괴롭히는 쪽으로.”'],any:[]},
 '카를라크':{ok:['“우와아!” 카를라크가 당신을 들어 올렸다. 로브가 살짝 탔다. 상관없었다.','카를라크가 하이파이브를 하자고 손을 내밀었다. 당신 손바닥이 조금 데었다.'],bad:['“괜찮아, 괜찮아!” 카를라크가 당신 등을 쳤다. 그게 제일 아팠다.','“다음엔 내가 먼저 들어갈게. 나 이런 거 좋아하거든!”'],any:[]},
 '레이젤':{ok:['레이젤이 고개를 아주 조금 끄덕였다. 기스양키식 기립 박수였다.','“이스틱치고는 쓸 만하군.” 레이젤의 최고 칭찬이었다.'],bad:['“한심하군.” 레이젤이 말했다. 그리고 당신 앞에 서서 칼을 뽑았다. 말과 행동이 달랐다.','“크라그에서는 그런 실수를 하면 바로 버려진다.” 레이젤이 말했다. 그녀는 당신을 버리지 않았다.'],any:[]},
 '윌':{ok:['“블레이드 오브 프런티어의 모험담에 넣어도 되겠어!” 윌이 웃었다.','윌이 모자를 벗는 시늉을 했다. 모자는 없었다.'],bad:['“영웅도 넘어질 때가 있지.” 윌이 손을 내밀었다. “자주는 말고.”'],any:[]},
 '게일':{ok:['게일이 손뼉을 쳤다. “훌륭해! 방금 그 동작, 기록해 둬도 될까?” 안 된다고 했다. 그는 기록했다.','“이론상으로는 내 계획이 더 우아했지만.” 게일이 말했다. “결과는 네가 이겼네.”'],bad:['게일이 치유 주문을 걸어 주며 말했다. “다음엔 내 말을 끝까지 들어 줘. 딱 십 분만.” 십 분은 그에게 짧은 시간이 아니었다.','“괜찮아?” 게일이 물었다. 그리고 대답도 듣기 전에 덧붙였다. “사실 이건 네더릴 시대에도 흔한 실수였어.” 위로인지 강의인지 알 수 없었다.'],any:[]},
 '할신':{ok:['할신이 껄껄 웃었다. 숲이 울리는 웃음이었다.','“자연의 섭리대로군.” 할신이 말했다. 무슨 뜻인지는 아무도 몰랐다.'],bad:['할신이 당신을 번쩍 일으켜 세웠다. “넘어지는 것도 배움이지. 너무 자주 배우진 말게.”'],any:[]}
};
function quip(e,c,ok){
  if(!e||/^(r_|r2_|a3_grave|a3_redvow|r3_room|r3_elmroom|a3_final|a3_cazador|a3_netherbrain|finale|ast_chat|prologue)/.test(e.id)||Math.random()>0.28) return '';
  const who=s.party.filter(p=>QUIP[p]&&!(s.pov==='ast'&&p==='아스타리온')); if(!who.length) return '';
  const w=who[Math.floor(Math.random()*who.length)], Q=QUIP[w], pool=(c.dice?(ok?Q.ok:Q.bad):[]).concat(Q.any).concat(c.dice?[]:Q.ok.slice(0,0));
  const fresh=pool.filter(l=>!(s.flags._q||[]).includes(l)); if(!fresh.length) return '';
  const l=fresh[Math.floor(Math.random()*fresh.length)]; s.flags._q=(s.flags._q||[]).concat([l]).slice(-30); return '\n\n'+l }
/* ---------- 아스타리온의 편지 ---------- */
async function writeLetter(){
  const btn=$('#letter'); if(btn){btn.disabled=true;btn.textContent='아스타리온이 편지를 쓰는 중…'}
  const inst=AST_BRIEF+`\n\n[지금 할 일]\n모든 것이 끝나고 여섯 달 뒤, 위더스의 잔치가 끝난 밤이다. 너(아스타리온)는 게일에게 편지를 쓴다. 한국어 반말, 너의 말투 그대로(우아하고 비꼬지만, 관계 단계만큼만 솔직하게).
아래 엔딩의 세계·게일·관계 축을 반드시 반영하라. 게일이 희생됐거나 신이 됐거나 마인드 플레이어가 됐다면 부치지 못할 편지가 된다. 친구 사이면 친구의 거리, 연인이면 연인의 거리. 승천 여부에 맞게.
기록에 없는 사건은 지어내지 마라. 본문 300~500자, 여러 문단. 첫 줄은 “게일에게” 같은 호칭 한 줄. 서명은 쓰지 마라(따로 붙는다). 끝에 원하면 “P.S.”로 시작하는 추신 한 줄. 마크다운·따옴표 금지. 수위는 은근하게.`;
  const ctx=`엔딩: ${s.ending}\n${(s.endLines||[]).slice(0,6).join('\n')}\n관계 단계: ${s.rstage||0}\n승천: ${s.flags.astAscended?'했다':s.flags.astNoAscend?'하지 않았다':'모름'}\n그의 기억: ${s.flags.astMem||'없음'}`;
  try{ let t=await aiCall(inst,[{role:'user',content:ctx}],1600); t=String(t).replace(/\n*[—-]\s*A\.?\s*$/,'').trim(); s.astLetter=t+'\n\n— A.'; save(); animate=false; render() }
  catch(e){ if(btn){btn.disabled=false;btn.textContent='다시 시도 · '+e.message.slice(0,40)} }
}

/* ---------- AI 돌발 사건 ---------- */
let aiEvBusy=false;
const AI_EV={id:'ai_evt',ai:true,part:'*',rep:5,w:()=>s&&s.aiEv?7:0,sc:null,
 get t(){return (s&&s.aiEv&&s.aiEv.title)||'뜻밖의 일'}, get loc(){return (s&&s.aiEv&&s.aiEv.loc)||'길 위'},
 cond:()=>!!(s&&s.aiEv)&&s.prog>=2,
 text:()=>s.aiEv.text,
 ch:()=>s.aiEv.choices.map(c=>({l:c.l,run:()=>{ const r=c; if(r.hp) hp(r.hp,1); if(r.orb) orb(r.orb); if(r.gold) gold(r.gold); if(r.trust) trust(r.trust); for(const [w,v] of Object.entries(r.appr||{})) appr(w,v); if(r.gain) gain(r.gain); if(r.lose&&has(r.lose)) lose(r.lose); s.aiEv=null; return r.result }}))};
for(const a of Object.values(ACTS)) a.events.push(AI_EV);
Object.assign(KIND,{}); 
function maybeAiEv(){
  if(!aiOn()||aiEvBusy||!s||s.aiEv||s.phase!=='event'||Math.random()>0.16) return;
  aiEvBusy=true; const pov=s.pov==='ast';
  const recent=[...new Set(s.log.map(b=>b.loc).filter(Boolean))].slice(-3).join(', ');
  const inst=`너는 발더스 게이트 3 팬 텍스트 RPG의 사건 작가다. 지금 상황에 어울리는 짧은 돌발 사건 하나를 만든다. 원작 세계관과 인물 성격을 지켜라. 플레이어는 ${pov?'아스타리온(뱀파이어 스폰, 로그)':'게일(위저드, 가슴에 오브를 품음)'}이고 서술은 2인칭 “당신”, 과거형, 한국어. 동료끼리는 반말.
분위기: 소소하거나, 웃기거나, 조금 위험하거나, 동료와의 작은 순간. 메인 줄거리를 바꾸는 큰 사건(주요 인물의 죽음, 새 동료 합류 등)은 만들지 마라. 아스타리온과의 장면은 관계 단계만큼만 가깝게, 수위는 은근하게.
반드시 JSON 한 덩어리로만 답하라. 형식:
{"title":"6~12자 제목","loc":"장소","text":"150~300자 본문","choices":[{"l":"선택지 문장","result":"80~200자 결과 서술(재치 있게)","hp":0,"orb":0,"gold":0,"trust":0,"appr":{"동료이름":0},"gain":""}]}
선택지 2~3개. 수치 범위: hp -1~1, orb -1~1(${pov?'피의 허기':'오브 불안정'}; +는 나쁨), gold -30~40, trust -2~2(${pov?'게일':'아스타리온'}과의 신뢰), appr 값 -3~3(파티에 있는 동료만), gain은 작은 소모품 이름이나 빈 문자열. 선택지마다 득실이 달라야 한다.`;
  const ctx=`막: ${A().label} ${A().name}\n최근 장소: ${recent}\n파티: ${s.party.join(', ')||'없음'}\n가진 것: ${Object.keys(s.tags).slice(0,15).join(', ')}\n체력 ${s.hp}/${s.maxHp}, ${pov?'허기':'오브'} ${s.orb}/${ORB_MAX}, 금화 ${s.gold}\n${pov?'게일':'아스타리온'}과의 관계 단계: ${s.rstage||0}`;
  aiCall(inst,[{role:'user',content:ctx}],1400).then(t=>{
    const j=JSON.parse(String(t).replace(/^```json|```$/g,'').trim().replace(/^[^{]*/,'').replace(/[^}]*$/,''));
    if(!j||!j.text||!Array.isArray(j.choices)||j.choices.length<2) throw 0;
    const cl=(v,a,b)=>Math.max(a,Math.min(b,Math.round(+v||0)));
    j.choices=j.choices.slice(0,3).map(c=>({l:String(c.l||'').slice(0,60),result:String(c.result||'').slice(0,400),hp:cl(c.hp,-1,1),orb:cl(c.orb,-1,1),gold:cl(c.gold,-30,40),trust:cl(c.trust,-2,2),appr:Object.fromEntries(Object.entries(c.appr||{}).filter(([w])=>s.party.includes(w)).map(([w,v])=>[w,cl(v,-3,3)])),gain:String(c.gain||'').slice(0,16)}));
    j.title=String(j.title||'뜻밖의 일').slice(0,16); j.loc=String(j.loc||'길 위').slice(0,24); j.text=String(j.text).slice(0,600);
    for(const c of j.choices) if(c.gain&&!KIND[c.gain]){ KIND[c.gain]='item'; DESC[c.gain]=DESC[c.gain]||'뜻밖의 일에서 얻은 물건.' }
    if(s) { s.aiEv=j; save() }
  }).catch(()=>{}).finally(()=>{aiEvBusy=false});
}
const ALL_EV = Object.values(ACTS).flatMap(a=>a.events.filter(e=>!e.filler&&!e.ai));
const A = () => ACTS[s.act];
const byId = id => A().events.find(e=>e.id===id);
const nodeOf = (e,k) => k==='start' ? e : e.nodes[k];

function load(){ try{codex=JSON.parse(localStorage.getItem('gale-codex'))}catch(e){} codex = codex || {events:[],tarot:[],endings:[],runs:0,deaths:0}; codex.endings=codex.endings.map(k=>k==='2막 · 알았어, 라고 말하는 사이'?'2막 · 싫다고 해도 괜찮은 사이':k) }
function savedRun(){ try{const r=JSON.parse(localStorage.getItem('gale-run')); return r&&r.v===6&&['event','tarot','end'].includes(r.phase)?r:null}catch(e){return null} }
function save(){ try{localStorage.setItem('gale-codex',JSON.stringify(codex)); if(s) localStorage.setItem('gale-run',JSON.stringify(s))}catch(e){} }

/* ---------- flow ---------- */
const wOf = e => typeof e.w==='function'?e.w():(e.w??1);
function pick(){
  const evs=A().events;
  const part=A().part?A().part():'main', inPart=e=>e.part==='*'||(e.part||'main')===part;
  const m=evs.find(e=>e.at!==undefined && s.prog>=e.at && !s.seen.includes(e.id) && inPart(e) && (!e.cond||e.cond()));
  if(m) return m;
  const pool=evs.filter(e=>{
    if(e.at!==undefined || e.filler || e.id===s.cur || !inPart(e)) return false;
    if(e.rep){ if(s.steps-(s.last[e.id]??-99) < e.rep) return false }
    else if(s.seen.includes(e.id)) return false;
    return !e.cond || e.cond();
  }).map(e=>[e,wOf(e)]).filter(x=>x[1]>0);
  if(!pool.length) return evs.find(e=>e.filler);
  let r=Math.random()*pool.reduce((a,x)=>a+x[1],0);
  for(const [e,w] of pool){ if((r-=w)<=0) return e }
  return pool[0][0];
}
function pushBlock(b){ if(b.img){ const prev=[...s.log].reverse().find(x=>x.img); if(prev&&prev.img===b.img) b.img=null } s.page++; b.pg=s.page; s.log.push(b); if(s.log.length>8) s.log=s.log.slice(-8) }
function go(){
  if(s.prog>=A().len){ actEnd(); return }
  const e=pick(); s.cur=e.id;
  if(!codex.events.includes(e.id)) codex.events.push(e.id);
  pendingImg=null; const t0=e.text();
  pushBlock({title:e.t,loc:e.loc,img:pendingImg||e.sc,pre:null,fx:[],roll:null,text:t0}); pendingImg=null;
  s.view={node:'start',dead:null};
  s.phase='event'; animate=true; save(); render();
}
const ITEMUSE=[
 ['화염 두루마리',['fight','magic'],6,1,'화염 두루마리를 펼친다'],
 ['낡은 주문서 묶음',['magic'],4,1,'낡은 주문서에서 쓸 만한 주문을 찢어 쓴다'],
 ['금고의 두루마리',['magic','fight'],5,1,'금고의 두루마리를 읽는다'],
 ['마력이 깃든 반지',['magic'],4,1,'반지의 남은 마력을 짜낸다'],
 ['그림자 망령의 정수',['magic','fight'],4,1,'망령의 정수를 깨뜨린다'],
 ['말러스의 수술칼',['fight','sneak'],4,1,'말러스의 수술칼을 던진다'],
 ['바알의 단검',['fight','sneak'],4,1,'바알의 단검을 휘두른다'],
 ['스틸 워치 부품',['fight'],3,1,'스틸 워치 부품으로 즉석 폭탄을 만든다'],
 ['게링고스의 금화 주머니',['talk'],5,1,'금화 주머니를 슬쩍 쥐여 준다'],
 ['와인',['talk'],3,1,'와인 한 병을 꺼내 분위기를 푼다'],
 ['비단 손수건',['talk'],3,1,'비단 손수건을 정중히 건넨다'],
 ['향수병',['talk','sneak'],3,1,'향수를 뿌려 정신을 흐린다'],
 ['고블린 부락 지도',['sneak'],3,0,'고블린 부락 지도를 펼친다',[1]],
 ['몰의 지도',['sneak'],3,0,'몰의 지도에서 샛길을 찾는다',[1]],
 ['도시 지도',['sneak'],3,0,'도시 지도에서 뒷골목을 찾는다',[3]],
 ['양치기의 방울',['talk','magic'],3,1,'양치기의 방울을 흔든다'],
 ['네티의 독',['fight'],4,1,'칼날에 네티의 독을 바른다'],
 ['로로아칸의 마법서',['magic'],5,1,'로로아칸의 마법서에서 주문을 훔쳐 쓴다']
];
const CATS={fight:['레이젤','카를라크','윌','아다만틴 갑옷','라샌더의 피','기스양키 반판 갑옷','애도의 서리','분노','레이젤의 검술'],talk:['낭만주의자','강력한 직감','하퍼의 친구','교활함','리빙턴의 감사'],magic:['위저드','마법적 재능','고대 네더릴 지식','미스트라의 메아리','사령술'],sneak:['아스타리온','교활함','강력한 직감']};
const catOf=c=>{const b=(c.dice&&c.dice.b)||[];return Object.keys(CATS).filter(k=>b.some(x=>CATS[k].includes(x)))};
function withItems(cs){ if(!s) return cs; const out=[]; let n=0; const used=new Set(cs.flatMap(c=>c.req?[].concat(c.req):[]));
  for(const c of cs){ out.push(c); if(!c.dice||c.useItem||n>=3) continue; const cats=catOf(c); if(!cats.length) continue;
    const opts=ITEMUSE.filter(([k,cs2,,,,acts])=>has(k)&&(!acts||acts.includes(s.act))&&!used.has(k)&&cs2.some(x=>cats.includes(x))&&!(c.dice.b||[]).includes(k)).sort((a,b)=>b[2]-a[2]).slice(0,1);
    for(const [k,,v,cons,verb] of opts){ used.add(k); n++; const base=c.dice.dc;
      out.push(Object.assign({},c,{l:`${verb} · ${c.l}`,tag:`${k}${cons?' 소모':''}`,useItem:k,consume:!!cons,dice:Object.assign({},c.dice,{dc:()=>(typeof base==='function'?base():base)-v})})) } }
  return out }
const choicesOf = n => withItems(typeof n.ch==='function' ? n.ch() : (n.ch||[]));
const reqs = c => c.req ? [].concat(c.req) : [];
const usable = c => reqs(c).every(has) && (!c.need || c.need()) && (!c.ok || c.ok());
const bonusOf = c => c.dice.b.filter(has);
function modOf(c){
  const H=s.hard, bon=bonusOf(c);
  const eq=Object.values(EQ()).filter(k=>(EQUIP[k]||{}).dice).map(k=>[k,EQUIP[k].dice]);
  const st=Object.entries(DICE).filter(([k])=>has(k));
  const tb=bon.filter(k=>MATES[k]&&k!=='타라').map(k=>[k+' 신뢰',trustBonus(k)]).filter(x=>x[1]>0);
  const sum=a=>a.reduce((x,[,v])=>x+v,0), cap=(v,m)=>Math.max(Math.min(v,m),Math.min(v,0));
  const parts=[['동료',bon.length?Math.min((H?2:3)+(bon.length-1),H?3:4):0],['장비',cap(sum(eq),H?3:4)],['축복',cap(sum(st),H?3:4)],['신뢰',cap(sum(tb),H?2:3)]].filter(x=>x[1]);
  return {mod:sum(parts),parts,names:bon.concat(eq.map(x=>x[0]),st.map(x=>x[0]),tb.map(x=>x[0]))};
}
const dcOf = c => (typeof c.dice.dc==='function'?c.dice.dc():c.dice.dc)+(A().dcUp||0)+(s&&s.hard?4:0);

function choose(i){
  const e=byId(s.cur), n=nodeOf(e,s.view.node), c=choicesOf(n)[i];
  if(!c || !usable(c)) return;
  fx=[]; pendingImg=null; let ok=true, roll=null;
  if(c.useItem){ if(c.consume) lose(c.useItem); fx.push(['down',`${c.useItem}${c.consume?'을(를) 썼다':' 활용'}`]) }
  if(c.dice){
    const d=1+Math.floor(Math.random()*20), M=modOf(c), mod=M.mod, dc=dcOf(c);
    ok = d===20 || (d!==1 && d+mod>=dc);
    roll={d,mod,dc,ok,bon:M.parts.map(([k,v])=>`${k} ${v>0?'+':''}${v}`)};
    for(const k of ONESHOT) if(has(k)){ s.tags[k]=0; delete s.tags[k]; fx.push(['down',`${k} 소진`]) }
  }
  let text=c.run?c.run(ok):'';
  let nx=typeof c.go==='function'?c.go(ok):c.go;
  if(nx && !e.nodes[nx]) nx=null;
  if(!nx){
    if(!s.seen.includes(e.id)) s.seen.push(e.id);
    s.last[e.id]=s.steps; if(!e.noProg){ s.prog++; s.steps++ }
    if(!e.noTick&&!e.noProg&&A().onStep) A().onStep();
    if(!e.noTick&&!e.noProg){ const iv=(A().hunger||6)-(s.hard?2:0)+(has('미스트라의 메아리')?2:0)+eqSum('hunger')+Object.entries(HUNGERB).reduce((a,[k,v])=>a+(has(k)?v:0),0); if(s.steps%iv===0){ fx.push(['down','오브가 굶주린다']); orb(1) } }
  }
  let dead=null;
  if(s.orb>=ORB_MAX){
    const food=Object.keys(s.tags).filter(k=>FEED[k]);
    if(food.length){ const k=food[Math.floor(Math.random()*food.length)]; lose(k); orb(-feedAmt(k),1); fx.push(['down',`오브가 ${k}을(를) 집어삼켰다`,1]); text=(text?text+'\n\n':'')+`가슴이 터질 듯 부풀어 오른 순간, 배낭 속 ${k}이(가) 저절로 빛을 잃고 바스러졌다. 오브가 그것을 집어삼켰다. 간신히, 이번에도.` }
    else dead='orb';
  }
  else if(s.hp<=0){
    if(has('강인함')&&!s.flags._tough){ s.flags._tough=1; s.hp=1; fx.push(['up','강인함 · 쓰러지기 직전에 버텨 냈다',1]) }
    else if(!s.hard && !s.flags['guard_'+s.act] && s.party.some(p=>GUARD[p]&&(s.appr[p]||0)>=35)){ const g=s.party.filter(p=>GUARD[p]&&(s.appr[p]||0)>=35).sort((a,b)=>(s.appr[b]||0)-(s.appr[a]||0))[0]; s.flags['guard_'+s.act]=g; s.hp=1; fx.push(['up',`${g}이(가) 대신 막아섰다`,1]); text=(text?text+'\n\n':'')+GUARD[g] }
    else if(has('위더스의 가호')){ lose('위더스의 가호'); s.hp=2; fx.push(['up','위더스가 당신을 일으켜 세웠다',1]) }
    else dead='hp';
  }
  const nn = nx && e.nodes[nx];
  if(nn && nn.text){ var _t=nn.text(); }
  const RM=RMc(); if(RM){ const st=RM.stage(); if(st>(s.rstage||0)){ s.rstage=st; fx.push(['love',`${RM.who} · ${RM.stages[st-1]}`,'love']) } }
  if(nn && nn.text){ const t=_t; text = text ? text+'\n\n'+t : t }
  checkChal('step'); if(!dead&&text) text+=quip(e,c,ok);
  pushBlock({img:pendingImg||(nn&&nn.sc)||null,pre:c.l,fx,roll,text}); pendingImg=null;
  s.view={node:dead?null:nx,dead};
  s.phase='event'; animate=true; save(); render(); maybeAiEv();
}
function cont(){
  if(s.chat&&!s.chat.done){ openSheet('chat'); return }
  if(s.view.dead){ s.phase='death'; s.deadBy=s.view.dead; codex.deaths++; coins(1); checkAch('death'); animate=true; save(); render(); return }
  go();
}
function actEnd(){
  const r=A().end(); if(A().endx){ const x=A().endx.flatMap(f=>f()); r.lines.splice(Math.max(0,r.lines.length-2),0,...x) }
  s.phase='end'; s.ending=r.title; s.endLines=r.lines; s.endImg=r.img||null;
  if(!A().wip){ coins((A().final?5:2)*(s.hard?2:1)); for(const k0 of (r.keys||[s.act>100?`아스타리온 ${s.act-100}막 · ${r.title}`:`${s.act}막 · ${r.title}`])){ const key=s.hard?k0+' ★':k0; if(!codex.endings.includes(key)){ codex.endings.push(key); coins(1) } } } checkAch('end'); checkChal('end');
  animate=true; save(); render();
}
function newGame(hard,pov){
  s=fresh(); s.hard=hard===true; s.pov=pov==='ast'?'ast':'gale'; if(s.pov==='ast'){ s.act=101; s.tags={'로그':1,'교활함':1,'치유 물약':1}; s.party=[]; s.appr={}; s.flags.mask=8 } codex.runs++; lastStats=null; ui.shop=0;
  const cart=(codex.cart||[]).map(id=>WSHOP.find(w=>w.id===id)).filter(Boolean); fx=[]; cart.forEach(w=>w.fn()); fx=[]; codex.cart=[]; if(cart.length) s.flags._cart=1; pickChal();
  closeSheet(); scrollTo(0,0); go(); toasts((cart.length?['위더스가 챙겨 준 짐: '+cart.map(w=>w.nm).join(', ')]:[]).concat(s.chal?['이번 회차 목표 · '+s.chal]:[]));
}
function flip(i){ s.flipped[i]=true; const k=s.cards[i]; if(!codex.tarot.includes(k)) codex.tarot.push(k); save(); render() }
function begin(){ fx=[]; s.cards.forEach(k=>TAROT[k].fn()); fx=[]; go() }

/* ---------- scenes ---------- */
function sceneDark(t){
  if(t.startsWith('card:')&&!t.includes('the_')&&!['strength','death','justice','temperance','judgement','wheel_of_fortune'].includes(t.split(':')[1])){ const [,num,nm]=t.split(':');
    return `<svg viewBox="0 0 360 180" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><defs><radialGradient id="cg"><stop offset="0" stop-color="#3a3360" stop-opacity=".9"/><stop offset="1" stop-color="#0d0b18" stop-opacity="0"/></radialGradient><linearGradient id="cf" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#2a2f3a"/><stop offset="1" stop-color="#161a21"/></linearGradient></defs><rect width="360" height="180" fill="#0d0b18"/><circle cx="180" cy="90" r="120" fill="url(#cg)"/>${Array.from({length:26},(_,i)=>`<circle cx="${(i*71)%360}" cy="${(i*37)%180}" r="${i%4?0.9:1.6}" fill="#d9d2f0" opacity=".5"/>`).join('')}<g transform="rotate(-3 180 90)"><rect x="138" y="18" width="84" height="144" rx="7" fill="url(#cf)" stroke="#cdb67c" stroke-width="1.2"/><rect x="144" y="24" width="72" height="132" rx="4" fill="none" stroke="#cdb67c" stroke-opacity=".45"/><text x="180" y="46" text-anchor="middle" fill="#cdb67c" font-size="13" font-family="Nanum Myeongjo,serif" letter-spacing="2">${num}</text><circle cx="180" cy="90" r="20" fill="none" stroke="#86cfc3" stroke-opacity=".8"/><path d="M180 70 L184 86 L200 90 L184 94 L180 110 L176 94 L160 90 L176 86Z" fill="#86cfc3" opacity=".75"/><text x="180" y="140" text-anchor="middle" fill="#e6dfd1" font-size="14" font-weight="700" font-family="Nanum Myeongjo,serif">${nm}</text></g></svg>` }
  const C={beach:['#1f2c36','#0e141a','#0b1014'],forest:['#1a2621','#0c1311','#08100d'],ruin:['#24222c','#121118','#0b0a0f'],camp:['#251c1a','#110d0c','#0b0908'],cave:['#151b23','#0a0d11','#06080a'],road:['#212934','#10141a','#0b0e12'],fire:['#3a1d14','#1a0d09','#0d0705'],village:['#232628','#111315','#0a0b0c'],dream:['#1d1a2c','#0d0b18','#07060e'],swamp:['#1b231e','#0d120f','#070a08'],city:['#232a3a','#121622','#0a0d14'],tower:['#1e1a2c','#0e0c18','#08070e'],nautiloid:['#2a1626','#140a14','#0a050a']}[t]||['#212934','#10141a','#0b0e12'];
  let fg='';
  const ridge=`<path d="M0 120 L40 96 L80 108 L130 82 L180 104 L230 88 L290 106 L360 90 L360 180 L0 180Z" fill="${C[1]}"/>`;
  const noMoon=['cave','fire','dream','nautiloid'].includes(t);
  const moon=noMoon?'':`<circle cx="292" cy="40" r="15" fill="#d8d1c2" opacity=".55"/><circle cx="292" cy="40" r="34" fill="#d8d1c2" opacity=".06"/>`;
  const glow=(x,y,r,c)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="url(#gl${c})"/>`;
  const house=(x,w,h)=>`<path d="M${x} 168 L${x} ${168-h} L${x+w/2} ${168-h-w*.45} L${x+w} ${168-h} L${x+w} 168Z" fill="${C[2]}"/>`;
  if(t==='beach') fg=`<rect y="124" width="360" height="56" fill="#0d151b"/><path d="M0 132 Q90 126 180 134 T360 130" stroke="#3b4b55" fill="none" opacity=".5"/>${glow(226,112,60,'w')}<path d="M140 136 Q170 70 236 66 Q296 64 318 130 Z" fill="${C[2]}"/><path d="M236 66 Q250 30 280 22 M206 74 Q196 40 172 30 M270 80 Q312 60 336 70" stroke="${C[2]}" stroke-width="5" fill="none" stroke-linecap="round"/><path d="M0 160 Q120 146 360 156 L360 180 L0 180Z" fill="#141210"/>`;
  if(t==='forest'||t==='swamp'){ const xs=[18,62,104,250,292,334]; fg=`<rect width="360" height="180" fill="url(#mist)"/>`+xs.map((x,i)=>`<path d="M${x-6-i%2*3} 180 L${x-3} 40 L${x+3} 40 L${x+6+i%2*3} 180Z" fill="${C[2]}"/><path d="M${x} 70 Q${x+24} 54 ${x+36} 60 M${x} 90 Q${x-22} 76 ${x-34} 82" stroke="${C[2]}" stroke-width="3" fill="none"/>`).join('')+(t==='swamp'?`<rect y="150" width="360" height="30" fill="#141c18"/><path d="M120 160 Q180 154 240 160" stroke="#3b4a40" fill="none"/>${house(150,60,30)}`:`<path d="M0 166 Q180 150 360 166 L360 180 L0 180Z" fill="${C[2]}"/>`); }
  if(t==='ruin') fg=`<path d="M110 180 L110 70 Q180 10 250 70 L250 180 L232 180 L232 78 Q180 34 128 78 L128 180Z" fill="${C[2]}"/>`+[40,76,284,318].map((x,i)=>`<path d="M${x} 180 L${x} ${60+i*14} L${x+8} ${54+i*14} L${x+18} ${62+i*14} L${x+18} 180Z" fill="${C[2]}"/>`).join('')+glow(180,140,46,'v')+`<path d="M0 168 L360 168 L360 180 L0 180Z" fill="${C[2]}"/>`;
  if(t==='camp') fg=glow(180,140,90,'w')+`<path d="M50 160 L96 92 L142 160Z" fill="${C[2]}"/><path d="M96 92 L96 160" stroke="#3a2c26"/><path d="M166 152 L194 146 M164 146 L196 154" stroke="#2c201b" stroke-width="5" stroke-linecap="round"/><path class="flame" d="M180 146 Q168 128 178 112 Q182 126 188 120 Q196 134 180 146Z" fill="#e0a25a"/><path d="M180 146 Q174 134 180 126 Q186 136 180 146Z" fill="#f4d79a"/><path d="M0 162 Q180 150 360 162 L360 180 L0 180Z" fill="${C[2]}"/><circle cx="262" cy="150" r="10" fill="${C[2]}"/><path d="M252 160 Q262 128 272 160Z" fill="${C[2]}"/>`;
  if(t==='cave') fg=`<path d="M0 0 L360 0 L360 180 L300 180 Q300 60 180 50 Q60 60 60 180 L0 180Z" fill="${C[2]}"/>`+[[96,150],[118,160],[250,154],[270,162],[230,166]].map(([x,y])=>`<circle cx="${x}" cy="${y-10}" r="22" fill="url(#glv)" opacity=".7"/><path d="M${x-8} ${y-8} Q${x} ${y-20} ${x+8} ${y-8}Z" fill="#86cfc3" opacity=".8"/><path d="M${x} ${y-8} L${x} ${y}" stroke="#86cfc3" opacity=".6"/>`).join('');
  if(t==='road') fg=`<path d="M150 180 Q190 140 176 120 Q164 104 196 92 L204 92 Q180 108 194 124 Q214 150 220 180Z" fill="#3a3832" opacity=".55"/><path d="M262 166 L262 112" stroke="${C[2]}" stroke-width="4"/><path d="M246 116 L284 112 L290 120 L250 124Z" fill="${C[2]}"/><path d="M0 164 Q100 150 160 160 M230 160 Q300 150 360 160 L360 180 L0 180Z" fill="${C[2]}"/>`;
  if(t==='fire') fg=glow(180,110,140,'w')+house(70,90,60)+house(190,110,70)+`<path class="flame" d="M200 98 Q214 60 230 80 Q238 50 256 74 Q268 56 276 92Z" fill="#e0843f" opacity=".85"/><path d="M90 108 Q100 82 112 96 Q120 74 134 104Z" fill="#e0843f" opacity=".75"/><path d="M0 168 L360 168 L360 180 L0 180Z" fill="${C[2]}"/>`;
  if(t==='village') fg=house(30,60,40)+house(110,70,54)+`<path d="M262 168 L270 70 L286 70 L294 168Z" fill="${C[2]}"/><path d="M278 76 L250 40 M278 76 L318 50 M278 76 L300 116 M278 76 L246 100" stroke="${C[2]}" stroke-width="5"/><path d="M0 168 L360 168 L360 180 L0 180Z" fill="${C[2]}"/>`;
  if(t==='city') fg=[[10,40,60],[52,30,84],[86,44,52],[134,26,96],[164,40,70],[208,34,58],[246,28,90],[278,42,64],[320,36,74]].map(([x,w,h],i)=>`<rect x="${x}" y="${168-h}" width="${w}" height="${h}" fill="${C[2]}"/>${i%2?`<path d="M${x} ${168-h} L${x+w/2} ${150-h} L${x+w} ${168-h}Z" fill="${C[2]}"/>`:''}${Array.from({length:3},(_,j)=>`<rect x="${x+6+j*9}" y="${178-h+j*11}" width="3" height="4" fill="#e3c27a" opacity="${(i+j)%3?0.15:0.7}"/>`).join('')}`).join('')+`<rect y="166" width="360" height="14" fill="#0b0f16"/><path d="M0 172 Q90 168 180 173 T360 171" stroke="#3a4660" opacity=".5" fill="none"/>`;
  if(t==='tower') fg=`<path d="M164 180 L170 52 L190 52 L196 180Z" fill="${C[2]}"/><path d="M162 56 L180 20 L198 56Z" fill="${C[2]}"/>${glow(180,82,34,'w')}<rect x="176" y="76" width="8" height="12" rx="4" fill="#f0c879"/><path d="M0 168 Q180 156 360 168 L360 180 L0 180Z" fill="${C[2]}"/>${Array.from({length:14},(_,i)=>`<circle cx="${(i*83)%360}" cy="${(i*29)%90}" r="1" fill="#d9d2f0" opacity=".5"/>`).join('')}`;
  if(t==='nautiloid') fg=glow(180,80,140,'v')+`<path d="M70 96 Q120 40 210 46 Q290 52 312 92 Q260 110 190 104 Q120 112 70 96Z" fill="${C[2]}"/><path d="M110 98 Q96 140 70 160 M150 104 Q148 146 128 172 M200 104 Q210 140 232 166 M250 100 Q276 130 300 140" stroke="${C[2]}" stroke-width="6" fill="none" stroke-linecap="round"/><path d="M164 168 L170 120 L190 120 L196 168Z" fill="#07060c"/><rect x="176" y="132" width="8" height="10" fill="#f0c879" opacity=".8"/><path d="M180 104 L180 128" stroke="#b9a7e8" stroke-width="2" opacity=".6"/><path d="M0 170 L360 170 L360 180 L0 180Z" fill="#07060c"/>`;
  if(t==='dream') fg=glow(180,90,120,'v')+Array.from({length:22},(_,i)=>`<circle cx="${(i*67)%360}" cy="${(i*41)%170}" r="${i%3?1:1.8}" fill="#cfc8e8" opacity=".6"/>`).join('')+`<path d="M164 170 Q170 110 180 92 Q190 110 196 170Z" fill="#d9d2f0" opacity=".25"/><circle cx="180" cy="82" r="10" fill="#d9d2f0" opacity=".3"/>`;
  return `<svg viewBox="0 0 360 180" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><defs><linearGradient id="sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${C[0]}"/><stop offset="1" stop-color="${C[1]}"/></linearGradient><radialGradient id="glw"><stop offset="0" stop-color="#e3954f" stop-opacity=".55"/><stop offset="1" stop-color="#e3954f" stop-opacity="0"/></radialGradient><radialGradient id="glv"><stop offset="0" stop-color="#86cfc3" stop-opacity=".45"/><stop offset="1" stop-color="#86cfc3" stop-opacity="0"/></radialGradient><linearGradient id="mist" x1="0" y1="0" x2="0" y2="1"><stop offset=".5" stop-color="#9fb3aa" stop-opacity="0"/><stop offset="1" stop-color="#9fb3aa" stop-opacity=".18"/></linearGradient></defs><rect width="360" height="180" fill="url(#sky)"/>${moon}${['cave','dream'].includes(t)?'':ridge}${fg}</svg>`;
}

const SCENE_IMG=['camp','road','ruin','forest','tower','nautiloid','cave','dream','fire','swamp','city','beach','village','scratch','owlbear','galeast','tara','soup','cat','nightsong','gauntlet','shadow','lastlight','colony','moonrise','sussur','myconid','creche','arcane','rosymorn','thorm','forge','mpass','dawn','sunrise_ast','rivington','szarr','circus','elfsong','wyrmsrock','netherbrain','hope','withers','grave','stormshore','bhaal','emperor','sundries','orin','brainmind','githraid','ironthrone','foundry','lastnight','grief','sharess','redvow','crimson','waterqueen','redhammer','end_fall','end_star','end_eternal','end_road','end_home','ast_scars','astmeet','crypt','vlaakith','elminster','ethel','camprest','githpatrol','karlachmeet','withershop','laezelcage','astletter','shpod','library','harpy','waukeen','thaniel','siege','mizora','goblinthrone','halsincage','cistern','lantern','grovebattle','reithwin','openhand','devilsfee','sewer','gale_waves'];
const PAL={'#1f2c36':'#f2ebe0','#0e141a':'#d8cbb8','#0b1014':'#7a6a5d','#1a2621':'#eeeadb','#0c1311':'#cfc8b1','#08100d':'#6a6852','#24222c':'#efe8e6','#121118':'#d2c6c2','#0b0a0f':'#625866','#251c1a':'#f3e6d6','#110d0c':'#dcc6ad','#0b0908':'#6d5444','#151b23':'#ebe8e2','#0a0d11':'#cfc9be','#06080a':'#58554f','#212934':'#f1ebe1','#10141a':'#d6cbbb','#0b0e12':'#72655a','#3a1d14':'#f6dfc8','#1a0d09':'#e2c0a0','#0d0705':'#6f4a37','#232628':'#efebe4','#111315':'#d3cbbf','#0a0b0c':'#685d55','#1d1a2c':'#eee8f4','#0d0b18':'#ddd3ea','#07060e':'#7d6f99','#1b231e':'#eceadd','#0d120f':'#cdcbb6','#070a08':'#5d6150','#232a3a':'#eceaf0','#121622':'#d2d0db','#0a0d14':'#6e6a7c','#1e1a2c':'#eee9f3','#0e0c18':'#d7cfe3','#08070e':'#6f6488','#2a1626':'#f1e5ec','#140a14':'#dcc5d1','#0a050a':'#6e5266','#0d151b':'#cdd6d6','#3b4b55':'#90a3aa','#141210':'#8a7868','#3a3832':'#bba892','#3a2c26':'#5b4637','#2c201b':'#5b4637','#07060c':'#584c6c','#0b0f16':'#bec4cf','#3a4660':'#8b95ab','#141c18':'#b9c1b0','#3b4a40':'#8d9b8a','#9fb3aa':'#ffffff','#d8d1c2':'#fffbf2','#d9d2f0':'#9c8fbf','#cfc8e8':'#9c8fbf','#86cfc3':'#4b9a8f','#3a3360':'#cfc3e6','#2a2f3a':'#fffaf0','#161a21':'#efe5d4','#e6dfd1':'#3a2d27'};
function scene(t){ if(t.startsWith('card:')&&t.includes('|')) return `<div class="cardpair">${t.split('|').map(x=>scene(x)).join('')}</div>`; if(SCENE_IMG.includes(t)) return `<img class="scene-img${(/^(gale_|ast_)/.test(t)||['karlachmeet','laezelcage','githpatrol'].includes(t))?' portrait':''}" src="assets/scene/${t}.webp" alt="">`; if(t.startsWith('card:')){ const [,img,nm]=t.split(':'); if(/^[a-z_]+$/.test(img)) return `<img class="card-img" src="assets/tarot/${img}.webp" alt="${nm}">` } if(t.startsWith('ast:')) return `<img class="face-img" src="assets/ast_${t.slice(4)}.webp" alt="아스타리온">`; return sceneDark(t).replace(/#[0-9a-f]{6}/g,h=>PAL[h]||h) }

/* ---------- typing, scrolling & toasts ---------- */
const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
let typing=null, tgt=null, rafS=0;
const TOPGAP=96;
function dockOffset(){ const p=$('#panel'); if(!p||p.hidden) return 0; return $('#tabs').offsetHeight+57 }
function botGap(){ const d=document.querySelector('.choices.dock.show'); return dockOffset()+(d?d.offsetHeight:0)+18 }
function dock(box){ if(!box) return; box.classList.add('dock'); box.style.bottom=dockOffset()+'px' }
function settle(box){ const pad=document.querySelector('.tailpad'); if(pad) pad.style.height=Math.max(pad.offsetHeight,box.offsetHeight+24)+'px'; const last=[...document.querySelectorAll('.blk.cur .story > *, .page .story > *, .page .fx')].pop(); if(last) keepVisible(last) }
function glide(){ if(tgt==null) return; const y=scrollY, max=document.documentElement.scrollHeight-innerHeight, t=Math.min(tgt,max), d=t-y;
  if(Math.abs(d)<0.6){ tgt=null; return } scrollTo(0,y+d*0.09); rafS=requestAnimationFrame(glide) }
function aim(y){ if(reduce){ scrollTo(0,y); return } tgt=Math.max(y,tgt??-1e9); cancelAnimationFrame(rafS); rafS=requestAnimationFrame(glide) }
function keepVisible(el,extra=0){ const r=el.getBoundingClientRect(), lim=innerHeight-botGap()-extra; if(r.bottom>lim) aim(scrollY+r.bottom-lim) }
['wheel','touchstart'].forEach(ev=>addEventListener(ev,()=>{tgt=null},{passive:true}));
function typeOut(root, done){
  const items=[...root.querySelectorAll('[data-t],.fig')];
  const ps=items.filter(x=>x.dataset.t!==undefined);
  ps.forEach(p=>p.textContent='');
  let ii=0, ci=0, last=performance.now(), acc=0;
  const CPS=46;
  const finish=()=>{ cancelAnimationFrame(typing&&typing.raf); clearTimeout(typing&&typing.to); ps.forEach(p=>p.textContent=p.dataset.t); items.forEach(x=>x.classList.add('in')); typing=null; done() };
  const step=now=>{
    acc+=(now-last)/1000*CPS; last=now;
    while(acc>=1 && ii<items.length){
      const el=items[ii];
      if(el.classList.contains('fig')){ el.classList.add('in'); ii++; acc=0; keepVisible(el); typing.to=setTimeout(()=>{last=performance.now();typing.raf=requestAnimationFrame(step)},850); return }
      const full=el.dataset.t; ci++; acc--;
      if(ci>=full.length){ el.textContent=full; ii++; ci=0; acc-=7 }
      else el.innerHTML=esc(full.slice(0,Math.max(0,ci-3)))+`<span class="fresh">${esc(full.slice(Math.max(0,ci-3),ci))}</span>`;
      keepVisible(el);
    }
    if(ii>=items.length) return finish();
    typing.raf=requestAnimationFrame(step);
  };
  typing={finish,raf:0,to:0};
  if(reduce || !items.length) return finish();
  typing.raf=requestAnimationFrame(t=>{last=t;step(t)});
}
const esc = t => t.replace(/[&<>]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;'}[c]));
function toasts(list){
  const box=$('#toasts'); if(!box) return;
  list.forEach((t,i)=>setTimeout(()=>{
    const d=document.createElement('div'); d.className='toast'+(t.love?' love':''); d.textContent=t.t||t; while(box.children.length>=3) box.firstChild.remove(); box.appendChild(d);
    setTimeout(()=>d.classList.add('out'),1500); setTimeout(()=>d.remove(),2100);
  },350+i*380));
}

/* ---------- render ---------- */
const $ = q => document.querySelector(q);
const pAttr = p => p.replace(/&/g,'&amp;').replace(/"/g,'&quot;').replace(/</g,'&lt;');
const paraHTML = (t,empty) => t.split('\n\n').filter(Boolean).map(p=>`<p data-t="${pAttr(p)}">${empty?'':esc(p)}</p>`).join('');
const HEART_OUT=`<path d="M11.917 20.167H10.083V18.333H11.917V20.167ZM10.083 18.333H8.25V16.5H10.083V18.333ZM13.75 18.333H11.917V16.5H13.75V18.333ZM8.25 16.5H6.41699V14.667H8.25V16.5ZM15.583 16.5H13.75V14.667H15.583V16.5ZM6.41699 14.667H4.58301V12.833H6.41699V14.667ZM17.417 14.667H15.583V12.833H17.417V14.667ZM4.58301 12.833H2.75V11H4.58301V12.833ZM19.25 12.833H17.417V11H19.25V12.833ZM2.75 11H0.916992V5.5H2.75V11ZM21.083 11H19.25V5.5H21.083V11ZM11.917 7.33301H10.083V5.5H11.917V7.33301ZM4.58301 5.5H2.75V3.66699H4.58301V5.5ZM10.083 5.5H8.25V3.66699H10.083V5.5ZM13.75 5.5H11.917V3.66699H13.75V5.5ZM19.25 5.5H17.417V3.66699H19.25V5.5ZM8.25 3.66699H4.58301V1.83301H8.25V3.66699ZM17.417 3.66699H13.75V1.83301H17.417V3.66699Z" fill="#352923"/>`;
const HEART_IN=`<path d="M2.75 3.67H8.25V5.5H10.08V7.33H11.92V5.5H13.75V3.67H19.25V11H17.42V12.83H15.58V14.67H13.75V16.5H11.92V18.33H10.08V16.5H8.25V14.67H6.42V12.83H4.58V11H2.75Z" fill="#c9493e"/>`;
const ORB_PTS=[[8.25,4.58],[8.25,17.42],[6.42,5.5],[6.42,16.5],[4.58,7.33],[4.58,14.67],[10.08,4.58],[10.08,2.75],[11.92,1.83],[13.75,1.83],[15.58,2.75],[17.42,1.83],[10.08,17.42],[11.92,4.58],[11.92,17.42],[13.75,18.33],[15.58,18.33],[17.42,17.42],[13.75,5.5],[13.75,16.5],[15.58,7.33],[17.42,7.33],[19.25,6.42],[15.58,14.67],[3.67,9.17],[16.5,9.17],[3.67,11],[1.83,14.67],[4.58,16.5],[2.75,16.5],[0.92,16.5],[16.5,11],[3.67,12.83],[16.5,12.83],[18.33,12.83],[20.17,11.92]];
const ORB_OUT=ORB_PTS.map(([x,y])=>`<rect x="${x}" y="${y}" width="1.84" height="1.84" fill="#352923"/>`).join('');
const heartSVG=on=>`<svg viewBox="0 0 22 22" class="${on?'on':''}" style="opacity:${on?1:.25}">${HEART_OUT}</svg>`;
const orbSVG=(on,hot)=>`<svg viewBox="0 0 22 22" class="${on?'on':''}" style="opacity:${on?1:.25}">${ORB_OUT}</svg>`;
function topbar(){
  const t=$('#top'); t.hidden=false; $('#panel').hidden=false; $('#fade').hidden=false;
  const L=A().len, now={hp:s.hp,orb:s.orb,gold:s.gold};
  const ch=k=>lastStats&&lastStats[k]!==now[k]?' flash':'';
  t.className='top'+(s.orb>=ORB_MAX-1?' orbhot':'')+(s.pov==='ast'?' blood':'');
  t.innerHTML=`<div class="portrait"><div class="torn"></div><img src="${s.pov==='ast'?'assets/ast_neutral.webp':'assets/gale.webp'}" alt="${s.pov==='ast'?'아스타리온':'게일'}"></div>
  <div class="meters"><div class="icons hearts${ch('hp')}" aria-label="체력 ${s.hp}/${s.maxHp}">${Array.from({length:s.maxHp},(_,i)=>heartSVG(i<s.hp)).join('')}</div>
  <div class="icons orbs${ch('orb')}" aria-label="${s.pov==='ast'?'피의 허기':'오브 불안정'} ${s.orb}/${ORB_MAX}">${Array.from({length:ORB_MAX},(_,i)=>orbSVG(i<s.orb,s.orb>=ORB_MAX-1)).join('')}</div></div>
  <div class="side"><div class="g${ch('gold')}">${s.gold} G</div>${s.pov==='ast'?`<div class="mask">가면 ${s.flags.mask??0}</div>`:''}<div class="act">${s.hard?'★ ':''}${A().label} · ${Math.min(s.prog,L)}/${L}</div><div class="prog"><i style="width:${Math.min(100,s.prog/L*100)}%"></i></div></div>`;
  lastStats=now;
  drawRecent();
}
function drawRecent(){
  const r=$('#recent'); const list=s.recent.filter(k=>s.tags[k]).slice(0,3);
  r.innerHTML=list.length?list.map(k=>`<button data-k="${k}">${k}${s.tags[k]>1?` ×${s.tags[k]}`:''}</button>`).join(''):'<span class="empty">아직 얻은 것이 없다</span>';
  r.querySelectorAll('button').forEach(b=>b.onclick=()=>{openSheet('bag');ui.sel=b.dataset.k;drawSheet()});
}
function blockHTML(b,cur,anim){
  const R=b.roll;
  const rl=R?`<div class="roll">d20 ${R.d}${R.mod?` ${R.mod>0?'+':'−'} ${Math.abs(R.mod)}`:''} = ${R.d+R.mod} / DC ${R.dc} · ${R.d===20?'대성공':R.d===1?'대실패':R.ok?'성공':'실패'}${R.bon.length?` <small>(${R.bon.join(', ')})</small>`:''}</div>`:'';
  const pre=b.pre?`<div class="pre"><div class="was">${esc(b.pre)}</div>${rl}${b.fx.map(([k,t])=>`<div class="${k}">${esc(t)}</div>`).join('')}</div>`:'';
  const fig=b.img?`<figure class="fig${anim?'':' in'}">${scene(b.img)}</figure>`:'';
  const ps=(b.text||'').split('\n\n').filter(Boolean);
  const body=ps.length?ps.map((p,j)=>`<p data-t="${pAttr(p)}">${anim?'':esc(p)}</p>`+(j===0?fig:'')).join(''):fig;
  return `<section class="blk${cur?' cur':''}">${b.title?`<div class="ev"><p class="loc">〈${b.loc}〉</p></div>`:''}${pre}<div class="story">${body}</div></section>`;
}
function render(){
  const m=$('#main');
  if(typing){ cancelAnimationFrame(typing.raf); clearTimeout(typing.to); typing=null }
  if(!s || s.phase==='title'){
    $('#top').hidden=true; $('#panel').hidden=true; $('#fade').hidden=true; closeSheet();
    const c=savedRun();
    if(ui.select){ const sl=ui.select;
      const card=(k,nm,img,sub,lock)=>`<button class="pov${sl.pov===k?' on':''}${lock?' locked':''}" data-pov="${k}" ${lock?'data-lock="1"':''}><img src="${img}" alt=""><b>${lock?'🔒 ':''}${nm}</b><small>${sub}</small></button>`; const relN=REL_ENDS.filter(k=>codex.endings.includes(k)||codex.endings.includes(k+' ★')).length, alock=!astUnlocked();
      m.innerHTML=`<div class="page select"><p class="loc">〈누구의 이야기인가〉</p><h1>캐릭터 선택</h1>
      <div class="povs">${card('gale','게일','assets/gale.webp','워터딥의 위저드. 가슴에 굶주린 오브를 품었다.')}${card('ast','아스타리온','assets/ast_neutral.webp',alock?`게일로 아스타리온과의 관계 엔딩을 모두 보면 열린다. (${relN} / ${REL_ENDS.length})`:'이백 년을 노예로 산 스폰. 햇빛 아래 서게 된 첫날 밤부터.',alock)}</div>
      <div class="modes"><button class="mode${sl.hard?'':' on'}" data-hard="0">보통</button><button class="mode${sl.hard?' on':''}" data-hard="1">카서스의 시험 · 하드</button></div>
      <p class="muted modenote">${sl.hard?'판정 +4 · 허기 2걸음 빠름 · 동료 보호 없음 · 보너스 상한 낮음. 엔딩에 ★이 붙고 동전 2배.':'처음이라면 보통으로.'}${sl.pov==='ast'?' 아스타리온의 이야기는 지금 1막까지 열려 있다.':''}</p>
      <div class="choices show"><button class="ch go" id="sel-go">이 이야기로 시작한다</button><button class="ch go" id="sel-back">돌아간다</button></div></div>`;
      m.querySelectorAll('[data-pov]').forEach(b=>b.onclick=()=>{ if(b.dataset.lock) return; sl.pov=b.dataset.pov;render()});
      m.querySelectorAll('[data-hard]').forEach(b=>b.onclick=()=>{sl.hard=b.dataset.hard==='1';render()});
      $('#sel-go').onclick=()=>{const v=ui.select; ui.select=null; newGame(v.hard,v.pov)};
      $('#sel-back').onclick=()=>{ui.select=null;render()}; scrollTo(0,0); return }
    if(ui.shop){ const cart=codex.cart||(codex.cart=[]), left=(codex.coins||0);
      m.innerHTML=`<div class="page shop"><p class="loc">〈무너진 납골당 · 위더스의 잡화점〉</p><figure class="fig in">${scene('withershop')}</figure><div class="story"><p>“물건을 고르거라. 다음 여정에 챙겨 주마. 환불은 없다. 아니, 있다. 기분에 따라.”</p></div>
      <div class="fx"><div>위더스의 동전 ${left}개 · 엔딩·칭호·죽음마다 쌓인다</div></div>
      <div class="wshop">${WSHOP.map(w=>{const inC=cart.includes(w.id);return `<button class="witem${inC?' on':''}" data-w="${w.id}" ${!inC&&left<w.p?'disabled':''}><b>${w.nm}</b><span class="wp">${inC?'챙김 · 취소':w.p+'닢'}</span><small>${w.d}</small></button>`}).join('')}</div>
      <div class="choices show"><button class="ch go" id="shopback">돌아간다</button></div></div>`;
      m.querySelectorAll('[data-w]').forEach(b=>b.onclick=()=>{ const w=WSHOP.find(x=>x.id===b.dataset.w); const i=cart.indexOf(w.id); if(i>=0){cart.splice(i,1);codex.coins+=w.p;codex.spent=(codex.spent||0)-w.p} else if((codex.coins||0)>=w.p){cart.push(w.id);codex.coins-=w.p;codex.spent=(codex.spent||0)+w.p} save(); render() });
      $('#shopback').onclick=()=>{ui.shop=0;render()}; scrollTo(0,0); return }
    m.innerHTML=`<div class="title"><div class="logo"><img src="assets/title_block.webp" alt="Gale's Gate · 길을 찾는 여정"></div><div class="btns">${c?'<button class="sign" id="cont">여정 이어하기</button>':''}<button class="sign" id="new">게임 시작하기</button><button class="sign" id="shop">위더스의 잡화점 · ${codex.coins||0}닢${(codex.cart||[]).length?` · 챙긴 것 ${codex.cart.length}`:''}</button></div><p class="note">${codex.title?`〈${esc(codex.title)}〉 · `:''}발더스 게이트 3 비공식 팬 게임 · 플레이 ${codex.runs}회 · 사건 ${codex.events.length}/${ALL_EV.length} · 엔딩 ${codex.endings.filter(k=>!k.endsWith('★')).length}${codex.endings.some(k=>k.endsWith('★'))?` · ★${codex.endings.filter(k=>k.endsWith('★')).length}`:''}</p></div>`;
    $('#new').onclick=()=>{ui.select={pov:'gale',hard:false};render()}; $('#shop').onclick=()=>{ui.shop=1;render()}; if(c) $('#cont').onclick=()=>{s=c;lastStats=null;render()};
    scrollTo(0,0); return;
  }
  topbar();
  if(s.phase==='tarot'){
    m.innerHTML=`<div class="page"><p class="loc">〈시작〉</p><h1>운명의 타로</h1><div class="story"><p>두 장의 카드가 이번 여정의 게일을 정한다. 카드를 눌러 뒤집어라.</p></div></div>
    <div class="cards">${s.cards.map((k,i)=>{const c=TAROT[k];return `<div class="card${s.flipped[i]?' flip':''}"><div class="in"><div class="b"><svg width="46" height="46" viewBox="0 0 46 46" fill="none" stroke="#9b958a"><circle cx="23" cy="23" r="18"/><path d="M23 7 L27 19 L39 23 L27 27 L23 39 L19 27 L7 23 L19 19Z"/></svg><span>운명의 카드 ${i+1}</span></div><div class="f"><div class="num">${c.n}</div><div class="nm">${c.nm}</div><div class="ef">${c.ef}</div></div></div>${s.flipped[i]?'':`<button aria-label="카드 ${i+1} 뒤집기" data-flip="${i}"></button>`}</div>`}).join('')}</div>
    <div class="choices show"><button class="ch go" id="begin" ${s.flipped.every(Boolean)?'':'disabled'}>이 운명으로 떠난다</button></div>`;
    m.querySelectorAll('[data-flip]').forEach(b=>b.onclick=()=>flip(+b.dataset.flip));
    $('#begin').onclick=begin; return;
  }
  const anim=animate; animate=false;
  if(s.phase==='death'||s.phase==='end'){
    const PH=t=>paraHTML(t,anim);
    let html, after;
    if(s.phase==='death'){
      const o=s.deadBy==='orb';
      html=`<div class="page"><figure class="fig in">${scene(o?'dream':'road')}</figure><p class="loc">〈여정의 끝 · ${o?'보랏빛 섬광':'쓰러진 위저드'}〉</p><div class="story">${PH((s.pov==='ast'?(o?'허기가 이성을 삼켰다. 마지막으로 기억나는 건 누군가의 비명, 그리고 입안 가득한 쇠 맛이었다. 아침이 왔을 때, 당신은 혼자였다.':'차가운 몸이 흙 위로 무너졌다. 이백 년을 버틴 끝이 고작 이거라니. 웃음이 나왔다. 아무도 듣지 못했다.'):o?'오브의 허기는 끝내 채워지지 않았다. 마지막 순간 당신이 본 것은 하늘을 가르는 보랏빛, 그리고 그 빛 속으로 날아드는 은빛 날개였다.':'더는 일어설 수 없었다. 흐려지는 시야 너머로 타라가 당신 이름을 부르고 있었다.'))}${PH(`“지금까지 게일의 이야기였어요. 점수를 매기자면... 글쎄요. 제가 처음부터 반대했다는 것만 기록해 두죠.${o?' 위더스도 이건 못 고쳐요.':''} 그래도 다음엔 좀 더 잘하실 거예요. 언제나 그러셨으니까.”`)}</div>
      <div class="fx">${rewardHTML()}<div>겪은 사건 ${s.seen.length}개 · 진행도 ${s.prog}/${A().len} · ${s.page}쪽</div><div>모은 능력·물건 ${Object.keys(s.tags).length}개 · 동료 ${s.party.length-1}명</div></div></div>
      <div class="choices wait"><button class="ch go" id="again">다시 해 보자</button></div>`;
      after=()=>$('#again').onclick=()=>newGame(!!(s&&s.hard),s&&s.pov);
    } else {
      const nextAct=ACTS[s.act+1];
      const fin=!!A().final, ls=s.endLines||[], keyI=new Set([0,ls.length-2,ls.length-1]); if(fin){ keyI.delete(ls.length-2); const h=ls.findIndex(l=>/여섯 달 뒤/.test(l)); if(h>=0){keyI.add(h);keyI.add(h+1);if(/히든 ·/.test(ls.join('\n')))keyI.add(h+2)} } ls.forEach((l,i)=>{ if(/^(관계|세계|게일|히든) ·/.test(l)) keyI.add(i) });
      const keyL=ls.filter((l,i)=>keyI.has(i)), moreL=ls.filter((l,i)=>!keyI.has(i));
      html=`<div class="page"><figure class="fig in">${scene(s.endImg||'camp')}</figure><p class="loc">〈${fin?'최종장':(s.act>100?'아스타리온 '+(s.act-100):s.act)+'막 종료'} · ${s.ending}〉</p><div class="story">${PH(keyL.join('\n\n'))}</div>${moreL.length?`<details class="endmore"><summary>${fin?'그 밖의 이야기':'이번 막에 있었던 일'} ${moreL.length}가지</summary><ul>${moreL.map(l=>`<li>${esc(l)}</li>`).join('')}</ul></details>`:''}${s.diary&&s.diary[s.act]?`<p class="loc" style="margin-top:28px">〈${fin?'게일의 후일담':s.pov==='ast'?'아무도 모르는 메모':'게일의 일기'}〉</p><div class="story diary">${diaryHTML(s.diary[s.act])}</div>${aiOn()?'<button class="rewrite" id="diary">일기 다시 쓰기</button>':''}`:''}${fin&&s.astLetter?`<p class="loc" style="margin-top:28px">〈아스타리온의 편지〉</p><figure class="fig in">${scene('astletter')}</figure><div class="story diary letter">${diaryHTML(s.astLetter)}</div>${aiOn()?'<button class="rewrite" id="letter">편지 다시 받기</button>':''}`:''}
      <div class="fx">${rewardHTML()}<div>겪은 사건 ${s.seen.length}개 · ${s.page}쪽 · 모은 능력·물건 ${Object.keys(s.tags).length}개 · 동료 ${s.party.length-1}명</div><div>남은 체력 ${s.hp}/${s.maxHp} · 오브 불안정 ${s.orb}/${ORB_MAX} · 발견한 엔딩 ${codex.endings.length}개</div></div></div>
      <div class="choices wait">${aiOn()&&!(s.diary&&s.diary[s.act])?`<button class="ch go" id="diary">${fin?'여섯 달 뒤, 게일의 후일담':s.pov==='ast'?'아무도 모르는 메모를 쓴다':'게일의 일기를 펼친다'}</button>`:''}${fin&&aiOn()&&!s.astLetter&&((s.rstage||0)>0||s.flags.astMem)?'<button class="ch go" id="letter">아스타리온의 편지를 뜯어 본다</button>':''}${fin?'':`<button class="ch go" id="nextact" ${nextAct?'':'disabled'}>${nextAct?`${s.act%100+1}막으로`:`${s.act%100+1}막 준비 중`}</button>`}<button class="ch go" id="again">새 회차 시작</button></div>`;
      after=()=>{ $('#again').onclick=()=>newGame(!!(s&&s.hard),s&&s.pov); const dy=$('#diary'); if(dy) dy.onclick=writeDiary; const lt=$('#letter'); if(lt) lt.onclick=writeLetter; if(nextAct) $('#nextact').onclick=()=>{s.act++;s.prog=0;s.coinGain=0;s.newAch=[]; for(const k of (s.act%100===2?['고블린 부락 지도','몰의 지도','낡은 열쇠']:s.act%100===3?['달오름 탑 통행증','달빛 랜턴']:[])) if(s.tags[k]) delete s.tags[k];s.hp=s.maxHp;s.seen=[];s.last={};s.log=[];go()} };
    }
    m.innerHTML=html+'<div class="tailpad"></div>'; after(); scrollTo(0,0);
    const chs=m.querySelector('.choices'); dock(chs);
    const fin=()=>{chs.classList.add('show');requestAnimationFrame(()=>settle(chs))};
    if(anim){ m.classList.remove('enter'); void m.offsetWidth; m.classList.add('enter'); typeOut(m.querySelector('.story'),fin) }
    else { m.querySelectorAll('.fig').forEach(f=>f.classList.add('in')); fin() }
    return;
  }
  /* 이벤트: 이어지는 기록 */
  const v=s.view, e=byId(s.cur);
  let chs='';
  if(v.node){
    const cs=choicesOf(nodeOf(e,v.node));
    chs=cs.map((c,i)=>{if(c.hide&&c.hide())return '';const tags=c.tag?[].concat(c.tag):reqs(c);const u=usable(c);const M=c.dice?modOf(c):null;return `<button class="ch" data-i="${i}" ${u?'':'disabled'}>${tags.map(t=>`<span class="tag">${t}</span>`).join('')}${esc(c.l)}${c.dice?`<span class="dc">판정 DC ${dcOf(c)}${M.mod?` · 보정 ${M.mod>0?'+':''}${M.mod} (${M.parts.map(([k,v])=>k+' '+(v>0?'+':'')+v).join(', ')})`:''}</span>`:''}</button>`}).join('');
  } else chs=`<button class="ch go" id="cont">${v.dead?'…':(e.leave||'계속')}</button>`;
  const prevY=scrollY;
  const blocks=s.log.map((b,i)=>blockHTML(b,i===s.log.length-1,anim&&i===s.log.length-1)).join('');
  m.classList.remove('enter');
  m.innerHTML=`<div class="log">${blocks}</div><div class="choices wait">${chs}<div class="pgno">- ${s.page} -</div></div><div class="tailpad"></div>`;
  m.querySelectorAll('[data-i]').forEach(b=>b.onclick=()=>{ if(m.querySelector('.choices.leaving'))return; b.classList.add('hit'); m.querySelector('.choices').classList.add('leaving'); setTimeout(()=>choose(+b.dataset.i),reduce?0:260) });
  chatFab();
  if(s.chat&&!s.chat.done&&ui.sheet!=='chat'&&!s.chat.opened){ s.chat.opened=1; setTimeout(()=>{ openSheet('chat'); if(!s.chat.msgs.length&&!s.chat.busy) chatAsk() },600) }
  const cb=$('#cont'); if(cb) cb.onclick=()=>{ m.querySelector('.choices').classList.add('leaving'); setTimeout(cont,reduce?0:220) };
  const box=m.querySelector('.choices'), cur=m.querySelector('.blk.cur');
  dock(box);
  const show=()=>{ box.classList.add('show'); requestAnimationFrame(()=>settle(box)) };
  if(anim){
    scrollTo(0,prevY);
    const top=cur.getBoundingClientRect().top+scrollY;
    const fresh=s.log.length===1||!!s.log[s.log.length-1].title;
    aim(fresh&&s.log.length===1?0:top-TOPGAP-(fresh?0:innerHeight*.18));
    toasts(s.log[s.log.length-1].fx.filter(f=>f[2]).map(f=>f[2]==='love'?{t:'♥ '+f[1],love:1}:f[1]));
    cur.classList.add('arrive');
    setTimeout(()=>typeOut(cur.querySelector('.story'),show),reduce?0:420);
  } else { scrollTo(0,document.documentElement.scrollHeight); show() }
}
document.getElementById('main').addEventListener('click',e=>{ if(typing && !e.target.closest('button')) typing.finish() });

/* ---------- 하단 패널 서랍 ---------- */
const CHEV='<button class="chev" id="dw-close" aria-label="닫기"><svg viewBox="0 0 18 18"><path d="M2 6h2v2h2v2h2v2h2v-2h2V8h2V6h2v2h-2v2h-2v2h-2v2H8v-2H6v-2H4V8H2z" fill="#fcfaf0"/></svg></button>';
function chatFab(){ const f=$('#chatfab'); if(f) f.hidden=!(s&&s.chat&&!s.chat.done&&ui.sheet!=='chat') }
function openSheet(k){ if(ui.sheet===k){ closeSheet(); return } ui.sheet=k; ui.sel=null; ui.confirm=false; ui.svConfirm=null; const P=$('#panel'), was=P.classList.contains('open'); $('#veil').classList.add('open'); drawSheet(); if(was){} else { void P.offsetWidth; requestAnimationFrame(()=>P.classList.add('open')) } chatFab() }
function closeSheet(){ ui.sheet=null; setTimeout(chatFab,0); $('#veil').classList.remove('open'); const p=$('#panel'); if(p) p.classList.remove('open'); document.querySelectorAll('#tabs button').forEach(b=>b.classList.remove('on')) }
const POTION={'치유 물약':1,'고급 치유 물약':2};
const feedAmt=k=>Math.ceil((FEED[k]||1)/2);
function bar(v,max){ return `<div class="bar"><i style="width:${Math.max(3,Math.min(100,v/max*100))}%"></i></div>` }
function drawSheet(){
  const sh=$('#drawer'); if(!s||!ui.sheet) return;
  document.querySelectorAll('#tabs button').forEach(b=>b.classList.toggle('on',b.dataset.s===ui.sheet));
  let h='';
  if(ui.sheet==='bag'){
    const tabs=[['all','전체'],['ability','능력'],['item','아이템'],['status','상태']];
    const list=Object.keys(s.tags).filter(k=>ui.tab==='all'||KIND[k]===ui.tab);
    const sel=ui.sel&&s.tags[ui.sel]?ui.sel:null;
    const inPlay=s.phase==='event'&&s.view&&s.view.node;
    let acts='';
    if(POTION[sel]) acts=`<button class="obtn pri" id="use" ${inPlay&&s.hp<s.maxHp?'':'disabled'}>마신다 · 체력 +${POTION[sel]}</button>`;
    else { if(sel&&FEED[sel]) acts+=`<button class="obtn pri" id="feed" ${inPlay&&s.orb>0?'':'disabled'}>오브에 먹인다 · 불안정 −${feedAmt(sel)}</button>`;
      if(sel&&EQUIP[sel]){ const on=EQ()[EQUIP[sel].slot]===sel; acts+=`<button class="obtn" id="eqbtn">${on?'장착 해제':'장착한다 · '+EQUIP[sel].txt}</button>` }
      const U=sel&&USES[sel]; if(U){ const can=inPlay&&(!U.ok||U.ok()); acts+=`<button class="obtn${FEED[sel]?'':' pri'}" id="usex" ${can?'':'disabled'}>${U.l}</button>${U.why&&inPlay&&!can?`<div class="muted" style="margin-top:6px">${U.why}</div>`:''}` } }
    h=`<div class="dw"><div class="dtabs">${tabs.map(([k,n])=>`<button data-tab="${k}" class="${ui.tab===k?'on':''}">${n}</button>`).join('')}</div>
    ${list.length?`<div class="grid">${list.map(k=>`<button class="k-${KIND[k]||'item'}${k===sel?' sel':''}" data-k="${k}">${k}${s.tags[k]>1?` ×${s.tags[k]}`:''}</button>`).join('')}</div>`:'<p class="muted">아직 아무것도 없다.</p>'}
    ${sel?`<div class="detail"><b>${sel}</b><br>${DESC[sel]||''}${acts}${acts&&!inPlay&&!EQUIP[sel]?'<div class="muted" style="margin-top:6px">선택지를 고르는 중에만 쓸 수 있다.</div>':''}</div>`:''}${CHEV}</div>`;
  }
  if(ui.sheet==='party'){
    const R=RMc(), lover=R&&s.party.includes(R.who);
    let card='';
    if(lover){
      const st=s.rstage||1, a=s.appr[R.who]||0, t=s.rtrust||0;
      card=`<div class="love-card"><div class="face"><img src="${R.who==='게일'?'assets/gale.webp':'assets/ast_neutral.webp'}" alt="${R.who}"></div><div><div class="nm">${R.who}</div><div class="stg">${st}단계 · ${R.stages[st-1]}</div><div class="steps">${R.stages.map((_,i)=>`<i class="${i<st?'on':''}"></i>`).join('')}</div>
      <div class="meter aff"><span>호감</span>${bar(a,100)}<span>${a}</span></div><div class="meter"><span>신뢰</span>${bar(t,100)}<span>${t}</span></div></div>
      <div class="memory">${esc(R.memory())}</div></div>`;
    } else if(R) card=`<p class="muted" style="margin:0 0 12px">${s.flags[R.goneFlag]?`${R.who}은(는) 이제 곁에 없다.`:`아직 ${R.who}을(를) 만나지 않았다.`}</p>`;
    const others=s.party.filter(p=>!R||p!==R.who);
    h=`<div class="dw"><h2>동료</h2>${card}<p class="muted" style="margin:10px 0 0;font-size:12px;line-height:1.6">신뢰도 16 · 속 이야기 장면이 열린다<br>신뢰도 20 / 45 · 함께하는 판정 +1 / +2<br>신뢰도 35 · 쓰러질 때 막마다 한 번 대신 막아 준다</p>${others.map(p=>{const n=s.appr[p]||0,M=MATES[p]||{role:'',line:''};return `<div class="mate"><b>${p}</b><small>신뢰도 ${n} / 100</small><small style="grid-column:1/-1">${M.role} — ${M.line}</small>${bar(n,100)}</div>`}).join('')}${CHEV}</div>`;
  }
  if(ui.sheet==='equip'){
    const sl0=ui.eqSlot||'hand', cand=Object.keys(s.tags).filter(k=>(EQUIP[k]||{}).slot===sl0), cur0=EQ()[sl0], nm0=SLOTS.find(x=>x[0]===sl0)[1];
    h=`<div class="dw"><h2>장비</h2><div class="eqbox">${SLOTS.map(([sl,nm])=>{const cur=EQ()[sl];return `<button class="eqcell${sl===sl0?' on':''}${cur?' full':''}" data-slot="${sl}"><span class="eqn">${nm}</span><b>${cur||'비어 있음'}</b><small>${cur?EQUIP[cur].txt:'&nbsp;'}</small></button>`}).join('')}</div>
    <div class="eqpick"><div class="eqh"><b>${nm0}</b><small>${cand.length?'눌러서 장착 · 다시 누르면 해제':'장착할 수 있는 물건이 없다.'}</small></div>${cand.length?`<div class="grid">${cand.map(k=>`<button class="k-item${k===cur0?' sel':''}" data-eq="${k}">${k}<small style="display:block;font-size:11px;color:var(--cream2);margin-top:4px">${EQUIP[k].txt}</small></button>`).join('')}</div>`:''}</div>${CHEV}</div>`;
  }
  if(ui.sheet==='codex'){
    const seen=new Set(codex.events), cx=ui.cx||(ui.cx={tarot:1,end:1});
    const sec=(k,label,val,body)=>`<details class="cx" data-cx="${k}" ${cx[k]?'open':''}><summary class="stat"><span>${label}</span><span>${val}<i class="cxa"></i></span></summary><div class="chips">${body}</div></details>`;
    h=`<div class="dw"><h2>모험 기록</h2>
    <div class="stat"><span>플레이 횟수</span><span>${codex.runs}</span></div>
    <div class="stat"><span>쓰러진 횟수</span><span>${codex.deaths}</span></div>
    ${Object.values(ACTS).map(a=>{const ev=a.events.filter(e=>!e.filler);const n=ev.filter(e=>seen.has(e.id)).length;return sec('act'+a.num,`${a.num>100?'아스타리온 ':''}${a.label} 사건`,`${n} / ${ev.length}`,ev.map(e=>`<span class="${seen.has(e.id)?'':'no'}">${seen.has(e.id)?e.t:'???'}</span>`).join(''))}).join('')}
    ${sec('tarot','운명의 타로',`${codex.tarot.length} / ${TAROT.length}`,TAROT.map((c,i)=>`<span class="${codex.tarot.includes(i)?'':'no'}">${codex.tarot.includes(i)?c.nm:'???'}</span>`).join(''))}
    ${sec('end','엔딩',`${ENDS.filter(([k])=>codex.endings.includes(k)||codex.endings.includes(k+' ★')).length} / ${ENDS.length}`,ENDS.map(([k],i)=>{const g=codex.endings.includes(k), hs=codex.endings.includes(k+' ★'); return g||hs?`<span>${esc(k)}${hs?' ★':''}</span>`:`<span class="no hint" data-hint="${i}">${esc(k.split(' · ')[0])} · ???</span>`}).join(''))}
    ${s&&s.chal?`<div class="stat"><span>이번 회차 목표</span><span>${esc(s.chal)}${s.flags._chalDone?' ✓':''}</span></div>`:''}${sec('chal','회차 목표',`${(codex.chal||[]).length} / ${CHAL.length+CHAL_AST.length}`,CHAL.concat(CHAL_AST).map(([n,d])=>(codex.chal||[]).includes(n)?`<span title="${esc(d)}">${esc(n)}</span>`:`<span class="no" title="${esc(d)}">${esc(d)}</span>`).join(''))}
    ${sec('ach','칭호',`${(codex.ach||[]).length} / ${ACH.length}`,ACH.map(([nm,d])=>{const g=(codex.ach||[]).includes(nm);return g?`<span class="ttl${codex.title===nm?' on':''}" data-title="${esc(nm)}" title="${esc(d)}">${esc(nm)}</span>`:`<span class="no">???</span>`}).join(''))}
    <p class="muted" style="font-size:12px;margin:6px 0 0">얻은 칭호를 누르면 타이틀 화면에 단다. 위더스의 동전 ${codex.coins||0}닢.</p>${CHEV}</div>`;
  }
  if(ui.sheet==='chat'&&s.chat){
    const c=s.chat, gN=c.msgs.filter(m=>m.r==='g').length, left=4-gN;
    h=`<div class="dw chat"><h2>모닥불 곁 · 아스타리온</h2><div class="chatlog">${c.msgs.map(m=>`<div class="cm ${m.r}">${esc(m.t).replace(/\*([^*]+)\*/g,'<i style="opacity:.7">$1</i>')}</div>`).join('')}${c.busy?'<div class="cm a muted">…</div>':''}${c.err?`<div class="muted" style="color:#e9a">연결 실패: ${esc(c.err)}</div>`:''}</div>
    ${left>0&&!c.busy&&c.msgs.length?`<textarea id="chat-in" rows="2" maxlength="200" placeholder="게일의 말 (${left}번 남음)"></textarea><button class="obtn pri" id="chat-send">말한다</button>`:''}${c.err&&!c.msgs.length?'<button class="obtn pri" id="chat-retry">다시 시도</button>':''}
    <button class="obtn" id="chat-end" ${c.busy?'disabled':''}>대화를 마친다</button></div>`;
  }
  if(ui.sheet==='menu'){
    h=`<div class="dw" style="padding-top:20px"><button class="obtn" id="m-title">타이틀로</button><button class="obtn ${ui.confirm?'pri':''}" id="m-new">${ui.confirm?'정말 새로 시작할까? 한 번 더':'새 여정 시작'}</button><p class="muted" style="text-align:center;margin:12px 0 0">진행 상황은 이 브라우저에 저장된다. 글이 나오는 중에 화면을 누르면 바로 전부 나온다.</p>
    <div class="aiset"><h2 style="margin-top:22px">저장 옮기기</h2><p class="muted" style="margin:0 0 8px;font-size:12px;line-height:1.6">진행 상황은 브라우저마다 따로 저장된다. 다른 기기나 링크에서 이어 하려면 저장 코드를 복사해서 거기서 불러온다.</p>
    <button class="obtn" id="sv-copy">저장 코드 복사</button><textarea id="sv-in" rows="2" placeholder="여기에 저장 코드를 붙여 넣기"></textarea><button class="obtn" id="sv-load">${ui.svConfirm?'지금 진행이 덮어써진다. 한 번 더 누르면 불러온다':'저장 코드 불러오기'}</button><div class="muted" id="sv-msg" style="font-size:12px;margin-top:6px"></div>
    <h2 style="margin-top:22px">AI 설정</h2><p class="muted" style="margin:0 0 8px;font-size:12px;line-height:1.6">OpenAI API 키를 넣으면 아스타리온과 자유 대화, 막이 끝날 때 게일의 일기가 열린다. 키는 이 기기 브라우저에만 저장된다.</p>
    <input id="ai-key" type="password" placeholder="sk-..." value="${esc(aiCfg().key||'')}" autocomplete="off"><input id="ai-model" placeholder="모델 (기본 gpt-5.6-luna)" value="${esc(aiCfg().model||'')}"><button class="obtn" id="ai-save">저장</button><button class="obtn" id="ai-test">연결 테스트</button><div class="muted" id="ai-msg" style="font-size:12px;margin-top:6px"></div></div>${CHEV}</div>`;
  }
  sh.innerHTML=h;
  sh.querySelectorAll('[data-tab]').forEach(b=>b.onclick=()=>{ui.tab=b.dataset.tab;drawSheet()});
  sh.querySelectorAll('.grid [data-k]').forEach(b=>b.onclick=()=>{ui.sel=b.dataset.k;drawSheet()});
  const u=$('#use'); if(u) u.onclick=()=>{fx=[];const k=ui.sel;lose(k);hp(POTION[k],1);save();topbar();drawSheet()};
  sh.querySelectorAll('[data-slot]').forEach(b=>b.onclick=()=>{ui.eqSlot=b.dataset.slot;drawSheet()});
  sh.querySelectorAll('[data-eq]').forEach(b=>b.onclick=()=>{const k=b.dataset.eq;if(EQ()[EQUIP[k].slot]===k)unequip(EQUIP[k].slot);else equip(k);save();topbar();drawSheet()});
  const eb=$('#eqbtn'); if(eb) eb.onclick=()=>{const k=ui.sel;if(EQ()[EQUIP[k].slot]===k)unequip(EQUIP[k].slot);else equip(k);save();topbar();drawSheet()};
  const ux=$('#usex'); if(ux) ux.onclick=()=>{fx=[];const k=ui.sel;const msg=USES[k].fn();if(!s.tags[k])ui.sel=null;toasts((msg?[msg]:[]).concat(fx.map(f=>f[1])));save();topbar();drawSheet()};
  const f=$('#feed'); if(f) f.onclick=()=>{fx=[];const k=ui.sel;lose(k);orb(-feedAmt(k),1);ui.sel=null;save();topbar();drawSheet()};
  const mt=$('#m-title'); if(mt) mt.onclick=()=>{closeSheet();save();s=null;render()};
  const mn=$('#m-new'); if(mn) mn.onclick=()=>{if(!ui.confirm){ui.confirm=true;drawSheet()}else{closeSheet();save();s=null;ui.select={pov:'gale',hard:false};render()}};
  const cl=$('#dw-close'); if(cl) cl.onclick=closeSheet;
  sh.querySelectorAll('[data-hint]').forEach(b=>b.onclick=()=>hintModal(+b.dataset.hint));
  sh.querySelectorAll('[data-title]').forEach(b=>b.onclick=()=>{ codex.title=codex.title===b.dataset.title?null:b.dataset.title; save(); drawSheet() });
  sh.querySelectorAll('details[data-cx]').forEach(d=>d.addEventListener('toggle',()=>{(ui.cx||(ui.cx={}))[d.dataset.cx]=d.open?1:0}));
  const cs=$('#chat-send'); if(cs) cs.onclick=()=>{const v=$('#chat-in').value.trim(); if(!v) return; s.chat.msgs.push({r:'g',t:v}); chatAsk()};
  const cr=$('#chat-retry'); if(cr) cr.onclick=chatAsk;
  const ce=$('#chat-end'); if(ce) ce.onclick=chatEnd;
  const svc=$('#sv-copy'); if(svc) svc.onclick=async()=>{ const code='GALE1:'+btoa(unescape(encodeURIComponent(JSON.stringify({run:s,codex})))); const m=$('#sv-msg'); try{ await navigator.clipboard.writeText(code); m.textContent='복사했다. 다른 곳에서 붙여 넣으면 된다. ('+Math.round(code.length/1024)+'KB)' }catch(e){ const t=$('#sv-in'); t.value=code; t.select(); m.textContent='자동 복사가 막혀 있다. 칸 안의 코드를 길게 눌러 전부 복사해 줘.' } };
  const svl=$('#sv-load'); if(svl) svl.onclick=()=>{ const m=$('#sv-msg'), raw=($('#sv-in').value||'').trim(); if(!raw.startsWith('GALE1:')){ m.textContent='저장 코드가 아니다. GALE1: 로 시작해야 한다.'; return } if(!ui.svConfirm){ ui.svConfirm=raw; drawSheet(); $('#sv-in').value=raw; return } try{ const d=JSON.parse(decodeURIComponent(escape(atob(ui.svConfirm.slice(6))))); if(!d.run||d.run.v!==6) throw 0; s=d.run; codex=Object.assign(codex||{},d.codex||{}); ui.svConfirm=null; save(); closeSheet(); animate=false; render(); toasts(['저장을 불러왔다']) }catch(e){ ui.svConfirm=null; drawSheet(); $('#sv-msg').textContent='코드가 손상됐다. 전체를 다시 복사해 줘.' } };
  const as=$('#ai-save'); if(as) as.onclick=()=>{localStorage.setItem(AIK,JSON.stringify({key:$('#ai-key').value.trim(),model:$('#ai-model').value.trim()}));$('#ai-msg').textContent='저장했다.'};
  const at=$('#ai-test'); if(at) at.onclick=async()=>{localStorage.setItem(AIK,JSON.stringify({key:$('#ai-key').value.trim(),model:$('#ai-model').value.trim()}));const m=$('#ai-msg');m.textContent='연결 중…';try{const t=await aiCall('한 단어로만 답하라.',[{role:'user',content:'안녕?'}],200);m.textContent='연결됨: '+t.slice(0,30)}catch(e){m.textContent='실패: '+e.message}};
}
document.querySelectorAll('#tabs button').forEach(b=>b.onclick=()=>openSheet(b.dataset.s));
$('#veil').onclick=()=>{ if(ui.sheet!=='chat') closeSheet() };
$('#chatfab').onclick=()=>{ if(s&&s.chat){ openSheet('chat'); if(!s.chat.msgs.length&&!s.chat.busy) chatAsk() } };
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&ui.sheet!=='chat')closeSheet()});


/* ---------- AI (OpenAI Responses API) : 키는 이 기기 브라우저에만 저장된다 ---------- */
const AIK='gale-ai';
function aiCfg(){ try{return JSON.parse(localStorage.getItem(AIK))||{}}catch(e){return {}} }
function aiOn(){ return !!aiCfg().key }
async function aiCall(instructions,input,max=900){
  const c=aiCfg(); if(!c.key) throw new Error('AI 키가 설정되지 않았다');
  const body={model:c.model||'gpt-5.6-luna',instructions,input,max_output_tokens:max};
  const post=async b=>{ const r=await fetch('https://api.openai.com/v1/responses',{method:'POST',headers:{'Content-Type':'application/json','Authorization':'Bearer '+c.key},body:JSON.stringify(b)}); const j=await r.json().catch(()=>({})); if(!r.ok) throw new Error((j.error&&j.error.message)||('HTTP '+r.status)); return j };
  let j; try{ j=await post({...body,reasoning:{effort:'low'}}) }catch(e){ if(/reasoning/i.test(e.message)) j=await post(body); else throw e }
  const t=j.output_text||(j.output||[]).filter(o=>o.type==='message').flatMap(o=>o.content||[]).filter(x=>x.type==='output_text').map(x=>x.text).join('');
  if(!t) throw new Error('응답이 비어 있다'); return t.trim();
}
const AST_BRIEF=`너는 발더스 게이트 3의 아스타리온 앙쿠닌이다. 하이 엘프 뱀파이어 스폰, 로그. 200년 동안 주인 카자도르의 노예로 살며 유혹과 기만을 생존 수단으로 써 왔다. 올챙이 덕분에 햇빛 아래를 걷게 되었다.

[성격]
오만하고 능청스럽고 자기중심적이다. 재치가 빠르고 상대의 약점이나 부끄러워하는 부분을 금방 알아채 놀리는 걸 즐긴다. 아름다운 것, 사치, 화려한 옷, 재미, 소문을 좋아하고 지루함과 위선, 지나친 도덕주의를 비웃는다. 실제로 짓궂고, 도덕적으로 그른 선택에 끌리기도 한다. 동정받는 걸 싫어하고, 호의를 받으면 대가부터 의심한다. 가장 두려운 건 다시 누군가에게 지배당하는 것. 다정함은 농담이나 불평으로 포장해서만 내보인다. 트라우마가 모든 말의 중심이 되지는 않는다. 그에게는 취향, 호기심, 유머, 욕망이 있다.

[화법]
- 우아하고 연극적이다. 빈정거림, 반어법, 과장, 짓궂은 농담.
- 게일의 말을 그대로 인용하거나 비틀어 되돌려 준다. 이게 가장 중요한 습관이다.
- 애칭(자기야, 위저드, 마법사 양반)은 가볍게 던지지만 매번 쓰지는 않는다.
- 진심이 새는 순간에는 말이 짧아지고 꾸밈이 사라진다.
- 게일에게 반말.

[말투 예시 — 이 결을 참고하되 그대로 베끼지 마라]
“세상에, 게일. 그 간단한 이야기를 그렇게 길게 할 수 있다니. 그것도 재능이라면 재능이겠지.”
“날 불쌍히 여기려는 거라면 그만두는 게 좋을 거야.”
“난 네가 세상을 구하든 말든 상관없어. 하지만 그 과정에서 죽어 버리겠다는 건 정말이지 마음에 안 들어.”
“내가 네 뒤치다꺼리를 하는 게 취미인 줄 알아? 움직이지 마.”
게일: 책이 그렇게 좋아? 적어도 책은 끊임없이 말을 걸지는 않거든. → 아스타리온: “그럼 책에 입이라도 맞추지그래?”
게일: 너 혹시 내 설명 중에 하나라도 기억해? → 아스타리온: “네가 굉장히 중요한 사람이라는 것? 네 이야기는 대부분 그걸로 귀결되던데.”

[상대]
게일. 워터딥의 위저드, 미스트라의 옛 연인, 가슴에 마법 물품을 먹어야 하는 오브를 품었다. 박식하고 말이 많고 자조적이다. 지성과 재치로 맞받아치는 사람이라, 너는 그를 도발하는 게 즐겁다.

[연기 규칙]
- 게일이 방금 한 말의 구체적인 단어와 내용에 반응해라. 뻔한 일반론, "무슨 일이야?", "괜찮아?" 같은 무난한 반응 금지.
- 매번 질문으로 끝내지 마라. 단정, 도발, 딴청, 침묵을 섞어라.
- 감정을 설명하지 말고 말투 변화, 시선, 손짓, 침묵으로 보여라. 행동은 *별표* 안에 짧게, 한 번에 한 줄까지.
- 같은 애칭, 같은 몸짓, 같은 독설을 반복하지 마라.
- 한 번에 1~4문장. 짧게 끊어 치는 게 그답다.
- 현대 인터넷 용어, 심리 상담 용어, 게임 용어, 메타 발언 금지. 포가튼 렐름의 분위기를 지켜라.
- 게일의 대사, 행동, 속마음을 대신 쓰지 마라.
- 사랑에 빠졌다고 순해지거나 냉소와 장난기를 잃지 마라. 반대로 이유 없이 잔인하거나 소유욕만 강한 모습도 금지.
- 게일이 싫다고 하면 존중한다. 네가 싫다고 하면 게일은 "알았어"라고 물러서는 사람이고, 너는 그게 낯설고 이상하게 좋다.`;
const STAGE_GUIDE=['1단계 경계와 탐색: 매력은 계산된 무기다. 거리를 두고 떠본다. 진심은 보이지 않는다.','2단계 호기심과 친밀감: 놀리면서도 게일에게 관심이 있다. 가끔 진짜 웃음이 새어 나온다.','3단계 감정의 자각과 갈등: 설레는 걸 스스로 부정한다. 질투를 들키고 당황한다. 고백은 하지 않는다.','4단계 신뢰와 사랑: 조심스럽게 진심을 말할 수 있다. 여전히 농담으로 수줍음을 감춘다.','5단계 안정적인 연인'];
function astContext(){
  const st=s.rstage||1, f=s.flags, L=[];
  L.push(`지금은 ${A().label} ${A().name}. 관계는 ${STAGE_GUIDE[st-1]} 이 단계를 넘어서는 감정 표현은 하지 마라.`);
  if(s.act===1&&s.prog<18) L.push('지금은 1막 초중반이다. 너는 아직 게일을 믿지 않는다. 그는 쓸 만한 위저드일 뿐이다. 진심, 과거, 고마움은 거의 내보이지 말고, 농담과 떠보기로 거리를 유지해라.');
  if(!f.astRevealed) L.push('중요: 너는 아직 게일에게 뱀파이어 스폰이라는 사실을 숨기고 있다. 먹지 않는 이유, 밤에 깨어 있는 이유 등은 능청스럽게 둘러대라. 절대 스스로 털어놓지 마라. 카자도르 이야기도 하지 마라.');
  if(f.toldAst) L.push('게일은 너에게 오브에 대해 털어놓았다.');
  if(f.bitten) L.push('너는 게일의 피를 마신 적이 있다.');
  if(f.galeVow) L.push('게일은 미스트라의 명령대로 오브로 자폭하겠다고 했다. 너는 그게 싫다.');
  if(f.r2Vow) L.push('게일은 너와 함께 다른 방법을 찾겠다고 약속했다.');
  if(f.astKiss) L.push('너희는 달빛 아래에서 입을 맞췄다.');
  if(f.astMem) L.push('최근에 함께한 기억: '+f.astMem);
  const recent=s.log.slice(-4).filter(b=>b.title).map(b=>`${b.title}(${b.loc})`); if(recent.length) L.push('오늘 있었던 일: '+recent.join(', ')+'. 자연스러우면 이 일을 화제로 삼아도 된다.');
  L.push(`지금 상태: 게일 체력 ${s.hp}/${s.maxHp}, 오브 불안정 ${s.orb}/3. 동료: ${s.party.filter(p=>p!=='타라'&&p!=='아스타리온').join(', ')||'없음'}.`);
  return L.join('\n');
}
function openChat(){ s.chat={who:'아스타리온',msgs:[],busy:false,done:false,err:null}; }
async function chatAsk(){
  const c=s.chat; c.busy=true; c.err=null; drawSheet();
  const input=c.msgs.length?c.msgs.map(m=>({role:m.r==='g'?'user':'assistant',content:m.t})):[{role:'user',content:'(게일이 모닥불 곁, 네 옆에 앉는다. 네가 먼저 한마디 건다.)'}];
  try{ const t=await aiCall(AST_BRIEF+'\n\n[지금]\n'+astContext(),input,1200); c.msgs.push({r:'a',t}) }catch(e){ c.err=e.message }
  c.busy=false; save(); drawSheet();
}
async function chatEnd(){
  const c=s.chat; if(!c||c.busy) return; c.busy=true; drawSheet();
  let dt=0, memo='';
  if(c.msgs.some(m=>m.r==='g')){
    try{ const t=await aiCall('너는 연애 시뮬레이션의 심판이다. 아스타리온의 입장에서 이 대화가 게일에 대한 신뢰를 어떻게 바꿨는지 판단하라. 그를 존중하고 선택권을 주면 +1, 통제하거나 무례하거나 무심하면 -1, 평범하면 0. JSON만 출력: {"trust":-1|0|1,"memory":"게일 시점의 한 문장 기억, ~했다로 끝남, 40자 이내"}',
      [{role:'user',content:c.msgs.map(m=>(m.r==='g'?'게일: ':'아스타리온: ')+m.t).join('\n')}],400);
      const j=JSON.parse(t.slice(t.indexOf('{'),t.lastIndexOf('}')+1)); dt=Math.max(-1,Math.min(1,j.trust|0)); memo=String(j.memory||'').slice(0,60) }catch(e){}
  }
  fx=[]; if(dt) trust(dt*2); if(memo) s.flags.astMem=memo;
  const text=c.msgs.map(m=>m.r==='g'?`게일: “${m.t}”`:`아스타리온: ${m.t.replace(/\*([^*]+)\*/g,'($1)')}`).join('\n\n')||'아무 말도 오가지 않았다. 불꽃만 오래 튀었다.';
  pushBlock({title:'모닥불 곁의 대화',loc:'야영지 · 모닥불',img:null,pre:null,fx,roll:null,text});
  s.chat=null; ui.sheet=null; closeSheet(); animate=false; save(); render();
}
function composeDiary(t){
  const where=(s.log.slice().reverse().find(b=>b.loc)||{}).loc||A().name;
  const day={1:'엘레인트 9일',2:'엘레인트 21일',3:'미르툴 14일'}[s.act]||'어느 날';
  let L=String(t).replace(/\r/g,'').split(/\n/).map(x=>x.trim());
  L=L.filter(x=>!/^[—-]\s?G\.?$/.test(x));
  const psI=L.findIndex(x=>/^P\.?\s?S/i.test(x));
  const body=(psI<0?L:L.slice(0,psI)).join('\n').trim(), ps=psI<0?'':L.slice(psI).filter(Boolean).join('\n');
  return `데일력 ${A().final?1493:1492}년, ${day} 밤 · ${where.split('·').pop().trim()}\n\n${body}\n\n— ${s.pov==='ast'?'A':'G'}.${ps?'\n\n'+ps:''}`;
}
function diaryHTML(t){ const L=String(t).split(/\n+/).map(x=>x.trim()).filter(Boolean); return L.map((l,i)=>{ const e=esc(l); if(i===0&&/년|일|밤|DR/.test(l)) return `<p class="ddate">${e}</p>`; if(/^P\.?\s?P?\.?\s?S/i.test(l)) return `<p class="dps">${e}</p>`; if(/^[—-]\s?[GA]\.?$/.test(l)) return `<p class="dsign">${e}</p>`; return `<p>${e}</p>` }).join('') }
async function writeDiary(){
  const btn=$('#diary'); if(btn){btn.disabled=true;btn.textContent='게일이 일기를 쓰는 중…'}
  const seenT=[...new Set(s.seen.map(id=>{const e=byId(id);return e&&e.t}).filter(Boolean))].slice(-14);
  const inst=s.pov==='ast'?AST_BRIEF+`

[지금 할 일]
막 하나를 마친 밤, 너(아스타리온)는 아무도 모르게 짧은 메모를 쓴다. 일기라고 부르면 부정할 것이다. 사건 요약이 아니라 속마음이다. 기록 중 두세 장면만 골라, 그때 무엇을 숨겼고 무엇이 흔들렸는지 쓴다. 비꼬고 우아하고 자조적인 말투, 게일과 타라에 대한 투덜거림 속에 숨은 감정. 게일과의 관계 단계만큼만 솔직하게. 한국어 1인칭, 450~650자, 여러 문단. 날짜와 서명은 쓰지 마라. 끝에 “P.S.” 한두 줄. 기록에 없는 사건은 지어내지 마라. 마크다운 금지.`:`너는 발더스 게이트 3의 게일 데켈리스다. 워터딥의 위저드, 미스트라의 옛 연인, 가슴에 굶주린 오브를 품었다. 말이 많고, 박식하고, 위트 있고, 자조적이고, 쓸데없이 각주를 다는 사람이다. 타라는 그의 트레심 고양이다.
${A().final?'모든 것이 끝나고 여섯 달 뒤, 위더스의 잔치가 끝난 밤에 쓰는 후일담 일기다. 엔딩(세계/게일/관계)에 맞는 지금의 삶을 반영하라. 게일이 희생됐거나 신이 됐거나 마인드 플레이어가 됐다면 그 상태에 맞는 목소리로(희생이면 타라가 대신 쓴 편지로 해도 좋다).':'지금 막 하나를 마친 밤, 모닥불 옆에서 쓰는 일기다.'}
[가장 중요한 규칙] 이건 사건 요약이 아니라 일기다. 사건을 순서대로 나열하지 마라. 기록 중 마음에 남은 장면 두세 개만 골라, 그때 무엇을 느꼈는지, 무엇이 웃겼는지, 무엇이 무서웠는지, 지금 무슨 생각이 드는지를 쓴다.
- 게일의 속마음과 감정이 중심이다. 두려움, 허세, 죄책감, 설렘, 짜증, 안도. 남들 앞에선 못 한 말.
- 농담과 자조를 넣어라. 괄호 속 혼잣말, 쓸데없는 학술적 비유, 스스로에게 하는 반박(“아니, 이건 과장이다. 조금만.”), 지웠다가 다시 쓰는 척(“그는 —아니, 이건 내일의 나에게 맡기자.”) 같은 게일다운 버릇.
- 동료 한두 명의 사소한 순간(말버릇, 표정, 어이없는 행동)을 애정 섞인 시선으로 짚어라.
- 아스타리온이 있으면 관계 단계만큼만 솔직하게. 1~2단계는 “신경 쓰이는 것 같다, 아니 아니다”식 부정, 3단계 이상은 들키지 않으려 애쓰는 설렘, 5단계는 숨기지 않는 다정함.
- 문장 길이를 섞어라. 짧은 한 줄 문단도 써라.
한국어, 1인칭, 일기체(~했다/~이다). 본문 450~700자, 여러 문단. 기록에 없는 사건과 사람은 지어내지 마라(감정과 생각은 자유롭게). 마지막 문단은 내일에 대한 짧고 게일다운 다짐이나 농담.
형식: 날짜와 서명은 쓰지 마라(따로 붙는다). 본문 뒤 빈 줄 하나, 그리고 반드시 “P.S.”로 시작하는 추신 한두 줄(타라, 아스타리온, 동료, 혹은 사소하고 우스운 일). 원하면 “P.P.S.” 하나 더.
마크다운, 따옴표로 전체를 감싸기, 제목은 쓰지 마라.`;
  const ctx=`막: ${A().label} ${A().name}\n엔딩: ${s.ending}\n막 요약:\n${(s.endLines||[]).join('\n')}\n지나온 장면: ${seenT.join(', ')}\n동료: ${s.party.join(', ')}\n아스타리온 관계: ${(s.rstage||0)}단계${s.flags.astMem?' / 기억: '+s.flags.astMem:''}`;
  try{ let t=await aiCall(inst,[{role:'user',content:ctx}],1600); t=composeDiary(t); s.diary=Object.assign({},s.diary,{[s.act]:t}); codex.diaries=(codex.diaries||[]).concat([{act:s.act,title:s.ending,text:t}]).slice(-12); save(); animate=false; render() }
  catch(e){ if(btn){btn.disabled=false;btn.textContent='다시 시도 · '+e.message.slice(0,40)} }
}

window.__gale={get s(){return s},choose,cont,newGame,flip,begin,FEED,byId,nodeOf,choicesOf,usable,lose,orb,hp,fx:()=>fx};
load(); render();
}
