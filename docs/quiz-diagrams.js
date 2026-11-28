/* Exact two-dimensional teaching diagrams; artwork is not used to guess geometry. */
(function(root){
  'use strict';
  const text=(x,y,label,fill='#fffbea',size=16)=>`<text x="${x}" y="${y}" fill="${fill}" font-size="${size}" text-anchor="middle">${label}</text>`;
  const player=(x,y,label,color='#d3e88a')=>`<circle cx="${x}" cy="${y}" r="17" fill="${color}" stroke="#fffbea" stroke-width="2"/>${text(x,y+5,label,'#153c2d',14)}`;
  const ball=(x,y,r=17)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="#fffbea" stroke="#173c2c" stroke-width="2"/><path d="M${x} ${y-r*.5}l${r*.5} ${r*.36}-${r*.2} ${r*.6}h-${r*.6}l-${r*.2}-${r*.6}z" fill="#173c2c"/>`;
  const base='<rect x="0" y="0" width="480" height="280" rx="16" fill="#075438"/><path d="M120 0v280M240 0v280M360 0v280" stroke="#c5df9c" stroke-opacity=".07" stroke-width="60"/>';
  const area='<path d="M80 270V100H400V270M160 270V220H320V270" fill="none" stroke="#fffbea" stroke-width="4"/><path d="M200 274v-12h80v12" fill="none" stroke="#fffbea" stroke-width="4"/>';
  const drawings={
    touchline:{alt:'俯視邊線，足球的一部分仍與白色邊線重疊。',caption:'俯視示意：判斷足球和邊線的位置。',body:`<rect x="0" y="0" width="175" height="280" fill="#dce8c9"/><path d="M175 20v240" stroke="#fffbea" stroke-width="8"/>${ball(170,143,29)}${text(85,238,'線外','#173c2c')}${text(340,238,'球場內')}`},
    'penalty-line':{alt:'黃色犯規接觸標記位於禁區邊線上，球門在畫面下方。',caption:'黃色標記是犯規接觸點；球門在下方。',body:`${area}<circle cx="243" cy="100" r="13" fill="#f0d278" stroke="#fffbea" stroke-width="3"/>${text(240,54,'犯規接觸點在線上')}`},
    'keeper-outside':{alt:'守門員的手球接觸點在禁區線外側，球門在畫面下方。',caption:'手球接觸點在禁區外；球門在下方。',body:`${area}${player(240,54,'GK','#f0d278')}${ball(269,57,12)}${text(240,155,'自家禁區')}`},
    'penalty-arc':{alt:'黃色球員在禁區外、罰球弧內；虛線圓以罰球點為中心。',caption:'虛線表示以罰球點為中心的 9.15 公尺範圍。',body:`<path d="M80 270V130H400V270" fill="none" stroke="#fffbea" stroke-width="4"/><circle cx="240" cy="210" r="112" fill="none" stroke="#f0d278" stroke-dasharray="7 7" stroke-width="2"/><path d="M162 130a112 112 0 0 1 156 0" fill="none" stroke="#fffbea" stroke-width="4"/>${player(240,109,'你','#f0d278')}${ball(240,210,9)}${text(355,247,'罰球點')}`},
    wall:{alt:'三名防守球員排成人牆，進攻方球員距離人牆約零點五公尺。',caption:'圖中標示的是進攻球員與三人人牆之間的距離。',body:`${player(155,95,'守')}${player(215,95,'守')}${player(275,95,'守')}${player(215,160,'攻','#f0d278')}<path d="M320 110v32m-7-32h14m-14 32h14" stroke="#f0d278" stroke-width="3"/>${text(378,137,'0.5 公尺')}${ball(100,229,13)}`},
    offside:{alt:'傳球瞬間，向右進攻的 A 在對方半場，位置比球和倒數第二名對手更靠右；對方守門員最靠近右側球門。',caption:'傳球瞬間的俯視位置；箭頭為進攻方向。球員圓點表示本題的站位。',body:`<path d="M240 20v240M455 94v92h17V94z" fill="none" stroke="#fffbea" stroke-width="3"/><path d="M300 25v225" stroke="#f0d278" stroke-width="2" stroke-dasharray="6 6"/>${player(300,167,'守')}${player(432,135,'GK')}${player(350,85,'A','#f0d278')}${player(206,194,'傳','#f0d278')}${ball(218,174,10)}<path d="M230 160l96-57m-17 2 17-2-8 15M110 38h115m-13-8 13 8-13 8" fill="none" stroke="#fffbea" stroke-width="3"/>${text(300,249,'倒數第二名對手', '#fffbea',14)}`},
    'goal-line':{alt:'由球門上方看，足球位在兩門柱之間，一部分仍與球門線重疊。',caption:'由上方看球門線；進攻方向向上。',body:`<path d="M145 86V29H335V86" fill="none" stroke="#e2d4a1" stroke-width="4"/><path d="M25 86H455" stroke="#fffbea" stroke-width="8"/><circle cx="145" cy="86" r="6" fill="#fffbea"/><circle cx="335" cy="86" r="6" fill="#fffbea"/>${ball(240,86,28)}<path d="M240 234v-65m-9 12 9-12 9 12" fill="none" stroke="#f0d278" stroke-width="4"/>${text(240,266,'進攻方向')}`},
    midfield:{alt:'俯視球場，黃色區域位在後衛與前場之間，中央球員被標記。',caption:'位置分工示意：黃色區域連接後場與前場。',body:`<path d="M20 35H460V245H20zM240 35v210" fill="none" stroke="#fffbea" stroke-width="3"/><circle cx="240" cy="140" r="41" fill="none" stroke="#fffbea" stroke-width="2"/><rect x="190" y="40" width="100" height="200" fill="#f0d278" opacity=".15"/>${player(61,140,'GK')}${player(123,91,'守')}${player(123,193,'守')}${player(240,140,'？','#f0d278')}${player(382,100,'攻')}${player(382,189,'攻')}`}
  };
  root.FootballQuizDiagrams={render(name){
    const d=drawings[name];
    if(!d)return '';
    return `<figure class="quiz-diagram"><svg viewBox="0 0 480 280" role="img" aria-label="${d.alt}" xmlns="http://www.w3.org/2000/svg">${base}${d.body}</svg><figcaption>${d.caption}</figcaption></figure>`;
  },names:Object.keys(drawings)};
})(typeof window!=='undefined'?window:globalThis);
