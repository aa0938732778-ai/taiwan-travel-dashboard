"use strict";
/* 島嶼漫遊 Taiwan Wander
   靜態網站（GitHub Pages）：資料層以 localStorage 示範，
   之後可將 Store 內的讀寫換成 Supabase / Firebase / REST API，前台介面不需更動。 */

/* ================= 景點資料（預算/時間為每人行前估計） ================= */
const REGIONS = ["北部", "中部", "南部", "東部", "離島"];
const CATEGORIES = ["自然景觀", "歷史文化", "城市地標", "海岸島嶼", "山林步道", "藝術聚落"];
const SEASONS = ["春", "夏", "秋", "冬"];

const DEFAULT_SPOTS = [
 {id:"taipei101",name:"台北101",region:"北部",city:"台北市",category:"城市地標",themes:["夜景","購物","地標"],budget:900,hours:3,rating:4.7,pop:98,seasons:["春","夏","秋","冬"],lat:25.034,lng:121.565,img:"https://commons.wikimedia.org/wiki/Special:FilePath/Taipei%20Taiwan%20Taipei-101-Tower-01.jpg?width=1200",featured:true,active:true,desc:"曾為世界第一高樓，89樓觀景台俯瞰台北盆地，跨年煙火更是台灣最具代表性的城市畫面。",transport:"捷運台北101/世貿站"},
 {id:"jiufen",name:"九份山城",region:"北部",city:"新北市",category:"藝術聚落",themes:["老街","夜景","美食"],budget:800,hours:4,rating:4.6,pop:95,seasons:["春","秋","冬"],lat:25.109,lng:121.845,img:"https://commons.wikimedia.org/wiki/Special:FilePath/202507%20%E4%B9%9D%E4%BB%BD%E5%B8%82%E5%8D%80%E5%A4%9C%E6%99%AF.jpg?width=1200",featured:true,active:true,desc:"依山而建的礦業山城，豎崎路紅燈籠與茶樓夜景聞名國際，芋圓與草仔粿是必嚐小吃。",transport:"台鐵瑞芳站轉公車"},
 {id:"yehliu",name:"野柳地質公園",region:"北部",city:"新北市",category:"自然景觀",themes:["地質","海岸","親子"],budget:500,hours:2.5,rating:4.5,pop:88,seasons:["春","秋","冬"],lat:25.206,lng:121.690,img:"https://commons.wikimedia.org/wiki/Special:FilePath/Yehliu%20Taiwan%20GeoPark-01.jpg?width=1200",featured:false,active:true,desc:"女王頭、燭台石等海蝕奇岩構成的天然地質教室，北海岸一日遊的經典起點。",transport:"國光客運1815"},
 {id:"shifen",name:"十分瀑布",region:"北部",city:"新北市",category:"自然景觀",themes:["瀑布","老街","鐵道"],budget:600,hours:3,rating:4.6,pop:86,seasons:["春","夏","秋"],lat:25.042,lng:121.787,img:"https://commons.wikimedia.org/wiki/Special:FilePath/Shifen%20Waterfall%2020130902.jpg?width=1200",featured:false,active:true,desc:"有「台版尼加拉瀑布」之稱的簾幕式瀑布，可串連十分老街放天燈、平溪線鐵道小旅行。",transport:"平溪線十分站步行"},
 {id:"sunmoonlake",name:"日月潭",region:"中部",city:"南投縣",category:"自然景觀",themes:["湖泊","單車","纜車"],budget:1500,hours:6,rating:4.8,pop:96,seasons:["春","夏","秋","冬"],lat:23.865,lng:120.916,img:"https://commons.wikimedia.org/wiki/Special:FilePath/Sun%20Moon%20Lake%2C%202016-09-11.jpg?width=1200",featured:true,active:true,desc:"台灣最大天然湖泊，環湖單車道被譽為全球最美之一，搭船遊湖、纜車登高各有風情。",transport:"高鐵台中站轉台灣好行"},
 {id:"qingjing",name:"清境農場",region:"中部",city:"南投縣",category:"山林步道",themes:["草原","親子","避暑"],budget:1100,hours:5,rating:4.5,pop:87,seasons:["春","夏","秋"],lat:24.057,lng:121.162,img:"https://commons.wikimedia.org/wiki/Special:FilePath/%E6%B8%85%E5%A2%83%E8%BE%B2%E5%A0%B4%E8%B6%95%E7%BE%8A%E7%A7%80.jpg?width=1200",featured:false,active:true,desc:"海拔1,750公尺的青青草原，綿羊秀與高山雲海是中部避暑與親子旅行的首選。",transport:"埔里轉南投客運"},
 {id:"gaomei",name:"高美濕地",region:"中部",city:"台中市",category:"海岸島嶼",themes:["夕陽","生態","攝影"],budget:450,hours:2.5,rating:4.6,pop:89,seasons:["春","夏","秋"],lat:24.312,lng:120.549,img:"https://commons.wikimedia.org/wiki/Special:FilePath/Sunset%20of%20Gaomei%20Wetland.JPG?width=1200",featured:false,active:true,desc:"木棧道伸入潮間帶，風車與夕陽倒影被國際網站評為一生必訪的濕地景觀。",transport:"台中市公車309"},
 {id:"alishan",name:"阿里山森林遊樂區",region:"南部",city:"嘉義縣",category:"山林步道",themes:["日出","森林鐵道","櫻花"],budget:1600,hours:8,rating:4.8,pop:94,seasons:["春","秋","冬"],lat:23.511,lng:120.805,img:"https://commons.wikimedia.org/wiki/Special:FilePath/Alishan%20Taiwan%20Alishan-Forest-Railway-02.jpg?width=1200",featured:true,active:true,desc:"五奇——日出、雲海、晚霞、森林、鐵道一次收藏，祝山日出與神木群步道不可錯過。",transport:"嘉義火車站轉台灣好行"},
 {id:"anping",name:"安平古堡",region:"南部",city:"台南市",category:"歷史文化",themes:["古蹟","老街","美食"],budget:550,hours:3,rating:4.5,pop:85,seasons:["春","秋","冬"],lat:23.001,lng:120.161,img:"https://commons.wikimedia.org/wiki/Special:FilePath/Tainan%20Taiwan%20Fort-Zeelandia-01.jpg?width=1200",featured:false,active:true,desc:"台灣第一座城堡熱蘭遮城遺跡，串連安平老街、樹屋與台南小吃，半日讀懂四百年歷史。",transport:"台南市公車2路"},
 {id:"pier2",name:"駁二藝術特區",region:"南部",city:"高雄市",category:"藝術聚落",themes:["文創","港灣","展覽"],budget:650,hours:4,rating:4.6,pop:90,seasons:["春","夏","秋","冬"],lat:22.620,lng:120.282,img:"https://commons.wikimedia.org/wiki/Special:FilePath/Kaohsiung%20skyline%20from%20Pier%202%20Art%20District.jpg?width=1200",featured:true,active:true,desc:"舊港區倉庫變身文創聚落，輕軌、裝置藝術與高雄港夕陽，感受港都的創意能量。",transport:"輕軌駁二大義站"},
 {id:"kenting",name:"墾丁南灣",region:"南部",city:"屏東縣",category:"海岸島嶼",themes:["海灘","浮潛","夜市"],budget:1800,hours:6,rating:4.7,pop:93,seasons:["春","夏","秋"],lat:21.946,lng:120.798,img:"https://commons.wikimedia.org/wiki/Special:FilePath/Kenting%20beach%202.jpg?width=1200",featured:true,active:true,desc:"台灣最南端的熱帶海岸，浮潛、沙灘與墾丁大街夜市，是夏日國境之南的經典玩法。",transport:"高鐵左營站轉墾丁快線"},
 {id:"taroko",name:"太魯閣峽谷",region:"東部",city:"花蓮縣",category:"自然景觀",themes:["峽谷","步道","地質"],budget:1300,hours:6,rating:4.9,pop:95,seasons:["春","秋","冬"],lat:24.159,lng:121.622,img:"https://commons.wikimedia.org/wiki/Special:FilePath/Taroko-Gorge%20Hualien%20Taiwan%20Pudu-Bridge-at-Taroko-National-Park-01.jpg?width=1200",featured:true,active:true,desc:"立霧溪切穿大理岩形成的世界級峽谷，燕子口、九曲洞與砂卡礑步道震撼人心（出發前請確認開放狀況）。",transport:"花蓮站轉台灣好行太魯閣線"},
 {id:"sanxiantai",name:"三仙台",region:"東部",city:"台東縣",category:"海岸島嶼",themes:["跨海拱橋","日出","海岸"],budget:700,hours:3,rating:4.6,pop:84,seasons:["春","夏","秋"],lat:23.123,lng:121.411,img:"https://commons.wikimedia.org/wiki/Special:FilePath/Taitung-County%20Taiwan%20Sansiantai-Bridge-01.jpg?width=1200",featured:false,active:true,desc:"八拱跨海步橋連接離岸小島，是東海岸迎接台灣第一道曙光的代表景點。",transport:"台東轉運站轉鼎東客運"},
 {id:"penghu",name:"澎湖七美雙心石滬",region:"離島",city:"澎湖縣",category:"海岸島嶼",themes:["石滬","跳島","海鮮"],budget:2400,hours:5,rating:4.7,pop:91,seasons:["春","夏","秋"],lat:23.208,lng:119.422,img:"https://commons.wikimedia.org/wiki/Special:FilePath/%E4%B8%83%E7%BE%8E%E9%9B%99%E5%BF%83%E7%9F%B3%E6%BB%AC.jpg?width=1200",featured:true,active:true,desc:"先民智慧的雙心造型捕魚石滬，跳島船遊、玄武岩與海鮮美食構成澎湖夏日。",transport:"馬公港搭船至七美"},
 {id:"lanyu",name:"蘭嶼",region:"離島",city:"台東縣",category:"海岸島嶼",themes:["達悟文化","浮潛","環島"],budget:2600,hours:8,rating:4.8,pop:88,seasons:["春","夏","秋"],lat:22.045,lng:121.556,img:"https://commons.wikimedia.org/wiki/Special:FilePath/Orchid%20Island%20%28Lanyu%29%20%2836621072651%29.jpg?width=1200",featured:false,active:true,desc:"達悟族拼板舟與飛魚文化、清澈海域浮潛與環島公路，是台灣最具原始魅力的島嶼。",transport:"台東富岡漁港搭船／台東機場"},
 {id:"kinmen",name:"金門大橋",region:"離島",city:"金門縣",category:"歷史文化",themes:["戰地史蹟","閩南聚落","跨海大橋"],budget:1700,hours:5,rating:4.5,pop:82,seasons:["春","秋","冬"],lat:24.430,lng:118.318,img:"https://commons.wikimedia.org/wiki/Special:FilePath/Kinmen%20Bridge%2020190823.jpg?width=1200",featured:false,active:true,desc:"全台最長跨海大橋串連大小金門，翟山坑道、莒光樓與閩南聚落訴說戰地與僑鄉故事。",transport:"金門機場轉公車／租車"},
];

