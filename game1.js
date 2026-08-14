const canvas=document.getElementById('c'),ctx=canvas.getContext('2d');
canvas.width=window.innerWidth;canvas.height=window.innerHeight;
window.addEventListener('resize',()=>{canvas.width=window.innerWidth;canvas.height=window.innerHeight});
(function(){
  const box=document.createElement('div');
  box.id='dbgbox';
  box.style.cssText='position:fixed;top:0;left:0;right:0;background:rgba(0,0,0,0.85);color:#0f0;font:12px monospace;padding:6px 10px;z-index:99999;white-space:pre-wrap;word-break:break-all;max-height:40vh;overflow:auto;';
  document.body.appendChild(box);
  const log=(s)=>{box.textContent+=s+'\n'};
  log('BOOT: script start');
  window.addEventListener('error',e=>{log('ERROR: '+(e.message||e.error)+' @ '+(e.filename||'')+':'+(e.lineno||''))});
  window.addEventListener('unhandledrejection',e=>{log('REJECT: '+e.reason)});
  try{
    requestAnimationFrame(()=>{log('RAF: loop tick 1 OK')});
  }catch(e){log('RAF setup failed: '+e.message)}
  if(typeof ctx.fillRect==='function')log('CTX: 2d ok, size '+canvas.width+'x'+canvas.height);
  else log('CTX: FAILED');
})();

// ========== I18N ==========
let lang='ru';
const TR={
  en:{
    'Алтарь':'Altar',
    'Железный слиток':'Iron Ingot',
    'Золотой слиток':'Gold Ingot',
    'Алмаз':'Diamond',
    'Тьма наступает с закатом. Скрафти Алтарь на верстаке и встань рядом с ним.':'Darkness falls at sunset. Craft an Altar at a workbench and stand next to it.',
    'Алтарь жаждет металла. Переплавь руду и принеси ему 3 железных слитка.':'The Altar thirsts for metal. Smelt the ore and bring it 3 iron ingots.',
    'Алтарь взывает к золоту. Принеси ему 3 золотых слитка.':'The Altar calls for gold. Bring it 3 gold ingots.',
    'Алтарь требует АЛМАЗ! Принеси ему 3 алмаза.':'The Altar demands DIAMONDS! Bring it 3 diamonds.',
    'Адский хранитель восстал! Убей его!':'The Hell Guardian has risen! Kill it!',
    'Тьма отступила. Ты спас мир!':'The darkness has receded. You saved the world!',
    'Адский хранитель ещё жив! Добей его!':'The Hell Guardian is still alive! Finish him off!',
    'Адский хранитель':'Hell Guardian',
    'Алтарю нужно: ':'The Altar needs: ',
    'Нет соединения с сервером':'No connection to the server',
    'Нет соединения':'No connection',
    'Подключение к серверу...':'Connecting to the server...',
    'Ошибка соединения':'Connection error',
    'Соединение потеряно':'Connection lost',
    ' (код ':' (code ',
    'Хост закрыл сервер':'The host closed the server',
    'Заполни имя и пароль':'Enter your username and password',
    'Введи название сервера':'Enter a server name',
    'В этом слоте нет сохранения':'No save in this slot',
    'Enter — чат':'Enter — chat',
    'Квест: ':'Quest: ',
    'Подношение: ':'Offering: ',
    'Нажми любую кнопку...':'Press any key...',
    'Позиция: ':'Position: ',
    'Курсор: ':'Cursor: ',
    'Блок: ':'Block: ',
    'нет':'none',
    'В руке: ':'In hand: ',
    'ничего':'nothing',
    'Слой: ':'Layer: ',
    'Фон':'Background',
    'Передний план':'Foreground',
    'Время: ':'Time: ',
    'День ':'Day ',
    'ночь':'night',
    'день':'day',
    'Квест: этап ':'Quest: stage ',
    'Босс HP: ':'Boss HP: ',
    'Управление':'Controls',
    'A / D  —  движение влево/вправо':'A / D  —  move left/right',
    'Space / W  —  прыжок':'Space / W  —  jump',
    'Shift  —  бег':'Shift  —  run',
    'ЛКМ  —  сломать блок':'LMB  —  break block',
    'ПКМ  —  поставить блок / открыть верстак':'RMB  —  place block / open workbench',
    '1-9  —  выбрать слот хотбара':'1-9  —  select hotbar slot',
    'Q  —  выбросить предмет':'Q  —  throw item',
    'E  —  открыть инвентарь':'E  —  open inventory',
    'R  —  переключить слой (фон/передний план)':'R  —  switch layer (background/foreground)',
    'F3  —  отладочное окно':'F3  —  debug window',
    'F4  —  меню админа':'F4  —  admin menu',
    'Нажмите ESC или кликните "Назад" чтобы вернуться':'Press ESC or click "Back" to return',
    'Назад':'Back',
    '«Проклятый Алтарь» — разберись с Тьмой!':'"Cursed Altar" — deal with the Darkness!',
    'Новая игра — выбери слот':'New Game — choose a slot',
    'Продолжить — выбери сохранение':'Continue — choose a save',
    'Слот ':'Slot ',
    'Мир ':'World ',
    'Тьма побеждена':'Darkness defeated',
    'Квест не начат':'Quest not started',
    'Сохранено ':'Saved ',
    'Пустой слот':'Empty slot',
    'Мир: ':'World: ',
    'Сохранено: ':'Saved: ',
    'Прогресс: ':'Progress: ',
    'Удалить мир «':'Delete world "',
    '»?':'"?',
    'Сохранение будет удалено безвозвратно.':'The save will be permanently deleted.',
    'Да':'Yes',
    'Нет':'No',
    'Запустить мир':'Launch World',
    'Удалить мир':'Delete World',
    'Вы точно хотите заменить слот ':'Are you sure you want to replace slot ',
    'Сохранение в этом слоте будет удалено.':'The save in this slot will be deleted.',
    'Название нового мира':'New World Name',
    'Enter — создать, Esc — отмена':'Enter — create, Esc — cancel',
    'Создать':'Create',
    'Ожидание загрузки мира...':'Waiting for the world to load...',
    'Хост загружает мир':'The host is loading the world',
    'Мультиплеер':'Multiplayer',
    'Аккаунт настраивается в разделе «Настройки».':'The account is set up in the "Settings" section.',
    'Вошли как: ':'Logged in as: ',
    'Вход не выполнен':'Not logged in',
    'Открыть настройки':'Open settings',
    'Новая игра':'New Game',
    'Играть':'Play',
    'Как играть':'How to play',
    'Продолжить':'Continue',
    'Что нового':"What's new",
    'Магмовые слиток и инструменты':'Magma ingot and tools',
    'Текстуры магмовых инструментов':'Magma tool textures',
    'Взмах меча в сторону курсора':'Sword swing aims at cursor',
    'Перевод названий предметов':'Item name translations',
    'Кнопка «Играть»':'Play button',
    'Подсказки в инвентаре и сундуке':'Tooltips in inventory and chest',
    'Серверы':'Servers',
    'Сервер:':'Server:',
    'Адрес сервера (IP:порт). По умолчанию localhost:8080':'Server address (IP:port). Default localhost:8080',
    'Хост: ':'Host: ',
    '  •  Игроков: ':'  •  Players: ',
    'Войти':'Log in',
    'Удалить':'Delete',
    'Серверов пока нет. Создай свой!':'No servers yet. Create your own!',
    'Обновить':'Refresh',
    'Создать сервер':'Create Server',
    'Название сервера':'Server Name',
    'Хостом будешь ты. Мир загрузится на твоём ПК.':'You will be the host. The world will load on your PC.',
    'Пользователи':'Users',
    'Зарегистрировано: ':'Registered: ',
    'Аккаунт от: ':'Account from: ',
    'Пользователей пока нет.':'No users yet.',
    'ПКМ по игроку: галочка / админка / удалить':'RMB on player: verified / admin / delete',
    'Пользователь: ':'User: ',
    'Убрать галочку':'Unverify',
    'Выдать галочку':'Verify',
    'Снять админку':'Remove admin',
    'Сделать админом':'Make admin',
    'Удалить пользователя':'Delete user',
    'Чат':'Chat',
    'Аккаунт':'Account',
    'Имя пользователя':'Username',
    'Пароль':'Password',
    'Выйти':'Log out',
    'Создать аккаунт':'Create account',
    'Настройки':'Settings',
    'Яркость':'Brightness',
    'Полный экран':'Fullscreen',
    'Вкл':'On',
    'Выкл':'Off',
    'Частицы':'Particles',
    'Частота кадров':'Frame rate',
    'Макс':'Max',
    'Акк: ':'Acc: ',
    'Акк: не войдён':'Acc: not logged in',
    'Язык':'Language',
    'Пауза':'Pause',
    'Выйти в меню':'Exit to menu',
    'Ты погиб':'You died',
    'Возродиться':'Respawn',
    'Выйти':'Exit',
    'Неверный пароль':'Wrong password',
    'Меню Админа':'Admin Menu',
    'Введите пароль:':'Enter password:',
    'ЛКМ — стак · ПКМ — 1 шт · ESC — закрыть':'LMB — stack · RMB — 1 pc · ESC — close',
    'Настройки игрока':'Player Settings',
    'Полет: ':'Flight: ',
    'ВКЛ':'ON',
    'ВЫКЛ':'OFF',
    'Скорость':'Speed',
    'Прыжок':'Jump',
    'Сброс (скорость/прыжок/полет)':'Reset (speed/jump/flight)',
    'Крафт':'Crafting',
    'Инвентарь':'Inventory',
    'Печь':'Furnace',
    'Сундук':'Chest',
    'Воздух':'Air',
    'Трава':'Grass',
    'Земля':'Dirt',
    'Камень':'Stone',
    'Угольная руда':'Coal Ore',
    'Железная руда':'Iron Ore',
    'Золотая руда':'Gold Ore',
    'Алмазная руда':'Diamond Ore',
    'Дерево':'Wood',
    'Листва':'Leaves',
    'Песок':'Sand',
    'Бедрок':'Bedrock',
    'Доски':'Planks',
    'Булыжник':'Cobblestone',
    'Верстак':'Crafting Table',
    'Булыжниковая стена':'Cobble Wall',
    'Цветок':'Flower',
    'Уголь':'Coal',
    'Палка':'Stick',
    'Каменная кирка':'Stone Pickaxe',
    'Каменный меч':'Stone Sword',
    'Деревянная кирка':'Wooden Pickaxe',
    'Деревянный меч':'Wooden Sword',
    'Каменный топор':'Stone Axe',
    'Деревянный топор':'Wooden Axe',
    'Железная кирка':'Iron Pickaxe',
    'Железный меч':'Iron Sword',
    'Железный топор':'Iron Axe',
    'Золотая кирка':'Gold Pickaxe',
    'Золотой меч':'Gold Sword',
    'Золотой топор':'Gold Axe',
    'Алмазная кирка':'Diamond Pickaxe',
    'Алмазный меч':'Diamond Sword',
    'Алмазный топор':'Diamond Axe',
    'Магмовый слиток':'Magma Ingot',
    'Магмовая кирка':'Magma Pickaxe',
    'Магмовый меч':'Magma Sword',
    'Магмовый топор':'Magma Axe'
  }
};
function tr(s){
  if(lang!=='en'||typeof s!=='string'||!/[А-Яа-яЁё]/.test(s))return s;
  const D=TR.en;
  if(D[s]!==undefined)return D[s];
  if(!tr._keys)tr._keys=Object.keys(D).sort((a,b)=>b.length-a.length);
  let out=s;
  for(let i=0;i<tr._keys.length;i++){
    const k=tr._keys[i],v=D[k];
    if(out.indexOf(k)>=0)out=out.split(k).join(v);
  }
  return out;
}
const _ctxFill=ctx.fillText.bind(ctx);
ctx.fillText=function(t){
  if(typeof t==='string')t=tr(t);
  if(arguments.length===1)return _ctxFill(t);
  return _ctxFill.apply(null,[t].concat(Array.prototype.slice.call(arguments,1)));
};

// ========== CONSTANTS ==========
const T=32,COLS=1024,ROWS=256;
const SEED=Math.floor(Math.random()*999999)+1;

const A=0,GR=1,DI=2,ST=3,CO=4,IR=5,GO=6,DM=7,WO=8,LE=9,SA=10,BE=11,PL=12,CB=13,
      COAL=14,IRON=15,GOLD=16,DIAM=17,STICK=18,CT=19,FU=20,SPK=21,SSW=22,WPK=23,WSW=24,
      SAX=25, WAX=26, IPK=27, ISW=28, CWALL=29, CHEST=31, IAX=32, GPK=33, GSW=34, DPK=35, DSW=36,
      GAX=37, DAX=38, FL=39, ALT=41, NIGHT=42, NPK=43, NSW=44, NAX=45;

const BLK=[ // block render info (only for placeable blocks)
  , // 0 air
  {c:'#4CAF50',s:1,n:'Трава',tp:'#388E3C',bt:'#5D4037',hd:0.6},
  {c:'#795548',s:1,n:'Земля',hd:0.5},
  {c:'#9E9E9E',s:1,n:'Камень',mt:1,tg:'pk',hd:3},
  {c:'#4E4E4E',s:1,n:'Угольная руда',ac:'#222',mt:1,tg:'pk',hd:3},
  {c:'#D7CCC8',s:1,n:'Железная руда',ac:'#8D6E63',mt:2,tg:'pk',hd:3},
  {c:'#F9A825',s:1,n:'Золотая руда',ac:'#FDD835',mt:2,tg:'pk',hd:3},
  {c:'#80DEEA',s:1,n:'Алмазная руда',ac:'#4DD0E1',mt:3,tg:'pk',hd:3},
  {c:'#5D4037',s:1,n:'Дерево',tg:'ax',hd:1.5},
  {c:'#2E7D32',s:1,n:'Листва',op:0.7,hd:0.2},
  {c:'#E6D7A8',s:1,n:'Песок',hd:0.5},
  {c:'#212121',s:1,n:'Бедрок',mt:99,hd:99},
  {c:'#8D6E63',s:1,n:'Доски',tg:'ax',hd:1.5},
  {c:'#757575',s:1,n:'Булыжник',mt:1,tg:'pk',hd:3},
  ,,,,, // 14-18
  {c:'#6D4C41',s:1,n:'Верстак',tg:'ax',hd:1.5}, // 19
  {c:'#616161',s:1,n:'Печь',tg:'pk',hd:2.5}, // 20
  ,,,,,,,, // 21-28
  {c:'#757575',s:1,n:'Булыжниковая стена',mt:1,tg:'pk',hd:3}, // 29
  , // 30
  {c:'#8D6E63',s:1,n:'Сундук',tg:'ax',hd:1.5}, // 31
  ,,,,,,, // 32-38
  {c:'#e74c3c',n:'Цветок',hd:0.05}, // 39
  , // 40
  {c:'#512DA8',s:1,n:'Алтарь',mt:99,hd:99}, // 41
];

const ITM=[ // item definitions
  {n:'Воздух',ms:0},
  {n:'Трава',ms:64,b:1},
  {n:'Земля',ms:64,b:1},
  {n:'Камень',ms:64,b:1},
  {n:'Угольная руда',ms:64,b:1},
  {n:'Железная руда',ms:64,b:1},
  {n:'Золотая руда',ms:64,b:1},
  {n:'Алмазная руда',ms:64,b:1},
  {n:'Дерево',ms:64,b:1},
  {n:'Листва',ms:64,b:1},
  {n:'Песок',ms:64,b:1},
  {n:'Бедрок',ms:64,b:1},
  {n:'Доски',ms:64,b:1},
  {n:'Булыжник',ms:64,b:1},
  {n:'Уголь',ms:64},
  {n:'Железный слиток',ms:64},
  {n:'Золотой слиток',ms:64},
  {n:'Алмаз',ms:64},
  {n:'Палка',ms:64},
  {n:'Верстак',ms:64,b:1},
  {n:'Печь',ms:64,b:1},
  {n:'Каменная кирка',ms:1,ti:2},
  {n:'Каменный меч',ms:1},
  {n:'Деревянная кирка',ms:1,ti:1},
  {n:'Деревянный меч',ms:1},
  {n:'Каменный топор',ms:1,ti:2},
  {n:'Деревянный топор',ms:1,ti:1},
  {n:'Железная кирка',ms:1,ti:3},
  {n:'Железный меч',ms:1},
  {n:'Булыжниковая стена',ms:64,b:1},
  , // 30
  {n:'Сундук',ms:64,b:1}, // 31
  {n:'Железный топор',ms:1,ti:3}, // 32
  {n:'Золотая кирка',ms:1,ti:1}, // 33
  {n:'Золотой меч',ms:1}, // 34
  {n:'Алмазная кирка',ms:1,ti:4}, // 35
  {n:'Алмазный меч',ms:1}, // 36
  {n:'Золотой топор',ms:1,ti:1}, // 37
  {n:'Алмазный топор',ms:1,ti:4}, // 38
  {n:'Цветок',ms:64,b:1}, // 39
  , // 40
  {n:'Алтарь',ms:64,b:1}, // 41
  {n:'Магмовый слиток',ms:64}, // 42
  {n:'Магмовая кирка',ms:1,ti:5}, // 43
  {n:'Магмовый меч',ms:1}, // 44
  {n:'Магмовый топор',ms:1,ti:5}, // 45
];

const DROP={}; DROP[GR]=DI; DROP[ST]=ST; DROP[CO]=COAL; DROP[IR]=IR; DROP[GO]=GO; DROP[DM]=DM;
DROP[WO]=WO; DROP[LE]=A; DROP[BE]=A; DROP[PL]=PL;
DROP[SA]=SA; DROP[DI]=DI; DROP[CT]=CT; DROP[FU]=FU; DROP[CWALL]=CWALL; DROP[CHEST]=CHEST;

// ========== RECIPES ==========
const RC=[
  {p:[WO],r:PL,c:4,sl:1},
  {p:[0,PL,0,PL],r:STICK,c:4},
  {p:[PL,PL,PL,PL],r:CT,c:1},
  {p:[ST,ST,ST,ST],r:FU,c:1},
  {p:[STICK,0,0,ST],r:SPK,c:1}, {p:[0,STICK,ST,0],r:SPK,c:1},
  {p:[ST,STICK,0,0],r:SPK,c:1}, {p:[0,0,STICK,ST],r:SPK,c:1},
  {p:[STICK,ST,0,0],r:WPK,c:1}, {p:[0,STICK,0,WO],r:WPK,c:1},
  {p:[0,STICK,0,PL],r:WSW,c:1},
  {p:[STICK,ST,STICK,0],r:SAX,c:1}, {p:[0,STICK,ST,STICK],r:SAX,c:1},
  {p:[STICK,PL,STICK,0],r:WAX,c:1}, {p:[0,STICK,PL,STICK],r:WAX,c:1},
  {p:[STICK,IRON,0,STICK],r:IPK,c:1}, {p:[IRON,STICK,STICK,0],r:IPK,c:1},
  {p:[ST,ST],r:CWALL,c:6,sl:1},
  {p:[COAL],r:COAL,c:1,sl:1},
  {p:[IRON],r:IRON,c:1,sl:1},
  {p:[GOLD],r:GOLD,c:1,sl:1},
  {p:[DIAM],r:DIAM,c:1,sl:1},
  {p:[SA],r:SA,c:1,sl:1},
  // 3x3 recipes
  {p:[PL,PL,PL,PL,A,PL,PL,PL,PL],r:CHEST,c:1,g:1},
  {p:[ST,ST,ST,ST,A,ST,ST,ST,ST],r:FU,c:1,g:1},
  {p:[ST,ST,ST,A,STICK,A,A,STICK,A],r:SPK,c:1,g:1},
  {p:[A,ST,A,A,ST,A,A,STICK,A],r:SSW,c:1,g:1},
  {p:[ST,ST,A,ST,STICK,A,A,STICK,A],r:SAX,c:1,g:1},
  {p:[IRON,IRON,IRON,A,STICK,A,A,STICK,A],r:IPK,c:1,g:1},
  {p:[A,IRON,A,A,IRON,A,A,STICK,A],r:ISW,c:1,g:1},
  {p:[IRON,IRON,A,IRON,STICK,A,A,STICK,A],r:IAX,c:1,g:1},
  {p:[PL,PL,A,PL,STICK,A,A,STICK,A],r:WAX,c:1,g:1},
  {p:[GOLD,GOLD,GOLD,A,STICK,A,A,STICK,A],r:GPK,c:1,g:1},
  {p:[A,GOLD,A,A,GOLD,A,A,STICK,A],r:GSW,c:1,g:1},
  {p:[DIAM,DIAM,DIAM,A,STICK,A,A,STICK,A],r:DPK,c:1,g:1},
  {p:[A,DIAM,A,A,DIAM,A,A,STICK,A],r:DSW,c:1,g:1},
  {p:[GOLD,GOLD,A,GOLD,STICK,A,A,STICK,A],r:GAX,c:1,g:1},
  {p:[DIAM,DIAM,A,DIAM,STICK,A,A,STICK,A],r:DAX,c:1,g:1},
  {p:[WO,WO,WO,A,STICK,A,A,STICK,A],r:WPK,c:1,g:1},
  {p:[A,WO,A,A,WO,A,A,STICK,A],r:WSW,c:1,g:1},
  {p:[ST,ST,A,ST,ST,A,A,A,A],r:CWALL,c:4,g:1},
  {p:[GOLD,IRON,GOLD,IRON,DIAM,IRON,GOLD,IRON,GOLD],r:ALT,c:1,g:1},
  {p:[NIGHT,NIGHT,NIGHT,A,STICK,A,A,STICK,A],r:NPK,c:1,g:1},
  {p:[A,NIGHT,A,A,NIGHT,A,A,STICK,A],r:NSW,c:1,g:1},
  {p:[NIGHT,NIGHT,A,NIGHT,STICK,A,A,STICK,A],r:NAX,c:1,g:1},
];

// ========== WORLD ==========
let world=[];
for(let r=0;r<ROWS;r++){world[r]=[];for(let c=0;c<COLS;c++)world[r][c]=A}
let bgWorld=[];
for(let r=0;r<ROWS;r++){bgWorld[r]=[];for(let c=0;c<COLS;c++)bgWorld[r][c]=A}
let leafDecay=[];

function fix(r,c){return r>=0&&r<ROWS&&c>=0&&c<COLS}

function hm(x){
  let h=30;
  h+=Math.sin((x+SEED)*0.02)*6;h+=Math.sin((x+SEED)*0.05+1)*4;
  h+=Math.sin((x+SEED)*0.12+2)*2;h+=Math.sin((x+SEED)*0.003+3)*10;
  return Math.round(h);
}

function desertT(c){
  let v=Math.sin((c+SEED)*0.01)*0.6+Math.sin((c+SEED)*0.003+2)*0.4;
  let near=Math.abs(c-COLS/2)/170;
  if(near<1)v-=(1-near)*(1-near)*0.9;
  let t=(v-0.15)/0.12;
  t=Math.max(0,Math.min(1,t));
  return t*t*(3-2*t);
}

function forestT(c){
  let v=Math.sin((c+SEED)*0.013+4)*0.5+Math.sin((c+SEED)*0.007+1)*0.5;
  let near=Math.abs(c-COLS/2)/170;
  if(near<1)v-=(1-near)*(1-near)*0.9;
  let t=(v-0.1)/0.15;
  t=Math.max(0,Math.min(1,t));
  return t*t*(3-2*t);
}

// biome: 0 = plains, 1 = desert, 2 = forest
function biomeAt(c){
  if(desertT(c)>0.5)return 1;
  if(forestT(c)>0.5)return 2;
  return 0;
}

function surfaceH(c){
  let d=desertT(c),f=forestT(c);
  let w1=d,w2=(1-d)*f,w0=(1-d)*(1-f);
  let h0=32+Math.round(Math.sin(c*0.02)*4+Math.sin(c*0.06+1)*2);
  return Math.round(h0*w0+(Math.round(hm(c)*0.6)+6)*w1+hm(c)*w2);
}

function hsh(a,b){a=((a+SEED)*16807+0)%2147483647;b=((b+SEED)*16807+0)%2147483647;return((a^b)&65535)/65535}

function caveNoise(r,c){
  let v=Math.sin((c+SEED)*0.05+(r+SEED)*0.08)*Math.cos((c+SEED)*0.07-(r+SEED)*0.03)+Math.sin((c+SEED)*0.1+(r+SEED)*0.04)*0.5;
  return v;
}

