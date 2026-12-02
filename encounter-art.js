// Artwork for the encounter player is drawn in the same coordinate space as its choreography.
const encounterPalette = {
  wind: '#84f1d4', crystal: '#ffcb80', mirror: '#c8aeff', flame: '#ff9b6f',
  lightning: '#c6a0ff', serpent: '#83dbff', time: '#98f9b4', water: '#88d8ff'
};

const actorDesign = {
  mage: ['#315779', '#b8464b', '#d9a982', '#302d37'],
  shadow: ['#41375e', '#79498a', '#bda3b3', '#282139'],
  titan: ['#343b5e', '#dab569', '#a87cc9', '#cca864'],
  thunder: ['#3c5269', '#bd5160', '#dfb394', '#bb9258'],
  shogun: ['#6c568d', '#be92da', '#edd5ce', '#493660'],
  harbinger: ['#65778c', '#c9534e', '#edd0b4', '#ce9169'],
  duelist: ['#32355d', '#ab98d4', '#e7c7b9', '#344163'],
  navia: ['#313c52', '#e5bd6a', '#efd6bc', '#edca87'],
  judge: ['#314c70', '#91d7e8', '#e3dbe2', '#c3d5e2'],
  archer: ['#744855', '#e77163', '#e7c7a7', '#563b38'],
  herbal: ['#42766a', '#b7dc88', '#ebd7ba', '#d4e1cd'],
  witch: ['#704b65', '#e6b5b2', '#e4c3be', '#e8cdaf'],
  knight: ['#536b80', '#d6c298', '#d3b89f', '#acb9c1'],
  agent: ['#494660', '#a76c81', '#b9a8a8', '#3b3c50'],
  civilian: ['#806852', '#ddba81', '#d7b48e', '#504645']
};
function actorKind(name) {
  const names = {
    'Strange':'mage','Strange Supreme':'mage','His other self':'mage','Sinister Strange':'shadow','Thanos':'titan',
    'Thor':'thunder','Thor and Loki':'asgardians','Asgard':'asgardians','Ei':'shogun','Raiden Shogun':'shogun',
    'Tartaglia':'harbinger','Amber':'archer','Jean and Diluc':'knights','Strange and Clorinde':'duo',
    'Navia':'navia','Neuvillette':'judge','Sigewinne':'nurse','Nahida':'herbal','Rukkhadevata':'herbal',
    'Furina':'duelist','Strange and Nahida':'sages','Berthe':'shipwright','Jemma':'civilian','Cowan':'civilian',
    'The petitioners’ counsel':'counsel','Vacher':'civilian','Signora':'witch','Dottore':'agent','Scaramouche':'wanderer',
    'Qixing and Adepti':'knights','Knights of Favonius':'knights','Tournament fighters':'knight',
    'Black Order':'squad','Fatui operatives':'squad','Fatui skirmishers':'squad','Tenryou guards':'squad',
    'Shogunate and Resistance':'knights','Knowhere’s defenders':'squad','Fatui Agent':'agent','Fatui operative':'agent',
    'Abyss Herald':'herald','Abyss Mage':'hood','Dvalin':'dragon','Geovishap':'vishap','Osial':'hydra',
    'Osial and Fatui':'hydra','All-Devouring Narwhal':'narwhal','Ruin Guard':'machine','Clockwork Meka':'machine',
    'Primal Constructs':'construct','Eye of the Storm':'windcore','Pyro manifestation':'firecore',
    'Cryo manifestation':'icecore','Electro manifestation':'shockcore','Abyssal manifestation':'darkcore',
    'Withering Zone':'tree','Akasha dream experiment':'dream','Sanctuary restraints':'cage',
    'Nova Corps':'fleet','Guardians of the Galaxy':'benatar','Cloud Retainer':'crane','The falling tank':'tank',
    'Jade Chamber':'palace','Divine Electro storm':'storm','Dry dock flood':'ship','Ocean currents':'coast',
    'Poisson flood':'flood','Primordial Sea':'sea','Primordial Seawater':'water','Dissolving residents':'souls'
  };
  return names[name] || 'civilian';
}