const ROUTES = [
 {id:"r-north",name:"北台灣經典三日",days:3,img:"https://commons.wikimedia.org/wiki/Special:FilePath/202507%20%E4%B9%9D%E4%BB%BD%E5%B8%82%E5%8D%80%E5%A4%9C%E6%99%AF.jpg?width=1200",tag:"第一次來台灣首選",
  desc:"城市地標、山城夜景與北海岸奇岩一次走完，交通以捷運與台鐵為主。",
  items:[["taipei101",1],["yehliu",2],["jiufen",2],["shifen",3]]},
 {id:"r-central",name:"中台灣湖光山色",days:3,img:"https://commons.wikimedia.org/wiki/Special:FilePath/Sun%20Moon%20Lake%2C%202016-09-11.jpg?width=1200",tag:"親子・避暑",
  desc:"日月潭環湖、清境草原與高美夕陽，山與海的慢旅行。",
  items:[["gaomei",1],["sunmoonlake",2],["qingjing",3]]},
 {id:"r-south",name:"南台灣陽光之旅",days:4,img:"https://commons.wikimedia.org/wiki/Special:FilePath/Kenting%20beach%202.jpg?width=1200",tag:"美食・海岸",
  desc:"台南古都小吃、高雄港都文創，一路向南到墾丁的熱帶海灘。",
  items:[["anping",1],["pier2",2],["kenting",3],["alishan",4]]},
 {id:"r-east-island",name:"東部與離島探險",days:5,img:"https://commons.wikimedia.org/wiki/Special:FilePath/Taroko-Gorge%20Hualien%20Taiwan%20Pudu-Bridge-at-Taroko-National-Park-01.jpg?width=1200",tag:"深度玩家",
  desc:"太魯閣峽谷、三仙台日出，再跳島蘭嶼感受達悟文化。",
  items:[["taroko",1],["sanxiantai",2],["lanyu",3],["lanyu",4],["penghu",5]]},
];

/* ================= 示範用戶資料 ================= */
const SEED_USERS = [
 ["陳小宇","xiaoyu@example.com","北部","自然景觀","規劃中","member",1,3,"2026-09-02"],
 ["林美玲","meiling@example.com","中部","歷史文化","已完成","member",1,5,"2026-09-05"],
 ["張志豪","zhihao@example.com","南部","海岸島嶼","規劃中","editor",1,4,"2026-09-08"],
 ["王雅婷","yating@example.com","北部","藝術聚落","已完成","member",1,2,"2026-09-11"],
 ["李建國","jianguo@example.com","東部","山林步道","未開始","member",1,0,"2026-09-14"],
 ["劉佳穎","jiaying@example.com","離島","海岸島嶼","規劃中","member",1,6,"2026-09-18"],
 ["黃俊傑","junjie@example.com","北部","城市地標","已完成","member",0,1,"2026-09-21"],
 ["吳佩珊","peishan@example.com","中部","自然景觀","規劃中","member",1,3,"2026-09-25"],
 ["蔡明哲","mingzhe@example.com","南部","歷史文化","已完成","editor",1,7,"2026-09-28"],
 ["鄭欣怡","xinyi@example.com","北部","藝術聚落","規劃中","member",1,2,"2026-10-02"],
 ["謝宗翰","zonghan@example.com","東部","自然景觀","已完成","member",1,4,"2026-10-06"],
 ["許淑芬","shufen@example.com","中部","山林步道","未開始","member",1,0,"2026-10-09"],
 ["郭子維","ziwei@example.com","南部","海岸島嶼","規劃中","member",1,3,"2026-10-13"],
 ["洪于庭","yuting@example.com","北部","歷史文化","已完成","member",1,5,"2026-10-16"],
 ["邱柏翰","bohan@example.com","離島","自然景觀","規劃中","member",1,2,"2026-10-20"],
 ["曾婉如","wanru@example.com","中部","藝術聚落","已完成","member",0,1,"2026-10-23"],
 ["賴冠廷","guanting@example.com","南部","城市地標","規劃中","member",1,4,"2026-10-27"],
 ["周思妤","siyu@example.com","北部","自然景觀","已完成","member",1,6,"2026-10-30"],
 ["徐嘉宏","jiahong@example.com","東部","海岸島嶼","規劃中","editor",1,3,"2026-11-03"],
 ["何宜蓁","yizhen@example.com","中部","歷史文化","未開始","member",1,0,"2026-11-07"],
 ["羅建志","jianzhi@example.com","南部","山林步道","已完成","member",1,5,"2026-11-11"],
 ["高詩涵","shihan@example.com","北部","海岸島嶼","規劃中","member",1,2,"2026-11-15"],
 ["簡志明","zhiming@example.com","離島","歷史文化","已完成","member",1,4,"2026-11-19"],
 ["系統管理員","admin@example.com","北部","城市地標","已完成","admin",1,9,"2026-08-01"],
].map((r,i)=>({id:"u"+(i+1),name:r[0],email:r[1],region:r[2],interest:r[3],status:r[4],
  role:r[5],enabled:!!r[6],trips:r[7],joined:r[8]}));