function genWorld(){
  for(let c=0;c<COLS;c++){
    let bm=biomeAt(c);
    let h=surfaceH(c);
    let top=bm===1?SA:GR,sub=bm===1?SA:DI;
    for(let r=0;r<ROWS;r++){
      if(r===h)world[r][c]=top;
      else if(r>h&&r<=h+3)world[r][c]=sub;
      else if(r>h+3&&r<ROWS-3){
        let cn=caveNoise(r,c);
        if(cn< -0.35&&r>h+6){world[r][c]=A;continue}
        let depth=(r-h)/150;
        if(depth>0.35&&hsh(c*7+r*13,42)>0.985)world[r][c]=DM;
        else if(depth>0.25&&hsh(c*11+r*5,42)>0.95)world[r][c]=GO;
        else if(depth>0.12&&hsh(c*3+r*17,42)>0.92)world[r][c]=IR;
        else if(hsh(c*19+r*23,42)>0.88)world[r][c]=CO;
        else world[r][c]=ST;
      }else if(r>=ROWS-3)world[r][c]=BE;
    }
    if(bm===2&&hsh(c*3+7,99)>0.45&&c>5&&c<COLS-5){
      let th=h-1,tt=4+Math.floor(hsh(c*5+1,55)*2);
      if(th-tt-3>0){
        for(let i=0;i<tt;i++)if(th-i>0)bgWorld[th-i][c]=WO;
        let lr=th-tt;
        for(let dx=-2;dx<=2;dx++)for(let dy=-2;dy<=1;dy++){
          let cx=(c+dx+COLS)%COLS,cy=lr+dy;
          if(cy>=0&&cy<ROWS&&(Math.abs(dx)!==2||Math.abs(dy)!==2)&&(Math.abs(dx)!==2||dy!==1)&&hsh(cx*31+cy*17,99)>0.3)
            if(bgWorld[cy][cx]===A||bgWorld[cy][cx]===WO)bgWorld[cy][cx]=LE;
        }
        bgWorld[lr][c]=LE;
      }
    }
    if((bm===0||bm===2)&&hsh(c*5+3,123)>0.86&&h-1>0&&world[h-1][c]===A)world[h-1][c]=FL;
  }
  // carve cave entrances from surface
  for(let c=0;c<COLS;c++){
    let h=surfaceH(c);
    for(let r=h+3;r<h+12;r++){
      if(r>=ROWS)break;
      if(world[r][c]===A&&r>h+3&&world[r-1][c]!==A){
        let w=hsh(c*13+r*7,99)>0.5?1:2;
        for(let cc=c-w;cc<=c+w;cc++){
          if(cc>=0&&cc<COLS&&world[r-1][cc]!==A&&hsh(cc*17+r*11,99)>0.5)
            world[r-1][cc]=A;
        }
      }
    }
  }
}
// ========== INVENTORY ==========
let inv=[];
for(let i=0;i<36;i++)inv.push({id:A,cnt:0});

let sel=0;
let hold={id:A,cnt:0};
let invOpen=false,craftMode=0,menuOpen=1,menuHelp=0,pauseOpen=0,furnOpen=0,admOpen=0,admUnlocked=0,admPwd='',admMsg='',admFly=0,dead=0;
let currentSlot=-1,slotOpen=0,slotMode='new',savesCache=0,saveT=5,slotMsg='',slotMsgT=0;
let slotConfirm=-1,slotName='',slotNameEdit=0,slotPending=-1,worldName='';
let slotView=-1,slotDel=0;
let chestOpen=0,chestR=-1,chestC=-1,chestSlots=[],chestData={};
function chestKey(r,c){return r+','+c}
function chestInit(r,c){
  let k=chestKey(r,c);
  if(!chestData[k]){chestData[k]=[];for(let i=0;i<27;i++)chestData[k].push({id:A,cnt:0})}
  return chestData[k];
}
function closeChest(){
  if(hold.id!==A){let left=addItem(hold.id,hold.cnt);if(left>0)dropSpawn(pl.x,pl.y-30,hold.id,left)}
  hold={id:A,cnt:0};
  chestOpen=0;chestR=-1;chestC=-1;chestSlots=[];
}
const DAY_LEN=240;let gameClock=0.25;
const PEACE=0,AGGR=1;let mobs=[];let mobSpawnT=2;const MAX_PEACE=8,MAX_AGGR=5;

// ========== STORY / QUEST ==========
const BOSS=2;
let quest={stage:0,count:0,need:3,banner:'',bannerT:0,win:0};
const QUEST_ITEMS=[0,IRON,GOLD,DIAM];
const QUEST_NAME=['','Железный слиток','Золотой слиток','Алмаз'];
function dayFactor(){return (Math.sin(gameClock*2*Math.PI)+1)/2}
function setQuest(s,msg){
  quest.stage=s;quest.count=0;quest.banner=msg||QUEST_TEXT[s];quest.bannerT=6;
  if(s===4)spawnBoss();
  if(s===5)quest.win=1;
}
const QUEST_TEXT=[
  'Тьма наступает с закатом. Скрафти Алтарь на верстаке и встань рядом с ним.',
  'Алтарь жаждет металла. Переплавь руду и принеси ему 3 железных слитка.',
  'Алтарь взывает к золоту. Принеси ему 3 золотых слитка.',
  'Алтарь требует АЛМАЗ! Принеси ему 3 алмаза.',
  'Адский хранитель восстал! Убей его!',
  'Тьма отступила. Ты спас мир!'
];
function offerAltar(){
  if(quest.win)return;
  if(quest.stage===0){setQuest(1);return}
  if(quest.stage===4){quest.banner='Адский хранитель ещё жив! Добей его!';quest.bannerT=2;return}
  if(quest.stage<1||quest.stage>3)return;
  let needId=QUEST_ITEMS[quest.stage],slot=null;
  for(let i=0;i<inv.length;i++)if(inv[i].id===needId&&inv[i].cnt>0){slot=i;break}
  if(slot===null){
    quest.banner='Алтарю нужно: '+QUEST_NAME[quest.stage]+' ('+quest.count+'/'+quest.need+')';quest.bannerT=2;
    return;
  }
  inv[slot].cnt--;if(inv[slot].cnt<=0)inv[slot]={id:A,cnt:0};
  quest.count++;
  for(let k=0;k<12;k++)partsSpawn(pl.x+(Math.random()*30-15),pl.y-Math.random()*50,'#b388ff',1);
  if(quest.count>=quest.need)setQuest(quest.stage+1);
  else{quest.banner='Алтарю нужно: '+QUEST_NAME[quest.stage]+' ('+quest.count+'/'+quest.need+')';quest.bannerT=2}
}
function spawnBoss(){
  for(let t=0;t<24;t++){
    let dir=Math.random()<0.5?-1:1;
    let c=Math.floor(pl.x/T)+dir*(5+Math.floor(Math.random()*8));
    if(!fix(0,c))continue;
    let r=surfaceRow(c);
    if(r<=1||r>=ROWS-2||world[r-1][c]!==A)continue;
    mobs.push({type:BOSS,x:c*T+T/2,y:r*T-1,w:52,h:78,vx:0,vy:0,hp:90,onGround:1,wT:Math.random()*3,atk:0,flash:0});
    return;
  }
}
let cg=[0,0,0,0,0,0,0,0,0];
let cgCnt=[0,0,0,0,0,0,0,0,0];
let craftResult={id:A,cnt:0};
let furn={in:{id:A,cnt:0},fuel:{id:A,cnt:0},out:{id:A,cnt:0},prog:0,burn:0,maxBurn:0};
const SMELT={};SMELT[CO]=COAL;SMELT[IR]=IRON;SMELT[GO]=GOLD;SMELT[DM]=DIAM;
const FUEL={};FUEL[COAL]=80;FUEL[WO]=15;FUEL[PL]=15;FUEL[STICK]=5;FUEL[WPK]=10;FUEL[WSW]=10;FUEL[SAX]=10;FUEL[WAX]=10;
const SMELT_T=10;

function furnReturnAll(){
  if(hold.id!==A){addItem(hold.id,hold.cnt);hold={id:A,cnt:0}}
  for(let i=0;i<6;i++){
    if(furn.in.id!==A){addItem(furn.in.id,furn.in.cnt);furn.in={id:A,cnt:0}}
    if(furn.fuel.id!==A){addItem(furn.fuel.id,furn.fuel.cnt);furn.fuel={id:A,cnt:0}}
    if(furn.out.id!==A){addItem(furn.out.id,furn.out.cnt);furn.out={id:A,cnt:0}}
  }
}
function closeFurn(){furnReturnAll();furnOpen=0}
function closeInv(){
  if(hold.id!==A){addItem(hold.id,hold.cnt);hold={id:A,cnt:0}}
  for(let i=0;i<9;i++){if(cg[i]!==A){addItem(cg[i],cgCnt[i]);cg[i]=A;cgCnt[i]=0}}
  craftResult={id:A,cnt:0};invOpen=0;
}

function addItem(id,cnt){
  if(id===A||cnt<=0)return cnt;
  let ms=ITM[id]?ITM[id].ms:64;
  // try existing stacks
  for(let i=0;i<36;i++){
    if(inv[i].id===id&&inv[i].cnt<ms){
      let space=ms-inv[i].cnt;
      let add=Math.min(space,cnt);
      inv[i].cnt+=add;cnt-=add;
      if(cnt<=0)return 0;
    }
  }
  // new slots
  for(let i=0;i<36;i++){
    if(inv[i].id===A){
      let add=Math.min(ms,cnt);
      inv[i].id=id;inv[i].cnt=add;cnt-=add;
      if(cnt<=0)return 0;
    }
  }
  return cnt;
}

function remItem(slot,cnt){
  if(slot<0||slot>=36)return 0;
  let s=inv[slot];
  if(s.id===A||s.cnt<=0)return 0;
  let rem=Math.min(s.cnt,cnt);
  s.cnt-=rem;
  if(s.cnt<=0){s.id=A;s.cnt=0}
  return rem;
}

function getSelItem(){return inv[sel]}

function craftMatch(grid,gridCnt){
  let tl=craftMode===1?[0,1,3,4]:[0,1,2,3];
  let ids=[],ids4=[];
  if(craftMode===1){for(let i=0;i<9;i++){if(grid[i]!==A)ids.push(grid[i])}}
  for(let i of tl){if(grid[i]!==A)ids4.push(grid[i])}
  if(craftMode===1&&ids.length===0){craftResult={id:A,cnt:0};return}
  if(craftMode===0&&ids4.length===0){craftResult={id:A,cnt:0};return}

  let outside2=false;
  if(craftMode===1){for(let i=0;i<9;i++){if(i!==0&&i!==1&&i!==3&&i!==4&&grid[i]!==A)outside2=true}}
  
  // shapeless
  for(let r of RC){
    if(!r.sl)continue;
    if(r.g===1&&craftMode!==1)continue;
    if(r.g!==1&&outside2)continue;
    let pat=r.p.filter(x=>x!==A);
    let checkIds=r.g===1?ids:ids4;
    if(pat.length!==checkIds.length)continue;
    let match=true,used=[];
    for(let p of pat){
      let found=false;
      for(let j=0;j<checkIds.length;j++){
        if(used[j])continue;
        if(checkIds[j]===p){used[j]=1;found=true;break}
      }
      if(!found){match=false;break}
    }
    if(match){
      let ok=true;
      let lim=r.g===1?9:4;
      let idx=r.g===1?[0,1,2,3,4,5,6,7,8]:tl;
      for(let i=0;i<lim;i++){if(grid[idx[i]]!==A&&gridCnt[idx[i]]<1){ok=false;break}}
      if(ok){craftResult={id:r.r,cnt:r.c};return}
    }
  }
  
  // shaped
  for(let r of RC){
    if(r.sl)continue;
    let rlen=r.p.length;
    // 2x2
    if(rlen===4&&!outside2){
      let rp=[...r.p];
      for(let rot=0;rot<4;rot++){
        let nr=[rp[2],rp[0],rp[3],rp[1]];rp=nr;
        let match=true;
        for(let i=0;i<4;i++){
          let gi=tl[i];
          if(rp[i]===A&&grid[gi]!==A){match=false;break}
          if(rp[i]!==A&&grid[gi]!==rp[i]){match=false;break}
          if(rp[i]!==A&&gridCnt[gi]<1){match=false;break}
        }
        if(match){craftResult={id:r.r,cnt:r.c};return}
      }
    }
    // 3x3
    if(rlen===9&&craftMode===1){
      let match=true;
      for(let i=0;i<9;i++){
        if(r.p[i]===A&&grid[i]!==A){match=false;break}
        if(r.p[i]!==A&&grid[i]!==r.p[i]){match=false;break}
        if(r.p[i]!==A&&gridCnt[i]<1){match=false;break}
      }
      if(match){craftResult={id:r.r,cnt:r.c};return}
    }
  }
  craftResult={id:A,cnt:0};
}

function doCraft(){
  let res=craftResult;
  if(res.id===A)return;
  let test=addItem(res.id,res.cnt);
  if(test>0)return;
  
  let tl=craftMode===1?[0,1,3,4]:[0,1,2,3];
  let outside2=false;
  if(craftMode===1){for(let i=0;i<9;i++){if(i!==0&&i!==1&&i!==3&&i!==4&&cg[i]!==A)outside2=true}}
  for(let r of RC){
    if(r.sl){
      if(outside2&&r.g!==1)continue;
      let pat=r.p.filter(x=>x!==A);
      let lim=r.g===1?9:4;
      let idx=r.g===1?[0,1,2,3,4,5,6,7,8]:tl;
      let count=0;
      for(let i=0;i<lim;i++)if(cg[idx[i]]!==A)count++;
      if(pat.length!==count)continue;
      let used=[],match=true;
      for(let p of[...new Set(pat)]){
        let found=false;
        for(let j=0;j<lim;j++){
          if(used[j])continue;
          if(cg[idx[j]]===p&&cgCnt[idx[j]]>=1){used[j]=1;found=true;break}
        }
        if(!found){match=false;break}
      }
      if(match){
        for(let i=lim-1;i>=0;i--){
          if(used[i]){cgCnt[idx[i]]--;if(cgCnt[idx[i]]<=0){cg[idx[i]]=A;cgCnt[idx[i]]=0}}
        }
        craftMatch(cg,cgCnt);return;
      }
    }else{
      let rlen=r.p.length;
      if(rlen===4&&!outside2){
        let rp=[...r.p];
        for(let rot=0;rot<4;rot++){
          let nr=[rp[2],rp[0],rp[3],rp[1]];rp=nr;
          let match=true;
          for(let i=0;i<4;i++){
            let gi=tl[i];
            if(rp[i]===A&&cg[gi]!==A){match=false;break}
            if(rp[i]!==A&&cg[gi]!==rp[i]){match=false;break}
            if(rp[i]!==A&&cgCnt[gi]<1){match=false;break}
          }
          if(match){
            for(let i=0;i<4;i++){if(rp[i]!==A){cgCnt[tl[i]]--;if(cgCnt[tl[i]]<=0){cg[tl[i]]=A;cgCnt[tl[i]]=0}}}
            craftMatch(cg,cgCnt);return;
          }
        }
      }
      if(rlen===9&&craftMode===1){
        let match=true;
        for(let i=0;i<9;i++){
          if(r.p[i]===A&&cg[i]!==A){match=false;break}
          if(r.p[i]!==A&&cg[i]!==r.p[i]){match=false;break}
          if(r.p[i]!==A&&cgCnt[i]<1){match=false;break}
        }
        if(match){
          for(let i=0;i<9;i++){if(r.p[i]!==A){cgCnt[i]--;if(cgCnt[i]<=0){cg[i]=A;cgCnt[i]=0}}}
          craftMatch(cg,cgCnt);return;
        }
      }
    }
  }
}

// ========== PLAYER ==========
const pl={x:Math.floor(COLS/2)*T+T/2,y:0,w:18,h:50,vx:0,vy:0,onGround:0,speed:200,jump:420,hp:20};

function startNewGame(){
  world=[];bgWorld=[];leafDecay=[];parts=[];drops=[];mobs=[];mobSpawnT=2;
  for(let r=0;r<ROWS;r++){world[r]=[];for(let c=0;c<COLS;c++)world[r][c]=A}
  for(let r=0;r<ROWS;r++){bgWorld[r]=[];for(let c=0;c<COLS;c++)bgWorld[r][c]=A}
  genWorld();
  let sc=Math.floor(COLS/2);
  for(let r=0;r<ROWS;r++){if(world[r][sc]!==A){pl.y=r*T-1;break}}
  pl.x=Math.floor(COLS/2)*T+T/2;pl.vx=0;pl.vy=0;pl.onGround=0;
  for(let i=0;i<36;i++)inv[i]={id:A,cnt:0};
  furn={in:{id:A,cnt:0},fuel:{id:A,cnt:0},out:{id:A,cnt:0},prog:0,burn:0,maxBurn:0};
  chestData={};chestOpen=0;chestR=-1;chestC=-1;chestSlots=[];
  sel=0;menuOpen=0;furnOpen=0;dead=0;
  setQuest(0);
}

function respawn(){
  let sc=Math.floor(COLS/2);
  for(let r=0;r<ROWS;r++){if(world[r][sc]!==A){pl.y=r*T-1;break}}
  pl.x=Math.floor(COLS/2)*T+T/2;pl.vx=0;pl.vy=0;pl.onGround=0;
  pl.hp=20;dead=0;
  brkTim=0;brkNeed=0;brkTgt=null;
}

// ========== SAVE / LOAD (3 slots) ==========
function packWorld(w){
  let arr=new Uint8Array(ROWS*COLS);
  for(let r=0;r<ROWS;r++)for(let c=0;c<COLS;c++)arr[r*COLS+c]=w[r][c];
  let bin='';
  for(let i=0;i<arr.length;i++)bin+=String.fromCharCode(arr[i]);
  return btoa(bin);
}
function unpackWorld(s){
  let bin=atob(s),w=[],k=0;
  for(let r=0;r<ROWS;r++){w[r]=[];for(let c=0;c<COLS;c++)w[r][c]=bin.charCodeAt(k++)}
  return w;
}
function slotMeta(i){
  try{let s=localStorage.getItem('mc2d_meta_'+i);return s?JSON.parse(s):null}catch(e){return null}
}
function hasSaves(){for(let i=0;i<9;i++)if(slotMeta(i))return true;return false}
function refreshSaves(){savesCache=hasSaves()}
function deleteWorld(i){
  try{localStorage.removeItem('mc2d_slot_'+i);localStorage.removeItem('mc2d_meta_'+i)}catch(e){}
  mpCloudData[i]=null;mpCloudMeta[i]=null;
  if(mpUser)mpSendWhenOpen({t:'delsave',i:i},'Нет соединения с сервером');
  refreshSaves();
}
function saveGame(){
  if(currentSlot<0)return;
  let d={w:packWorld(world),b:packWorld(bgWorld),px:pl.x,py:pl.y,hp:pl.hp,
    inv:inv.map(x=>({id:x.id,cnt:x.cnt})),t:gameClock,sel:sel,bg:bgMode?1:0,
    qs:quest.stage,qc:quest.count,qn:quest.need,qw:quest.win?1:0,
    ch:JSON.stringify(chestData)};
  try{localStorage.setItem('mc2d_slot_'+currentSlot,JSON.stringify(d))}catch(e){console.log('save failed',e)}
  try{localStorage.setItem('mc2d_meta_'+currentSlot,JSON.stringify({tm:Date.now(),stage:quest.stage,qn:quest.need,win:quest.win?1:0,nm:worldName}))}catch(e){}
  if(mpUser&&mpCloudT<=0){
    mpCloudT=10;
    mpCloudData[currentSlot]=d;
    mpSendWhenOpen({t:'putsave',i:currentSlot,d:d,meta:{tm:Date.now(),stage:quest.stage,qn:quest.need,win:quest.win?1:0,nm:worldName}},'Нет соединения с сервером');
  }
  refreshSaves();
}
function loadGame(i){
  let s;
  if(mpUser&&mpCloudData[i]){try{s=JSON.stringify(mpCloudData[i])}catch(e){s=null}}
  if(!s){try{s=localStorage.getItem('mc2d_slot_'+i)}catch(e){return false}}
  if(!s)return false;
  let d;
  try{d=JSON.parse(s)}catch(e){return false}
  world=unpackWorld(d.w);bgWorld=unpackWorld(d.b);
  pl.x=d.px;pl.y=d.py;pl.hp=d.hp;pl.vx=0;pl.vy=0;pl.onGround=0;pl.w=18;pl.h=50;
  inv=[];for(let k=0;k<36;k++)inv[k]={id:A,cnt:0};
  for(let k=0;k<36&&k<d.inv.length;k++)inv[k]={id:d.inv[k].id,cnt:d.inv[k].cnt};
  gameClock=d.t!==undefined?d.t:0.25;sel=d.sel||0;bgMode=d.bg?1:0;
  quest.stage=d.qs||0;quest.count=d.qc||0;quest.need=d.qn||3;quest.win=d.qw?1:0;quest.banner='';quest.bannerT=0;
  if(quest.win)gameClock=0.25;
  leafDecay=[];parts=[];drops=[];mobs=[];mobSpawnT=2;
  furn={in:{id:A,cnt:0},fuel:{id:A,cnt:0},out:{id:A,cnt:0},prog:0,burn:0,maxBurn:0};
  chestData={};
  if(d.ch){try{chestData=JSON.parse(d.ch)}catch(e){chestData={}}}
  chestOpen=0;chestR=-1;chestC=-1;chestSlots=[];
  currentSlot=i;menuOpen=0;pauseOpen=0;dead=0;slotOpen=0;invOpen=0;furnOpen=0;menuHelp=0;hold={id:A,cnt:0};
  slotView=-1;slotDel=0;
  brkTim=0;brkNeed=0;brkTgt=null;
  refreshSaves();
  return true;
}
function newGameInSlot(i){
  currentSlot=i;
  worldName=slotName;
  startNewGame();
  saveGame();
  slotOpen=0;slotNameEdit=0;slotConfirm=-1;slotPending=-1;slotView=-1;slotDel=0;
}

function dropInventory(){
  for(let i=0;i<inv.length;i++){
    let it=inv[i];
    if(it.id!==A&&it.cnt>0){
      if(mpActive)mpSendWhenOpen({t:'drop',id:it.id,cnt:it.cnt,x:Math.round(pl.x-80+((i%6)*32)),y:Math.round(pl.y-48+Math.floor(i/6)*32)},'Нет соединения с сервером');
      else dropSpawn(pl.x-80+((i%6)*32),pl.y-48+Math.floor(i/6)*32,it.id,it.cnt);
      inv[i]={id:A,cnt:0};
    }
  }
  hold={id:A,cnt:0};
}

function getDeathRects(){
  let bw=240,bh=54,gap=20;
  let by=canvas.height/2+15;
  return{
    b1:{x:canvas.width/2-bw-gap/2,y:by,w:bw,h:bh},
    b2:{x:canvas.width/2+gap/2,y:by,w:bw,h:bh}
  };
}

let cam={x:0,y:0};
let keys={},mouse={x:0,y:0,lb:0,rb:0};
let debug=0,fps=0,frameCount=0,fpsTime=0,bgMode=0;
let settingsOpen=0,setBright=1,setParts=1,setFPS=60,setFS=0,accOpen=0;
function loadSettings(){
  try{let s=localStorage.getItem('mc2d_settings');if(s){let d=JSON.parse(s);if(d.bright!==undefined)setBright=d.bright;if(d.parts!==undefined)setParts=d.parts;if(d.fps!==undefined)setFPS=d.fps;if(d.fs!==undefined)setFS=d.fs;if(d.lang!==undefined)lang=d.lang}}catch(e){}
  try{mpUser=localStorage.getItem('mc2d_user')||'';if(!(settingsOpen&&accOpen&&mpFocused==='u'))mpLogin=localStorage.getItem('mc2d_login')||'';mpPass=localStorage.getItem('mc2d_pass')||'';mpAddr=localStorage.getItem('mc2d_addr')||''}catch(e){}
  applySettings();
}
function saveSettings(){
  try{localStorage.setItem('mc2d_settings',JSON.stringify({bright:setBright,parts:setParts,fps:setFPS,fs:setFS,lang:lang}))}catch(e){}
}
function applySettings(){
  try{canvas.style.filter='brightness('+setBright+')'}catch(e){}
}
function toggleFS(){
  try{
    if(document.fullscreenElement){document.exitFullscreen()}
    else if(canvas.requestFullscreen){canvas.requestFullscreen().catch(()=>{})}
  }catch(e){}
}
document.addEventListener('fullscreenchange',()=>{setFS=document.fullscreenElement?1:0});