function figureArt(kind) {
  const [coat, trim, skin, hair]=actorDesign[kind] || actorDesign.civilian;
  const cloak=['mage','shadow','thunder','judge','witch'].includes(kind);
  const longCoat=['mage','shadow','judge','herbal','witch','shogun','navia'].includes(kind);
  const hairStyle={
    mage:'M-14 -91 Q-20 -111 -3 -111 Q5 -116 14 -105 L9 -102 L0 -105 L-6 -96 L-8 -88Z',
    shadow:'M-14 -91 Q-22 -110 -4 -112 L8 -115 L14 -105 L3 -107 L-4 -99 L-9 -85Z',
    titan:'M-17 -94 L-16 -109 L-7 -116 L10 -116 L18 -108 L17 -101 L7 -104 L-3 -103 L-7 -90Z',
    shogun:'M-16 -89 Q-22 -112 0 -113 Q16 -112 15 -98 L5 -104 L0 -94 L-6 -98 Q-8 -75 -16 -66 Q-10 -59 -28 -49 Q-16 -68 -22 -76Z',
    harbinger:'M-17 -90 L-19 -103 L-12 -103 L-16 -111 L-5 -109 L-3 -117 L4 -111 L13 -114 L11 -108 L21 -107 L11 -98 L4 -101 L-3 -96 L-7 -87Z',
    judge:'M-15 -92 Q-17 -112 0 -113 Q12 -114 16 -103 L6 -104 Q3 -100 -2 -101 Q-5 -80 -10 -57 L-21 -50 L-17 -71 L-27 -57Z',
    thunder:'M-14 -89 Q-20 -110 -2 -112 Q11 -114 16 -104 L3 -105 L-5 -96 L-9 -77 L-17 -80Z',
    navia:'M-17 -93 Q-18 -109 0 -111 Q12 -112 15 -103 L5 -103 L-4 -96 L-3 -78 Q-6 -68 -17 -68 L-13 -77 L-24 -73Z'
  };
  const gear={
    mage:'<path d="M-18 -85 L-28 -104 L-5 -91 L9 -93 L22 -102 L17 -81Z" fill="#ae4d55"/><path d="M-8 -103 L-13 -98 L-11 -91" fill="none" stroke="#c7c6c5" stroke-width="3"/>',
    shadow:'<path d="M-20 -81 L-29 -101 L-4 -90 L23 -104 L15 -79Z" fill="#795894"/><path d="M1 -101 L7 -102" stroke="#efb2ee" stroke-width="2"/>',
    archer:'<path d="M-9 -106 Q-29 -129 -18 -130 L-3 -110 Q-2 -140 6 -130 L5 -108Z" fill="#e67062"/>',
    navia:'<path d="M-32 -101 L-22 -105 L-15 -119 L8 -118 L16 -107 L26 -106 Q13 -98 -32 -101Z" fill="#373749" stroke="#e4bd76" stroke-width="2"/>',
    duelist:'<path d="M-23 -102 L-16 -114 L8 -113 L12 -106 L22 -103Z" fill="#35364e" stroke="#9ba4d5" stroke-width="2"/>',
    titan:'<path d="M-27 -72 L-19 -87 L-2 -84 L12 -86 L21 -78 L8 -68 L-5 -62Z" fill="#d2aa5e"/><path d="M4 -89 L5 -83 M8 -90 L9 -85 M12 -91 L13 -86" stroke="#745879" fill="none" stroke-width="1.5"/>',
    knight:'<path d="M-16 -96 Q-18 -113 0 -114 Q14 -113 17 -101 L8 -99 L6 -89 L-6 -93 L-12 -86Z" fill="#899dac" stroke="#d9c499" stroke-width="1.5"/>',
    agent:'<path d="M-9 -99 L15 -100 L13 -94 L1 -92Z" fill="#342d45" stroke="#bc899d" stroke-width="1.6"/>',
    witch:'<path d="M-13 -95 L-13 -113 L-3 -106 L7 -116 L6 -101Z" fill="#ece2d5"/>'
  };
  const handItem={
    thunder:'<path d="M44 -65 L51 -93" stroke="#c19b78" stroke-width="4"/><path d="M39 -99 L62 -95 L59 -84 L37 -88Z" fill="#c8d7df" stroke="#657a8b" stroke-width="2"/>',
    shogun:'<path d="M40 -65 Q74 -86 83 -111 Q76 -88 46 -63Z" fill="#ded0fc"/><path d="M39 -71 L48 -61" stroke="#e5bc81" stroke-width="3"/>',
    duelist:'<path d="M41 -65 L83 -96 L46 -63Z" fill="#c4d7eb"/>',
    harbinger:'<path d="M42 -65 Q74 -65 77 -88 L69 -80 L66 -83 Q57 -72 43 -69Z" fill="#87dbe8"/>',
    archer:'<path d="M43 -103 Q73 -68 40 -38 L46 -66Z" fill="none" stroke="#e5c48a" stroke-width="2.4"/>',
    judge:'<path d="M47 -80 L46 -5" stroke="#b7ddea" stroke-width="3"/><path d="M39 -78 Q48 -90 53 -80 L47 -74Z" fill="#b3d9e6"/>',
    titan:'<path d="M30 -63 L35 -76 L44 -76 L50 -69 L47 -62 L37 -59Z" fill="#ebc675" stroke="#81673b" stroke-width="2"/>',
    navia:'<path d="M42 -69 L60 -24 M48 -55 L65 -30 L60 -22 L50 -28Z" stroke="#debd79" fill="#3d3f4c" stroke-width="2"/>'
  };
  const bulky=kind==='titan'?'scale(1.28 1.06)':'';
  return '<g transform="'+bulky+'" stroke-linejoin="round">'+
    (cloak?'<path d="M-12 -83 Q-25 -75 -34 -49 Q-44 -23 -61 -14 Q-38 -11 -16 -19 L5 -40Z" fill="'+trim+'"/><path d="M-14 -72 Q-22 -37 -43 -22" fill="none" stroke="#fff3" stroke-width="2"/>':'')+
    '<path d="M-10 -49 L2 -46 L-9 -6 L-3 -3 L-3 0 L-20 0 L-22 -3Z" fill="#222a3e"/><path d="M4 -46 L14 -46 L22 -9 L31 -4 L30 -1 L13 0 L10 -4Z" fill="#30374b"/>'+
    '<path d="M-13 -83 L2 -88 L16 -81 L18 -58 L11 -45 L'+(longCoat?'21 -17 L7 -23 L0 -20 L-4 -38 L-11 -18 L-26 -12':'14 -40 L-17 -40')+' L-15 -58 L-22 -70Z" fill="'+coat+'" stroke="#151c2c" stroke-width="2"/>'+
    '<path d="M-12 -76 L11 -57 L14 -64 L-6 -82Z" fill="'+trim+'"/><path d="M-15 -50 L14 -52 L13 -46 L-16 -44Z" fill="'+trim+'"/>'+
    '<path d="M-10 -98 Q-11 -108 1 -109 Q14 -111 14 -100 L18 -96 L15 -94 L15 -90 L10 -86 L3 -85 L1 -78 L-10 -82 L-6 -90Z" fill="'+skin+'"/>'+
    '<path d="'+(hairStyle[kind]||'M-15 -91 Q-19 -110 -2 -111 Q10 -114 16 -103 L5 -103 L0 -98 L-6 -99 L-8 -88Z')+'" fill="'+hair+'"/>'+
    '<path d="M-12 -71 L-10 -58 L-14 -51 L-15 -63Z M-7 -42 L-12 -24 L-4 -29 L0 -40Z" fill="#101a2a" opacity=".42"/>'+
    '<path d="M-8 -83 L1 -80 L9 -83 M-13 -48 L2 -49" fill="none" stroke="'+trim+'" stroke-width="1.2"/>'+
    (gear[kind]||'')+(kind==='mage'||kind==='shadow'?'<path d="M3 -89 L8 -88 L12 -91 L11 -86 L5 -84 L1 -87Z" fill="#493943"/><circle cx="3" cy="-76" r="3.1" fill="#e6bd73"/>':'')+
    (kind==='titan'?'<path d="M-2 -98 L5 -101 L12 -101 M0 -91 L6 -92 L12 -91" fill="none" stroke="#78557e" stroke-width="2"/><path d="M-12 -73 L-6 -67 L6 -69 L17 -77 M-14 -70 L-7 -64 L7 -66" fill="none" stroke="#fae0a1" stroke-width="1.5"/>':'')+'<path d="M6 -99 L13 -100" stroke="#303044" stroke-width="1.8"/>'+
    '<g data-hand><path d="M4 -76 Q8 -80 14 -76 L23 -64 L38 -70 L43 -65 L22 -55 L6 -65Z" fill="'+coat+'" stroke="#202737" stroke-width="2"/><path d="M35 -69 L42 -74 L47 -72 L46 -67 L40 -64Z" fill="'+skin+'"/>'+(handItem[kind]||'')+'</g></g>';
}