const SEED_ACTIVITY = [
 {time:"2026-12-16 20:14",text:"陳小宇 建立了「北台灣經典三日」行程"},
 {time:"2026-12-16 18:02",text:"劉佳穎 將澎湖七美雙心石滬加入行程"},
 {time:"2026-12-15 21:47",text:"蔡明哲 完成南台灣陽光之旅規劃"},
 {time:"2026-12-15 14:30",text:"編輯 張志豪 更新駁二藝術特區資訊"},
 {time:"2026-12-14 09:12",text:"簡志明 分享了金門行程連結"},
];
const SEED_SPOT_PICKS = {taipei101:128,jiufen:116,sunmoonlake:109,taroko:97,kenting:92,
  alishan:88,penghu:81,pier2:76,yehliu:64,shifen:58,gaomei:55,qingjing:52,
  anping:49,sanxiantai:41,lanyu:38,kinmen:33};

/* ================= 資料層（可替換為真實 API） ================= */
const LS = {spots:"tw_spots_v1",users:"tw_users_v1",activity:"tw_activity_v1",
  session:"tw_session_v1",plan:"tw_plan_v1",saved:"tw_saved_plans_v1"};
const Store = {
  load(key, fallback){ try{ const v=localStorage.getItem(key);
    return v?JSON.parse(v):structuredClone(fallback); }catch(e){ return structuredClone(fallback); } },
  save(key, value){ try{ localStorage.setItem(key, JSON.stringify(value)); }catch(e){} },
};
let spots = Store.load(LS.spots, DEFAULT_SPOTS);
let users = Store.load(LS.users, SEED_USERS);
let activity = Store.load(LS.activity, SEED_ACTIVITY);
const spotById = id => spots.find(s=>s.id===id);
const activeSpots = () => spots.filter(s=>s.active);