// ========== MULTIPLAYER ==========
let mpSock=null,mpActive=0,mpHost=0,mpUser='',mpServer='',mpServerName='',mpWaitWorld=0,mpList=[],mpAddr='';
let mpMenuOpen=0,mpView='acc',mpFocused='',mpLogin='',mpPass='',mpCreate='',mpMsg='',mpMsgT=0,mpNameT=0,mpLoggedIn=0;
let mpV=0,mpAdm=0,mpUsers=[];
let mpSel=-1;
let mpChat=[],mpChatIn=0,mpChatTxt='';
let mpChatH=0,mpChatScroll=0;
let btnHov=[0,0,0,0,0];
let mpCloudMeta=[null,null,null,null,null,null,null,null,null],mpCloudData=[null,null,null,null,null,null,null,null,null],mpCloudT=0;
let mpPlayers=new Map(),mpPosT=0,mpRetryT=0;
const MP_URL=()=>{
  const useWss=location.protocol==='https:';
  if(mpAddr&&mpAddr!=='localhost:8080')return (useWss?'wss://':'ws://')+mpAddr;
  if(location.protocol==='http:'||location.protocol==='https:'){
    const ws=useWss?'wss':'ws';
    return ws+'://'+location.host+'/ws';
  }
  return 'ws://localhost:8080';
};
function mpConnect(){
  if(mpSock&&mpSock.readyState===1){
    mpMenuOpen=1;mpView=mpUser?'servers':'acc';mpFocused='';mpMsg='';mpMsgT=0;
    if(mpUser){mpRefreshServers();mpCloudSync();mpSendWhenOpen({t:'users'},'Нет соединения с сервером')}
    return;
  }
  if(mpSock){mpSock.onopen=null;mpSock.onmessage=null;mpSock.onerror=null;mpSock.onclose=null;try{mpSock.close()}catch(e){}}
  mpSock=null;
  mpMsg='Подключение к серверу...';mpMsgT=0;
  let sock;
  try{sock=new WebSocket(MP_URL())}catch(e){mpMsg='Нет соединения с сервером';mpMsgT=4;return}
  mpSock=sock;
  sock.onopen=()=>{if(mpSock===sock){mpMsg='';mpMsgT=0;if(mpUser&&mpPass&&!mpLoggedIn){mpSendWhenOpen({t:'log',u:mpUser,p:mpPass});mpLoggedIn=1}}};
  sock.onmessage=mpOnMsg;
  sock.onerror=(e)=>{console.log('WS error',e);mpMsg='Ошибка соединения'+(e&&e.message?' ('+e.message+')':'');mpMsgT=4};
  sock.onclose=(e)=>{
    if(mpSock!==sock)return;
    const wasActive=mpActive;
    mpSock=null;mpActive=0;mpWaitWorld=0;mpHost=0;mpServer='';mpServerName='';mpPlayers=new Map();mpLoggedIn=0;
    mpMsg='Соединение потеряно'+(e&&e.code?' (код '+e.code+')':'');mpMsgT=4;
    if(wasActive)mpMenuOpen=1;
    if(wasActive||mpView==='acc'||mpView==='login'||mpView==='')mpView='servers';
  };
}
function mpOnMsg(ev){
  let m;try{m=JSON.parse(ev.data)}catch(e){return}
  if(m.t==='ok'){
    mpUser=m.u||mpUser;mpLogin=m.u||mpLogin;mpV=m.v?1:0;mpAdm=m.adm?1:0;mpLoggedIn=1;if(mpView==='acc'||mpView==='login')mpView='servers';mpFocused='';mpMsg='';mpMsgT=0;
    try{localStorage.setItem('mc2d_user',mpUser);localStorage.setItem('mc2d_login',mpLogin);if(mpPass)localStorage.setItem('mc2d_pass',mpPass);if(mpAddr)localStorage.setItem('mc2d_addr',mpAddr)}catch(e){}
    mpRefreshServers();
    mpCloudSync();
    mpSendWhenOpen({t:'users'},'Нет соединения с сервером');
  }else if(m.t==='users'){
    mpUsers=m.list||[];
  }else if(m.t==='err'){mpMsg=m.msg;mpMsgT=4;
  }else if(m.t==='saves'){
    mpCloudMeta=[null,null,null,null,null,null,null,null,null];
    for(const s of (m.list||[]))mpCloudMeta[s.i]=s.meta;
    for(let i=0;i<9;i++)if(mpCloudMeta[i])mpSendWhenOpen({t:'getsave',i:i},'Нет соединения с сервером');
    refreshSaves();
  }else if(m.t==='savedata'){
    if(m.i>=0&&m.i<9){
      mpCloudData[m.i]=m.d;mpCloudMeta[m.i]=m.meta;
      try{
        localStorage.setItem('mc2d_slot_'+m.i,JSON.stringify(m.d));
        localStorage.setItem('mc2d_meta_'+m.i,JSON.stringify(m.meta));
      }catch(e){}
      refreshSaves();
    }
  }else if(m.t==='saveok'){
  }else if(m.t==='servers'){
    mpList=m.list||[];
  }else if(m.t==='joined'){
    mpServer=m.id;mpServerName=m.name;mpHost=m.host;
    if(m.host){
      mpActive=1;mpWaitWorld=0;mpMenuOpen=0;mpView='';
      startNewGame();
      if(mpSock&&mpSock.readyState===1)mpSock.send(JSON.stringify({t:'world',w:packWorld(world),b:packWorld(bgWorld),rows:ROWS,cols:COLS}));
    }else{
      if(m.world){mpStartFromWorld(m.world)}
      else{mpWaitWorld=1;mpMsg='Ожидание загрузки мира...';mpMsgT=0}
    }
  }else if(m.t==='world'){
    if(!mpHost)mpStartFromWorld(m);
  }else if(m.t==='players'){
    mpPlayers=new Map();
    for(const p of (m.list||[])){if(p.id!==mpUser)mpPlayers.set(p.id,{name:p.name,host:p.host,v:p.v?1:0,x:0,y:0,hp:20,sel:0,dir:1})}
  }else if(m.t==='pos'){
    if(m.id!==mpUser)mpPlayers.set(m.id,{name:m.name,v:m.v?1:0,x:m.x,y:m.y,hp:m.hp,sel:m.sel,dir:m.dir||1,hand:m.hand!==undefined?m.hand:A});
  }else if(m.t==='left'){
    mpPlayers.delete(m.id);
  }else if(m.t==='chat'){
    mpChat.push({user:m.user||'?',v:m.v?1:0,txt:String(m.txt||'').slice(0,120)});
    if(mpChat.length>60)mpChat.splice(0,mpChat.length-60);
  }else if(m.t==='blk'){
    let w=m.bg?bgWorld:world;
    if(fix(m.r,m.c)&&w[m.r][m.c]!==m.id)w[m.r][m.c]=m.id;
  }else if(m.t==='drop'){
    dropSpawn(m.x,m.y,m.id,m.cnt,m.vx!==undefined?m.vx:0,m.vy!==undefined?m.vy:0,m.dId);
  }else if(m.t==='pickup'){
    for(let i=drops.length-1;i>=0;i--)if(drops[i].dId===m.dId)drops.splice(i,1);
  }else if(m.t==='drops'){
    for(const d of (m.list||[]))dropSpawn(d.x,d.y,d.id,d.cnt,d.vx!==undefined?d.vx:0,d.vy!==undefined?d.vy:0,d.dId);
  }else if(m.t==='serverGone'){
    mpMsg='Хост закрыл сервер';mpMsgT=4;
    mpActive=0;mpWaitWorld=0;mpHost=0;mpServer='';mpServerName='';mpPlayers=new Map();
    menuOpen=1;pauseOpen=0;mpMenuOpen=1;mpView='servers';
    mpRefreshServers();
  }
}
function mpStartFromWorld(wd){
  world=unpackWorld(wd.w);bgWorld=unpackWorld(wd.b);
  pl.x=Math.floor(COLS/2)*T+T/2;
  for(let r=0;r<ROWS;r++){if(world[r][Math.floor(COLS/2)]!==A){pl.y=r*T-1;break}}
  pl.vx=0;pl.vy=0;pl.onGround=0;pl.hp=20;
  for(let i=0;i<36;i++)inv[i]={id:A,cnt:0};
  furn={in:{id:A,cnt:0},fuel:{id:A,cnt:0},out:{id:A,cnt:0},prog:0,burn:0,maxBurn:0};
  chestData={};chestOpen=0;chestR=-1;chestC=-1;chestSlots=[];
  leafDecay=[];parts=[];drops=[];mobs=[];mobSpawnT=2;
  sel=0;menuOpen=0;mpMenuOpen=0;mpView='';mpWaitWorld=0;hold={id:A,cnt:0};
  setQuest(0);
  mpActive=1;
}
function mpSendWhenOpen(obj,err,pin){
  if(mpSock&&mpSock.readyState===1){mpRetryT=0;mpSock.send(JSON.stringify(obj));if(pin)mpView=pin;return}
  if(mpSock&&mpSock.readyState===0){if(pin)mpView=pin;setTimeout(()=>mpSendWhenOpen(obj,err,pin),250);return}
  if(mpRetryT++<60){mpConnect();if(pin)mpView=pin;setTimeout(()=>mpSendWhenOpen(obj,err,pin),250)}
  else{mpRetryT=0;mpMsg=err;mpMsgT=3}
}
function mpRefreshServers(){mpSendWhenOpen({t:'servers'},'Нет соединения с сервером')}
function mpCloudSync(){
  if(!mpUser)return;
  mpCloudMeta=[null,null,null,null,null,null,null,null,null];mpCloudData=[null,null,null,null,null,null,null,null,null];
  mpSendWhenOpen({t:'saves'},'Нет соединения с сервером');
}
function mpDoAuth(mode){
  if(!mpLogin||!mpPass){mpMsg='Заполни имя и пароль';mpMsgT=3;return}
  mpSendWhenOpen({t:mode?'reg':'log',u:mpLogin,p:mpPass},'Нет соединения с сервером');
}
function mpCreateServer(){
  if(!mpCreate.trim()){mpMsg='Введи название сервера';mpMsgT=3;return}
  mpSendWhenOpen({t:'create',name:mpCreate},'Нет соединения');
}
function mpJoin(id){mpSendWhenOpen({t:'join',id:id},'Нет соединения')}
function mpSendChat(){
  const t=mpChatTxt.trim();
  if(!t)return;
  mpSendWhenOpen({t:'chat',txt:t},'Нет соединения');
  mpChatTxt='';
}
function mpLeaveServer(){
  if(mpSock&&mpSock.readyState===1)mpSock.send(JSON.stringify({t:'leave'}));
  mpActive=0;mpWaitWorld=0;mpHost=0;mpServer='';mpServerName='';mpPlayers=new Map();
  menuOpen=1;pauseOpen=0;mpMenuOpen=1;mpView='servers';
  mpRefreshServers();
}
function mpLogout(){
  if(mpSock){try{mpSock.close()}catch(e){}}
  mpSock=null;mpUser='';mpLogin='';mpPass='';mpCreate='';mpActive=0;mpWaitWorld=0;mpHost=0;
  mpServer='';mpServerName='';mpPlayers=new Map();mpList=[];mpV=0;mpAdm=0;mpUsers=[];mpSel=-1;mpLoggedIn=0;mpMenuOpen=0;mpView='acc';mpFocused='';mpMsg='';mpMsgT=0;
  mpCloudMeta=[null,null,null,null,null,null,null,null,null];mpCloudData=[null,null,null,null,null,null,null,null,null];mpCloudT=0;
  try{localStorage.removeItem('mc2d_user');localStorage.removeItem('mc2d_login');localStorage.removeItem('mc2d_pass')}catch(e){}
}