function creatureArt(kind) {
  if(kind==='dragon'||kind==='vishap') {
    const flying=kind==='dragon', tone=flying?'#499ba5':'#8a7469',light=flying?'#99e4d7':'#edc78b';
    return '<g stroke="#283e52" stroke-width="2" stroke-linejoin="round">'+
      (flying?'<path d="M-8 -55 Q-65 -159 -108 -142 L-90 -122 L-98 -128 L-84 -94 L-66 -102 L-52 -71Z" fill="#577c9a"/><path d="M-19 -61 L-60 -149 L-61 -125 L-92 -150 L-64 -98Z" fill="#9de0db"/>':'')+
      '<path d="M-9 -56 Q-60 -71 -94 -33 Q-71 -45 -45 -35 L-20 -29 L20 -24 Q47 -31 47 -54 L63 -62 L80 -66 L72 -73 L62 -74 L40 -65 L29 -57Z" fill="'+tone+'"/><path d="M13 -48 Q45 -49 48 -73 L59 -89 L62 -82 L74 -92 L67 -77 L81 -75 L69 -66 L52 -59 L40 -45Z" fill="'+light+'"/>'+
      '<path d="M-22 -35 L-37 -12 L-24 -8 L-33 -7 L-47 -11 L-35 -37 M20 -35 L30 -21 L42 -22 L32 -14 L21 -14 L10 -28" fill="'+tone+'"/><path d="M-35 -56 L-47 -71 L-24 -60 L-30 -80 L-9 -63 L-12 -81 L6 -61" fill="'+light+'"/><path d="M56 -74 L64 -76" stroke="#e4fff0" stroke-width="2.5"/></g>';
  }
  if(kind==='hydra')return Array.from({length:5},(_,i)=>{
    const x=-62+i*23,y=i%2*19;
    return '<g transform="translate('+x+' '+y+')"><path d="M0 -8 Q-32 -40 -3 -80 Q11 -99 30 -87 L42 -80 L29 -75 L19 -80 Q1 -65 7 -47 Q21 -20 7 -5Z" fill="'+['#344f77','#4d7096','#5489aa','#79a5ba','#8bb9c5'][i]+'" stroke="#a4dce8" stroke-width="1.6"/><path d="M19 -86 L26 -85" stroke="#f9edbd" stroke-width="2.3"/></g>'}).join('');
  if(kind==='narwhal')return '<g stroke="#9d9ee2" stroke-width="2" stroke-linejoin="round"><path d="M-63 -54 Q-92 -61 -106 -87 Q-107 -65 -90 -51 L-113 -40 Q-93 -35 -67 -43 Q-44 -7 0 -23 Q22 -30 38 -49 Q53 -66 72 -72 L111 -98 L72 -85 Q51 -91 24 -82 Q-16 -86 -63 -54Z" fill="#514776"/><path d="M-41 -55 Q-4 -82 32 -78 Q8 -68 -2 -52 L-17 -32 L-16 -46 L-37 -30Z" fill="#8c80ac"/><path d="M8 -49 Q-10 -12 -30 -6 L-21 -32Z" fill="#6b689a"/><path d="M-58 -50 Q-14 -30 17 -55 Q45 -81 69 -79" fill="none" stroke="#d5cbef"/><path d="M48 -73 L58 -78" stroke="#a8ecff" stroke-width="3"/><path d="M70 -81 L112 -100 L76 -78Z" fill="#d8c8ee"/></g>';
  if(kind==='crane')return '<g fill="#9cb8c1" stroke="#40637b" stroke-width="2"><path d="M-50 -64 Q-20 -60 -14 -100 L-2 -103 L20 -99 L-1 -94 Q0 -58 -19 -45 L-44 -42 L-74 -27Z"/><path d="M-29 -57 L-83 -81 L-66 -58 L-78 -60 L-58 -45Z" fill="#74adaf"/><path d="M-26 -44 L-25 -9 M-35 -44 L-41 -8" fill="none" stroke="#dda96c" stroke-width="3"/></g>';
  return '';
}