/* ================= 工具 ================= */
const $ = s => document.querySelector(s);
const $$ = s => [...document.querySelectorAll(s)];
const esc = s => String(s??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const nt = n => "NT$ " + Math.round(n).toLocaleString("zh-TW");
const avg = a => a.length ? a.reduce((x,y)=>x+y,0)/a.length : 0;
let toastTimer;
function toast(msg){ const t=$("#toast"); t.textContent=msg; t.hidden=false;
  clearTimeout(toastTimer); toastTimer=setTimeout(()=>t.hidden=true,3200); }
function logActivity(text){
  const now=new Date(), p=n=>String(n).padStart(2,"0");
  activity.unshift({time:`${now.getFullYear()}-${p(now.getMonth()+1)}-${p(now.getDate())} ${p(now.getHours())}:${p(now.getMinutes())}`,text});
  activity=activity.slice(0,30); Store.save(LS.activity,activity);
}
function haversine(a,b){ const R=6371, rad=d=>d*Math.PI/180;
  const dLat=rad(b.lat-a.lat), dLng=rad(b.lng-a.lng);
  const h=Math.sin(dLat/2)**2+Math.cos(rad(a.lat))*Math.cos(rad(b.lat))*Math.sin(dLng/2)**2;
  return 2*R*Math.asin(Math.sqrt(h)); }

/* ================= 探索儀表板 ================= */
const filters = {search:"",region:"",category:"",season:"",duration:"",budget:3000,pop:0,sort:"pop"};
let resultView = "cards";

function filteredSpots(){
  let list = activeSpots().filter(s=>{
    if(filters.region && s.region!==filters.region) return false;
    if(filters.category && s.category!==filters.category) return false;
    if(filters.season && !s.seasons.includes(filters.season)) return false;
    if(s.budget>filters.budget) return false;
    if(s.pop<filters.pop) return false;
    if(filters.duration==="short" && s.hours>2) return false;
    if(filters.duration==="half" && (s.hours<=2||s.hours>4)) return false;
    if(filters.duration==="full" && s.hours<=4) return false;
    if(filters.search){
      const hay=(s.name+s.city+s.region+s.category+s.themes.join("")+s.desc).toLowerCase();
      if(!hay.includes(filters.search.toLowerCase())) return false;
    }
    return true;
  });
  const by={pop:(a,b)=>b.pop-a.pop,rating:(a,b)=>b.rating-a.rating,
    budgetAsc:(a,b)=>a.budget-b.budget,budgetDesc:(a,b)=>b.budget-a.budget,
    hours:(a,b)=>a.hours-b.hours};
  return list.sort(by[filters.sort]||by.pop);
}

function kpiCard(label,value,sub){ return `<div class="kpi"><div class="k-label">${label}</div>
  <div class="k-value">${value}</div><div class="k-sub">${sub}</div></div>`; }

function barRows(rows, {clickable=true, selected="", unit=""}={}){
  const max=Math.max(1,...rows.map(r=>r.value));
  return rows.map(r=>{
    const inner=`<span>${esc(r.label)}</span>
      <span class="bar-track"><span class="bar-fill ${r.cls||""}" style="width:${(r.value/max*100).toFixed(1)}%"></span></span>
      <span class="bar-val">${r.display??r.value}${unit}</span>`;
    return clickable
      ? `<button type="button" class="bar-row ${selected===r.label?"selected":""}" data-bar="${esc(r.label)}" aria-label="篩選 ${esc(r.label)}">${inner}</button>`
      : `<div class="bar-row">${inner}</div>`;
  }).join("");
}

function renderExplore(){
  const list=filteredSpots(), all=activeSpots();
  $("#heroSpotCount").textContent=all.length;
  $("#kpiRow").innerHTML=[
    kpiCard("符合景點",`${list.length} <small>/ ${all.length}</small>`,"交叉篩選後結果"),
    kpiCard("平均評分",list.length?avg(list.map(s=>s.rating)).toFixed(2):"—","滿分 5 分"),
    kpiCard("平均預算",list.length?nt(avg(list.map(s=>s.budget))):"—","每人單點估計"),
    kpiCard("平均停留",list.length?avg(list.map(s=>s.hours)).toFixed(1)+" 小時":"—","建議停留時間"),
    kpiCard("平均熱門度",list.length?Math.round(avg(list.map(s=>s.pop))):"—","0–100 指數"),
  ].join("");

  /* 熱力圖：地區 × 主題（以全部上架景點為母體，呈現交叉分布） */
  const counts={}; let maxC=1;
  REGIONS.forEach(r=>CATEGORIES.forEach(c=>{
    counts[r+"|"+c]=all.filter(s=>s.region===r&&s.category===c).length;
    maxC=Math.max(maxC,counts[r+"|"+c]); }));
  let hm=`<div class="heatmap" style="grid-template-columns:52px repeat(${CATEGORIES.length},1fr)">`;
  hm+=`<div></div>`+CATEGORIES.map(c=>`<div class="hm-head">${c}</div>`).join("");
  REGIONS.forEach(r=>{
    hm+=`<div class="hm-rowlabel">${r}</div>`;
    CATEGORIES.forEach(c=>{ const n=counts[r+"|"+c];
      const alpha=n?0.18+0.72*(n/maxC):0.05;
      const sel=filters.region===r&&filters.category===c?"selected":"";
      hm+=`<button type="button" class="hm-cell ${sel}" data-region="${r}" data-category="${c}"
        style="background:rgba(14,124,123,${alpha})" aria-label="${r} ${c} 共 ${n} 個景點，點選篩選">${n||"·"}</button>`; });
  });
  $("#heatmap").innerHTML=hm+"</div>";
  $$("#heatmap .hm-cell").forEach(b=>b.onclick=()=>{
    const {region,category}=b.dataset;
    if(filters.region===region&&filters.category===category){filters.region="";filters.category="";}
    else{filters.region=region;filters.category=category;}
    syncFilterUI(); renderExplore();
  });

  /* 散布圖：預算 × 評分 */
  const W=520,H=300,P=44;
  const xs=v=>P+(v/3000)*(W-P-16), ys=v=>H-36-((v-4.2)/0.9)*(H-70);
  let svg=`<svg viewBox="0 0 ${W} ${H}" width="100%" role="img" aria-label="預算與評分散布圖">`;
  [500,1000,1500,2000,2500,3000].forEach(v=>{ svg+=`<line x1="${xs(v)}" y1="14" x2="${xs(v)}" y2="${H-36}" stroke="#e3edeb"/>
    <text x="${xs(v)}" y="${H-18}" font-size="11" text-anchor="middle" fill="#5b7180">${v}</text>`; });
  [4.4,4.6,4.8,5.0].forEach(v=>{ svg+=`<line x1="${P}" y1="${ys(v)}" x2="${W-16}" y2="${ys(v)}" stroke="#e3edeb"/>
    <text x="${P-6}" y="${ys(v)+4}" font-size="11" text-anchor="end" fill="#5b7180">${v.toFixed(1)}</text>`; });
  svg+=`<text x="${W/2}" y="${H-2}" font-size="12" text-anchor="middle" fill="#5b7180">每人預算（NT$）</text>`;
  list.forEach(s=>{ const r=6+s.pop/12;
    svg+=`<circle class="scatter-dot" data-id="${s.id}" cx="${xs(s.budget)}" cy="${ys(s.rating)}" r="${r}"
      fill="rgba(242,165,65,.75)" stroke="#c97b1e" tabindex="0" role="button"
      aria-label="${esc(s.name)} 預算 ${s.budget} 元 評分 ${s.rating}"><title>${esc(s.name)}</title></circle>`; });
  $("#scatter").innerHTML=svg+"</svg>";
  $$("#scatter .scatter-dot").forEach(c=>{
    const show=()=>{ const s=spotById(c.dataset.id);
      $("#scatterInfo").innerHTML=`${esc(s.name)}（${s.region}・${s.category}）評分 ${s.rating}、預算 ${nt(s.budget)}、熱門度 ${s.pop}
        <button type="button" class="btn btn-sm btn-primary" id="scatterAdd">加入行程</button>`;
      $("#scatterAdd").onclick=()=>addToPlan(s.id); };
    c.addEventListener("click",show);
    c.addEventListener("keydown",e=>{ if(e.key==="Enter"||e.key===" "){e.preventDefault();show();} });
  });

  /* 各區平均熱門度（母體：全部上架景點） */
  $("#regionBars").innerHTML=barRows(REGIONS.map(r=>{
    const g=all.filter(s=>s.region===r);
    return {label:r,value:Math.round(avg(g.map(s=>s.pop))),display:Math.round(avg(g.map(s=>s.pop)))};
  }),{selected:filters.region});
  $$("#regionBars [data-bar]").forEach(b=>b.onclick=()=>{
    filters.region=filters.region===b.dataset.bar?"":b.dataset.bar;
    syncFilterUI(); renderExplore(); });

  /* 季節適合度（母體：目前篩選結果） */
  $("#seasonBars").innerHTML=barRows(SEASONS.map(se=>({
    label:se+"季",value:list.filter(s=>s.seasons.includes(se)).length,cls:"amber"})),
    {selected:filters.season?filters.season+"季":""});
  $$("#seasonBars [data-bar]").forEach(b=>b.onclick=()=>{
    const se=b.dataset.bar[0];
    filters.season=filters.season===se?"":se; syncFilterUI(); renderExplore(); });

  /* 結果卡片 / 資料表 */
  $("#resultTitle").textContent=`景點結果（${list.length} 個）`;
  $("#emptyResult").hidden=list.length>0;
  $("#spotGrid").hidden=resultView!=="cards";
  $("#spotTableWrap").hidden=resultView!=="table";
  $("#spotGrid").innerHTML=list.map(s=>`
    <article class="spot-card">
      <img src="${s.img}" alt="${esc(s.name)}實景照片" loading="lazy">
      <div class="spot-body">
        <h3>${esc(s.name)} ${s.featured?'<span class="tag amber">精選</span>':""}</h3>
        <div class="spot-meta"><span class="tag">${s.region}・${esc(s.city)}</span>
          <span class="tag">${s.category}</span>${s.themes.map(t=>`<span class="tag">${esc(t)}</span>`).join("")}</div>
        <p class="spot-desc">${esc(s.desc)}</p>
        <div class="spot-nums">
          <div><b>★ ${s.rating}</b><span>評分</span></div>
          <div><b>${s.pop}</b><span>熱門度</span></div>
          <div><b>${nt(s.budget)}</b><span>每人預算</span></div>
          <div><b>${s.hours} 小時</b><span>建議停留</span></div>
        </div>
        <p class="hint">適合季節：${s.seasons.join("、")}｜交通：${esc(s.transport)}</p>
        <div class="spot-actions">
          <button type="button" class="btn btn-primary" data-add="${s.id}">＋ 加入行程</button>
        </div>
      </div>
    </article>`).join("");
  $$("#spotGrid [data-add]").forEach(b=>b.onclick=()=>addToPlan(b.dataset.add));

  $("#spotTableWrap").innerHTML=`<table><thead><tr>
    <th>景點</th><th>地區</th><th>縣市</th><th>主題</th><th>評分</th><th>熱門度</th>
    <th>每人預算</th><th>停留</th><th>適合季節</th><th>操作</th></tr></thead><tbody>
    ${list.map(s=>`<tr><td><b>${esc(s.name)}</b></td><td>${s.region}</td><td>${esc(s.city)}</td>
      <td>${s.category}</td><td>★ ${s.rating}</td><td>${s.pop}</td><td>${nt(s.budget)}</td>
      <td>${s.hours} 小時</td><td>${s.seasons.join("、")}</td>
      <td><button type="button" class="btn btn-sm btn-primary" data-add="${s.id}">加入行程</button></td></tr>`).join("")}
    </tbody></table>`;
  $$("#spotTableWrap [data-add]").forEach(b=>b.onclick=()=>addToPlan(b.dataset.add));
}

function syncFilterUI(){
  $("#fSearch").value=filters.search; $("#fRegion").value=filters.region;
  $("#fCategory").value=filters.category; $("#fSeason").value=filters.season;
  $("#fDuration").value=filters.duration; $("#fBudget").value=filters.budget;
  $("#fBudgetOut").textContent=nt(filters.budget);
  $("#fPop").value=filters.pop; $("#fPopOut").textContent=filters.pop;
  $("#fSort").value=filters.sort;
}

/* ================= 行程規劃 ================= */
let plan = Store.load(LS.plan, {title:"",days:3,date:"",people:2,items:[]});
let savedPlans = Store.load(LS.saved, []);
const savePlanState=()=>Store.save(LS.plan,plan);

function addToPlan(id, day){
  const s=spotById(id); if(!s) return;
  const d=day||Math.min(plan.days, 1+Math.floor(plan.items.length/3))||1;
  plan.items.push({spotId:id,day:Math.max(1,Math.min(plan.days,d))});
  savePlanState(); renderPlan(); updatePlanBadge();
  toast(`已將「${s.name}」加入第 ${plan.items[plan.items.length-1].day} 天行程`);
}
function updatePlanBadge(){
  const b=$("#planCount"); b.textContent=plan.items.length; b.hidden=!plan.items.length;
}
function planStats(){
  let cost=0,hours=0,dist=0;
  for(let d=1;d<=plan.days;d++){
    const items=plan.items.filter(i=>i.day===d).map(i=>spotById(i.spotId)).filter(Boolean);
    items.forEach((s,idx)=>{ cost+=s.budget; hours+=s.hours;
      if(idx>0){ const km=haversine(items[idx-1],s); dist+=km; hours+=km/45; cost+=km*6; } });
  }
  return {cost,hours,dist,count:plan.items.length};
}
function fmtTime(mins){ const h=Math.floor(mins/60)%24,m=Math.round(mins%60);
  return String(h).padStart(2,"0")+":"+String(m).padStart(2,"0"); }

function renderPlan(){
  $("#planTitle").value=plan.title||""; $("#planDays").value=String(plan.days);
  $("#planDate").value=plan.date||""; $("#planPeople").value=plan.people||2;
  const st=planStats();
  $("#planKpis").innerHTML=[
    kpiCard("景點總數",st.count,`分布於 ${plan.days} 天`),
    kpiCard("預估總費用",nt(st.cost* (plan.people||1)),`${plan.people||1} 人・含交通估計`),
    kpiCard("每人預估",nt(st.cost),"門票餐飲＋交通"),
    kpiCard("移動距離",st.dist?st.dist.toFixed(0)+" km":"0 km","景點間直線距離估計"),
    kpiCard("總活動時間",st.hours?st.hours.toFixed(1)+" 小時":"0 小時","停留＋移動"),
  ].join("");
  $("#planEmpty").hidden=plan.items.length>0;

  let html="";
  for(let d=1;d<=plan.days;d++){
    const dayItems=plan.items.map((it,idx)=>({...it,idx})).filter(i=>i.day===d);
    let mins=9*60, dayCost=0, prev=null, rows="";
    dayItems.forEach(it=>{
      const s=spotById(it.spotId); if(!s) return;
      if(prev){ const km=haversine(prev,s), travelH=km/45;
        rows+=`<li class="travel-leg">↓ 移動約 ${km.toFixed(0)} km・約 ${travelH<1?Math.round(travelH*60)+" 分鐘":travelH.toFixed(1)+" 小時"}（交通估計 ${nt(km*6)}）</li>`;
        mins+=travelH*60; dayCost+=km*6; }
      const start=mins; mins+=s.hours*60; dayCost+=s.budget;
      rows+=`<li class="tl-item">
        <div class="tl-time">${fmtTime(start)}<small>停留 ${s.hours} 小時</small></div>
        <img src="${s.img}" alt="${esc(s.name)}照片" loading="lazy">
        <div class="tl-main"><b>${esc(s.name)}</b>
          <p>${s.region}・${esc(s.city)}｜${s.category}｜★ ${s.rating}｜每人 ${nt(s.budget)}</p>
          <p>交通：${esc(s.transport)}</p></div>
        <div class="tl-tools">
          <label class="sr-only" for="day-${it.idx}">移動到天數</label>
          <select id="day-${it.idx}" data-move-day="${it.idx}" aria-label="將${esc(s.name)}移到其他天">
            ${Array.from({length:plan.days},(_,k)=>`<option value="${k+1}" ${k+1===d?"selected":""}>第${k+1}天</option>`).join("")}
          </select>
          <button type="button" class="icon-btn" data-up="${it.idx}" aria-label="上移${esc(s.name)}">↑</button>
          <button type="button" class="icon-btn" data-down="${it.idx}" aria-label="下移${esc(s.name)}">↓</button>
          <button type="button" class="icon-btn danger" data-remove="${it.idx}" aria-label="移除${esc(s.name)}">✕</button>
        </div></li>`;
      prev=s;
    });
    const dateLabel=plan.date?(()=>{ const dt=new Date(plan.date+"T00:00:00");
      dt.setDate(dt.getDate()+d-1);
      return `・${dt.getMonth()+1}/${dt.getDate()}（${"日一二三四五六"[dt.getDay()]}）`; })():"";
    html+=`<section class="day-block"><div class="day-head">
      <h3>第 ${d} 天${dateLabel}</h3>
      <span>${dayItems.length} 個景點・每人約 ${nt(dayCost)}${dayItems.length?`・09:00 出發，約 ${fmtTime(mins)} 結束`:""}</span></div>
      ${dayItems.length?`<ol class="timeline">${rows}</ol>`:'<p class="hint">這天還沒有景點，從探索儀表板加入吧。</p>'}
      </section>`;
  }
  $("#itineraryDays").innerHTML=html;

  $$("#itineraryDays [data-remove]").forEach(b=>b.onclick=()=>{
    plan.items.splice(+b.dataset.remove,1); savePlanState(); renderPlan(); updatePlanBadge(); });
  const swap=(i,j)=>{ if(j<0||j>=plan.items.length) return;
    [plan.items[i],plan.items[j]]=[plan.items[j],plan.items[i]];
    savePlanState(); renderPlan(); };
  $$("#itineraryDays [data-up]").forEach(b=>b.onclick=()=>swap(+b.dataset.up,+b.dataset.up-1));
  $$("#itineraryDays [data-down]").forEach(b=>b.onclick=()=>swap(+b.dataset.down,+b.dataset.down+1));
  $$("#itineraryDays [data-move-day]").forEach(sel=>sel.onchange=()=>{
    plan.items[+sel.dataset.moveDay].day=+sel.value;
    savePlanState(); renderPlan(); });

  $("#savedPlans").innerHTML=savedPlans.length?savedPlans.map((p,i)=>`
    <li><span>${esc(p.title||"未命名行程")}（${p.items.length} 點・${p.days} 天）</span>
    <button type="button" class="btn btn-sm btn-ghost" data-load="${i}">載入</button>
    <button type="button" class="icon-btn danger" data-del="${i}" aria-label="刪除已儲存行程">✕</button></li>`).join("")
    :'<li><span>尚無儲存的行程</span></li>';
  $$("#savedPlans [data-load]").forEach(b=>b.onclick=()=>{
    plan=structuredClone(savedPlans[+b.dataset.load]);
    savePlanState(); renderPlan(); updatePlanBadge(); toast("已載入儲存的行程"); });
  $$("#savedPlans [data-del]").forEach(b=>b.onclick=()=>{
    savedPlans.splice(+b.dataset.del,1); Store.save(LS.saved,savedPlans); renderPlan(); });
}

/* 分享連結：行程編碼進 hash，開啟連結即在線上顯示 */
function encodePlan(p){
  const slim={t:p.title,d:p.days,dt:p.date,n:p.people,
    i:p.items.map(x=>[x.spotId,x.day])};
  return btoa(unescape(encodeURIComponent(JSON.stringify(slim))))
    .replace(/\+/g,"-").replace(/\//g,"_").replace(/=+$/,"");
}
function decodePlan(code){
  const b64=code.replace(/-/g,"+").replace(/_/g,"/");
  const slim=JSON.parse(decodeURIComponent(escape(atob(b64))));
  return {title:slim.t||"",days:Math.max(1,Math.min(7,slim.d||3)),date:slim.dt||"",
    people:slim.n||2,
    items:(slim.i||[]).filter(x=>spotById(x[0]))
      .map(x=>({spotId:x[0],day:Math.max(1,Math.min(7,x[1]||1))}))};
}

/* ================= 精選路線 ================= */
function renderRoutes(){
  $("#routeGrid").innerHTML=ROUTES.map(r=>{
    const cost=r.items.reduce((sum,[id])=>sum+(spotById(id)?.budget||0),0);
    return `<article class="route-card">
      <img src="${r.img}" alt="${esc(r.name)}代表景點照片" loading="lazy">
      <div class="route-body">
        <span class="tag amber">${esc(r.tag)}</span>
        <h3>${esc(r.name)}</h3>
        <p class="spot-desc">${esc(r.desc)}</p>
        <ol>${r.items.map(([id,d])=>`<li>第${d}天：${esc(spotById(id)?.name||id)}</li>`).join("")}</ol>
        <p class="hint">${r.days} 天・${r.items.length} 個景點・每人約 ${nt(cost)} 起</p>
        <button type="button" class="btn btn-primary" data-route="${r.id}">套用這條路線</button>
      </div></article>`; }).join("");
  $$("#routeGrid [data-route]").forEach(b=>b.onclick=()=>{
    const r=ROUTES.find(x=>x.id===b.dataset.route);
    plan={title:r.name,days:r.days,date:plan.date||"",people:plan.people||2,
      items:r.items.map(([spotId,day])=>({spotId,day}))};
    savePlanState(); renderPlan(); updatePlanBadge();
    logActivity(`訪客套用了精選路線「${r.name}」`);
    location.hash="#/plan"; toast(`已套用「${r.name}」，可在工作台調整`);
  });
}

/* ================= 後台：登入 / 登出（示範） ================= */
const DEMO_ADMIN={username:"admin",password:"taiwan2026"};
const getSession=()=>Store.load(LS.session,null);
const isLoggedIn=()=>!!getSession();
function login(username,password){
  if(username===DEMO_ADMIN.username&&password===DEMO_ADMIN.password){
    Store.save(LS.session,{username,role:"admin",at:Date.now()});
    logActivity("管理員 admin 登入後台"); return true;
  }
  return false;
}
function logout(){
  localStorage.removeItem(LS.session);
  logActivity("管理員登出後台");
  syncAuthUI(); location.hash="#/explore"; toast("已登出後台");
}
function syncAuthUI(){
  const s=getSession();
  $("#loginBtn").hidden=!!s; $("#logoutBtn").hidden=!s;
  const chip=$("#sessionChip");
  chip.hidden=!s; if(s) chip.textContent=`👤 ${s.username}（管理員）`;
}

/* ================= 後台儀表板 ================= */
const uFilters={search:"",region:"",interest:"",status:"",enabled:"",role:"",sort:"joinedDesc"};
const roleName={member:"會員",editor:"編輯",admin:"管理員"};

function filteredUsers(){
  let list=users.filter(u=>{
    if(uFilters.region&&u.region!==uFilters.region) return false;
    if(uFilters.interest&&u.interest!==uFilters.interest) return false;
    if(uFilters.status&&u.status!==uFilters.status) return false;
    if(uFilters.enabled!==""&&String(u.enabled?1:0)!==uFilters.enabled) return false;
    if(uFilters.role&&u.role!==uFilters.role) return false;
    if(uFilters.search&&!(u.name+u.email).toLowerCase().includes(uFilters.search.toLowerCase())) return false;
    return true;
  });
  const by={joinedDesc:(a,b)=>b.joined.localeCompare(a.joined),
    joinedAsc:(a,b)=>a.joined.localeCompare(b.joined),
    tripsDesc:(a,b)=>b.trips-a.trips,name:(a,b)=>a.name.localeCompare(b.name,"zh-Hant")};
  return list.sort(by[uFilters.sort]||by.joinedDesc);
}

function renderAdmin(){
  if(!isLoggedIn()) return;
  const totalTrips=users.reduce((s,u)=>s+u.trips,0);
  $("#adminKpis").innerHTML=[
    kpiCard("註冊用戶",users.length,`啟用 ${users.filter(u=>u.enabled).length}・停用 ${users.filter(u=>!u.enabled).length}`),
    kpiCard("用戶行程總數",totalTrips,`平均每人 ${(totalTrips/Math.max(1,users.length)).toFixed(1)} 份`),
    kpiCard("規劃中用戶",users.filter(u=>u.status==="規劃中").length,"正在排程的活躍用戶"),
    kpiCard("上架景點",`${activeSpots().length} / ${spots.length}`,`精選 ${spots.filter(s=>s.featured).length} 個`),
    kpiCard("本機已存行程",savedPlans.length,"此瀏覽器儲存的行程"),
  ].join("");

  const countBy=(key,vals)=>vals.map(v=>({label:v,value:users.filter(u=>u[key]===v).length}));
  $("#adminRegionBars").innerHTML=barRows(countBy("region",REGIONS),{selected:uFilters.region});
  $("#adminInterestBars").innerHTML=barRows(
    countBy("interest",CATEGORIES).map(r=>({...r,cls:"amber"})),{selected:uFilters.interest});
  $("#adminStatusBars").innerHTML=barRows(
    countBy("status",["規劃中","已完成","未開始"]).map(r=>({...r,cls:"coral"})),{selected:uFilters.status});
  const bind=(sel,key)=>$$(sel+" [data-bar]").forEach(b=>b.onclick=()=>{
    uFilters[key]=uFilters[key]===b.dataset.bar?"":b.dataset.bar;
    syncUserFilterUI(); renderAdmin(); });
  bind("#adminRegionBars","region"); bind("#adminInterestBars","interest"); bind("#adminStatusBars","status");

  const picks=Object.entries(SEED_SPOT_PICKS)
    .map(([id,v])=>({label:spotById(id)?.name||id,value:v}))
    .sort((a,b)=>b.value-a.value).slice(0,8);
  $("#adminSpotBars").innerHTML=barRows(picks,{clickable:false,unit:" 次"});

  const list=filteredUsers();
  $("#userCount").textContent=`顯示 ${list.length} / ${users.length} 位用戶（圖表與篩選器即時連動）`;
  $("#userTableWrap").innerHTML=`<table><thead><tr>
    <th>姓名</th><th>Email</th><th>地區</th><th>興趣</th><th>規劃狀態</th><th>行程數</th>
    <th>角色</th><th>加入日期</th><th>帳號</th><th>操作</th></tr></thead><tbody>
    ${list.map(u=>`<tr>
      <td><b>${esc(u.name)}</b></td><td>${esc(u.email)}</td><td>${u.region}</td>
      <td>${u.interest}</td><td>${u.status}</td><td>${u.trips}</td>
      <td>${roleName[u.role]||u.role}</td><td>${u.joined}</td>
      <td class="${u.enabled?"status-on":"status-off"}">${u.enabled?"啟用":"停用"}</td>
      <td>
        <button type="button" class="btn btn-sm btn-ghost" data-edit="${u.id}">編輯</button>
        <button type="button" class="btn btn-sm btn-ghost" data-toggle="${u.id}">${u.enabled?"停用":"啟用"}</button>
        <button type="button" class="btn btn-sm btn-danger-ghost" data-del="${u.id}">刪除</button>
      </td></tr>`).join("")||'<tr><td colspan="10">沒有符合條件的用戶</td></tr>'}
    </tbody></table>`;

  $$("#userTableWrap [data-edit]").forEach(b=>b.onclick=()=>openUserModal(b.dataset.edit));
  $$("#userTableWrap [data-toggle]").forEach(b=>b.onclick=()=>{
    const u=users.find(x=>x.id===b.dataset.toggle);
    u.enabled=!u.enabled; Store.save(LS.users,users);
    logActivity(`管理員${u.enabled?"啟用":"停用"}用戶 ${u.name}`);
    renderAdmin(); toast(`已${u.enabled?"啟用":"停用"} ${u.name}`); });
  $$("#userTableWrap [data-del]").forEach(b=>b.onclick=()=>{
    const u=users.find(x=>x.id===b.dataset.del);
    if(!confirm(`確定要刪除用戶「${u.name}」嗎？此為示範資料，刪除後可用「重置示範資料」還原。`)) return;
    users=users.filter(x=>x.id!==u.id); Store.save(LS.users,users);
    logActivity(`管理員刪除用戶 ${u.name}`); renderAdmin(); toast(`已刪除 ${u.name}`); });

  $("#adminSpotTableWrap").innerHTML=`<table><thead><tr>
    <th>景點</th><th>地區</th><th>預算</th><th>評分</th><th>熱門度</th><th>精選</th><th>上架</th>
    </tr></thead><tbody>
    ${spots.map(s=>`<tr><td><b>${esc(s.name)}</b></td><td>${s.region}</td>
      <td><input class="mini-input" type="number" min="0" step="50" value="${s.budget}"
        data-spot-field="budget" data-id="${s.id}" aria-label="${esc(s.name)}預算"></td>
      <td><input class="mini-input" type="number" min="0" max="5" step="0.1" value="${s.rating}"
        data-spot-field="rating" data-id="${s.id}" aria-label="${esc(s.name)}評分"></td>
      <td><input class="mini-input" type="number" min="0" max="100" step="1" value="${s.pop}"
        data-spot-field="pop" data-id="${s.id}" aria-label="${esc(s.name)}熱門度"></td>
      <td><button type="button" class="btn btn-sm ${s.featured?"btn-primary":"btn-ghost"}"
        data-spot-toggle="featured" data-id="${s.id}">${s.featured?"★ 精選":"設精選"}</button></td>
      <td><button type="button" class="btn btn-sm ${s.active?"btn-primary":"btn-danger-ghost"}"
        data-spot-toggle="active" data-id="${s.id}">${s.active?"上架中":"已下架"}</button></td>
      </tr>`).join("")}
    </tbody></table>`;
  $$("#adminSpotTableWrap [data-spot-toggle]").forEach(b=>b.onclick=()=>{
    const s=spotById(b.dataset.id), key=b.dataset.spotToggle;
    s[key]=!s[key]; Store.save(LS.spots,spots);
    logActivity(`管理員${s[key]?"開啟":"關閉"}「${s.name}」${key==="featured"?"精選":"上架"}狀態`);
    renderAdmin(); renderExplore(); renderRoutes(); });
  $$("#adminSpotTableWrap [data-spot-field]").forEach(inp=>inp.onchange=()=>{
    const s=spotById(inp.dataset.id), key=inp.dataset.spotField;
    const v=parseFloat(inp.value); if(Number.isNaN(v)) return;
    s[key]=key==="rating"?Math.max(0,Math.min(5,v)):Math.max(0,v);
    Store.save(LS.spots,spots); renderExplore(); toast(`已更新「${s.name}」`); });

  $("#activityList").innerHTML=activity.map(a=>
    `<li>${esc(a.text)}<time>${esc(a.time)}</time></li>`).join("");
}

function syncUserFilterUI(){
  $("#uSearch").value=uFilters.search; $("#uRegion").value=uFilters.region;
  $("#uInterest").value=uFilters.interest; $("#uStatus").value=uFilters.status;
  $("#uEnabled").value=uFilters.enabled; $("#uRole").value=uFilters.role;
  $("#uSort").value=uFilters.sort;
}

/* 用戶新增 / 編輯 */
function openUserModal(id){
  const u=id?users.find(x=>x.id===id):null;
  $("#userModalTitle").textContent=u?"編輯用戶":"新增用戶";
  $("#ufId").value=u?u.id:""; $("#ufName").value=u?u.name:"";
  $("#ufEmail").value=u?u.email:""; $("#ufRegion").value=u?u.region:"北部";
  $("#ufInterest").value=u?u.interest:"自然景觀";
  $("#ufStatus").value=u?u.status:"規劃中"; $("#ufRole").value=u?u.role:"member";
  $("#ufEnabled").checked=u?u.enabled:true;
  $("#userModal").hidden=false; $("#ufName").focus();
}
function closeUserModal(){ $("#userModal").hidden=true; }

/* ================= 路由 ================= */
function currentRoute(){
  const h=location.hash.replace(/^#\/?/,"");
  const [path,query]=h.split("?");
  return {path:path||"explore", params:new URLSearchParams(query||"")};
}
function showView(name){
  ["explore","routes","plan","login","admin"].forEach(v=>{
    $("#view-"+v).hidden=v!==name; });
  $$(".mainnav a").forEach(a=>a.classList.toggle("active",a.dataset.nav===name));
  window.scrollTo({top:0});
}
function route(){
  const {path,params}=currentRoute();
  if(path==="plan"&&params.get("i")){
    try{ plan=decodePlan(params.get("i")); savePlanState();
      toast("已載入分享的行程，可直接在此頁查看與調整"); }
    catch(e){ toast("分享連結格式有誤，無法載入行程"); }
    history.replaceState(null,"","#/plan");
  }
  if(path==="admin"){
    if(!isLoggedIn()){ showView("login");
      $("#loginError").hidden=false;
      $("#loginError").textContent="請先登入管理員帳號，才能進入後台。";
      return; }
    showView("admin"); renderAdmin(); return;
  }
  if(path==="login"){ if(isLoggedIn()){ location.hash="#/admin"; return; }
    showView("login"); return; }
  if(path==="plan"){ showView("plan"); renderPlan(); return; }
  if(path==="routes"){ showView("routes"); renderRoutes(); return; }
  showView("explore"); renderExplore();
}

/* ================= 初始化 ================= */
function fillSelect(sel,vals){ const el=$(sel);
  vals.forEach(v=>{ const o=document.createElement("option");
    o.value=v; o.textContent=v; el.appendChild(o); }); }

function init(){
  fillSelect("#fRegion",REGIONS); fillSelect("#fCategory",CATEGORIES);
  fillSelect("#uRegion",REGIONS); fillSelect("#uInterest",CATEGORIES);
  fillSelect("#ufRegion",REGIONS); fillSelect("#ufInterest",CATEGORIES);
  $("#quickAdd").innerHTML=activeSpots().map(s=>
    `<option value="${s.id}">${esc(s.name)}（${s.region}）</option>`).join("");

  const onFilter=()=>{ filters.search=$("#fSearch").value.trim();
    filters.region=$("#fRegion").value; filters.category=$("#fCategory").value;
    filters.season=$("#fSeason").value; filters.duration=$("#fDuration").value;
    filters.budget=+$("#fBudget").value; filters.pop=+$("#fPop").value;
    filters.sort=$("#fSort").value; syncFilterUI(); renderExplore(); };
  ["fSearch","fRegion","fCategory","fSeason","fDuration","fBudget","fPop","fSort"]
    .forEach(id=>$("#"+id).addEventListener("input",onFilter));
  $("#filterForm").addEventListener("submit",e=>e.preventDefault());
  $("#resetFilters").onclick=()=>{ Object.assign(filters,
    {search:"",region:"",category:"",season:"",duration:"",budget:3000,pop:0,sort:"pop"});
    syncFilterUI(); renderExplore(); };
  $("#showCards").onclick=()=>{ resultView="cards";
    $("#showCards").className="btn btn-sm btn-primary";
    $("#showTable").className="btn btn-sm btn-ghost"; renderExplore(); };
  $("#showTable").onclick=()=>{ resultView="table";
    $("#showTable").className="btn btn-sm btn-primary";
    $("#showCards").className="btn btn-sm btn-ghost"; renderExplore(); };

  /* 行程控制 */
  $("#planTitle").addEventListener("input",e=>{plan.title=e.target.value;savePlanState();});
  $("#planDays").addEventListener("change",e=>{ plan.days=+e.target.value;
    plan.items.forEach(i=>i.day=Math.min(i.day,plan.days));
    savePlanState(); renderPlan(); });
  $("#planDate").addEventListener("change",e=>{plan.date=e.target.value;savePlanState();renderPlan();});
  $("#planPeople").addEventListener("input",e=>{plan.people=Math.max(1,+e.target.value||1);savePlanState();renderPlan();});
  $("#quickAddBtn").onclick=()=>addToPlan($("#quickAdd").value);
  $("#clearPlanBtn").onclick=()=>{ if(!plan.items.length) return;
    if(!confirm("確定要清空目前行程嗎？")) return;
    plan.items=[]; savePlanState(); renderPlan(); updatePlanBadge(); };
  $("#savePlanBtn").onclick=()=>{
    if(!plan.items.length){ toast("行程是空的，先加入景點再儲存"); return; }
    savedPlans.unshift(structuredClone(plan));
    Store.save(LS.saved,savedPlans); renderPlan();
    logActivity(`訪客儲存了行程「${plan.title||"未命名行程"}」`);
    toast("行程已儲存到此瀏覽器"); };
  $("#shareBtn").onclick=async()=>{
    if(!plan.items.length){ toast("行程是空的，先加入景點再分享"); return; }
    const url=location.origin+location.pathname+"#/plan?i="+encodePlan(plan);
    $("#shareBox").hidden=false; $("#shareUrl").value=url;
    try{ await navigator.clipboard.writeText(url); toast("分享連結已複製，旅伴打開即可看到行程"); }
    catch(e){ $("#shareUrl").select(); toast("請手動複製分享連結"); }
  };
  $("#copyShareBtn").onclick=async()=>{
    try{ await navigator.clipboard.writeText($("#shareUrl").value); toast("已複製分享連結"); }
    catch(e){ $("#shareUrl").select(); } };
  $("#printBtn").onclick=()=>window.print();

  /* 登入 / 登出 */
  $("#loginBtn").onclick=()=>{ location.hash="#/login"; };
  $("#logoutBtn").onclick=logout;
  $("#adminLogoutBtn").onclick=logout;
  $("#loginForm").addEventListener("submit",e=>{ e.preventDefault();
    if(login($("#loginUser").value.trim(),$("#loginPass").value)){
      $("#loginError").hidden=true; syncAuthUI();
      toast("登入成功，歡迎回來"); location.hash="#/admin";
    }else{ $("#loginError").hidden=false;
      $("#loginError").textContent="帳號或密碼錯誤（示範帳號 admin / taiwan2026）。"; }
  });

  /* 後台用戶篩選與 CRUD */
  const onUserFilter=()=>{ uFilters.search=$("#uSearch").value.trim();
    uFilters.region=$("#uRegion").value; uFilters.interest=$("#uInterest").value;
    uFilters.status=$("#uStatus").value; uFilters.enabled=$("#uEnabled").value;
    uFilters.role=$("#uRole").value; uFilters.sort=$("#uSort").value; renderAdmin(); };
  ["uSearch","uRegion","uInterest","uStatus","uEnabled","uRole","uSort"]
    .forEach(id=>$("#"+id).addEventListener("input",onUserFilter));
  $("#userFilterForm").addEventListener("submit",e=>e.preventDefault());
  $("#addUserBtn").onclick=()=>openUserModal(null);
  $("#userCancelBtn").onclick=closeUserModal;
  $("#userModal").addEventListener("click",e=>{ if(e.target.id==="userModal") closeUserModal(); });
  $("#userForm").addEventListener("submit",e=>{ e.preventDefault();
    const id=$("#ufId").value;
    const data={name:$("#ufName").value.trim(),email:$("#ufEmail").value.trim(),
      region:$("#ufRegion").value,interest:$("#ufInterest").value,
      status:$("#ufStatus").value,role:$("#ufRole").value,
      enabled:$("#ufEnabled").checked};
    if(users.some(u=>u.email===data.email&&u.id!==id)){
      toast("這個 Email 已存在，請換一個"); return; }
    if(id){ Object.assign(users.find(u=>u.id===id),data);
      logActivity(`管理員編輯用戶 ${data.name}`); toast(`已更新 ${data.name}`);
    }else{ const today=new Date().toISOString().slice(0,10);
      users.unshift({id:"u"+Date.now(),trips:0,joined:today,...data});
      logActivity(`管理員新增用戶 ${data.name}`); toast(`已新增 ${data.name}`); }
    Store.save(LS.users,users); closeUserModal(); renderAdmin();
  });
  $("#resetDemoBtn").onclick=()=>{
    if(!confirm("重置用戶、景點與活動示範資料？（不影響你的行程）")) return;
    spots=structuredClone(DEFAULT_SPOTS); users=structuredClone(SEED_USERS);
    activity=structuredClone(SEED_ACTIVITY);
    Store.save(LS.spots,spots); Store.save(LS.users,users); Store.save(LS.activity,activity);
    renderAdmin(); renderExplore(); renderRoutes(); toast("示範資料已重置"); };

  syncFilterUI(); syncAuthUI(); updatePlanBadge();
  window.addEventListener("hashchange",route);
  route();
}
document.addEventListener("DOMContentLoaded",init);