// ========== INPUT ==========
document.addEventListener('keydown',e=>{
  if(mpChatIn){
    if(e.code==='Escape'){mpChatIn=0;mpChatTxt=''}
    else if(e.code==='Enter'){mpSendChat()}
    else if(e.code==='Backspace')mpChatTxt=mpChatTxt.slice(0,-1);
    else if(e.key&&e.key.length===1&&!e.ctrlKey&&!e.metaKey&&mpChatTxt.length<120)mpChatTxt+=e.key;
    e.preventDefault();
    return;
  }
  keys[e.code]=1;
  if(dead){e.preventDefault();return}
  if(menuOpen&&slotOpen&&slotView>=0&&!slotNameEdit&&slotConfirm<0){
    if(e.code==='Escape'){if(slotDel)slotDel=0;else slotView=-1}
    e.preventDefault();
    return;
  }
  if(menuOpen&&slotOpen&&slotNameEdit){
    if(e.code==='Enter')newGameInSlot(slotPending);
    else if(e.code==='Backspace')slotName=slotName.slice(0,-1);
    else if(e.code==='Escape'){slotNameEdit=0;slotConfirm=-1;slotPending=-1}
    else if(e.key&&e.key.length===1&&!e.ctrlKey&&!e.metaKey&&slotName.length<20)slotName+=e.key;
    e.preventDefault();
    return;
  }
  if(menuOpen&&((mpMenuOpen&&mpFocused)||(settingsOpen&&accOpen))){
    if(settingsOpen&&accOpen&&!mpFocused)mpFocused='u';
    if(e.code==='Escape'){mpFocused=''}
    else if(e.code==='Enter'){
      if(settingsOpen&&accOpen){if(mpFocused==='u'){mpFocused='p'}else if(mpFocused==='p')mpDoAuth(0)}
      else if(mpView==='create')mpCreateServer();
      else if(mpView==='servers')mpRefreshServers();
      else if(mpView==='chat'&&mpFocused==='chat')mpSendChat();
    }
    else if(e.code==='Backspace'){if(mpFocused==='u')mpLogin=mpLogin.slice(0,-1);else if(mpFocused==='p')mpPass=mpPass.slice(0,-1);else if(mpFocused==='name')mpCreate=mpCreate.slice(0,-1);else if(mpFocused==='chat')mpChatTxt=mpChatTxt.slice(0,-1);else if(mpFocused==='addr')mpAddr=mpAddr.slice(0,-1)}
    else if(e.key&&e.key.length===1&&!e.ctrlKey&&!e.metaKey){
      if(mpFocused==='u'){if(mpLogin.length<16)mpLogin+=e.key}
      else if(mpFocused==='p'){if(mpPass.length<32)mpPass+=e.key}
      else if(mpFocused==='name'){if(mpCreate.length<24)mpCreate+=e.key}
      else if(mpFocused==='chat'){if(mpChatTxt.length<120)mpChatTxt+=e.key}
      else if(mpFocused==='addr'){if(mpAddr.length<60&&/^[A-Za-z0-9.:\-]+$/.test(e.key))mpAddr+=e.key}
    }
    e.preventDefault();
    return;
  }
  if(quest.win&&quest.bannerT>0&&e.code!=='KeyE'&&e.code!=='KeyQ'&&e.code!=='KeyR'&&e.code!=='F3'&&e.code!=='Digit1'&&e.code!=='Digit2'&&e.code!=='Digit3'&&e.code!=='Digit4'&&e.code!=='Digit5'&&e.code!=='Digit6'&&e.code!=='Digit7'&&e.code!=='Digit8'&&e.code!=='Digit9'){quest.bannerT=0}
  if(admOpen){
    if(e.code==='Escape'||e.code==='F4'){admOpen=0;admPwd='';admUnlocked=0;admMsg=''}
    else if(e.code==='Enter'&&!admUnlocked)checkAdmPwd();
    else if(e.code==='Backspace')admPwd=admPwd.slice(0,-1);
    else if(e.code.startsWith('Digit')&&e.code.length===6&&admPwd.length<12)admPwd+=e.code[5];
    else if(e.code.startsWith('Key')&&e.code.length===4&&admPwd.length<12)admPwd+=e.code[3].toLowerCase();
    e.preventDefault();
    return;
  }
  if(e.code==='F4'&&!menuOpen){
    if(invOpen)closeInv();
    if(furnOpen)closeFurn();
    if(chestOpen)closeChest();
    if(hold.id!==A){addItem(hold.id,hold.cnt);hold={id:A,cnt:0}}
    admOpen=1;admPwd='';admUnlocked=0;admMsg='';
    e.preventDefault();
    return;
  }
  if(e.code==='KeyE'&&!menuOpen&&!pauseOpen&&!admOpen){
    if(furnOpen){closeFurn()
    }else if(invOpen){
      closeInv()
    }else if(chestOpen){
      closeChest()
    }else{
      invOpen=1;craftMode=0;hold={id:A,cnt:0};
      for(let i=4;i<9;i++){cg[i]=A;cgCnt[i]=0}
      craftMatch(cg,cgCnt);
    }
  }
  if(e.code.startsWith('Digit')&&!invOpen&&!menuOpen&&!pauseOpen&&!furnOpen&&!chestOpen&&!admOpen){let n=parseInt(e.code[5])-1;if(n>=0&&n<9)sel=n}
  if(e.code==='F3'){debug^=1;e.preventDefault()}
  if(e.code==='KeyR'&&!invOpen&&!menuOpen&&!pauseOpen&&!furnOpen&&!chestOpen&&!admOpen)bgMode^=1;
  if(e.code==='Enter'&&menuOpen&&!menuHelp&&!slotOpen){slotOpen=1;slotMode=savesCache?'cont':'new'}
  if((e.code==='Enter'||e.code==='KeyT')&&mpActive&&!menuOpen&&!pauseOpen&&!invOpen&&!furnOpen&&!chestOpen&&!admOpen&&!dead&&!mpWaitWorld){mpChatIn=1;mpChatTxt='';e.preventDefault()}
  if(e.code==='KeyQ'&&!invOpen&&!menuOpen&&!pauseOpen&&!furnOpen&&!chestOpen&&!admOpen){
    let si=inv[sel];
    if(si.id!==A){
      let throwId=si.id;
      let cnt=(keys['ShiftLeft']||keys['ShiftRight'])?si.cnt:1;
      let tx=mouse.x+cam.x,ty=mouse.y+cam.y;
      let dx=tx-pl.x,dy=ty-pl.y,len=Math.sqrt(dx*dx+dy*dy)||1;
      let px=pl.x+dx/len*22,py=pl.y-28+dy/len*22;
      let vx=dx/len*260,vy=dy/len*260-90;
      remItem(sel,cnt);
      if(mpActive)mpSendWhenOpen({t:'drop',id:throwId,cnt:cnt,x:Math.round(px),y:Math.round(py),vx:vx,vy:vy},'Нет соединения с сервером');
      else dropSpawn(px,py,throwId,cnt,vx,vy);
    }
    e.preventDefault();
  }
  if(e.code==='Escape'&&!menuOpen){if(chestOpen){closeChest()}else{invOpen=0;if(furnOpen)closeFurn();furnOpen=0;pauseOpen^=1;}}
});
document.addEventListener('keyup',e=>{keys[e.code]=0});
canvas.addEventListener('mousemove',e=>{const r=canvas.getBoundingClientRect();mouse.x=e.clientX-r.left;mouse.y=e.clientY-r.top});
canvas.addEventListener('contextmenu',e=>{if(menuOpen&&mpMenuOpen&&mpView==='users'&&mpAdm)e.preventDefault()});
canvas.addEventListener('mousedown',e=>{
  if(dead){
    if(e.button===0){
      let r=getDeathRects();
      if(mouse.x>=r.b1.x&&mouse.x<=r.b1.x+r.b1.w&&mouse.y>=r.b1.y&&mouse.y<=r.b1.y+r.b1.h)respawn();
      else if(mouse.x>=r.b2.x&&mouse.x<=r.b2.x+r.b2.w&&mouse.y>=r.b2.y&&mouse.y<=r.b2.y+r.b2.h){pl.hp=20;refreshSaves();menuOpen=1;dead=0}
    }
    return;
  }
  if(admOpen){
    if(!admUnlocked){
      let pw=460,ph=240,py=(canvas.height-ph)/2;
      let bx=canvas.width/2-60,by=py+180,bw=120,bh=38;
      if(mouse.x>=bx&&mouse.x<=bx+bw&&mouse.y>=by&&mouse.y<=by+bh)checkAdmPwd();
    }else{
      let sl=52,gap=4,cols=10;
      let px=(canvas.width-640)/2+24,py=(canvas.height-500)/2+70;
      let inR=(x,y,w,h)=>mouse.x>=x&&mouse.x<=x+w&&mouse.y>=y&&mouse.y<=y+h;
      let cx=px+150,sy=py+240,cw=190;
      if(inR(cx,sy,cw,30)){admFly=!admFly}
      else{
        let ry=sy+38;
        if(inR(cx,ry,30,30)){pl.speed=Math.max(50,pl.speed-25)}
        else if(inR(cx+160,ry,30,30)){pl.speed=Math.min(1000,pl.speed+25)}
        else{
          let ry2=ry+38;
          if(inR(cx,ry2,30,30)){pl.jump=Math.max(100,pl.jump-50)}
          else if(inR(cx+160,ry2,30,30)){pl.jump=Math.min(2000,pl.jump+50)}
          else if(inR(cx,ry2+38,cw,30)){pl.speed=200;pl.jump=420;admFly=0}
        }
      }
      let i=0;
      for(let id=1;id<ITM.length;id++){
        if(!ITM[id])continue;
        if(id===CB)continue;
        let r=Math.floor(i/cols),c=i%cols;
        let x=px+c*(sl+gap),y=py+r*(sl+gap);
        if(mouse.x>=x&&mouse.x<=x+sl&&mouse.y>=y&&mouse.y<=y+sl){
          addItem(id,e.button===0?(ITM[id].ms||64):1);
          break;
        }
        i++;
      }
    }
    return;
  }
  if(e.button===2&&menuOpen&&mpMenuOpen&&mpView==='users'&&mpAdm){
    let w=520,h=440,sx=canvas.width/2-w/2,sy=canvas.height/2-h/2;
    mpSel=-1;
    for(let i=0;i<mpUsers.length&&i<7;i++){
      let y=sy+72+i*48;
      if(mouse.x>=sx+16&&mouse.x<=sx+16+488&&mouse.y>=y&&mouse.y<=y+42&&mpUsers[i].u!==mpUser){mpSel=i;break}
    }
    return;
  }
  if(e.button===0){
    if(menuOpen){
      if(menuHelp){
        let bbx=canvas.width/2-60,bby=canvas.height-60,bbw=120,bbh=36;
        if(mouse.x>=bbx&&mouse.x<=bbx+bbw&&mouse.y>=bby&&mouse.y<=bby+bbh)menuHelp=0;
      }else if(slotOpen){
        let cols=3,sw=230,sh=88,gap=14,gw=cols*sw+(cols-1)*gap,gh=3*sh+2*gap,sx=canvas.width/2-gw/2,sy=canvas.height/2-gh/2-15;
        if(slotConfirm>=0){
          let dw=420,dh=170,dx=canvas.width/2-dw/2,dy=canvas.height/2-dh/2;
          let yb=dy+dh-58,hb=38,wb=140,bxD=canvas.width/2-wb-15,bxN=canvas.width/2+15;
          if(mouse.x>=bxD&&mouse.x<=bxD+wb&&mouse.y>=yb&&mouse.y<=yb+hb){slotPending=slotConfirm;slotName='';slotNameEdit=1;slotConfirm=-1}
          else if(mouse.x>=bxN&&mouse.x<=bxN+wb&&mouse.y>=yb&&mouse.y<=yb+hb)slotConfirm=-1;
        }else if(slotNameEdit){
          let dw=420,dh=190,dx=canvas.width/2-dw/2,dy=canvas.height/2-dh/2;
          let yb=dy+136,hb=38,wb=150,bxC=canvas.width/2-wb/2;
          if(mouse.x>=bxC&&mouse.x<=bxC+wb&&mouse.y>=yb&&mouse.y<=yb+hb)newGameInSlot(slotPending);
          }else if(slotView<0){
            for(let i=0;i<9;i++){
              let col=i%cols,row=Math.floor(i/cols),x=sx+col*(sw+gap),y=sy+row*(sh+gap);
              if(mouse.x>=x&&mouse.x<=x+sw&&mouse.y>=y&&mouse.y<=y+sh){
                if(slotMeta(i)){
                slotView=i;slotDel=0;
              }else{
                if(slotMode==='new'){
                  try{localStorage.removeItem('mc2d_slot_'+i);localStorage.removeItem('mc2d_meta_'+i)}catch(e){}
                  slotPending=i;slotName='';slotNameEdit=1;
                }else{
                  slotMsg='В этом слоте нет сохранения';slotMsgT=3;
                }
              }
              break;
            }
          }
        }
        if(slotView>=0){
          let dw=460,dh=260,dx=canvas.width/2-dw/2,dy=canvas.height/2-dh/2;
          let inr=(X,Y,W,H)=>mouse.x>=X&&mouse.x<=X+W&&mouse.y>=Y&&mouse.y<=Y+H;
          if(slotDel){
            let dh2=140,dy2=canvas.height/2-dh2/2;
            let yb=dy2+dh2-58,hb=38,wb=140,bxD=canvas.width/2-wb-15,bxN=canvas.width/2+15;
            if(inr(bxD,yb,wb,hb)){deleteWorld(slotView);slotView=-1;slotDel=0}
            else if(inr(bxN,yb,wb,hb))slotDel=0;
          }else{
            let bw=180,bh=40,by=dy+160,gap=14,bx0=canvas.width/2-bw-gap/2;
            if(inr(bx0,by,bw,bh)){loadGame(slotView)}
            if(inr(bx0+bw+gap,by,bw,bh))slotDel=1;
            let bx2=canvas.width/2-60,by2=dy+dh-52,bw2=120,bh2=36;
            if(inr(bx2,by2,bw2,bh2))slotView=-1;
          }
        }else{
          let bx2=canvas.width/2-60,by2=sy+gh+16,bw2=120,bh2=36;
          if(mouse.x>=bx2&&mouse.x<=bx2+bw2&&mouse.y>=by2&&mouse.y<=by2+bh2){
            if(slotNameEdit||slotConfirm>=0){slotNameEdit=0;slotConfirm=-1;slotPending=-1}
            else{slotOpen=0;slotMsg='';slotMsgT=0}
          }
        }
      }else if(mpMenuOpen){
        let inr=(X,Y,W,H)=>mouse.x>=X&&mouse.x<=X+W&&mouse.y>=Y&&mouse.y<=Y+H;
        if(mpWaitWorld){}else if(mpView==='acc'){
          let w=440,h=340,sx=canvas.width/2-w/2,sy=canvas.height/2-h/2;
          let bw=240,bh=42,by=sy+175;
          if(inr(canvas.width/2-bw/2,by,bw,bh)){mpMenuOpen=0;settingsOpen=1;accOpen=1;mpFocused='u'}
          let bx2=canvas.width/2-60,by2=sy+h-52,bw2=120,bh2=36;
          if(inr(bx2,by2,bw2,bh2)){mpMenuOpen=0;mpFocused=''}
        }else if(mpView==='servers'){
          let w=520,h=440,sx=canvas.width/2-w/2,sy=canvas.height/2-h/2;
          if(inr(sx+80,sy+68,424,22)){mpFocused='addr';localStorage.setItem('mc2d_addr',mpAddr||'localhost:8080')}
          for(let i=0;i<mpList.length&&i<6;i++){
            let y=sy+110+i*48;
            if(inr(sx+16,y,332,42)||inr(sx+360,y+4,70,34))mpJoin(mpList[i].id);
            if(mpUser===mpList[i].host||mpAdm){
              if(inr(sx+440,y+4,64,34)){mpSendWhenOpen({t:'delsrv',id:mpList[i].id},'Нет соединения с сервером');setTimeout(()=>mpRefreshServers(),500)}
            }
          }
          let bw=118,bh=38,by=sy+h-56,gap=10,bx0=canvas.width/2-(bw*3+gap*2)/2;
          if(inr(bx0,by,bw,bh)){mpView='create';mpFocused='name'}
          if(inr(bx0+bw+gap,by,bw,bh))mpRefreshServers();
          let bx2=bx0+2*(bw+gap),bw2=118,bh2=38;
          if(inr(bx2,by,bw2,bh2)){mpMenuOpen=0;mpFocused=''}
        }else if(mpView==='create'){
          let w=440,h=260,sx=canvas.width/2-w/2,sy=canvas.height/2-h/2;
          if(inr(sx+36,sy+104,368,32))mpFocused='name';
          let bw=180,bh=38,by=sy+170,gap=12,bx0=canvas.width/2-(bw*2+gap)/2;
          if(inr(bx0,by,bw,bh))mpCreateServer();
          let bx2=bx0+bw+gap,bw2=180,bh2=38;
          if(inr(bx2,by,bw2,bh2)){mpView='servers';mpFocused=''}
        }else if(mpView==='users'){
          let w=520,h=440,sx=canvas.width/2-w/2,sy=canvas.height/2-h/2;
          let mw=220,mh=170;
          let cx=sx+w+12;
          if(cx+mw>canvas.width-6)cx=sx-mw-12;
          let cy=Math.max(sy+6,Math.min(sy+72+mpSel*48,canvas.height-mh-6));
          let inM=(X,Y,W,H)=>mouse.x>=X&&mouse.x<=X+W&&mouse.y>=Y&&mouse.y<=Y+H;
          if(mpAdm&&mpSel>=0&&mpSel<mpUsers.length&&mpUsers[mpSel].u!==mpUser){
            let u=mpUsers[mpSel];
            if(inM(cx+8,cy+44,mw-16,32)){
              mpSendWhenOpen({t:'setv',u:u.u,v:u.v?0:1},'Нет соединения с сервером');
              mpSel=-1;
            }else if(inM(cx+8,cy+84,mw-16,32)){
              mpSendWhenOpen({t:'setadm',u:u.u,adm:u.adm?0:1},'Нет соединения с сервером');
              mpSel=-1;
            }else if(inM(cx+8,cy+124,mw-16,32)){
              if(u.u!==mpUser)mpSendWhenOpen({t:'deluser',u:u.u},'Нет соединения с сервером');
              mpSel=-1;
            }else{mpSel=-1}
          }
          let bw=118,bh=38,by=sy+h-56,bx2=canvas.width/2-bw/2;
          if(inr(bx2,by,bw,bh)){mpMenuOpen=0;mpFocused=''}
        }else if(mpView==='chat'){
          let w=520,h=440,sx=canvas.width/2-w/2,sy=canvas.height/2-h/2;
          let lx2=sx+16,lw2=w-32,iy=sy+h-110,ih=30;
          if(mouse.x>=lx2&&mouse.x<=lx2+lw2&&mouse.y>=iy&&mouse.y<=iy+ih)mpFocused='chat';
          else if(mouse.x>=sx+16&&mouse.x<=sx+w-16&&mouse.y>=sy+72&&mouse.y<=sy+h-130){mpFocused=''}
          let bw2=118,bh2=38,by2=sy+h-56,bx2=canvas.width/2-bw2/2;
          if(mouse.x>=bx2&&mouse.x<=bx2+bw2&&mouse.y>=by2&&mouse.y<=by2+bh2){mpView='servers';mpFocused=''}
        }
      }else if(settingsOpen){
        let w=460,h=410,sx=canvas.width/2-w/2,sy=canvas.height/2-h/2;
        let inr=(X,Y,W,H)=>mouse.x>=X&&mouse.x<=X+W&&mouse.y>=Y&&mouse.y<=Y+H;
        if(accOpen){
          if(inr(sx+36,sy+92,368,32))mpFocused='u';
          else if(inr(sx+36,sy+154,368,32))mpFocused='p';
          let bw=180,bh=38,by=sy+214,gap=12,bx0=canvas.width/2-(bw*2+gap)/2;
          if(mpUser){
            let lbw=200,lbh=38;
            if(inr(canvas.width/2-lbw/2,by,lbw,lbh))mpLogout();
          }else{
            if(inr(bx0,by,bw,bh))mpDoAuth(0);
            if(inr(bx0+bw+gap,by,bw,bh))mpDoAuth(1);
          }
          let bx2=canvas.width/2-60,by2=sy+h-52,bw2=120,bh2=36;
          if(inr(bx2,by2,bw2,bh2))accOpen=0;
        }else{
        let tx=sx+150,ty=sy+76,tw=w-150-90,th=16;
        if(inr(tx,ty,tw,th)){setBright=Math.min(1.5,Math.max(0.5,0.5+(mouse.x-tx)/tw));saveSettings();applySettings()}
        let bx=sx+150,by=sy+134,bw=84,bh=34,gap=8;
        if(inr(bx,by,bw,bh))toggleFS();
        if(inr(bx+bw+gap,by,bw,bh))toggleFS();
        by=sy+194;
        if(inr(bx,by,bw,bh)){setParts=1;saveSettings()}
        if(inr(bx+bw+gap,by,bw,bh)){setParts=0;saveSettings()}
        by=sy+254;let fbw=54;let vals=[30,60,120,0];
        for(let i=0;i<vals.length;i++){let fx=bx+i*(fbw+gap);if(inr(fx,by,fbw,bh)){setFPS=vals[i];saveSettings()}}
        by=sy+314;let lbw=84,lbh=30;
        if(inr(bx,by,lbw,lbh)){lang='ru';saveSettings()}
        if(inr(bx+lbw+gap,by,lbw,lbh)){lang='en';saveSettings()}
        let bx2=canvas.width/2-60,by2=sy+h-56,bw2=120,bh2=36;
        if(inr(bx2,by2,bw2,bh2)){settingsOpen=0;accOpen=0}
        let abx=sx+16,aby2=sy+h-56,abw2=150,abh2=36;
        if(inr(abx,aby2,abw2,abh2)){accOpen=1;mpFocused='u'}
        }
      }else{
        let bw=200,bh=46,by=140,x=70;
        let cy=by;
        if(mouse.x>=x&&mouse.x<=x+bw+20&&mouse.y>=cy&&mouse.y<=cy+bh){slotOpen=1;slotMode=savesCache?'cont':'new'}
        cy+=bh+10;
        if(mouse.x>=x&&mouse.x<=x+bw+20&&mouse.y>=cy&&mouse.y<=cy+bh){mpConnect();mpMenuOpen=1;mpView=mpUser?'servers':'acc';mpFocused=''}
        cy+=bh+10;
        if(mouse.x>=x&&mouse.x<=x+bw+20&&mouse.y>=cy&&mouse.y<=cy+bh)settingsOpen=1;
        cy+=bh+10;
        if(mouse.x>=x&&mouse.x<=x+bw+20&&mouse.y>=cy&&mouse.y<=cy+bh)menuHelp=1;
        let mcw=Math.min(380,canvas.width*0.4),mch=Math.min(150,canvas.height-180);
        let mcx=canvas.width-mcw-10,mcy=36;
        let miy=mcy+mch+8,mih=26,mpbw=mcw,mpbh=28,mpby=miy+mih+8;
        if(mouse.x>=mcx&&mouse.x<=mcx+mcw&&mouse.y>=miy&&mouse.y<=miy+mih){mpChatIn=1;mpChatTxt=''}
        else if(mouse.x>=mcx&&mouse.x<=mcx+mpbw&&mouse.y>=mpby&&mouse.y<=mpby+mpbh){
          mpMenuOpen=1;mpView='users';mpFocused='';mpMsg='';mpMsgT=0;
          mpSendWhenOpen({t:'users'},'Нет соединения с сервером','users');
        }
      }
    }else if(pauseOpen){
      let pbw=200,pbh=46,pby=canvas.height/2-10;
      let pbx=canvas.width/2-pbw/2;
      if(mouse.x>=pbx&&mouse.x<=pbx+pbw&&mouse.y>=pby&&mouse.y<=pby+pbh)pauseOpen=0;
      let pby2=pby+pbh+10;
      if(mouse.x>=pbx&&mouse.x<=pbx+pbw&&mouse.y>=pby2&&mouse.y<=pby2+pbh){if(mpActive){mpLeaveServer()}else{refreshSaves();menuOpen=1;pauseOpen=0}}
    }else{
      if(mpActive&&!menuOpen&&!pauseOpen&&!admOpen&&!dead){
        let cw=Math.min(380,canvas.width*0.4),ch=Math.min(150,canvas.height-180);
        let cx=canvas.width-cw-10,cy=36;
        let iy=cy+ch+8,ih=26;
        if(mouse.x>=cx&&mouse.x<=cx+cw&&mouse.y>=iy&&mouse.y<=iy+ih){mpChatIn=1;mpChatTxt=''}
      }
      if(!mpChatIn)mouse.lb=1;
    }
  }
  if(e.button===2&&!mpChatIn)mouse.rb=1
});
canvas.addEventListener('mouseup',e=>{if(e.button===0)mouse.lb=0;if(e.button===2)mouse.rb=0});
canvas.addEventListener('contextmenu',e=>e.preventDefault());
canvas.addEventListener('wheel',e=>{if(!invOpen&&!menuOpen&&!pauseOpen&&!furnOpen&&!chestOpen&&!admOpen&&!mpChatIn)sel=(sel+(e.deltaY>0?1:-1)+9)%9});

// ========== WORLD HELPERS ==========
function isSolid(r,c){return fix(r,c)&&BLK[world[r][c]]&&BLK[world[r][c]].s===1}
function collide(px,py,pw,ph){
  let l=Math.floor((px-pw/2)/T),r=Math.ceil((px+pw/2)/T)-1;
  let t=Math.floor(py/T),b=Math.ceil((py-ph)/T)-1;
  for(let rr=t;rr>=b;rr--)for(let cc=l;cc<=r;cc++)if(isSolid(rr,cc))return 1;
  return 0;
}

// ========== PARTICLES ==========
let parts=[];
function partsSpawn(x,y,color,n=8){
  if(!setParts)return;
  for(let i=0;i<n;i++)parts.push({x,y,vx:(Math.random()-.5)*180,vy:-Math.random()*200-50,life:.6+Math.random()*.4,ml:.6+Math.random()*.4,sz:3+Math.random()*4,color});
}

// ========== DROPS ==========
let drops=[];
function dropSpawn(x,y,id,cnt,vx,vy,dId){
  if(dId===undefined){
    for(let d of drops){
      if(d.id===id&&d.dId===undefined&&Math.abs(d.x-x)<T&&Math.abs(d.y-y)<T){d.cnt+=cnt;d.t=0.5;return}
    }
  }
  drops.push({id,cnt,x,y,vx:vx!==undefined?vx:(Math.random()-.5)*140,vy:vy!==undefined?vy:-Math.random()*160-50,t:0.5,dId:dId});
}
function updateDrops(dt){
  for(let i=drops.length-1;i>=0;i--){
    let d=drops[i];
    if(d.t>0)d.t-=dt;
    d.vy=Math.min(d.vy+980*dt,600);
    let nx=d.x+d.vx*dt;
    let frow=Math.floor((d.y+8)/T);
    if(!isSolid(frow,Math.floor(nx/T)))d.x=nx;
    else d.vx=0;
    let ny=d.y+d.vy*dt;
    let nr=Math.floor((ny+8)/T),nc=Math.floor(d.x/T);
    if(isSolid(nr,nc)){
      if(d.vy>0)d.y=nr*T-9;
      d.vy=0;
      d.vx*=Math.max(0,1-6*dt);
    }else d.y=ny;
    if(isSolid(frow,Math.floor(d.x/T))){
      let rr=frow;
      while(rr>0&&isSolid(rr,Math.floor(d.x/T)))rr--;
      d.y=rr*T+8;
    }
    d.x=Math.max(4,Math.min(COLS*T-4,d.x));
    if(d.y>ROWS*T-16)d.y=ROWS*T-16;
    if(d.t<=0){
      let dx=pl.x-d.x,dy=(pl.y-pl.h*.5)-d.y;
      if(Math.abs(dx)<34&&Math.abs(dy)<44){
        let left=addItem(d.id,d.cnt);
        if(d.dId!==undefined&&mpActive)mpSendWhenOpen({t:'pickup',dId:d.dId},'Нет соединения с сервером');
        if(left<=0)drops.splice(i,1);
        else d.cnt=left;
      }
    }
  }
}

// ========== MOBS ==========
function surfaceRow(c){
  for(let r=0;r<ROWS;r++){if(world[r][c]!==A)return r}
  return -1;
}
function spawnMob(type){
  for(let t=0;t<24;t++){
    let dir=Math.random()<0.5?-1:1;
    let c=Math.floor(pl.x/T)+dir*(14+Math.floor(Math.random()*14));
    if(!fix(0,c))continue;
    let r=surfaceRow(c);
    if(r<=1||world[r-1][c]!==A)continue;
    mobs.push({type,x:c*T+T/2,y:r*T-1,w:type===AGGR?22:34,h:type===AGGR?46:28,vx:0,vy:0,hp:type===AGGR?18:8,onGround:1,wT:Math.random()*3,atk:0,flash:0});
    return;
  }
}
function mobWallAhead(m){
  let dir=Math.sign(m.vx)||1;
  let fx=Math.floor((m.x+dir*(m.w/2+3))/T);
  return isSolid(Math.floor((m.y-m.h+4)/T),fx);
}
function updateMobs(dt){
  let dayl=dayFactor();
  mobSpawnT-=dt;
  if(mobSpawnT<=0){
    mobSpawnT=1.5;
    let pc=0,ac=0;
    for(let m of mobs){if(m.type===AGGR)ac++;else if(m.type===PEACE)pc++}
    if(pc<MAX_PEACE)spawnMob(PEACE);
    if(dayl<0.4&&ac<MAX_AGGR)spawnMob(AGGR);
  }
  for(let i=mobs.length-1;i>=0;i--){
    let m=mobs[i];
    m.flash=Math.max(0,m.flash-dt);
    let dx=pl.x-m.x;
    let dist=Math.sqrt(dx*dx+((pl.y-pl.h/2)-(m.y-m.h/2))**2);
    if(m.type===AGGR&&dayl>0.6){
      m.hp-=dt*3;
      if(Math.random()<dt*5)partsSpawn(m.x+(Math.random()*12-6),m.y-4,'#ffa64d',1);
    }
    m.wT-=dt;
    if(m.type===PEACE){
      if(m.wT<=0){m.wT=1.5+Math.random()*2.5;m.vx=(Math.random()<0.5?-1:1)*(30+Math.random()*40)}
      if(dist>900)m.vx=-Math.sign(dx)*60;
      if(m.wT<0.3)m.vx=0;
    }else{
      let isBoss=m.type===BOSS;
      if(dist<420){
        let sp=isBoss?95:110;
        m.vx=Math.sign(dx)*sp;
        if(m.onGround&&(Math.abs(dx)<(isBoss?120:90)&&Math.random()<dt*2||mobWallAhead(m)))m.vy=isBoss?-380:-300;
      }else if(dist<560&&!isBoss){
        m.vx=Math.sign(dx)*45;
      }else{
        if(m.wT<=0){m.wT=1+Math.random()*2;m.vx=(Math.random()<0.5?-1:1)*40}
      }
    }
    m.vy=Math.min(m.vy+980*dt,700);
    let nx=m.x+m.vx*dt;
    if(!collide(nx,m.y,m.w,m.h))m.x=nx;else m.vx=0;
    let ny=m.y+m.vy*dt;
    if(!collide(m.x,ny,m.w,m.h)){m.y=ny;m.onGround=0}else{m.onGround=1;m.vy=0}
    m.x=Math.max(m.w/2,Math.min(COLS*T-m.w/2,m.x));
    m.y=Math.max(m.h,Math.min(ROWS*T-1,m.y));
    if(m.type===AGGR||m.type===BOSS){
      m.atk-=dt;
      let dmg=m.type===BOSS?0.8:0.4,cd=m.type===BOSS?1.1:0.8;
      let hr=m.type===BOSS?16:6;
      if(Math.abs(pl.x-m.x)<(pl.w+m.w)/2&&pl.y>m.y-m.h-hr&&pl.y<m.y+6){
        if(m.atk<=0){pl.hp-=dmg;m.atk=cd;partsSpawn(pl.x,pl.y,'#e74c3c',4)}
      }
    }
    if(m.hp<=0){
      for(let k=0;k<4;k++)partsSpawn(m.x+(Math.random()*16-8),m.y-10,'#ff5f6d',3);
      if(m.type===AGGR&&Math.random()<0.4)dropSpawn(m.x,m.y,COAL,1);
      if(m.type===BOSS){
        for(let k=0;k<40;k++)partsSpawn(m.x+(Math.random()*90-45),m.y-Math.random()*70,'#b388ff',1);
        for(let rr=0;rr<ROWS;rr++)for(let cc=0;cc<COLS;cc++){if(world[rr][cc]===ALT)world[rr][cc]=A}
        for(let rr=0;rr<ROWS;rr++)for(let cc=0;cc<COLS;cc++){if(bgWorld[rr][cc]===ALT)bgWorld[rr][cc]=A}
        dropSpawn(m.x-25,m.y-30,NIGHT,4);
        dropSpawn(m.x+25,m.y-30,NIGHT,4);
        setQuest(5);
      }
      mobs.splice(i,1);
    }
  }
}

// ========== BLOCK INTERACTION ==========
function getMB(){return{r:Math.floor((mouse.y+cam.y)/T),c:Math.floor((mouse.x+cam.x)/T)}}

function blockDist(r,c){return Math.sqrt((pl.x-(c*T+T/2))**2+(pl.y-(r*T+T/2))**2)}

function canSee(r,c){
  let ex=pl.x,ey=pl.y-20,tx=c*T+T/2,ty=r*T+T/2;
  let dx=tx-ex,dy=ty-ey,dist=Math.sqrt(dx*dx+dy*dy);
  let steps=Math.ceil(dist/T)*2;
  for(let i=1;i<steps;i++){
    let p=dist>0?i/steps:0;
    let px=ex+dx*p,py=ey+dy*p;
    let br=Math.floor(py/T),bc=Math.floor(px/T);
    if(!fix(br,bc))continue;
    if(br===r&&bc===c)return 1;
    if(world[br][bc]!==A)return 0;
  }
  return 1;
}

function isPick(id){return id===SPK||id===WPK||id===IPK||id===GPK||id===DPK||id===NPK}
function isAxe(id){return id===SAX||id===WAX||id===IAX||id===GAX||id===DAX||id===NAX}
function isSword(id){return id===WSW||id===SSW||id===GSW||id===ISW||id===DSW||id===NSW}
const SWD_DMG={};SWD_DMG[WSW]=4;SWD_DMG[SSW]=5;SWD_DMG[GSW]=5;SWD_DMG[ISW]=6;SWD_DMG[DSW]=7;SWD_DMG[NSW]=9;

// time (s) to break block b with the current held item, -1 if impossible
function getBrkNeed(b){
  let blk=BLK[b];
  let mt=blk?blk.mt||0:0;
  let hd=blk&&blk.hd?blk.hd:1;
  if(mt>=99)return -1;
  let id=getSelItem().id;
  if(mt>0){
    if(!isPick(id))return -1;
    let ti=ITM[id]?ITM[id].ti||0:0;
    if(ti<mt)return -1;
  }
  let ti=ITM[id]?ITM[id].ti||0:0;
  let speed=1+0.35*ti;
  if(blk&&blk.tg==='pk'&&isPick(id))speed*=3;
  if(blk&&blk.tg==='ax'&&isAxe(id))speed*=3;
  return hd/speed;
}

function breakBlock(r,c,l){
  let w=l?bgWorld:world;
  if(!fix(r,c)||w[r][c]===A)return;
  let b=w[r][c];
  let mt=BLK[b]?BLK[b].mt||0:0;
  let si=getSelItem();
  let ti=ITM[si.id]?ITM[si.id].ti||0:0;
  if(ti<mt)return;
  let dropId=DROP[b]!==undefined?DROP[b]:b;
  partsSpawn(c*T+T/2,r*T+T/2,BLK[b]?BLK[b].c:'#fff');
  w[r][c]=A;
  if(b===CHEST){
    let k=chestKey(r,c);
    let sl=chestData[k];
    if(sl){for(let i=0;i<sl.length;i++){if(sl[i]&&sl[i].id!==A)dropSpawn(c*T+T/2,r*T+T/2,sl[i].id,sl[i].cnt)}}
    delete chestData[k];
  }
  if(dropId!==A)dropSpawn(c*T+T/2,r*T+T/2,dropId,1);
  if(b===WO)scheduleLeafDecay(r,c);
  if(mpActive&&mpSock&&mpSock.readyState===1)mpSock.send(JSON.stringify({t:'blk',r:r,c:c,id:0,bg:l?1:0}));
}