function objectArt(kind) {
  const waterline='<path d="M-72 -14 Q-52 -24 -31 -15 T10 -15 T51 -15 T87 -15" fill="none" stroke="#a4dfec" stroke-width="2"/>';
  switch(kind) {
    case 'machine':return '<g stroke="#423d42" stroke-width="3" fill="#87735c"><path d="M-34 -85 L-12 -103 L15 -102 L36 -86 L25 -48 L8 -38 L-16 -43Z"/><path d="M-26 -84 L-44 -72 L-53 -32 L-39 -23 L-27 -59 L-14 -63 M25 -82 L48 -68 L58 -43 L46 -32 L32 -56 L17 -62 M-18 -44 L-3 -39 L-14 -15 L-12 -3 L-33 -2 L-36 -10 M7 -41 L24 -44 L34 -15 L45 -6 L43 -2 L23 -2Z"/><circle cy="-77" r="13" fill="#393a40"/><circle cy="-77" r="6" fill="#ffcf80"/></g>';
    case 'palace':return '<g fill="#a89c8b" stroke="#5b4e51" stroke-width="2"><path d="M-86 -56 L81 -56 L49 -38 L15 -32 L-8 -14 L-57 -37Z"/><path d="M-48 -59 V-87 H47 V-59Z" fill="#b7a797"/><path d="M-70 -84 Q-43 -82 -21 -102 H17 Q44 -83 66 -85 L50 -78 H-49Z" fill="#638d8f"/><path d="M-30 -103 Q-10 -105 0 -119 Q15 -108 34 -105 L23 -99 H-21Z" fill="#749698"/></g>';
    case 'fleet':case 'benatar':return '<g fill="'+(kind==='benatar'?'#c88651':'#7699b2')+'" stroke="#d7c4a0" stroke-width="1.6"><path d="M-73 -41 L-40 -53 L-23 -74 L-18 -59 L11 -65 L69 -55 L87 -43 L37 -39 L-31 -23 L-56 -28 L-39 -43Z"/><path d="M-15 -57 L25 -59 L56 -50 L22 -47Z" fill="#66889c"/><path d="M-67 -40 L-97 -38 L-74 -32" fill="#a7dcff"/></g>';
    case 'ship':return '<path d="M-90 -50 Q-20 -38 85 -57 L56 -25 Q-30 -11 -65 -26Z" fill="#6e7c84" stroke="#e4c58b" stroke-width="2"/><path d="M-39 -48 L-29 -70 H26 L43 -49" fill="#9da6a5"/><path d="M-7 -68 V-103 L22 -93 L-6 -87Z" fill="#c99578"/>'+waterline;
    case 'tank':return '<g stroke="#a4c8d2" stroke-width="3"><path d="M-36 -108 L36 -108 L43 -30 L-43 -30Z" fill="#76adc966"/><path d="M-36 -84 Q-15 -77 2 -84 T38 -84 L41 -32 H-39Z" fill="#74c4dc99"/><path d="M-40 -108 H39 M-46 -29 H45" stroke-width="7"/></g>';
    case 'tree':return '<path d="M-12 -2 L-7 -50 L-37 -70 L-58 -77 L-39 -76 L-54 -99 L-34 -80 L-13 -67 L-25 -103 L-21 -129 L-15 -108 L-1 -83 L11 -105 L17 -129 L17 -107 L44 -126 L20 -96 L9 -66 L39 -82 L54 -102 L48 -82 L70 -91 L45 -72 L9 -50 L18 -4Z" fill="#583e56" stroke="#ae778a" stroke-width="2"/>';
    case 'counsel':return figureArt('civilian')+'<path d="M44 -80 L48 -80 L48 -73 L52 -67 L52 -62 H39 L39 -67 L44 -74Z" fill="#9fd7ee" stroke="#d5edff"/>';
    case 'cage':case 'dream':case 'construct':case 'firecore':case 'icecore':case 'shockcore':case 'windcore':case 'darkcore':{
      const c={cage:'#96dbad',dream:'#b0d198',construct:'#d2bd8b',firecore:'#ed997a',icecore:'#a4dded',shockcore:'#bf99ec',windcore:'#91dbd3',darkcore:'#ac8fc4'}[kind];
      return '<g transform="translate(0 -62)" stroke="'+c+'" stroke-width="2.5"><path d="M0 -47 L33 -4 L8 39 L-31 10Z M0 -47 L-6 0 L33 -4 M8 39 L-6 0 L-31 10" fill="'+c+'" fill-opacity=".28"/><path d="M-40 -22 L-59 -7 L-46 10Z M34 17 L51 32 L58 7Z M14 -49 L27 -63 L34 -46Z" fill="'+c+'" fill-opacity=".63"/><circle r="48" fill="none" stroke-dasharray="42 20 4 20" opacity=".65"/></g>';
    }
    case 'storm':return '<path d="M-62 -72 Q-58 -99 -30 -99 Q-9 -126 19 -105 Q54 -107 63 -79 Q75 -64 48 -62 H-51Z" fill="#686783"/><path d="M1 -74 L-16 -48 H-2 L-15 -21 L24 -56 H10 L24 -74Z" fill="#ccacf7"/>';
    case 'water':case 'sea':case 'coast':case 'flood':case 'souls':return '<path d="M-87 -19 Q-57 -25 -31 -56 Q-6 -92 25 -84 Q5 -62 24 -56 Q49 -48 75 -60 Q59 -34 86 -22 Q20 -4 -87 -19Z" fill="#507e9d" stroke="#8bcfe4" stroke-width="2"/><path d="M-65 -21 Q-22 -44 -7 -61 Q-4 -40 28 -40 Q42 -39 50 -42" fill="none" stroke="#b2e0e8" stroke-width="2"/>'+waterline;
    default:return '';
  }
}
function encounterActor(name) {
  const kind=actorKind(name);
  if(actorDesign[kind])return figureArt(kind);
  if(['knights','squad','duo','sages','asgardians'].includes(kind)){
    const front={knights:'knight',squad:'agent',duo:'duelist',sages:'mage',asgardians:'thunder'}[kind];
    const back={knights:'archer',squad:'knight',duo:'mage',sages:'herbal',asgardians:'shadow'}[kind];
    return '<g transform="translate(-33 -4) scale(.85)" opacity=".77">'+figureArt(back)+'</g>'+figureArt(front);
  }
  if(kind==='nurse')return figureArt('herbal')+'<path d="M-11 -106 Q-23 -130 -16 -129 L-4 -109 Q-1 -135 6 -126 L4 -106Z" fill="#b0d4e5"/>';
  if(kind==='shipwright')return figureArt('civilian')+'<path d="M-14 -101 Q-13 -118 5 -113 L14 -103 L21 -102 L14 -98Z" fill="#b78a54"/>';
  if(kind==='hood'||kind==='herald'||kind==='wanderer')return figureArt('agent')+
    (kind==='wanderer'?'<path d="M-31 -104 L0 -119 L34 -105 L9 -102Z" fill="#8173a6" stroke="#cabb8f"/>':'<path d="M-20 -89 L-11 -111 L1 -121 L15 -108 L19 -91 L6 -86 L-5 -90Z" fill="#4f5069" stroke="#aaa0c1" stroke-width="2"/><path d="M-4 -100 L12 -104 L8 -96Z" fill="#b9c9ed"/>');
  return creatureArt(kind)||objectArt(kind);
}