function hasWoodNear(r,c,rad){
  for(let dr=-rad;dr<=rad;dr++)for(let dc=-rad;dc<=rad;dc++){
    let nr=r+dr,nc=c+dc;
    if(fix(nr,nc)&&(world[nr][nc]===WO||bgWorld[nr][nc]===WO))return 1;
  }
  return 0;
}

function scheduleLeafDecay(r,c){
  for(let dr=-5;dr<=5;dr++)for(let dc=-5;dc<=5;dc++){
    let nr=r+dr,nc=c+dc;
    if(!fix(nr,nc))continue;
    if(world[nr][nc]===LE||bgWorld[nr][nc]===LE){
      if(!hasWoodNear(nr,nc,4)){
        leafDecay.push({r:nr,c:nc,lay:world[nr][nc]===LE?0:1,t:2+Math.random()*3});
      }
    }
  }
}

function placeBlock(r,c,id,l){
  let w=l?bgWorld:world;
  if(!fix(r,c))return;
  if(w[r][c]!==A){
    if(id===FL&&fix(r-1,c)&&w[r-1][c]===A)r=r-1;else return;
  }
  if(!BLK[id]||(!BLK[id].s&&id!==FL))return;
  if(blockDist(r,c)>T*6||!canSee(r,c))return;
  w[r][c]=id;
  partsSpawn(c*T+T/2,r*T+T/2,BLK[id].c,4);
  remItem(sel,1);
  if(mpActive&&mpSock&&mpSock.readyState===1)mpSock.send(JSON.stringify({t:'blk',r:r,c:c,id:id,bg:l?1:0}));
}

let brkTim=0,brkNeed=0,brkTgt=null,plcCld=0;
let reachable=[];
let reachTimer=0;

// ========== PHYSICS ==========
function updatePlayer(dt){
  let mx=0;
  if(keys['KeyA']||keys['ArrowLeft'])mx=-1;
  if(keys['KeyD']||keys['ArrowRight'])mx=1;
  if(mx!==0)pl.face=mx;
  if(admFly){
    let fs=pl.speed*1.2,my2=0;
    if(keys['Space']||keys['KeyW']||keys['ArrowUp'])my2=-1;
    if(keys['ShiftLeft']||keys['ShiftRight']||keys['KeyS']||keys['ArrowDown'])my2=1;
    pl.vx=mx*fs;pl.vy=my2*fs;
    pl.x=Math.max(pl.w/2,Math.min(COLS*T-pl.w/2,pl.x+pl.vx*dt));
    pl.y=Math.max(pl.h,Math.min(ROWS*T-1,pl.y+pl.vy*dt));
    pl.onGround=0;
    return;
  }
  pl.vx=mx*pl.speed*((keys['ShiftLeft']||keys['ShiftRight'])?1.6:1);
  if((keys['Space']||keys['KeyW']||keys['ArrowUp'])&&pl.onGround){pl.vy=-pl.jump;pl.onGround=0}
  pl.vy+=980*dt;
  let npx=pl.x+pl.vx*dt,npy=pl.y+pl.vy*dt,pw=pl.w,ph=pl.h;
  if(!collide(npx,pl.y,pw,ph))pl.x=npx;else pl.vx=0;
  if(!collide(pl.x,npy,pw,ph)){pl.y=npy;pl.onGround=0}else{
    if(pl.vy>0&&!pl.onGround){let d=Math.floor((pl.vy-400)/200);if(d>0){pl.hp-=d;partsSpawn(pl.x,pl.y,'#e74c3c',d*2)}}
    pl.onGround=1;pl.vy=0
  }
  if(pl.y>ROWS*T)pl.y=ROWS*T-1;
  if(pl.y-ph<0)pl.y=ph;
  pl.x=Math.max(pl.w/2,Math.min(COLS*T-pl.w/2,pl.x));
}

function updateCam(){
  let tx=pl.x-canvas.width/2,ty=pl.y-canvas.height*.6;
  cam.x+=(tx-cam.x)*.1;cam.y+=(ty-cam.y)*.1;
  cam.x=Math.max(0,Math.min(COLS*T-canvas.width,cam.x));
  cam.y=Math.max(0,Math.min(ROWS*T-canvas.height,cam.y));
}

// ========== RENDER HELPERS ==========
function lc(c,a){
  let r=parseInt(c.slice(1,3),16),g=parseInt(c.slice(3,5),16),b=parseInt(c.slice(5,7),16);
  return `rgb(${Math.min(255,r+~~((255-r)*a))},${Math.min(255,g+~~((255-g)*a))},${Math.min(255,b+~~((255-b)*a))})`;
}
function dk(c,a){
  let r=parseInt(c.slice(1,3),16),g=parseInt(c.slice(3,5),16),b=parseInt(c.slice(5,7),16);
  return `rgb(${~~(r*(1-a))},${~~(g*(1-a))},${~~(b*(1-a))})`;
}
function lerpC(a,b,t){
  let A=[parseInt(a.slice(1,3),16),parseInt(a.slice(3,5),16),parseInt(a.slice(5,7),16)];
  let B=[parseInt(b.slice(1,3),16),parseInt(b.slice(3,5),16),parseInt(b.slice(5,7),16)];
  return `rgb(${Math.round(A[0]+(B[0]-A[0])*t)},${Math.round(A[1]+(B[1]-A[1])*t)},${Math.round(A[2]+(B[2]-A[2])*t)})`;
}

// ========== GRASS TEXTURE (custom) ==========
const GRASS_TEX=['#03A200','#03A200','#03A200','#03A200','#348532','#348532','#348532','#348532','#24CD20','#24CD20','#24CD20','#24CD20','#24CD20','#24CD20','#24CD20','#24CD20','#24CD20','#24CD20','#24CD20','#24CD20','#348532','#348532','#348532','#348532','#03A200','#03A200','#03A200','#03A200','#348532','#348532','#348532','#348532','#03A200','#03A200','#03A200','#03A200','#348532','#348532','#348532','#348532','#24CD20','#24CD20','#24CD20','#24CD20','#24CD20','#24CD20','#24CD20','#24CD20','#24CD20','#24CD20','#24CD20','#24CD20','#348532','#348532','#348532','#348532','#03A200','#03A200','#03A200','#03A200','#348532','#348532','#348532','#348532','#03A200','#03A200','#03A200','#03A200','#348532','#348532','#348532','#348532','#24CD20','#24CD20','#24CD20','#24CD20','#24CD20','#24CD20','#24CD20','#24CD20','#24CD20','#24CD20','#24CD20','#24CD20','#348532','#348532','#348532','#348532','#03A200','#03A200','#03A200','#03A200','#348532','#348532','#348532','#348532','#03A200','#03A200','#03A200','#03A200','#348532','#348532','#348532','#348532','#24CD20','#24CD20','#24CD20','#24CD20','#24CD20','#24CD20','#24CD20','#24CD20','#24CD20','#24CD20','#24CD20','#24CD20','#348532','#348532','#348532','#348532','#03A200','#03A200','#03A200','#03A200','#348532','#348532','#348532','#348532','#24CD20','#24CD20','#24CD20','#24CD20','#03A200','#03A200','#03A200','#03A200','#348532','#348532','#348532','#348532','#03A200','#03A200','#03A200','#03A200','#348532','#348532','#348532','#348532','#03A200','#03A200','#03A200','#03A200','#24CD20','#24CD20','#24CD20','#24CD20','#24CD20','#24CD20','#24CD20','#24CD20','#24CD20','#24CD20','#24CD20','#24CD20','#03A200','#03A200','#03A200','#03A200','#348532','#348532','#348532','#348532','#03A200','#03A200','#03A200','#03A200','#348532','#348532','#348532','#348532','#03A200','#03A200','#03A200','#03A200','#24CD20','#24CD20','#24CD20','#24CD20','#24CD20','#24CD20','#24CD20','#24CD20','#24CD20','#24CD20','#24CD20','#24CD20','#03A200','#03A200','#03A200','#03A200','#348532','#348532','#348532','#348532','#03A200','#03A200','#03A200','#03A200','#348532','#348532','#348532','#348532','#03A200','#03A200','#03A200','#03A200','#24CD20','#24CD20','#24CD20','#24CD20','#24CD20','#24CD20','#24CD20','#24CD20','#24CD20','#24CD20','#24CD20','#24CD20','#03A200','#03A200','#03A200','#03A200','#348532','#348532','#348532','#348532','#03A200','#03A200','#03A200','#03A200','#348532','#348532','#348532','#348532','#03A200','#03A200','#03A200','#03A200','#24CD20','#24CD20','#24CD20','#24CD20','#24CD20','#24CD20','#24CD20','#24CD20','#03A200','#03A200','#03A200','#03A200','#348532','#348532','#348532','#348532','#24CD20','#24CD20','#24CD20','#24CD20','#6A5117','#6A5117','#6A5117','#6A5117','#03A200','#03A200','#03A200','#03A200','#24CD20','#24CD20','#24CD20','#24CD20','#348532','#348532','#348532','#348532','#03A200','#03A200','#03A200','#03A200','#03A200','#03A200','#03A200','#03A200','#348532','#348532','#348532','#348532','#24CD20','#24CD20','#24CD20','#24CD20','#6A5117','#6A5117','#6A5117','#6A5117','#03A200','#03A200','#03A200','#03A200','#24CD20','#24CD20','#24CD20','#24CD20','#348532','#348532','#348532','#348532','#03A200','#03A200','#03A200','#03A200','#03A200','#03A200','#03A200','#03A200','#348532','#348532','#348532','#348532','#24CD20','#24CD20','#24CD20','#24CD20','#6A5117','#6A5117','#6A5117','#6A5117','#03A200','#03A200','#03A200','#03A200','#24CD20','#24CD20','#24CD20','#24CD20','#348532','#348532','#348532','#348532','#03A200','#03A200','#03A200','#03A200','#03A200','#03A200','#03A200','#03A200','#348532','#348532','#348532','#348532','#24CD20','#24CD20','#24CD20','#24CD20','#6A5117','#6A5117','#6A5117','#6A5117','#03A200','#03A200','#03A200','#03A200','#24CD20','#24CD20','#24CD20','#24CD20','#348532','#348532','#348532','#348532','#03A200','#03A200','#03A200','#03A200','#6A5117','#6A5117','#6A5117','#6A5117','#03A200','#03A200','#03A200','#03A200','#6A5117','#6A5117','#6A5117','#6A5117','#6A5117','#6A5117','#6A5117','#6A5117','#6A5117','#6A5117','#6A5117','#6A5117','#6A5117','#6A5117','#6A5117','#6A5117','#348532','#348532','#348532','#348532','#6A5117','#6A5117','#6A5117','#6A5117','#6A5117','#6A5117','#6A5117','#6A5117','#03A200','#03A200','#03A200','#03A200','#6A5117','#6A5117','#6A5117','#6A5117','#6A5117','#6A5117','#6A5117','#6A5117','#6A5117','#6A5117','#6A5117','#6A5117','#6A5117','#6A5117','#6A5117','#6A5117','#348532','#348532','#348532','#348532','#6A5117','#6A5117','#6A5117','#6A5117','#6A5117','#6A5117','#6A5117','#6A5117','#03A200','#03A200','#03A200','#03A200','#6A5117','#6A5117','#6A5117','#6A5117','#6A5117','#6A5117','#6A5117','#6A5117','#6A5117','#6A5117','#6A5117','#6A5117','#6A5117','#6A5117','#6A5117','#6A5117','#348532','#348532','#348532','#348532','#6A5117','#6A5117','#6A5117','#6A5117','#6A5117','#6A5117','#6A5117','#6A5117','#03A200','#03A200','#03A200','#03A200','#6A5117','#6A5117','#6A5117','#6A5117','#6A5117','#6A5117','#6A5117','#6A5117','#6A5117','#6A5117','#6A5117','#6A5117','#6A5117','#6A5117','#6A5117','#6A5117','#348532','#348532','#348532','#348532','#6A5117','#6A5117','#6A5117','#6A5117','#6A5117','#6A5117','#6A5117','#6A5117','#6A5117','#6A5117','#6A5117','#6A5117','#6A5117','#6A5117','#6A5117','#6A5117','#6A5117','#6A5117','#6A5117','#6A5117','#3D3014','#3D3014','#3D3014','#3D3014','#6A5117','#6A5117','#6A5117','#6A5117','#6A5117','#6A5117','#6A5117','#6A5117','#3D3014','#3D3014','#3D3014','#3D3014','#6A5117','#6A5117','#6A5117','#6A5117','#6A5117','#6A5117','#6A5117','#6A5117','#6A5117','#6A5117','#6A5117','#6A5117','#6A5117','#6A5117','#6A5117','#6A5117','#3D3014','#3D3014','#3D3014','#3D3014','#6A5117','#6A5117','#6A5117','#6A5117','#6A5117','#6A5117','#6A5117','#6A5117','#3D3014','#3D3014','#3D3014','#3D3014','#6A5117','#6A5117','#6A5117','#6A5117','#6A5117','#6A5117','#6A5117','#6A5117','#6A5117','#6A5117','#6A5117','#6A5117','#6A5117','#6A5117','#6A5117','#6A5117','#3D3014','#3D3014','#3D3014','#3D3014','#6A5117','#6A5117','#6A5117','#6A5117','#6A5117','#6A5117','#6A5117','#6A5117','#3D3014','#3D3014','#3D3014','#3D3014','#6A5117','#6A5117','#6A5117','#6A5117','#6A5117','#6A5117','#6A5117','#6A5117','#6A5117','#6A5117','#6A5117','#6A5117','#6A5117','#6A5117','#6A5117','#6A5117','#3D3014','#3D3014','#3D3014','#3D3014','#6A5117','#6A5117','#6A5117','#6A5117','#6A5117','#6A5117','#6A5117','#6A5117','#3D3014','#3D3014','#3D3014','#3D3014','#6A5117','#6A5117','#6A5117','#6A5117','#3D3014','#3D3014','#3D3014','#3D3014','#6A5117','#6A5117','#6A5117','#6A5117','#6A5117','#6A5117','#6A5117','#6A5117','#6A5117','#6A5117','#6A5117','#6A5117','#6A5117','#6A5117','#6A5117','#6A5117','#6A5117','#6A5117','#6A5117','#6A5117','#6A5117','#6A5117','#6A5117','#6A5117','#6A5117','#6A5117','#6A5117','#6A5117','#3D3014','#3D3014','#3D3014','#3D3014','#6A5117','#6A5117','#6A5117','#6A5117','#6A5117','#6A5117','#6A5117','#6A5117','#6A5117','#6A5117','#6A5117','#6A5117','#6A5117','#6A5117','#6A5117','#6A5117','#6A5117','#6A5117','#6A5117','#6A5117','#6A5117','#6A5117','#6A5117','#6A5117','#6A5117','#6A5117','#6A5117','#6A5117','#3D3014','#3D3014','#3D3014','#3D3014','#6A5117','#6A5117','#6A5117','#6A5117','#6A5117','#6A5117','#6A5117','#6A5117','#6A5117','#6A5117','#6A5117','#6A5117','#6A5117','#6A5117','#6A5117','#6A5117','#6A5117','#6A5117','#6A5117','#6A5117','#6A5117','#6A5117','#6A5117','#6A5117','#6A5117','#6A5117','#6A5117','#6A5117','#3D3014','#3D3014','#3D3014','#3D3014','#6A5117','#6A5117','#6A5117','#6A5117','#6A5117','#6A5117','#6A5117','#6A5117','#6A5117','#6A5117','#6A5117','#6A5117','#6A5117','#6A5117','#6A5117','#6A5117','#6A5117','#6A5117','#6A5117','#6A5117','#6A5117','#6A5117','#6A5117','#6A5117','#6A5117','#6A5117','#6A5117','#6A5117','#6A5117','#6A5117','#6A5117','#6A5117','#6A5117','#6A5117','#6A5117','#6A5117','#3D3014','#3D3014','#3D3014','#3D3014','#6A5117','#6A5117','#6A5117','#6A5117','#6A5117','#6A5117','#6A5117','#6A5117','#6A5117','#6A5117','#6A5117','#6A5117','#3D3014','#3D3014','#3D3014','#3D3014','#6A5117','#6A5117','#6A5117','#6A5117','#6A5117','#6A5117','#6A5117','#6A5117','#6A5117','#6A5117','#6A5117','#6A5117','#3D3014','#3D3014','#3D3014','#3D3014','#6A5117','#6A5117','#6A5117','#6A5117','#6A5117','#6A5117','#6A5117','#6A5117','#6A5117','#6A5117','#6A5117','#6A5117','#3D3014','#3D3014','#3D3014','#3D3014','#6A5117','#6A5117','#6A5117','#6A5117','#6A5117','#6A5117','#6A5117','#6A5117','#6A5117','#6A5117','#6A5117','#6A5117','#3D3014','#3D3014','#3D3014','#3D3014','#6A5117','#6A5117','#6A5117','#6A5117','#6A5117','#6A5117','#6A5117','#6A5117','#6A5117','#6A5117','#6A5117','#6A5117','#3D3014','#3D3014','#3D3014','#3D3014','#6A5117','#6A5117','#6A5117','#6A5117','#6A5117','#6A5117','#6A5117','#6A5117','#6A5117','#6A5117','#6A5117','#6A5117','#3D3014','#3D3014','#3D3014','#3D3014','#6A5117','#6A5117','#6A5117','#6A5117','#6A5117','#6A5117','#6A5117','#6A5117','#6A5117','#6A5117','#6A5117','#6A5117','#3D3014','#3D3014','#3D3014','#3D3014','#3D3014','#3D3014','#3D3014','#3D3014','#6A5117','#6A5117','#6A5117','#6A5117','#6A5117','#6A5117','#6A5117','#6A5117','#6A5117','#6A5117','#6A5117','#6A5117','#6A5117','#6A5117','#6A5117','#6A5117','#3D3014','#3D3014','#3D3014','#3D3014','#6A5117','#6A5117','#6A5117','#6A5117','#6A5117','#6A5117','#6A5117','#6A5117','#3D3014','#3D3014','#3D3014','#3D3014','#6A5117','#6A5117','#6A5117','#6A5117','#6A5117','#6A5117','#6A5117','#6A5117','#6A5117','#6A5117','#6A5117','#6A5117','#6A5117','#6A5117','#6A5117','#6A5117','#3D3014','#3D3014','#3D3014','#3D3014','#6A5117','#6A5117','#6A5117','#6A5117','#6A5117','#6A5117','#6A5117','#6A5117','#3D3014','#3D3014','#3D3014','#3D3014','#6A5117','#6A5117','#6A5117','#6A5117','#6A5117','#6A5117','#6A5117','#6A5117','#6A5117','#6A5117','#6A5117','#6A5117','#6A5117','#6A5117','#6A5117','#6A5117','#3D3014','#3D3014','#3D3014','#3D3014','#6A5117','#6A5117','#6A5117','#6A5117','#6A5117','#6A5117','#6A5117','#6A5117','#3D3014','#3D3014','#3D3014','#3D3014','#6A5117','#6A5117','#6A5117','#6A5117','#6A5117','#6A5117','#6A5117','#6A5117','#6A5117','#6A5117','#6A5117','#6A5117','#6A5117','#6A5117','#6A5117','#6A5117','#3D3014','#3D3014','#3D3014','#3D3014','#6A5117','#6A5117','#6A5117','#6A5117','#6A5117','#6A5117','#6A5117','#6A5117',];
let grassCv=document.createElement('canvas');grassCv.width=32;grassCv.height=32;
let grassG=grassCv.getContext('2d');
for(let i=0;i<1024;i++){grassG.fillStyle=GRASS_TEX[i];grassG.fillRect(i%32,(i/32)|0,1,1)}
const DIRT_TEX=['#6A5117','#6A5117','#6A5117','#6A5117','#6A5117','#6A5117','#6A5117','#6A5117','#6A5117','#6A5117','#6A5117','#6A5117','#3D3014','#3D3014','#3D3014','#3D3014','#6A5117','#6A5117','#6A5117','#6A5117','#6A5117','#6A5117','#6A5117','#6A5117','#6A5117','#6A5117','#6A5117','#6A5117','#3D3014','#3D3014','#3D3014','#3D3014','#6A5117','#6A5117','#6A5117','#6A5117','#6A5117','#6A5117','#6A5117','#6A5117','#6A5117','#6A5117','#6A5117','#6A5117','#3D3014','#3D3014','#3D3014','#3D3014','#6A5117','#6A5117','#6A5117','#6A5117','#6A5117','#6A5117','#6A5117','#6A5117','#6A5117','#6A5117','#6A5117','#6A5117','#3D3014','#3D3014','#3D3014','#3D3014','#6A5117','#6A5117','#6A5117','#6A5117','#6A5117','#6A5117','#6A5117','#6A5117','#6A5117','#6A5117','#6A5117','#6A5117','#3D3014','#3D3014','#3D3014','#3D3014','#6A5117','#6A5117','#6A5117','#6A5117','#6A5117','#6A5117','#6A5117','#6A5117','#6A5117','#6A5117','#6A5117','#6A5117','#3D3014','#3D3014','#3D3014','#3D3014','#6A5117','#6A5117','#6A5117','#6A5117','#6A5117','#6A5117','#6A5117','#6A5117','#6A5117','#6A5117','#6A5117','#6A5117','#3D3014','#3D3014','#3D3014','#3D3014','#6A5117','#6A5117','#6A5117','#6A5117','#6A5117','#6A5117','#6A5117','#6A5117','#6A5117','#6A5117','#6A5117','#6A5117','#3D3014','#3D3014','#3D3014','#3D3014','#3D3014','#3D3014','#3D3014','#3D3014','#6A5117','#6A5117','#6A5117','#6A5117','#6A5117','#6A5117','#6A5117','#6A5117','#6A5117','#6A5117','#6A5117','#6A5117','#6A5117','#6A5117','#6A5117','#6A5117','#6A5117','#6A5117','#6A5117','#6A5117','#6A5117','#6A5117','#6A5117','#6A5117','#6A5117','#6A5117','#6A5117','#6A5117','#3D3014','#3D3014','#3D3014','#3D3014','#6A5117','#6A5117','#6A5117','#6A5117','#6A5117','#6A5117','#6A5117','#6A5117','#6A5117','#6A5117','#6A5117','#6A5117','#6A5117','#6A5117','#6A5117','#6A5117','#6A5117','#6A5117','#6A5117','#6A5117','#6A5117','#6A5117','#6A5117','#6A5117','#6A5117','#6A5117','#6A5117','#6A5117','#3D3014','#3D3014','#3D3014','#3D3014','#6A5117','#6A5117','#6A5117','#6A5117','#6A5117','#6A5117','#6A5117','#6A5117','#6A5117','#6A5117','#6A5117','#6A5117','#6A5117','#6A5117','#6A5117','#6A5117','#6A5117','#6A5117','#6A5117','#6A5117','#6A5117','#6A5117','#6A5117','#6A5117','#6A5117','#6A5117','#6A5117','#6A5117','#3D3014','#3D3014','#3D3014','#3D3014','#6A5117','#6A5117','#6A5117','#6A5117','#6A5117','#6A5117','#6A5117','#6A5117','#6A5117','#6A5117','#6A5117','#6A5117','#6A5117','#6A5117','#6A5117','#6A5117','#6A5117','#6A5117','#6A5117','#6A5117','#6A5117','#6A5117','#6A5117','#6A5117','#6A5117','#6A5117','#6A5117','#6A5117','#6A5117','#6A5117','#6A5117','#6A5117','#6A5117','#6A5117','#6A5117','#6A5117','#3D3014','#3D3014','#3D3014','#3D3014','#6A5117','#6A5117','#6A5117','#6A5117','#6A5117','#6A5117','#6A5117','#6A5117','#3D3014','#3D3014','#3D3014','#3D3014','#6A5117','#6A5117','#6A5117','#6A5117','#6A5117','#6A5117','#6A5117','#6A5117','#6A5117','#6A5117','#6A5117','#6A5117','#6A5117','#6A5117','#6A5117','#6A5117','#3D3014','#3D3014','#3D3014','#3D3014','#6A5117','#6A5117','#6A5117','#6A5117','#6A5117','#6A5117','#6A5117','#6A5117','#3D3014','#3D3014','#3D3014','#3D3014','#6A5117','#6A5117','#6A5117','#6A5117','#6A5117','#6A5117','#6A5117','#6A5117','#6A5117','#6A5117','#6A5117','#6A5117','#6A5117','#6A5117','#6A5117','#6A5117','#3D3014','#3D3014','#3D3014','#3D3014','#6A5117','#6A5117','#6A5117','#6A5117','#6A5117','#6A5117','#6A5117','#6A5117','#3D3014','#3D3014','#3D3014','#3D3014','#6A5117','#6A5117','#6A5117','#6A5117','#6A5117','#6A5117','#6A5117','#6A5117','#6A5117','#6A5117','#6A5117','#6A5117','#6A5117','#6A5117','#6A5117','#6A5117','#3D3014','#3D3014','#3D3014','#3D3014','#6A5117','#6A5117','#6A5117','#6A5117','#6A5117','#6A5117','#6A5117','#6A5117','#3D3014','#3D3014','#3D3014','#3D3014','#6A5117','#6A5117','#6A5117','#6A5117','#6A5117','#6A5117','#6A5117','#6A5117','#3D3014','#3D3014','#3D3014','#3D3014','#6A5117','#6A5117','#6A5117','#6A5117','#6A5117','#6A5117','#6A5117','#6A5117','#6A5117','#6A5117','#6A5117','#6A5117','#6A5117','#6A5117','#6A5117','#6A5117','#6A5117','#6A5117','#6A5117','#6A5117','#6A5117','#6A5117','#6A5117','#6A5117','#6A5117','#6A5117','#6A5117','#6A5117','#3D3014','#3D3014','#3D3014','#3D3014','#6A5117','#6A5117','#6A5117','#6A5117','#6A5117','#6A5117','#6A5117','#6A5117','#6A5117','#6A5117','#6A5117','#6A5117','#6A5117','#6A5117','#6A5117','#6A5117','#6A5117','#6A5117','#6A5117','#6A5117','#6A5117','#6A5117','#6A5117','#6A5117','#6A5117','#6A5117','#6A5117','#6A5117','#3D3014','#3D3014','#3D3014','#3D3014','#6A5117','#6A5117','#6A5117','#6A5117','#6A5117','#6A5117','#6A5117','#6A5117','#6A5117','#6A5117','#6A5117','#6A5117','#6A5117','#6A5117','#6A5117','#6A5117','#6A5117','#6A5117','#6A5117','#6A5117','#6A5117','#6A5117','#6A5117','#6A5117','#6A5117','#6A5117','#6A5117','#6A5117','#3D3014','#3D3014','#3D3014','#3D3014','#6A5117','#6A5117','#6A5117','#6A5117','#6A5117','#6A5117','#6A5117','#6A5117','#6A5117','#6A5117','#6A5117','#6A5117','#6A5117','#6A5117','#6A5117','#6A5117','#6A5117','#6A5117','#6A5117','#6A5117','#6A5117','#6A5117','#6A5117','#6A5117','#6A5117','#6A5117','#6A5117','#6A5117','#6A5117','#6A5117','#6A5117','#6A5117','#6A5117','#6A5117','#6A5117','#6A5117','#6A5117','#6A5117','#6A5117','#6A5117','#6A5117','#6A5117','#6A5117','#6A5117','#3D3014','#3D3014','#3D3014','#3D3014','#6A5117','#6A5117','#6A5117','#6A5117','#6A5117','#6A5117','#6A5117','#6A5117','#3D3014','#3D3014','#3D3014','#3D3014','#6A5117','#6A5117','#6A5117','#6A5117','#6A5117','#6A5117','#6A5117','#6A5117','#6A5117','#6A5117','#6A5117','#6A5117','#6A5117','#6A5117','#6A5117','#6A5117','#3D3014','#3D3014','#3D3014','#3D3014','#6A5117','#6A5117','#6A5117','#6A5117','#6A5117','#6A5117','#6A5117','#6A5117','#3D3014','#3D3014','#3D3014','#3D3014','#6A5117','#6A5117','#6A5117','#6A5117','#6A5117','#6A5117','#6A5117','#6A5117','#6A5117','#6A5117','#6A5117','#6A5117','#6A5117','#6A5117','#6A5117','#6A5117','#3D3014','#3D3014','#3D3014','#3D3014','#6A5117','#6A5117','#6A5117','#6A5117','#6A5117','#6A5117','#6A5117','#6A5117','#3D3014','#3D3014','#3D3014','#3D3014','#6A5117','#6A5117','#6A5117','#6A5117','#6A5117','#6A5117','#6A5117','#6A5117','#6A5117','#6A5117','#6A5117','#6A5117','#6A5117','#6A5117','#6A5117','#6A5117','#3D3014','#3D3014','#3D3014','#3D3014','#6A5117','#6A5117','#6A5117','#6A5117','#6A5117','#6A5117','#6A5117','#6A5117','#3D3014','#3D3014','#3D3014','#3D3014','#6A5117','#6A5117','#6A5117','#6A5117','#3D3014','#3D3014','#3D3014','#3D3014','#6A5117','#6A5117','#6A5117','#6A5117','#6A5117','#6A5117','#6A5117','#6A5117','#6A5117','#6A5117','#6A5117','#6A5117','#6A5117','#6A5117','#6A5117','#6A5117','#6A5117','#6A5117','#6A5117','#6A5117','#6A5117','#6A5117','#6A5117','#6A5117','#6A5117','#6A5117','#6A5117','#6A5117','#3D3014','#3D3014','#3D3014','#3D3014','#6A5117','#6A5117','#6A5117','#6A5117','#6A5117','#6A5117','#6A5117','#6A5117','#6A5117','#6A5117','#6A5117','#6A5117','#6A5117','#6A5117','#6A5117','#6A5117','#6A5117','#6A5117','#6A5117','#6A5117','#6A5117','#6A5117','#6A5117','#6A5117','#6A5117','#6A5117','#6A5117','#6A5117','#3D3014','#3D3014','#3D3014','#3D3014','#6A5117','#6A5117','#6A5117','#6A5117','#6A5117','#6A5117','#6A5117','#6A5117','#6A5117','#6A5117','#6A5117','#6A5117','#6A5117','#6A5117','#6A5117','#6A5117','#6A5117','#6A5117','#6A5117','#6A5117','#6A5117','#6A5117','#6A5117','#6A5117','#6A5117','#6A5117','#6A5117','#6A5117','#3D3014','#3D3014','#3D3014','#3D3014','#6A5117','#6A5117','#6A5117','#6A5117','#6A5117','#6A5117','#6A5117','#6A5117','#6A5117','#6A5117','#6A5117','#6A5117','#6A5117','#6A5117','#6A5117','#6A5117','#6A5117','#6A5117','#6A5117','#6A5117','#6A5117','#6A5117','#6A5117','#6A5117','#6A5117','#6A5117','#6A5117','#6A5117','#6A5117','#6A5117','#6A5117','#6A5117','#6A5117','#6A5117','#6A5117','#6A5117','#3D3014','#3D3014','#3D3014','#3D3014','#6A5117','#6A5117','#6A5117','#6A5117','#6A5117','#6A5117','#6A5117','#6A5117','#6A5117','#6A5117','#6A5117','#6A5117','#3D3014','#3D3014','#3D3014','#3D3014','#6A5117','#6A5117','#6A5117','#6A5117','#6A5117','#6A5117','#6A5117','#6A5117','#6A5117','#6A5117','#6A5117','#6A5117','#3D3014','#3D3014','#3D3014','#3D3014','#6A5117','#6A5117','#6A5117','#6A5117','#6A5117','#6A5117','#6A5117','#6A5117','#6A5117','#6A5117','#6A5117','#6A5117','#3D3014','#3D3014','#3D3014','#3D3014','#6A5117','#6A5117','#6A5117','#6A5117','#6A5117','#6A5117','#6A5117','#6A5117','#6A5117','#6A5117','#6A5117','#6A5117','#3D3014','#3D3014','#3D3014','#3D3014','#6A5117','#6A5117','#6A5117','#6A5117','#6A5117','#6A5117','#6A5117','#6A5117','#6A5117','#6A5117','#6A5117','#6A5117','#3D3014','#3D3014','#3D3014','#3D3014','#6A5117','#6A5117','#6A5117','#6A5117','#6A5117','#6A5117','#6A5117','#6A5117','#6A5117','#6A5117','#6A5117','#6A5117','#3D3014','#3D3014','#3D3014','#3D3014','#6A5117','#6A5117','#6A5117','#6A5117','#6A5117','#6A5117','#6A5117','#6A5117','#6A5117','#6A5117','#6A5117','#6A5117','#3D3014','#3D3014','#3D3014','#3D3014','#3D3014','#3D3014','#3D3014','#3D3014','#6A5117','#6A5117','#6A5117','#6A5117','#6A5117','#6A5117','#6A5117','#6A5117','#6A5117','#6A5117','#6A5117','#6A5117','#6A5117','#6A5117','#6A5117','#6A5117','#3D3014','#3D3014','#3D3014','#3D3014','#6A5117','#6A5117','#6A5117','#6A5117','#6A5117','#6A5117','#6A5117','#6A5117','#3D3014','#3D3014','#3D3014','#3D3014','#6A5117','#6A5117','#6A5117','#6A5117','#6A5117','#6A5117','#6A5117','#6A5117','#6A5117','#6A5117','#6A5117','#6A5117','#6A5117','#6A5117','#6A5117','#6A5117','#3D3014','#3D3014','#3D3014','#3D3014','#6A5117','#6A5117','#6A5117','#6A5117','#6A5117','#6A5117','#6A5117','#6A5117','#3D3014','#3D3014','#3D3014','#3D3014','#6A5117','#6A5117','#6A5117','#6A5117','#6A5117','#6A5117','#6A5117','#6A5117','#6A5117','#6A5117','#6A5117','#6A5117','#6A5117','#6A5117','#6A5117','#6A5117','#3D3014','#3D3014','#3D3014','#3D3014','#6A5117','#6A5117','#6A5117','#6A5117','#6A5117','#6A5117','#6A5117','#6A5117','#3D3014','#3D3014','#3D3014','#3D3014','#6A5117','#6A5117','#6A5117','#6A5117','#6A5117','#6A5117','#6A5117','#6A5117','#6A5117','#6A5117','#6A5117','#6A5117','#6A5117','#6A5117','#6A5117','#6A5117','#3D3014','#3D3014','#3D3014','#3D3014','#6A5117','#6A5117','#6A5117','#6A5117','#6A5117','#6A5117','#6A5117','#6A5117',];
let dirtCv=document.createElement('canvas');dirtCv.width=32;dirtCv.height=32;
let dirtG=dirtCv.getContext('2d');
for(let i=0;i<1024;i++){dirtG.fillStyle=DIRT_TEX[i];dirtG.fillRect(i%32,(i/32)|0,1,1)}
const FL_TEX=['rgba(0,0,0,0)','rgba(0,0,0,0)','rgba(0,0,0,0)','rgba(0,0,0,0)','rgba(0,0,0,0)','rgba(0,0,0,0)','rgba(0,0,0,0)','rgba(0,0,0,0)','rgba(0,0,0,0)','rgba(0,0,0,0)','rgba(0,0,0,0)','rgba(0,0,0,0)','rgba(0,0,0,0)','rgba(0,0,0,0)','rgba(0,0,0,0)','rgba(0,0,0,0)','rgba(0,0,0,0)','rgba(0,0,0,0)','rgba(0,0,0,0)','rgba(0,0,0,0)','rgba(0,0,0,0)','rgba(0,0,0,0)','rgba(0,0,0,0)','rgba(0,0,0,0)','rgba(0,0,0,0)','rgba(0,0,0,0)','rgba(0,0,0,0)','rgba(0,0,0,0)','rgba(0,0,0,0)','rgba(0,0,0,0)','rgba(0,0,0,0)','rgba(0,0,0,0)','rgba(0,0,0,0)','rgba(0,0,0,0)','rgba(0,0,0,0)','rgba(0,0,0,0)','rgba(0,0,0,0)','rgba(0,0,0,0)','rgba(0,0,0,0)','rgba(0,0,0,0)','rgba(0,0,0,0)','rgba(0,0,0,0)','rgba(0,0,0,0)','rgba(0,0,0,0)','rgba(0,0,0,0)','rgba(0,0,0,0)','rgba(0,0,0,0)','rgba(0,0,0,0)','rgba(0,0,0,0)','rgba(0,0,0,0)','rgba(0,0,0,0)','rgba(0,0,0,0)','rgba(0,0,0,0)','rgba(0,0,0,0)','rgba(0,0,0,0)','rgba(0,0,0,0)','rgba(0,0,0,0)','rgba(0,0,0,0)','rgba(0,0,0,0)','rgba(0,0,0,0)','rgba(0,0,0,0)','rgba(0,0,0,0)','rgba(0,0,0,0)','rgba(0,0,0,0)','rgba(0,0,0,0)','rgba(0,0,0,0)','rgba(0,0,0,0)','rgba(0,0,0,0)','rgba(0,0,0,0)','rgba(0,0,0,0)','rgba(0,0,0,0)','rgba(0,0,0,0)','rgba(0,0,0,0)','rgba(0,0,0,0)','rgba(0,0,0,0)','rgba(0,0,0,0)','rgba(0,0,0,0)','rgba(0,0,0,0)','rgba(0,0,0,0)','rgba(0,0,0,0)','rgba(0,0,0,0)','rgba(0,0,0,0)','rgba(0,0,0,0)','rgba(0,0,0,0)','rgba(0,0,0,0)','rgba(0,0,0,0)','rgba(0,0,0,0)','rgba(0,0,0,0)','rgba(0,0,0,0)','rgba(0,0,0,0)','rgba(0,0,0,0)','rgba(0,0,0,0)','rgba(0,0,0,0)','rgba(0,0,0,0)','rgba(0,0,0,0)','rgba(0,0,0,0)','rgba(0,0,0,0)','rgba(0,0,0,0)','rgba(0,0,0,0)','rgba(0,0,0,0)','rgba(0,0,0,0)','rgba(0,0,0,0)','rgba(0,0,0,0)','rgba(0,0,0,0)','rgba(0,0,0,0)','rgba(0,0,0,0)','rgba(0,0,0,0)','rgba(0,0,0,0)','rgba(0,0,0,0)','rgba(0,0,0,0)','rgba(0,0,0,0)','rgba(0,0,0,0)','rgba(0,0,0,0)','rgba(0,0,0,0)','rgba(0,0,0,0)','rgba(0,0,0,0)','rgba(0,0,0,0)','rgba(0,0,0,0)','rgba(0,0,0,0)','rgba(0,0,0,0)','rgba(0,0,0,0)','rgba(0,0,0,0)','rgba(0,0,0,0)','rgba(0,0,0,0)','rgba(0,0,0,0)','rgba(0,0,0,0)','rgba(0,0,0,0)','rgba(0,0,0,0)','rgba(0,0,0,0)','rgba(0,0,0,0)','rgba(0,0,0,0)','rgba(0,0,0,0)','rgba(0,0,0,0)','rgba(0,0,0,0)','rgba(0,0,0,0)','rgba(0,0,0,0)','#DA2424','#DA2424','#DA2424','#DA2424','#DA2424','#DA2424','#DA2424','#DA2424','#DA2424','#DA2424','#DA2424','#DA2424','rgba(0,0,0,0)','rgba(0,0,0,0)','rgba(0,0,0,0)','rgba(0,0,0,0)','rgba(0,0,0,0)','rgba(0,0,0,0)','rgba(0,0,0,0)','rgba(0,0,0,0)','rgba(0,0,0,0)','rgba(0,0,0,0)','rgba(0,0,0,0)','rgba(0,0,0,0)','rgba(0,0,0,0)','rgba(0,0,0,0)','rgba(0,0,0,0)','rgba(0,0,0,0)','rgba(0,0,0,0)','rgba(0,0,0,0)','rgba(0,0,0,0)','rgba(0,0,0,0)','#DA2424','#DA2424','#DA2424','#DA2424','#DA2424','#DA2424','#DA2424','#DA2424','#DA2424','#DA2424','#DA2424','#DA2424','rgba(0,0,0,0)','rgba(0,0,0,0)','rgba(0,0,0,0)','rgba(0,0,0,0)','rgba(0,0,0,0)','rgba(0,0,0,0)','rgba(0,0,0,0)','rgba(0,0,0,0)','rgba(0,0,0,0)','rgba(0,0,0,0)','rgba(0,0,0,0)','rgba(0,0,0,0)','rgba(0,0,0,0)','rgba(0,0,0,0)','rgba(0,0,0,0)','rgba(0,0,0,0)','rgba(0,0,0,0)','rgba(0,0,0,0)','rgba(0,0,0,0)','rgba(0,0,0,0)','#DA2424','#DA2424','#DA2424','#DA2424','#DA2424','#DA2424','#DA2424','#DA2424','#DA2424','#DA2424','#DA2424','#DA2424','rgba(0,0,0,0)','rgba(0,0,0,0)','rgba(0,0,0,0)','rgba(0,0,0,0)','rgba(0,0,0,0)','rgba(0,0,0,0)','rgba(0,0,0,0)','rgba(0,0,0,0)','rgba(0,0,0,0)','rgba(0,0,0,0)','rgba(0,0,0,0)','rgba(0,0,0,0)','rgba(0,0,0,0)','rgba(0,0,0,0)','rgba(0,0,0,0)','rgba(0,0,0,0)','rgba(0,0,0,0)','rgba(0,0,0,0)','rgba(0,0,0,0)','rgba(0,0,0,0)','#DA2424','#DA2424','#DA2424','#DA2424','#DA2424','#DA2424','#DA2424','#DA2424','#DA2424','#DA2424','#DA2424','#DA2424','rgba(0,0,0,0)','rgba(0,0,0,0)','rgba(0,0,0,0)','rgba(0,0,0,0)','rgba(0,0,0,0)','rgba(0,0,0,0)','rgba(0,0,0,0)','rgba(0,0,0,0)','rgba(0,0,0,0)','rgba(0,0,0,0)','rgba(0,0,0,0)','rgba(0,0,0,0)','rgba(0,0,0,0)','rgba(0,0,0,0)','rgba(0,0,0,0)','rgba(0,0,0,0)','rgba(0,0,0,0)','rgba(0,0,0,0)','rgba(0,0,0,0)','rgba(0,0,0,0)','#DA2424','#DA2424','#DA2424','#DA2424','#E1BA60','#E1BA60','#E1BA60','#E1BA60','#DA2424','#DA2424','#DA2424','#DA2424','rgba(0,0,0,0)','rgba(0,0,0,0)','rgba(0,0,0,0)','rgba(0,0,0,0)','rgba(0,0,0,0)','rgba(0,0,0,0)','rgba(0,0,0,0)','rgba(0,0,0,0)','rgba(0,0,0,0)','rgba(0,0,0,0)','rgba(0,0,0,0)','rgba(0,0,0,0)','rgba(0,0,0,0)','rgba(0,0,0,0)','rgba(0,0,0,0)','rgba(0,0,0,0)','rgba(0,0,0,0)','rgba(0,0,0,0)','rgba(0,0,0,0)','rgba(0,0,0,0)','#DA2424','#DA2424','#DA2424','#DA2424','#E1BA60','#E1BA60','#E1BA60','#E1BA60','#DA2424','#DA2424','#DA2424','#DA2424','rgba(0,0,0,0)','rgba(0,0,0,0)','rgba(0,0,0,0)','rgba(0,0,0,0)','rgba(0,0,0,0)','rgba(0,0,0,0)','rgba(0,0,0,0)','rgba(0,0,0,0)','rgba(0,0,0,0)','rgba(0,0,0,0)','rgba(0,0,0,0)','rgba(0,0,0,0)','rgba(0,0,0,0)','rgba(0,0,0,0)','rgba(0,0,0,0)','rgba(0,0,0,0)','rgba(0,0,0,0)','rgba(0,0,0,0)','rgba(0,0,0,0)','rgba(0,0,0,0)','#DA2424','#DA2424','#DA2424','#DA2424','#E1BA60','#E1BA60','#E1BA60','#E1BA60','#DA2424','#DA2424','#DA2424','#DA2424','rgba(0,0,0,0)','rgba(0,0,0,0)','rgba(0,0,0,0)','rgba(0,0,0,0)','rgba(0,0,0,0)','rgba(0,0,0,0)','rgba(0,0,0,0)','rgba(0,0,0,0)','rgba(0,0,0,0)','rgba(0,0,0,0)','rgba(0,0,0,0)','rgba(0,0,0,0)','rgba(0,0,0,0)','rgba(0,0,0,0)','rgba(0,0,0,0)','rgba(0,0,0,0)','rgba(0,0,0,0)','rgba(0,0,0,0)','rgba(0,0,0,0)','rgba(0,0,0,0)','#DA2424','#DA2424','#DA2424','#DA2424','#E1BA60','#E1BA60','#E1BA60','#E1BA60','#DA2424','#DA2424','#DA2424','#DA2424','rgba(0,0,0,0)','rgba(0,0,0,0)','rgba(0,0,0,0)','rgba(0,0,0,0)','rgba(0,0,0,0)','rgba(0,0,0,0)','rgba(0,0,0,0)','rgba(0,0,0,0)','rgba(0,0,0,0)','rgba(0,0,0,0)','rgba(0,0,0,0)','rgba(0,0,0,0)','rgba(0,0,0,0)','rgba(0,0,0,0)','rgba(0,0,0,0)','rgba(0,0,0,0)','rgba(0,0,0,0)','rgba(0,0,0,0)','rgba(0,0,0,0)','rgba(0,0,0,0)','#DA2424','#DA2424','#DA2424','#DA2424','#DA2424','#DA2424','#DA2424','#DA2424','#DA2424','#DA2424','#DA2424','#DA2424','rgba(0,0,0,0)','rgba(0,0,0,0)','rgba(0,0,0,0)','rgba(0,0,0,0)','rgba(0,0,0,0)','rgba(0,0,0,0)','rgba(0,0,0,0)','rgba(0,0,0,0)','rgba(0,0,0,0)','rgba(0,0,0,0)','rgba(0,0,0,0)','rgba(0,0,0,0)','rgba(0,0,0,0)','rgba(0,0,0,0)','rgba(0,0,0,0)','rgba(0,0,0,0)','rgba(0,0,0,0)','rgba(0,0,0,0)','rgba(0,0,0,0)','rgba(0,0,0,0)','#DA2424','#DA2424','#DA2424','#DA2424','#DA2424','#DA2424','#DA2424','#DA2424','#DA2424','#DA2424','#DA2424','#DA2424','rgba(0,0,0,0)','rgba(0,0,0,0)','rgba(0,0,0,0)','rgba(0,0,0,0)','rgba(0,0,0,0)','rgba(0,0,0,0)','rgba(0,0,0,0)','rgba(0,0,0,0)','rgba(0,0,0,0)','rgba(0,0,0,0)','rgba(0,0,0,0)','rgba(0,0,0,0)','rgba(0,0,0,0)','rgba(0,0,0,0)','rgba(0,0,0,0)','rgba(0,0,0,0)','rgba(0,0,0,0)','rgba(0,0,0,0)','rgba(0,0,0,0)','rgba(0,0,0,0)','#DA2424','#DA2424','#DA2424','#DA2424','#DA2424','#DA2424','#DA2424','#DA2424','#DA2424','#DA2424','#DA2424','#DA2424','rgba(0,0,0,0)','rgba(0,0,0,0)','rgba(0,0,0,0)','rgba(0,0,0,0)','rgba(0,0,0,0)','rgba(0,0,0,0)','rgba(0,0,0,0)','rgba(0,0,0,0)','rgba(0,0,0,0)','rgba(0,0,0,0)','rgba(0,0,0,0)','rgba(0,0,0,0)','rgba(0,0,0,0)','rgba(0,0,0,0)','rgba(0,0,0,0)','rgba(0,0,0,0)','rgba(0,0,0,0)','rgba(0,0,0,0)','rgba(0,0,0,0)','rgba(0,0,0,0)','#DA2424','#DA2424','#DA2424','#DA2424','#DA2424','#DA2424','#DA2424','#DA2424','#DA2424','#DA2424','#DA2424','#DA2424','rgba(0,0,0,0)','rgba(0,0,0,0)','rgba(0,0,0,0)','rgba(0,0,0,0)','rgba(0,0,0,0)','rgba(0,0,0,0)','rgba(0,0,0,0)','rgba(0,0,0,0)','rgba(0,0,0,0)','rgba(0,0,0,0)','rgba(0,0,0,0)','rgba(0,0,0,0)','rgba(0,0,0,0)','rgba(0,0,0,0)','rgba(0,0,0,0)','rgba(0,0,0,0)','rgba(0,0,0,0)','rgba(0,0,0,0)','rgba(0,0,0,0)','rgba(0,0,0,0)','#24CD20','#24CD20','#24CD20','#24CD20','#24CD20','#24CD20','#24CD20','#24CD20','rgba(0,0,0,0)','rgba(0,0,0,0)','rgba(0,0,0,0)','rgba(0,0,0,0)','rgba(0,0,0,0)','rgba(0,0,0,0)','rgba(0,0,0,0)','rgba(0,0,0,0)','rgba(0,0,0,0)','rgba(0,0,0,0)','rgba(0,0,0,0)','rgba(0,0,0,0)','rgba(0,0,0,0)','rgba(0,0,0,0)','rgba(0,0,0,0)','rgba(0,0,0,0)','rgba(0,0,0,0)','rgba(0,0,0,0)','rgba(0,0,0,0)','rgba(0,0,0,0)','rgba(0,0,0,0)','rgba(0,0,0,0)','rgba(0,0,0,0)','rgba(0,0,0,0)','#24CD20','#24CD20','#24CD20','#24CD20','#24CD20','#24CD20','#24CD20','#24CD20','rgba(0,0,0,0)','rgba(0,0,0,0)','rgba(0,0,0,0)','rgba(0,0,0,0)','rgba(0,0,0,0)','rgba(0,0,0,0)','rgba(0,0,0,0)','rgba(0,0,0,0)','rgba(0,0,0,0)','rgba(0,0,0,0)','rgba(0,0,0,0)','rgba(0,0,0,0)','rgba(0,0,0,0)','rgba(0,0,0,0)','rgba(0,0,0,0)','rgba(0,0,0,0)','rgba(0,0,0,0)','rgba(0,0,0,0)','rgba(0,0,0,0)','rgba(0,0,0,0)','rgba(0,0,0,0)','rgba(0,0,0,0)','rgba(0,0,0,0)','rgba(0,0,0,0)','#24CD20','#24CD20','#24CD20','#24CD20','#24CD20','#24CD20','#24CD20','#24CD20','rgba(0,0,0,0)','rgba(0,0,0,0)','rgba(0,0,0,0)','rgba(0,0,0,0)','rgba(0,0,0,0)','rgba(0,0,0,0)','rgba(0,0,0,0)','rgba(0,0,0,0)','rgba(0,0,0,0)','rgba(0,0,0,0)','rgba(0,0,0,0)','rgba(0,0,0,0)','rgba(0,0,0,0)','rgba(0,0,0,0)','rgba(0,0,0,0)','rgba(0,0,0,0)','rgba(0,0,0,0)','rgba(0,0,0,0)','rgba(0,0,0,0)','rgba(0,0,0,0)','rgba(0,0,0,0)','rgba(0,0,0,0)','rgba(0,0,0,0)','rgba(0,0,0,0)','#24CD20','#24CD20','#24CD20','#24CD20','#24CD20','#24CD20','#24CD20','#24CD20','rgba(0,0,0,0)','rgba(0,0,0,0)','rgba(0,0,0,0)','rgba(0,0,0,0)','rgba(0,0,0,0)','rgba(0,0,0,0)','rgba(0,0,0,0)','rgba(0,0,0,0)','rgba(0,0,0,0)','rgba(0,0,0,0)','rgba(0,0,0,0)','rgba(0,0,0,0)','rgba(0,0,0,0)','rgba(0,0,0,0)','rgba(0,0,0,0)','rgba(0,0,0,0)','rgba(0,0,0,0)','rgba(0,0,0,0)','rgba(0,0,0,0)','rgba(0,0,0,0)','#03A200','#03A200','#03A200','#03A200','#03A200','#03A200','#03A200','#03A200','#24CD20','#24CD20','#24CD20','#24CD20','#24CD20','#24CD20','#24CD20','#24CD20','#03A200','#03A200','#03A200','#03A200','rgba(0,0,0,0)','rgba(0,0,0,0)','rgba(0,0,0,0)','rgba(0,0,0,0)','rgba(0,0,0,0)','rgba(0,0,0,0)','rgba(0,0,0,0)','rgba(0,0,0,0)','rgba(0,0,0,0)','rgba(0,0,0,0)','rgba(0,0,0,0)','rgba(0,0,0,0)','#03A200','#03A200','#03A200','#03A200','#03A200','#03A200','#03A200','#03A200','#24CD20','#24CD20','#24CD20','#24CD20','#24CD20','#24CD20','#24CD20','#24CD20','#03A200','#03A200','#03A200','#03A200','rgba(0,0,0,0)','rgba(0,0,0,0)','rgba(0,0,0,0)','rgba(0,0,0,0)','rgba(0,0,0,0)','rgba(0,0,0,0)','rgba(0,0,0,0)','rgba(0,0,0,0)','rgba(0,0,0,0)','rgba(0,0,0,0)','rgba(0,0,0,0)','rgba(0,0,0,0)','#03A200','#03A200','#03A200','#03A200','#03A200','#03A200','#03A200','#03A200','#24CD20','#24CD20','#24CD20','#24CD20','#24CD20','#24CD20','#24CD20','#24CD20','#03A200','#03A200','#03A200','#03A200','rgba(0,0,0,0)','rgba(0,0,0,0)','rgba(0,0,0,0)','rgba(0,0,0,0)','rgba(0,0,0,0)','rgba(0,0,0,0)','rgba(0,0,0,0)','rgba(0,0,0,0)','rgba(0,0,0,0)','rgba(0,0,0,0)','rgba(0,0,0,0)','rgba(0,0,0,0)','#03A200','#03A200','#03A200','#03A200','#03A200','#03A200','#03A200','#03A200','#24CD20','#24CD20','#24CD20','#24CD20','#24CD20','#24CD20','#24CD20','#24CD20','#03A200','#03A200','#03A200','#03A200','rgba(0,0,0,0)','rgba(0,0,0,0)','rgba(0,0,0,0)','rgba(0,0,0,0)','rgba(0,0,0,0)','rgba(0,0,0,0)','rgba(0,0,0,0)','rgba(0,0,0,0)','rgba(0,0,0,0)','rgba(0,0,0,0)','rgba(0,0,0,0)','rgba(0,0,0,0)','rgba(0,0,0,0)','rgba(0,0,0,0)','rgba(0,0,0,0)','rgba(0,0,0,0)','rgba(0,0,0,0)','rgba(0,0,0,0)','rgba(0,0,0,0)','rgba(0,0,0,0)','#24CD20','#24CD20','#24CD20','#24CD20','#03A200','#03A200','#03A200','#03A200','rgba(0,0,0,0)','rgba(0,0,0,0)','rgba(0,0,0,0)','rgba(0,0,0,0)','rgba(0,0,0,0)','rgba(0,0,0,0)','rgba(0,0,0,0)','rgba(0,0,0,0)','rgba(0,0,0,0)','rgba(0,0,0,0)','rgba(0,0,0,0)','rgba(0,0,0,0)','rgba(0,0,0,0)','rgba(0,0,0,0)','rgba(0,0,0,0)','rgba(0,0,0,0)','rgba(0,0,0,0)','rgba(0,0,0,0)','rgba(0,0,0,0)','rgba(0,0,0,0)','rgba(0,0,0,0)','rgba(0,0,0,0)','rgba(0,0,0,0)','rgba(0,0,0,0)','#24CD20','#24CD20','#24CD20','#24CD20','#03A200','#03A200','#03A200','#03A200','rgba(0,0,0,0)','rgba(0,0,0,0)','rgba(0,0,0,0)','rgba(0,0,0,0)','rgba(0,0,0,0)','rgba(0,0,0,0)','rgba(0,0,0,0)','rgba(0,0,0,0)','rgba(0,0,0,0)','rgba(0,0,0,0)','rgba(0,0,0,0)','rgba(0,0,0,0)','rgba(0,0,0,0)','rgba(0,0,0,0)','rgba(0,0,0,0)','rgba(0,0,0,0)','rgba(0,0,0,0)','rgba(0,0,0,0)','rgba(0,0,0,0)','rgba(0,0,0,0)','rgba(0,0,0,0)','rgba(0,0,0,0)','rgba(0,0,0,0)','rgba(0,0,0,0)','#24CD20','#24CD20','#24CD20','#24CD20','#03A200','#03A200','#03A200','#03A200','rgba(0,0,0,0)','rgba(0,0,0,0)','rgba(0,0,0,0)','rgba(0,0,0,0)','rgba(0,0,0,0)','rgba(0,0,0,0)','rgba(0,0,0,0)','rgba(0,0,0,0)','rgba(0,0,0,0)','rgba(0,0,0,0)','rgba(0,0,0,0)','rgba(0,0,0,0)','rgba(0,0,0,0)','rgba(0,0,0,0)','rgba(0,0,0,0)','rgba(0,0,0,0)','rgba(0,0,0,0)','rgba(0,0,0,0)','rgba(0,0,0,0)','rgba(0,0,0,0)','rgba(0,0,0,0)','rgba(0,0,0,0)','rgba(0,0,0,0)','rgba(0,0,0,0)','#24CD20','#24CD20','#24CD20','#24CD20','#03A200','#03A200','#03A200','#03A200','rgba(0,0,0,0)','rgba(0,0,0,0)','rgba(0,0,0,0)','rgba(0,0,0,0)','rgba(0,0,0,0)','rgba(0,0,0,0)','rgba(0,0,0,0)','rgba(0,0,0,0)','rgba(0,0,0,0)','rgba(0,0,0,0)','rgba(0,0,0,0)','rgba(0,0,0,0)','rgba(0,0,0,0)','rgba(0,0,0,0)','rgba(0,0,0,0)','rgba(0,0,0,0)','rgba(0,0,0,0)','rgba(0,0,0,0)','rgba(0,0,0,0)','rgba(0,0,0,0)','rgba(0,0,0,0)','rgba(0,0,0,0)','rgba(0,0,0,0)','rgba(0,0,0,0)','#03A200','#03A200','#03A200','#03A200','rgba(0,0,0,0)','rgba(0,0,0,0)','rgba(0,0,0,0)','rgba(0,0,0,0)','rgba(0,0,0,0)','rgba(0,0,0,0)','rgba(0,0,0,0)','rgba(0,0,0,0)','rgba(0,0,0,0)','rgba(0,0,0,0)','rgba(0,0,0,0)','rgba(0,0,0,0)','rgba(0,0,0,0)','rgba(0,0,0,0)','rgba(0,0,0,0)','rgba(0,0,0,0)','rgba(0,0,0,0)','rgba(0,0,0,0)','rgba(0,0,0,0)','rgba(0,0,0,0)','rgba(0,0,0,0)','rgba(0,0,0,0)','rgba(0,0,0,0)','rgba(0,0,0,0)','rgba(0,0,0,0)','rgba(0,0,0,0)','rgba(0,0,0,0)','rgba(0,0,0,0)','#03A200','#03A200','#03A200','#03A200','rgba(0,0,0,0)','rgba(0,0,0,0)','rgba(0,0,0,0)','rgba(0,0,0,0)','rgba(0,0,0,0)','rgba(0,0,0,0)','rgba(0,0,0,0)','rgba(0,0,0,0)','rgba(0,0,0,0)','rgba(0,0,0,0)','rgba(0,0,0,0)','rgba(0,0,0,0)','rgba(0,0,0,0)','rgba(0,0,0,0)','rgba(0,0,0,0)','rgba(0,0,0,0)','rgba(0,0,0,0)','rgba(0,0,0,0)','rgba(0,0,0,0)','rgba(0,0,0,0)','rgba(0,0,0,0)','rgba(0,0,0,0)','rgba(0,0,0,0)','rgba(0,0,0,0)','rgba(0,0,0,0)','rgba(0,0,0,0)','rgba(0,0,0,0)','rgba(0,0,0,0)','#03A200','#03A200','#03A200','#03A200','rgba(0,0,0,0)','rgba(0,0,0,0)','rgba(0,0,0,0)','rgba(0,0,0,0)','rgba(0,0,0,0)','rgba(0,0,0,0)','rgba(0,0,0,0)','rgba(0,0,0,0)','rgba(0,0,0,0)','rgba(0,0,0,0)','rgba(0,0,0,0)','rgba(0,0,0,0)','rgba(0,0,0,0)','rgba(0,0,0,0)','rgba(0,0,0,0)','rgba(0,0,0,0)','rgba(0,0,0,0)','rgba(0,0,0,0)','rgba(0,0,0,0)','rgba(0,0,0,0)','rgba(0,0,0,0)','rgba(0,0,0,0)','rgba(0,0,0,0)','rgba(0,0,0,0)','rgba(0,0,0,0)','rgba(0,0,0,0)','rgba(0,0,0,0)','rgba(0,0,0,0)','#03A200','#03A200','#03A200','#03A200','rgba(0,0,0,0)','rgba(0,0,0,0)','rgba(0,0,0,0)','rgba(0,0,0,0)','rgba(0,0,0,0)','rgba(0,0,0,0)','rgba(0,0,0,0)','rgba(0,0,0,0)','rgba(0,0,0,0)','rgba(0,0,0,0)','rgba(0,0,0,0)','rgba(0,0,0,0)','rgba(0,0,0,0)','rgba(0,0,0,0)','rgba(0,0,0,0)','rgba(0,0,0,0)',];
let flCv=document.createElement('canvas');flCv.width=32;flCv.height=32;
let flG=flCv.getContext('2d');
for(let i=0;i<1024;i++){flG.fillStyle=FL_TEX[i];flG.fillRect(i%32,(i/32)|0,1,1)}
const ST_TEX=['#575757','#575757','#575757','#575757','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#575757','#575757','#575757','#575757','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#575757','#575757','#575757','#575757','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#575757','#575757','#575757','#575757','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#575757','#575757','#575757','#575757','#575757','#575757','#575757','#575757','#575757','#575757','#575757','#575757','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#575757','#575757','#575757','#575757','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#575757','#575757','#575757','#575757','#575757','#575757','#575757','#575757','#575757','#575757','#575757','#575757','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#575757','#575757','#575757','#575757','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#575757','#575757','#575757','#575757','#575757','#575757','#575757','#575757','#575757','#575757','#575757','#575757','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#575757','#575757','#575757','#575757','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#575757','#575757','#575757','#575757','#575757','#575757','#575757','#575757','#575757','#575757','#575757','#575757','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#575757','#575757','#575757','#575757','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#575757','#575757','#575757','#575757','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#575757','#575757','#575757','#575757','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#575757','#575757','#575757','#575757','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#575757','#575757','#575757','#575757','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#575757','#575757','#575757','#575757','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#575757','#575757','#575757','#575757','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#575757','#575757','#575757','#575757','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#575757','#575757','#575757','#575757','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#575757','#575757','#575757','#575757','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#575757','#575757','#575757','#575757','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#575757','#575757','#575757','#575757','#575757','#575757','#575757','#575757','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#575757','#575757','#575757','#575757','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#575757','#575757','#575757','#575757','#575757','#575757','#575757','#575757','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#575757','#575757','#575757','#575757','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#575757','#575757','#575757','#575757','#575757','#575757','#575757','#575757','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#575757','#575757','#575757','#575757','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#575757','#575757','#575757','#575757','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#575757','#575757','#575757','#575757','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#575757','#575757','#575757','#575757','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#575757','#575757','#575757','#575757','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#575757','#575757','#575757','#575757','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#575757','#575757','#575757','#575757','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#575757','#575757','#575757','#575757','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#575757','#575757','#575757','#575757','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#575757','#575757','#575757','#575757','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#575757','#575757','#575757','#575757','#575757','#575757','#575757','#575757','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#575757','#575757','#575757','#575757','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#575757','#575757','#575757','#575757','#575757','#575757','#575757','#575757','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#575757','#575757','#575757','#575757','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#575757','#575757','#575757','#575757','#575757','#575757','#575757','#575757','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#575757','#575757','#575757','#575757','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#575757','#575757','#575757','#575757','#575757','#575757','#575757','#575757','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#575757','#575757','#575757','#575757','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#575757','#575757','#575757','#575757','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#575757','#575757','#575757','#575757','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#575757','#575757','#575757','#575757','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#575757','#575757','#575757','#575757','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#575757','#575757','#575757','#575757','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#575757','#575757','#575757','#575757','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#575757','#575757','#575757','#575757','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#575757','#575757','#575757','#575757','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#575757','#575757','#575757','#575757','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#575757','#575757','#575757','#575757','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#575757','#575757','#575757','#575757','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#575757','#575757','#575757','#575757','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F',];
let stCv=document.createElement('canvas');stCv.width=32;stCv.height=32;
let stG=stCv.getContext('2d');
for(let i=0;i<1024;i++){stG.fillStyle=ST_TEX[i];stG.fillRect(i%32,(i/32)|0,1,1)}
const CO_TEX=['#575757','#575757','#575757','#575757','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#575757','#575757','#575757','#575757','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#575757','#575757','#575757','#575757','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#575757','#575757','#575757','#575757','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#1F1F1F','#1F1F1F','#1F1F1F','#1F1F1F','#1F1F1F','#1F1F1F','#1F1F1F','#1F1F1F','#575757','#575757','#575757','#575757','#575757','#575757','#575757','#575757','#1F1F1F','#1F1F1F','#1F1F1F','#1F1F1F','#1F1F1F','#1F1F1F','#1F1F1F','#1F1F1F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#1F1F1F','#1F1F1F','#1F1F1F','#1F1F1F','#1F1F1F','#1F1F1F','#1F1F1F','#1F1F1F','#575757','#575757','#575757','#575757','#575757','#575757','#575757','#575757','#1F1F1F','#1F1F1F','#1F1F1F','#1F1F1F','#1F1F1F','#1F1F1F','#1F1F1F','#1F1F1F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#1F1F1F','#1F1F1F','#1F1F1F','#1F1F1F','#1F1F1F','#1F1F1F','#1F1F1F','#1F1F1F','#575757','#575757','#575757','#575757','#575757','#575757','#575757','#575757','#1F1F1F','#1F1F1F','#1F1F1F','#1F1F1F','#1F1F1F','#1F1F1F','#1F1F1F','#1F1F1F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#1F1F1F','#1F1F1F','#1F1F1F','#1F1F1F','#1F1F1F','#1F1F1F','#1F1F1F','#1F1F1F','#575757','#575757','#575757','#575757','#575757','#575757','#575757','#575757','#1F1F1F','#1F1F1F','#1F1F1F','#1F1F1F','#1F1F1F','#1F1F1F','#1F1F1F','#1F1F1F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#1F1F1F','#1F1F1F','#1F1F1F','#1F1F1F','#313030','#313030','#313030','#313030','#575757','#575757','#575757','#575757','#1F1F1F','#1F1F1F','#1F1F1F','#1F1F1F','#313030','#313030','#313030','#313030','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#1F1F1F','#1F1F1F','#1F1F1F','#1F1F1F','#313030','#313030','#313030','#313030','#575757','#575757','#575757','#575757','#1F1F1F','#1F1F1F','#1F1F1F','#1F1F1F','#313030','#313030','#313030','#313030','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#1F1F1F','#1F1F1F','#1F1F1F','#1F1F1F','#313030','#313030','#313030','#313030','#575757','#575757','#575757','#575757','#1F1F1F','#1F1F1F','#1F1F1F','#1F1F1F','#313030','#313030','#313030','#313030','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#1F1F1F','#1F1F1F','#1F1F1F','#1F1F1F','#313030','#313030','#313030','#313030','#575757','#575757','#575757','#575757','#1F1F1F','#1F1F1F','#1F1F1F','#1F1F1F','#313030','#313030','#313030','#313030','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#575757','#575757','#575757','#575757','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#575757','#575757','#575757','#575757','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#313030','#313030','#313030','#313030','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#575757','#575757','#575757','#575757','#575757','#575757','#575757','#575757','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#575757','#575757','#575757','#575757','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#313030','#313030','#313030','#313030','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#575757','#575757','#575757','#575757','#575757','#575757','#575757','#575757','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#575757','#575757','#575757','#575757','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#313030','#313030','#313030','#313030','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#575757','#575757','#575757','#575757','#575757','#575757','#575757','#575757','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#575757','#575757','#575757','#575757','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#313030','#313030','#313030','#313030','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#575757','#575757','#575757','#575757','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#313030','#313030','#313030','#313030','#1F1F1F','#1F1F1F','#1F1F1F','#1F1F1F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#1F1F1F','#1F1F1F','#1F1F1F','#1F1F1F','#1F1F1F','#1F1F1F','#1F1F1F','#1F1F1F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#313030','#313030','#313030','#313030','#1F1F1F','#1F1F1F','#1F1F1F','#1F1F1F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#1F1F1F','#1F1F1F','#1F1F1F','#1F1F1F','#1F1F1F','#1F1F1F','#1F1F1F','#1F1F1F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#313030','#313030','#313030','#313030','#1F1F1F','#1F1F1F','#1F1F1F','#1F1F1F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#1F1F1F','#1F1F1F','#1F1F1F','#1F1F1F','#1F1F1F','#1F1F1F','#1F1F1F','#1F1F1F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#313030','#313030','#313030','#313030','#1F1F1F','#1F1F1F','#1F1F1F','#1F1F1F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#1F1F1F','#1F1F1F','#1F1F1F','#1F1F1F','#1F1F1F','#1F1F1F','#1F1F1F','#1F1F1F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#1F1F1F','#1F1F1F','#1F1F1F','#1F1F1F','#1F1F1F','#1F1F1F','#1F1F1F','#1F1F1F','#1F1F1F','#1F1F1F','#1F1F1F','#1F1F1F','#575757','#575757','#575757','#575757','#575757','#575757','#575757','#575757','#313030','#313030','#313030','#313030','#1F1F1F','#1F1F1F','#1F1F1F','#1F1F1F','#575757','#575757','#575757','#575757','#1F1F1F','#1F1F1F','#1F1F1F','#1F1F1F','#1F1F1F','#1F1F1F','#1F1F1F','#1F1F1F','#1F1F1F','#1F1F1F','#1F1F1F','#1F1F1F','#575757','#575757','#575757','#575757','#575757','#575757','#575757','#575757','#313030','#313030','#313030','#313030','#1F1F1F','#1F1F1F','#1F1F1F','#1F1F1F','#575757','#575757','#575757','#575757','#1F1F1F','#1F1F1F','#1F1F1F','#1F1F1F','#1F1F1F','#1F1F1F','#1F1F1F','#1F1F1F','#1F1F1F','#1F1F1F','#1F1F1F','#1F1F1F','#575757','#575757','#575757','#575757','#575757','#575757','#575757','#575757','#313030','#313030','#313030','#313030','#1F1F1F','#1F1F1F','#1F1F1F','#1F1F1F','#575757','#575757','#575757','#575757','#1F1F1F','#1F1F1F','#1F1F1F','#1F1F1F','#1F1F1F','#1F1F1F','#1F1F1F','#1F1F1F','#1F1F1F','#1F1F1F','#1F1F1F','#1F1F1F','#575757','#575757','#575757','#575757','#575757','#575757','#575757','#575757','#313030','#313030','#313030','#313030','#1F1F1F','#1F1F1F','#1F1F1F','#1F1F1F','#575757','#575757','#575757','#575757','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#313030','#313030','#313030','#313030','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#313030','#313030','#313030','#313030','#575757','#575757','#575757','#575757','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#313030','#313030','#313030','#313030','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#313030','#313030','#313030','#313030','#575757','#575757','#575757','#575757','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#313030','#313030','#313030','#313030','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#313030','#313030','#313030','#313030','#575757','#575757','#575757','#575757','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#313030','#313030','#313030','#313030','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#313030','#313030','#313030','#313030','#575757','#575757','#575757','#575757','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#575757','#575757','#575757','#575757','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#575757','#575757','#575757','#575757','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#575757','#575757','#575757','#575757','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#575757','#575757','#575757','#575757','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F',];
let coCv=document.createElement('canvas');coCv.width=32;coCv.height=32;
let coG=coCv.getContext('2d');
for(let i=0;i<1024;i++){coG.fillStyle=CO_TEX[i];coG.fillRect(i%32,(i/32)|0,1,1)}
const GO_TEX=['#575757','#575757','#575757','#575757','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#575757','#575757','#575757','#575757','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#575757','#575757','#575757','#575757','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#575757','#575757','#575757','#575757','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#FFDD5D','#FFDD5D','#FFDD5D','#FFDD5D','#FFDD5D','#FFDD5D','#FFDD5D','#FFDD5D','#575757','#575757','#575757','#575757','#575757','#575757','#575757','#575757','#FFDD5D','#FFDD5D','#FFDD5D','#FFDD5D','#FFDD5D','#FFDD5D','#FFDD5D','#FFDD5D','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#FFDD5D','#FFDD5D','#FFDD5D','#FFDD5D','#FFDD5D','#FFDD5D','#FFDD5D','#FFDD5D','#575757','#575757','#575757','#575757','#575757','#575757','#575757','#575757','#FFDD5D','#FFDD5D','#FFDD5D','#FFDD5D','#FFDD5D','#FFDD5D','#FFDD5D','#FFDD5D','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#FFDD5D','#FFDD5D','#FFDD5D','#FFDD5D','#FFDD5D','#FFDD5D','#FFDD5D','#FFDD5D','#575757','#575757','#575757','#575757','#575757','#575757','#575757','#575757','#FFDD5D','#FFDD5D','#FFDD5D','#FFDD5D','#FFDD5D','#FFDD5D','#FFDD5D','#FFDD5D','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#FFDD5D','#FFDD5D','#FFDD5D','#FFDD5D','#FFDD5D','#FFDD5D','#FFDD5D','#FFDD5D','#575757','#575757','#575757','#575757','#575757','#575757','#575757','#575757','#FFDD5D','#FFDD5D','#FFDD5D','#FFDD5D','#FFDD5D','#FFDD5D','#FFDD5D','#FFDD5D','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#FFDD5D','#FFDD5D','#FFDD5D','#FFDD5D','#FFCA00','#FFCA00','#FFCA00','#FFCA00','#575757','#575757','#575757','#575757','#FFDD5D','#FFDD5D','#FFDD5D','#FFDD5D','#FFCA00','#FFCA00','#FFCA00','#FFCA00','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#FFDD5D','#FFDD5D','#FFDD5D','#FFDD5D','#FFCA00','#FFCA00','#FFCA00','#FFCA00','#575757','#575757','#575757','#575757','#FFDD5D','#FFDD5D','#FFDD5D','#FFDD5D','#FFCA00','#FFCA00','#FFCA00','#FFCA00','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#FFDD5D','#FFDD5D','#FFDD5D','#FFDD5D','#FFCA00','#FFCA00','#FFCA00','#FFCA00','#575757','#575757','#575757','#575757','#FFDD5D','#FFDD5D','#FFDD5D','#FFDD5D','#FFCA00','#FFCA00','#FFCA00','#FFCA00','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#FFDD5D','#FFDD5D','#FFDD5D','#FFDD5D','#FFCA00','#FFCA00','#FFCA00','#FFCA00','#575757','#575757','#575757','#575757','#FFDD5D','#FFDD5D','#FFDD5D','#FFDD5D','#FFCA00','#FFCA00','#FFCA00','#FFCA00','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#575757','#575757','#575757','#575757','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#575757','#575757','#575757','#575757','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#FFCA00','#FFCA00','#FFCA00','#FFCA00','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#575757','#575757','#575757','#575757','#575757','#575757','#575757','#575757','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#575757','#575757','#575757','#575757','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#FFCA00','#FFCA00','#FFCA00','#FFCA00','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#575757','#575757','#575757','#575757','#575757','#575757','#575757','#575757','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#575757','#575757','#575757','#575757','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#FFCA00','#FFCA00','#FFCA00','#FFCA00','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#575757','#575757','#575757','#575757','#575757','#575757','#575757','#575757','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#575757','#575757','#575757','#575757','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#FFCA00','#FFCA00','#FFCA00','#FFCA00','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#575757','#575757','#575757','#575757','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#FFCA00','#FFCA00','#FFCA00','#FFCA00','#FFDD5D','#FFDD5D','#FFDD5D','#FFDD5D','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#FFDD5D','#FFDD5D','#FFDD5D','#FFDD5D','#FFDD5D','#FFDD5D','#FFDD5D','#FFDD5D','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#FFCA00','#FFCA00','#FFCA00','#FFCA00','#FFDD5D','#FFDD5D','#FFDD5D','#FFDD5D','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#FFDD5D','#FFDD5D','#FFDD5D','#FFDD5D','#FFDD5D','#FFDD5D','#FFDD5D','#FFDD5D','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#FFCA00','#FFCA00','#FFCA00','#FFCA00','#FFDD5D','#FFDD5D','#FFDD5D','#FFDD5D','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#FFDD5D','#FFDD5D','#FFDD5D','#FFDD5D','#FFDD5D','#FFDD5D','#FFDD5D','#FFDD5D','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#FFCA00','#FFCA00','#FFCA00','#FFCA00','#FFDD5D','#FFDD5D','#FFDD5D','#FFDD5D','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#FFDD5D','#FFDD5D','#FFDD5D','#FFDD5D','#FFDD5D','#FFDD5D','#FFDD5D','#FFDD5D','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#FFDD5D','#FFDD5D','#FFDD5D','#FFDD5D','#FFDD5D','#FFDD5D','#FFDD5D','#FFDD5D','#FFDD5D','#FFDD5D','#FFDD5D','#FFDD5D','#575757','#575757','#575757','#575757','#575757','#575757','#575757','#575757','#FFCA00','#FFCA00','#FFCA00','#FFCA00','#FFDD5D','#FFDD5D','#FFDD5D','#FFDD5D','#575757','#575757','#575757','#575757','#FFDD5D','#FFDD5D','#FFDD5D','#FFDD5D','#FFDD5D','#FFDD5D','#FFDD5D','#FFDD5D','#FFDD5D','#FFDD5D','#FFDD5D','#FFDD5D','#575757','#575757','#575757','#575757','#575757','#575757','#575757','#575757','#FFCA00','#FFCA00','#FFCA00','#FFCA00','#FFDD5D','#FFDD5D','#FFDD5D','#FFDD5D','#575757','#575757','#575757','#575757','#FFDD5D','#FFDD5D','#FFDD5D','#FFDD5D','#FFDD5D','#FFDD5D','#FFDD5D','#FFDD5D','#FFDD5D','#FFDD5D','#FFDD5D','#FFDD5D','#575757','#575757','#575757','#575757','#575757','#575757','#575757','#575757','#FFCA00','#FFCA00','#FFCA00','#FFCA00','#FFDD5D','#FFDD5D','#FFDD5D','#FFDD5D','#575757','#575757','#575757','#575757','#FFDD5D','#FFDD5D','#FFDD5D','#FFDD5D','#FFDD5D','#FFDD5D','#FFDD5D','#FFDD5D','#FFDD5D','#FFDD5D','#FFDD5D','#FFDD5D','#575757','#575757','#575757','#575757','#575757','#575757','#575757','#575757','#FFCA00','#FFCA00','#FFCA00','#FFCA00','#FFDD5D','#FFDD5D','#FFDD5D','#FFDD5D','#575757','#575757','#575757','#575757','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#FFCA00','#FFCA00','#FFCA00','#FFCA00','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#FFCA00','#FFCA00','#FFCA00','#FFCA00','#575757','#575757','#575757','#575757','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#FFCA00','#FFCA00','#FFCA00','#FFCA00','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#FFCA00','#FFCA00','#FFCA00','#FFCA00','#575757','#575757','#575757','#575757','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#FFCA00','#FFCA00','#FFCA00','#FFCA00','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#FFCA00','#FFCA00','#FFCA00','#FFCA00','#575757','#575757','#575757','#575757','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#FFCA00','#FFCA00','#FFCA00','#FFCA00','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#FFCA00','#FFCA00','#FFCA00','#FFCA00','#575757','#575757','#575757','#575757','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#575757','#575757','#575757','#575757','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#575757','#575757','#575757','#575757','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#575757','#575757','#575757','#575757','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#575757','#575757','#575757','#575757','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F',];
let goCv=document.createElement('canvas');goCv.width=32;goCv.height=32;
let goG=goCv.getContext('2d');
for(let i=0;i<1024;i++){goG.fillStyle=GO_TEX[i];goG.fillRect(i%32,(i/32)|0,1,1)}
const IR_TEX=['#575757','#575757','#575757','#575757','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#575757','#575757','#575757','#575757','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#575757','#575757','#575757','#575757','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#575757','#575757','#575757','#575757','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#C7C7C7','#C7C7C7','#C7C7C7','#C7C7C7','#C7C7C7','#C7C7C7','#C7C7C7','#C7C7C7','#575757','#575757','#575757','#575757','#575757','#575757','#575757','#575757','#C7C7C7','#C7C7C7','#C7C7C7','#C7C7C7','#C7C7C7','#C7C7C7','#C7C7C7','#C7C7C7','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#C7C7C7','#C7C7C7','#C7C7C7','#C7C7C7','#C7C7C7','#C7C7C7','#C7C7C7','#C7C7C7','#575757','#575757','#575757','#575757','#575757','#575757','#575757','#575757','#C7C7C7','#C7C7C7','#C7C7C7','#C7C7C7','#C7C7C7','#C7C7C7','#C7C7C7','#C7C7C7','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#C7C7C7','#C7C7C7','#C7C7C7','#C7C7C7','#C7C7C7','#C7C7C7','#C7C7C7','#C7C7C7','#575757','#575757','#575757','#575757','#575757','#575757','#575757','#575757','#C7C7C7','#C7C7C7','#C7C7C7','#C7C7C7','#C7C7C7','#C7C7C7','#C7C7C7','#C7C7C7','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#C7C7C7','#C7C7C7','#C7C7C7','#C7C7C7','#C7C7C7','#C7C7C7','#C7C7C7','#C7C7C7','#575757','#575757','#575757','#575757','#575757','#575757','#575757','#575757','#C7C7C7','#C7C7C7','#C7C7C7','#C7C7C7','#C7C7C7','#C7C7C7','#C7C7C7','#C7C7C7','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#C7C7C7','#C7C7C7','#C7C7C7','#C7C7C7','#A9A9A9','#A9A9A9','#A9A9A9','#A9A9A9','#575757','#575757','#575757','#575757','#C7C7C7','#C7C7C7','#C7C7C7','#C7C7C7','#A9A9A9','#A9A9A9','#A9A9A9','#A9A9A9','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#C7C7C7','#C7C7C7','#C7C7C7','#C7C7C7','#A9A9A9','#A9A9A9','#A9A9A9','#A9A9A9','#575757','#575757','#575757','#575757','#C7C7C7','#C7C7C7','#C7C7C7','#C7C7C7','#A9A9A9','#A9A9A9','#A9A9A9','#A9A9A9','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#C7C7C7','#C7C7C7','#C7C7C7','#C7C7C7','#A9A9A9','#A9A9A9','#A9A9A9','#A9A9A9','#575757','#575757','#575757','#575757','#C7C7C7','#C7C7C7','#C7C7C7','#C7C7C7','#A9A9A9','#A9A9A9','#A9A9A9','#A9A9A9','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#C7C7C7','#C7C7C7','#C7C7C7','#C7C7C7','#A9A9A9','#A9A9A9','#A9A9A9','#A9A9A9','#575757','#575757','#575757','#575757','#C7C7C7','#C7C7C7','#C7C7C7','#C7C7C7','#A9A9A9','#A9A9A9','#A9A9A9','#A9A9A9','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#575757','#575757','#575757','#575757','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#575757','#575757','#575757','#575757','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#A9A9A9','#A9A9A9','#A9A9A9','#A9A9A9','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#575757','#575757','#575757','#575757','#575757','#575757','#575757','#575757','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#575757','#575757','#575757','#575757','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#A9A9A9','#A9A9A9','#A9A9A9','#A9A9A9','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#575757','#575757','#575757','#575757','#575757','#575757','#575757','#575757','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#575757','#575757','#575757','#575757','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#A9A9A9','#A9A9A9','#A9A9A9','#A9A9A9','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#575757','#575757','#575757','#575757','#575757','#575757','#575757','#575757','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#575757','#575757','#575757','#575757','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#A9A9A9','#A9A9A9','#A9A9A9','#A9A9A9','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#575757','#575757','#575757','#575757','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#A9A9A9','#A9A9A9','#A9A9A9','#A9A9A9','#C7C7C7','#C7C7C7','#C7C7C7','#C7C7C7','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#C7C7C7','#C7C7C7','#C7C7C7','#C7C7C7','#C7C7C7','#C7C7C7','#C7C7C7','#C7C7C7','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#A9A9A9','#A9A9A9','#A9A9A9','#A9A9A9','#C7C7C7','#C7C7C7','#C7C7C7','#C7C7C7','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#C7C7C7','#C7C7C7','#C7C7C7','#C7C7C7','#C7C7C7','#C7C7C7','#C7C7C7','#C7C7C7','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#A9A9A9','#A9A9A9','#A9A9A9','#A9A9A9','#C7C7C7','#C7C7C7','#C7C7C7','#C7C7C7','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#C7C7C7','#C7C7C7','#C7C7C7','#C7C7C7','#C7C7C7','#C7C7C7','#C7C7C7','#C7C7C7','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#A9A9A9','#A9A9A9','#A9A9A9','#A9A9A9','#C7C7C7','#C7C7C7','#C7C7C7','#C7C7C7','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#C7C7C7','#C7C7C7','#C7C7C7','#C7C7C7','#C7C7C7','#C7C7C7','#C7C7C7','#C7C7C7','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#C7C7C7','#C7C7C7','#C7C7C7','#C7C7C7','#C7C7C7','#C7C7C7','#C7C7C7','#C7C7C7','#C7C7C7','#C7C7C7','#C7C7C7','#C7C7C7','#575757','#575757','#575757','#575757','#575757','#575757','#575757','#575757','#A9A9A9','#A9A9A9','#A9A9A9','#A9A9A9','#C7C7C7','#C7C7C7','#C7C7C7','#C7C7C7','#575757','#575757','#575757','#575757','#C7C7C7','#C7C7C7','#C7C7C7','#C7C7C7','#C7C7C7','#C7C7C7','#C7C7C7','#C7C7C7','#C7C7C7','#C7C7C7','#C7C7C7','#C7C7C7','#575757','#575757','#575757','#575757','#575757','#575757','#575757','#575757','#A9A9A9','#A9A9A9','#A9A9A9','#A9A9A9','#C7C7C7','#C7C7C7','#C7C7C7','#C7C7C7','#575757','#575757','#575757','#575757','#C7C7C7','#C7C7C7','#C7C7C7','#C7C7C7','#C7C7C7','#C7C7C7','#C7C7C7','#C7C7C7','#C7C7C7','#C7C7C7','#C7C7C7','#C7C7C7','#575757','#575757','#575757','#575757','#575757','#575757','#575757','#575757','#A9A9A9','#A9A9A9','#A9A9A9','#A9A9A9','#C7C7C7','#C7C7C7','#C7C7C7','#C7C7C7','#575757','#575757','#575757','#575757','#C7C7C7','#C7C7C7','#C7C7C7','#C7C7C7','#C7C7C7','#C7C7C7','#C7C7C7','#C7C7C7','#C7C7C7','#C7C7C7','#C7C7C7','#C7C7C7','#575757','#575757','#575757','#575757','#575757','#575757','#575757','#575757','#A9A9A9','#A9A9A9','#A9A9A9','#A9A9A9','#C7C7C7','#C7C7C7','#C7C7C7','#C7C7C7','#575757','#575757','#575757','#575757','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#A9A9A9','#A9A9A9','#A9A9A9','#A9A9A9','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#C7C7C7','#C7C7C7','#C7C7C7','#C7C7C7','#575757','#575757','#575757','#575757','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#A9A9A9','#A9A9A9','#A9A9A9','#A9A9A9','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#C7C7C7','#C7C7C7','#C7C7C7','#C7C7C7','#575757','#575757','#575757','#575757','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#A9A9A9','#A9A9A9','#A9A9A9','#A9A9A9','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#C7C7C7','#C7C7C7','#C7C7C7','#C7C7C7','#575757','#575757','#575757','#575757','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#A9A9A9','#A9A9A9','#A9A9A9','#A9A9A9','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#C7C7C7','#C7C7C7','#C7C7C7','#C7C7C7','#575757','#575757','#575757','#575757','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#575757','#575757','#575757','#575757','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#575757','#575757','#575757','#575757','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#575757','#575757','#575757','#575757','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#575757','#575757','#575757','#575757','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F',];
let irCv=document.createElement('canvas');irCv.width=32;irCv.height=32;
let irG=irCv.getContext('2d');
for(let i=0;i<1024;i++){irG.fillStyle=IR_TEX[i];irG.fillRect(i%32,(i/32)|0,1,1)}
const DM_TEX=['#575757','#575757','#575757','#575757','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#575757','#575757','#575757','#575757','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#575757','#575757','#575757','#575757','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#575757','#575757','#575757','#575757','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#267AD3','#267AD3','#267AD3','#267AD3','#267AD3','#267AD3','#267AD3','#267AD3','#575757','#575757','#575757','#575757','#575757','#575757','#575757','#575757','#267AD3','#267AD3','#267AD3','#267AD3','#267AD3','#267AD3','#267AD3','#267AD3','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#267AD3','#267AD3','#267AD3','#267AD3','#267AD3','#267AD3','#267AD3','#267AD3','#575757','#575757','#575757','#575757','#575757','#575757','#575757','#575757','#267AD3','#267AD3','#267AD3','#267AD3','#267AD3','#267AD3','#267AD3','#267AD3','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#267AD3','#267AD3','#267AD3','#267AD3','#267AD3','#267AD3','#267AD3','#267AD3','#575757','#575757','#575757','#575757','#575757','#575757','#575757','#575757','#267AD3','#267AD3','#267AD3','#267AD3','#267AD3','#267AD3','#267AD3','#267AD3','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#267AD3','#267AD3','#267AD3','#267AD3','#267AD3','#267AD3','#267AD3','#267AD3','#575757','#575757','#575757','#575757','#575757','#575757','#575757','#575757','#267AD3','#267AD3','#267AD3','#267AD3','#267AD3','#267AD3','#267AD3','#267AD3','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#267AD3','#267AD3','#267AD3','#267AD3','#7BA9FF','#7BA9FF','#7BA9FF','#7BA9FF','#575757','#575757','#575757','#575757','#267AD3','#267AD3','#267AD3','#267AD3','#7BA9FF','#7BA9FF','#7BA9FF','#7BA9FF','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#267AD3','#267AD3','#267AD3','#267AD3','#7BA9FF','#7BA9FF','#7BA9FF','#7BA9FF','#575757','#575757','#575757','#575757','#267AD3','#267AD3','#267AD3','#267AD3','#7BA9FF','#7BA9FF','#7BA9FF','#7BA9FF','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#267AD3','#267AD3','#267AD3','#267AD3','#7BA9FF','#7BA9FF','#7BA9FF','#7BA9FF','#575757','#575757','#575757','#575757','#267AD3','#267AD3','#267AD3','#267AD3','#7BA9FF','#7BA9FF','#7BA9FF','#7BA9FF','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#267AD3','#267AD3','#267AD3','#267AD3','#7BA9FF','#7BA9FF','#7BA9FF','#7BA9FF','#575757','#575757','#575757','#575757','#267AD3','#267AD3','#267AD3','#267AD3','#7BA9FF','#7BA9FF','#7BA9FF','#7BA9FF','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#575757','#575757','#575757','#575757','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#575757','#575757','#575757','#575757','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#7BA9FF','#7BA9FF','#7BA9FF','#7BA9FF','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#575757','#575757','#575757','#575757','#575757','#575757','#575757','#575757','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#575757','#575757','#575757','#575757','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#7BA9FF','#7BA9FF','#7BA9FF','#7BA9FF','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#575757','#575757','#575757','#575757','#575757','#575757','#575757','#575757','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#575757','#575757','#575757','#575757','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#7BA9FF','#7BA9FF','#7BA9FF','#7BA9FF','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#575757','#575757','#575757','#575757','#575757','#575757','#575757','#575757','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#575757','#575757','#575757','#575757','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#7BA9FF','#7BA9FF','#7BA9FF','#7BA9FF','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#575757','#575757','#575757','#575757','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#7BA9FF','#7BA9FF','#7BA9FF','#7BA9FF','#267AD3','#267AD3','#267AD3','#267AD3','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#267AD3','#267AD3','#267AD3','#267AD3','#267AD3','#267AD3','#267AD3','#267AD3','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#7BA9FF','#7BA9FF','#7BA9FF','#7BA9FF','#267AD3','#267AD3','#267AD3','#267AD3','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#267AD3','#267AD3','#267AD3','#267AD3','#267AD3','#267AD3','#267AD3','#267AD3','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#7BA9FF','#7BA9FF','#7BA9FF','#7BA9FF','#267AD3','#267AD3','#267AD3','#267AD3','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#267AD3','#267AD3','#267AD3','#267AD3','#267AD3','#267AD3','#267AD3','#267AD3','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#7BA9FF','#7BA9FF','#7BA9FF','#7BA9FF','#267AD3','#267AD3','#267AD3','#267AD3','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#267AD3','#267AD3','#267AD3','#267AD3','#267AD3','#267AD3','#267AD3','#267AD3','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#267AD3','#267AD3','#267AD3','#267AD3','#267AD3','#267AD3','#267AD3','#267AD3','#267AD3','#267AD3','#267AD3','#267AD3','#575757','#575757','#575757','#575757','#575757','#575757','#575757','#575757','#7BA9FF','#7BA9FF','#7BA9FF','#7BA9FF','#267AD3','#267AD3','#267AD3','#267AD3','#575757','#575757','#575757','#575757','#267AD3','#267AD3','#267AD3','#267AD3','#267AD3','#267AD3','#267AD3','#267AD3','#267AD3','#267AD3','#267AD3','#267AD3','#575757','#575757','#575757','#575757','#575757','#575757','#575757','#575757','#7BA9FF','#7BA9FF','#7BA9FF','#7BA9FF','#267AD3','#267AD3','#267AD3','#267AD3','#575757','#575757','#575757','#575757','#267AD3','#267AD3','#267AD3','#267AD3','#267AD3','#267AD3','#267AD3','#267AD3','#267AD3','#267AD3','#267AD3','#267AD3','#575757','#575757','#575757','#575757','#575757','#575757','#575757','#575757','#7BA9FF','#7BA9FF','#7BA9FF','#7BA9FF','#267AD3','#267AD3','#267AD3','#267AD3','#575757','#575757','#575757','#575757','#267AD3','#267AD3','#267AD3','#267AD3','#267AD3','#267AD3','#267AD3','#267AD3','#267AD3','#267AD3','#267AD3','#267AD3','#575757','#575757','#575757','#575757','#575757','#575757','#575757','#575757','#7BA9FF','#7BA9FF','#7BA9FF','#7BA9FF','#267AD3','#267AD3','#267AD3','#267AD3','#575757','#575757','#575757','#575757','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#7BA9FF','#7BA9FF','#7BA9FF','#7BA9FF','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#7BA9FF','#7BA9FF','#7BA9FF','#7BA9FF','#575757','#575757','#575757','#575757','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#7BA9FF','#7BA9FF','#7BA9FF','#7BA9FF','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#7BA9FF','#7BA9FF','#7BA9FF','#7BA9FF','#575757','#575757','#575757','#575757','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#7BA9FF','#7BA9FF','#7BA9FF','#7BA9FF','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#7BA9FF','#7BA9FF','#7BA9FF','#7BA9FF','#575757','#575757','#575757','#575757','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#7BA9FF','#7BA9FF','#7BA9FF','#7BA9FF','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#7BA9FF','#7BA9FF','#7BA9FF','#7BA9FF','#575757','#575757','#575757','#575757','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#575757','#575757','#575757','#575757','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#575757','#575757','#575757','#575757','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#575757','#575757','#575757','#575757','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#575757','#575757','#575757','#575757','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F','#6F6F6F',];
let dmCv=document.createElement('canvas');dmCv.width=32;dmCv.height=32;
let dmG=dmCv.getContext('2d');

// k2d:asset refresh 20260811-A