// Effects face right in local space. The player reflects them for a shot from the right.
const strokeArt=(d,width=3,extra='')=>'<path d="'+d+'" fill="none" stroke="currentColor" stroke-width="'+width+'" stroke-linecap="round" stroke-linejoin="round" '+extra+'/>';
const solidArt=d=>'<path d="'+d+'" fill="currentColor"/>';
const traced=(d,width=3)=>strokeArt(d,width,'pathLength="1" data-trace');
const ring=(rx,ry,extra='')=>'<ellipse rx="'+rx+'" ry="'+ry+'" stroke="currentColor" stroke-width="2" fill="none" '+extra+'/>';
const rune=ring(42,42)+ring(36,36,'stroke-dasharray="36 7 4 9"')+strokeArt('M0 -32 L28 16 H-28Z M0 32 L-28 -16 H28Z',1.7);
const tracks={
  strike: ['approach','#f6d4a3',traced('M-42 14 Q-4 -17 33 -10 M-29 23 Q18 -4 43 -2',3)+solidArt('M20 -7 L46 -17 L37 -11 L51 -11 L33 -4Z')],
  slash: ['approach','#d8c1ff',solidArt('M-45 30 Q-8 26 25 -7 Q45 -30 39 -52 Q58 -13 19 14 Q-5 30 -45 30Z')+traced('M-33 38 Q30 21 53 -27',1.6)],
  arrow: ['travel','#aee6f5',strokeArt('M-45 0 H12 M-43 -5 L-31 0 L-43 6',2.7)+solidArt('M8 -5 L23 0 L8 5Z')],
  hammer: ['travel','#a8dbff',strokeArt('M-40 4 L-27 -5 L-21 1 L-6 -8 M-41 9 H-20',1.8)+'<g data-spin>'+strokeArt('M0 -2 L-4 22',5)+solidArt('M-13 -13 L13 -11 L12 1 L-13 -1Z')+'</g>'],
  fall: ['fall','#ebc18a',traced('M-28 -48 L-15 -11 M-13 -58 L-6 -18 M22 -51 L13 -6',2)+solidArt('M-33 3 L-16 -7 L-8 2 L-19 8Z M5 -10 L16 -4 L9 4Z M22 11 L31 6 L40 12Z')],
  flight: ['travel','#e9bb80',solidArt('M-18 9 L-4 -4 L-18 -12 L4 -7 L26 0 L4 4Z')+strokeArt('M-24 -1 H-54 M-23 3 H-44',2.8)],
  flare: ['beam','#c6a0ff',traced('M0 3 Q66 -6 120 1 T251 0',9)+traced('M0 -1 Q79 12 148 -3 T251 0',2)],
  bolt: ['beam','#d4aeff',traced('M0 3 L35 -12 L56 -3 L82 -21 L77 -6 L130 -14 L119 -1 L159 -8 L149 5 L207 -7 L197 4 L256 0',4)+traced('M73 -8 L65 -26 L87 -46 M156 -5 L169 14 L192 17',1.8)],
  wind: ['beam','#8de9cd',traced('M0 5 C52 -24 92 39 149 4 S211 -15 250 -4 M10 14 Q61 -1 91 16 T170 9 M32 -12 C72 -31 108 2 135 -9',3)],
  wave: ['beam','#91def5',traced('M0 10 Q31 -3 52 9 T108 9 Q144 6 159 -15 Q180 -45 213 -32 Q190 -21 205 -2 Q219 14 252 3 M9 19 Q37 10 60 19 T114 18 Q152 18 169 0 M174 15 Q196 25 222 15 T256 11',3.6)],
  flame: ['travel','#ffac70',solidArt('M-52 5 Q-31 -5 -39 -18 L-17 -9 L-21 -24 Q-2 -19 8 -6 L22 -4 Q13 13 -2 16 Q-23 17 -52 5Z')+strokeArt('M-27 4 Q-12 -2 6 2',3)],
  ice: ['ground','#b2e9ff',solidArt('M-51 7 L-42 -22 L-35 9Z M-26 9 L-24 -35 L-12 -14 L-8 10Z M-2 11 L14 -47 L19 -20 L10 9Z M24 9 L47 -20 L40 8Z')+traced('M-63 11 Q0 6 54 13',2)],
  crystal: ['sigil','#f3cc86',strokeArt('M0 -32 L20 0 L0 34 L-20 0Z M0 -32 V34 M-20 0 L0 11 L20 0',2.8)+ring(30,12,'transform="rotate(-17)"')],
  mirror: ['field','#ceafff',traced('M-79 -26 L-43 -44 L-12 -27 L-14 9 L-46 28 L-76 9Z M-12 -27 L25 -46 L61 -28 L58 8 L24 27 L-14 9 M25 -46 L24 -8 L58 8 M-43 -44 L-46 -7 L-76 9 M-46 -7 L-14 9',2.5)+solidArt('M-74 -24 L-48 -39 L-49 -10Z M-9 -24 L22 -40 L21 -10Z')],
  fracture: ['field','#f99fba',traced('M-91 -24 L-57 -12 L-46 4 L-23 -10 L-2 5 L20 -13 L31 -9 L51 -31 L88 -36 M-46 4 L-53 24 L-42 41 M-2 5 L5 25 L24 38 M20 -13 L12 -38 L25 -57',3.2)],
  serpents: ['beam','#8cdaec',Array.from({length:5},(_,i)=>{const end=145+i*20,h=(i-2)*14;return traced('M0 13 Q38 '+(31+h)+' 68 '+h+' T'+end+' '+h,4)+solidArt('M'+(end-7)+' '+(h-3)+' l10 -6 10 5 -6 3 -10 3Z')}).join('')],
  bands: ['beam','#f38c99',traced('M0 4 C26 -30 58 31 84 4 S124 -14 148 0 S200 -13 226 -13 C270 -12 266 12 225 11 C198 9 210 -19 245 -17 M0 14 C59 -7 75 35 116 10 S176 2 203 5',3.2)],
  guide: ['beam','#f4dca6',traced('M0 1 C38 -25 71 26 110 5 S175 -13 205 -4 L252 -9',2.3)+traced('M-3 7 Q41 -8 66 7',1)],
  shade: ['beam','#c196e5',traced('M0 12 C35 -2 39 -38 79 -26 S135 22 176 -2 S214 -41 248 -15 M6 19 C40 15 61 -14 88 -9 S131 15 152 11',5)],
  sever: ['field','#f1ceab',traced('M-75 8 Q-35 -14 -14 -3 L-20 4 L-8 -1 M11 -6 L23 -1 L18 -9 Q42 -19 75 -21 M1 -28 L-4 -16 M14 8 L20 19',2.7)],
  absorb: ['inward','#e3c5a3',strokeArt('M-60 4 Q-35 -31 -11 -8 Q5 7 17 -12 M-38 34 Q-37 3 -7 5 Q18 6 15 -11 M53 -21 Q29 -34 17 -12 Q-4 15 -24 2',3)+ring(13,13)],
  ward: ['sigil','#ffd493',rune+ring(31,31,'stroke-dasharray="3 10"')],
  time: ['sigil','#a3f2bd',ring(45,45)+ring(37,37,'stroke-dasharray="4 8"')+strokeArt('M-30 0 Q0 -29 30 0 Q0 29 -30 0Z M0 -22 V-33 M0 22 V33',2.5)+ring(10,10)],
  portal: ['gate','#ffd19a',ring(28,51)+ring(33,54,'stroke-dasharray="18 9 5 8"')+ring(24,48,'stroke-dasharray="44 14"')],
  rift: ['gate','#b4adff',solidArt('M-8 -64 L14 -32 L5 -18 L18 6 L4 25 L7 46 L-10 64 L-3 40 L-14 16 L-7 -4 L-16 -21 L-3 -41Z')+traced('M18 -54 L25 -31 L16 -16 M-22 20 L-19 42 L-28 54',2.5)],
  sense: ['sigil','#a2e2cf',ring(18,18)+ring(30,30,'stroke-dasharray="60 10"')+ring(42,42,'stroke-dasharray="18 12"')],
  evidence: ['sigil','#e9cd96',strokeArt('M-19 -30 H11 L21 -21 V30 H-19Z M11 -30 V-21 H20 M-10 -12 H12 M-10 -3 H12 M-10 7 H3',2.5)],
  veil: ['field','#a9b5c9',traced('M-49 -32 V34 M-30 -42 V41 M-11 -46 V46 M8 -44 V45 M27 -38 V40 M46 -28 V32',5)],
  rise: ['ground','#8fd9eb',traced('M-75 5 Q-54 -6 -34 4 T8 4 T50 4 T83 4 M-56 14 Q-42 5 -23 13 T11 13 T46 13',3)],
  depart: ['retreat','#ced4df',traced('M-52 3 H4 M-32 -7 L18 -10 M-29 11 L7 9',2)],
  stay: ['approach','#d8c393',traced('M-21 10 Q-6 0 12 1 M-13 17 Q-2 10 12 9',2)],
  accord: ['field','#e5ce9f',traced('M-59 1 Q-30 -5 -9 1 M9 1 Q34 -5 59 1',1.8)+ring(7,7)]
};

function encounterScenery(chapter,title) {
  if(/Rainbow Bridge|inside the Mirror Dimension|against the Gauntlet|Black Order withdraws/.test(title))return 'asgard';
  if(/Xandar|Knowhere|Benatar/.test(title))return 'orbit';
  if(/beneath the sand/.test(title))return 'desert';
  if(/Windrise/.test(title))return 'mondstadt';
  if(/Euthymia|God of Eternity/.test(title))return 'inazuma';
  if(/annex|forbidden gate|broken gate|Wingalet|through the breach|holds the sea|Narwhal’s wake/.test(title))return 'meropide';
  if(/Poisson|Callas|quiet pool/.test(title))return 'poisson';
  if(/court|Opera|Lyney|passage|verdict against/.test(title))return 'opera';
  if(chapter<=7)return 'mondstadt';
  if(chapter<=14)return 'liyue';
  if(chapter<=19)return 'inazuma';
  if(chapter<=26)return 'sumeru';
  return 'fontaine';
}
const sceneLight={
  mondstadt:['#243b59','#749998'],liyue:['#394760','#b89477'],inazuma:['#292d50','#8b7198'],
  sumeru:['#233c45','#6b9984'],fontaine:['#1e3753','#789aab'],meropide:['#172e3c','#5a888e'],
  opera:['#302c4e','#987b88'],poisson:['#293949','#788b8f'],asgard:['#292e52','#ab8697'],
  orbit:['#111b38','#49567e'],desert:['#3b3c55','#c69b79']
};
const cityBackdrop={
  asgard:'<path d="M0 167 L103 148 L134 152 L172 127 L178 101 L184 127 L190 96 L199 122 L206 88 L213 120 L219 97 L224 126 L241 137 L247 119 L254 141 L342 156 L400 150 L482 158 L640 130 V240 H0Z"/><path d="M0 207 L640 154 V160 L0 219Z" fill="#d3b49e" opacity=".52"/>',
  orbit:'<circle cx="465" cy="92" r="64" fill="#c8a6b0" opacity=".32"/><path d="M317 137 Q461 101 578 41 Q505 99 335 145Z" fill="#dabd99" opacity=".52"/><path d="M0 205 L109 173 L173 184 L230 166 L305 195 L434 177 L516 180 L640 164 V240 H0Z"/>',
  meropide:'<path d="M0 0 H29 V167 H46 V54 H109 V65 H57 V161 H77 V183 H0Z M640 0 H614 V141 H589 V97 H526 V87 H599 V37 H640Z M171 154 V89 Q171 40 214 38 Q261 39 261 89 V155 H249 V91 Q246 56 215 53 Q182 55 182 90 V154Z"/><path d="M0 159 H640 M0 174 H640" stroke="#a8ccca" opacity=".24" stroke-width="3"/>',
  opera:'<path d="M0 160 V24 H75 L64 34 L49 36 V149 H67 L80 161Z M640 160 V24 H567 L581 34 H590 V149 H571 L560 161Z M102 151 V54 Q155 3 212 54 V151 H202 V59 Q156 19 112 59 V151Z M430 151 V54 Q485 3 540 54 V151 H530 V59 Q486 19 440 59 V151Z"/>',
  poisson:'<path d="M0 165 L0 105 L43 83 L68 100 L68 159 H81 V118 L104 102 L136 117 V154 H156 V81 L186 57 L214 81 V145 L250 136 L270 153 L313 150 L332 122 L360 127 L389 104 L409 116 V154 L443 150 L468 109 L492 99 L511 105 V151 L537 141 L563 146 L580 97 L614 77 L640 84 V240 H0Z"/>',
  desert:'<path d="M0 162 L110 142 L177 146 L227 76 L280 143 L373 155 L430 136 L485 53 L552 150 L640 130 V240 H0Z"/>'
};
function filmBackdrop(place) {
  if(place==='asgard')return '<g fill="#524862"><path d="M-30 138 L42 103 L78 116 L134 73 L174 98 L211 67 L280 113 L338 83 L400 113 L476 67 L560 105 L623 79 L674 100 V205 H-30Z"/></g>'+cityBackdrop.asgard+'<g fill="none" stroke-width="1.5" opacity=".6"><path stroke="#f5bc91" d="M0 202 L640 148"/><path stroke="#ecabbd" d="M0 206 L640 152"/><path stroke="#b3a8e9" d="M0 210 L640 156"/><path stroke="#8ad7de" d="M0 214 L640 160"/></g><g fill="none" stroke="#cbae88" opacity=".52"><path d="M176 136 L179 111 L182 136 M191 134 L194 108 L197 135 M205 131 L207 98 L211 132 M219 138 L220 116 L223 136"/></g>';
  if(place==='opera')return '<path d="M0 0 H640 V24 Q557 4 498 23 Q411 48 337 17 Q278 43 197 24 Q109 10 0 36Z" fill="#654659"/>'+cityBackdrop.opera+'<g fill="none" stroke="#c2a184" opacity=".6" stroke-width="1.6"><path d="M23 44 V143 M30 44 V143 M606 44 V143 M613 44 V143 M102 55 Q155 0 213 55 M430 55 Q486 0 541 55 M0 152 H639"/><path d="M253 127 V72 L282 48 L306 72 V127 M320 127 V56 L345 36 L372 56 V126" opacity=".45"/></g>';
  if(cityBackdrop[place])return cityBackdrop[place];
  return '<image href="/art/'+place+'.svg" width="640" height="220" preserveAspectRatio="xMidYMid slice" opacity=".56"/>';
}
