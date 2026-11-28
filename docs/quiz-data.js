/* 50 scenarios grounded in existing site lessons, audited against deployment f2fe3e7b on 2026-11-28.
 * Evidence records quote the lesson before the answer is shown; external sources are supplementary.
 * Historical scene-setting is a teaching device, not a quotation or testimony. */
(function(root){
  'use strict';
  const bank = [
  {
    "id": "R01",
    "domain": "rules",
    "category": "整顆球出界",
    "difficulty": "easy",
    "q": "你沿邊線帶球，對手已舉手準備擲界外球。圖中足球仍有一部分壓在線上，裁判沒有鳴哨。你應該怎麼做？",
    "opts": [
      "繼續帶球，比賽仍在進行",
      "停下讓對手擲球，球心越過線就出界",
      "停下由自己擲球，壓線的球歸持球方"
    ],
    "ans": 0,
    "explain": "整顆球完全越過邊線才算出界，球心跨線或球的一部分仍壓線都不夠。圖中應繼續比賽，不能由球員自己決定擲界外球。",
    "hint": "判斷時要看足球的哪個範圍，而不是誰先舉手。",
    "site": {
      "page": "rules",
      "zone": "touchline"
    },
    "source": "https://www.theifab.com/laws/latest/the-ball-in-and-out-of-play/",
    "diagram": "touchline",
    "checked": "2026-11-28",
    "revision": "site-only-20261128d",
    "evidence": {
      "location": "足球規則／互動球場／邊線與底線",
      "quote": "球必須完全越過邊線或球門線，不論在地上或空中，才算出界。",
      "file": "docs/pitch-data.js"
    }
  },
  {
    "id": "R02",
    "domain": "rules",
    "category": "禁區內犯規的重開",
    "difficulty": "medium",
    "q": "你擔任裁判。後衛在自家禁區內絆倒對手，接觸點明確位於線內，裁判團確認這是應判直接自由球的犯規。下一步應怎麼重開？",
    "opts": [
      "由守方在球門區踢球門球",
      "在罰球點踢罰球點球",
      "在犯規處踢直接自由球"
    ],
    "ans": 1,
    "explain": "互動球場的禁區說明指出，守方在本方禁區內犯應判直接自由球的犯規，通常改判罰球點球。本題已確認犯規種類，接觸點也明確在禁區內，因此應判罰球點球。",
    "hint": "把已確認的犯規種類，和它發生的區域一起看。",
    "site": {
      "page": "rules",
      "zone": "penalty-area"
    },
    "source": "https://www.theifab.com/laws/latest/fouls-and-misconduct/",
    "diagram": "penalty-inside",
    "checked": "2026-11-28",
    "revision": "site-only-20261128d",
    "evidence": {
      "location": "足球規則／互動球場／禁區 (18碼區)",
      "quote": "守門員只能在自己球隊的禁區內依規則用手觸球。守方在本方禁區內犯應判直接自由球的犯規，通常改判罰球點球。",
      "file": "docs/pitch-data.js"
    }
  },
  {
    "id": "R03",
    "domain": "rules",
    "category": "守門員出擊的用手範圍",
    "difficulty": "easy",
    "q": "對手的直傳球來到圖中的禁區外，守門員已跑出自家禁區迎球。依網站介紹的用手範圍，他現在應怎麼處理？",
    "opts": [
      "只要還沒人碰到，就能在禁區外用手抱球",
      "只要最後退回禁區，就能先在外面用手接球",
      "先用腳處理，不能在禁區外直接用手抱球"
    ],
    "ans": 2,
    "explain": "守門員合法用手觸球的範圍限於自家禁區內。圖中的接球位置在禁區外，因此應用腳等合法方式處理，不能因為穿著守門員球衣就直接用手抱球。",
    "hint": "守門員的身分，和他當下所在的位置，要分開看。",
    "site": {
      "page": "rules",
      "zone": "penalty-area"
    },
    "source": "https://www.theifab.com/laws/latest/fouls-and-misconduct/",
    "diagram": "keeper-outside",
    "checked": "2026-11-28",
    "revision": "site-only-20261128d",
    "evidence": {
      "location": "足球規則／互動球場／禁區 (18碼區)",
      "quote": "守門員只能在自己球隊的禁區內依規則用手觸球。守方在本方禁區內犯應判直接自由球的犯規，通常改判罰球點球。",
      "file": "docs/pitch-data.js"
    }
  },
  {
    "id": "R04",
    "domain": "rules",
    "category": "十二碼前的罰球弧",
    "difficulty": "easy",
    "q": "隊友準備踢十二碼，你想等著補射。圖中你站在禁區外、罰球弧內，且在罰球點後方。球踢出前，你還需要怎麼移動？",
    "opts": [
      "退到距罰球點至少 9.15 公尺的位置",
      "留在原位，只要站在禁區外就可以",
      "走到禁區線旁，與球門線平行站好就可以"
    ],
    "ans": 0,
    "explain": "其他球員必須同時符合禁區外、罰球點後方、距罰球點至少 9.15 公尺等條件。罰球弧正是標示距離；圖中的球員雖在禁區外，仍離罰球點太近。",
    "hint": "罰球弧量的是離哪一個點的距離？",
    "site": {
      "page": "rules",
      "zone": "penalty-arc"
    },
    "source": "https://www.theifab.com/laws/latest/the-penalty-kick/",
    "diagram": "penalty-arc",
    "checked": "2026-11-28",
    "revision": "site-only-20261128d",
    "evidence": {
      "location": "足球規則／互動球場／罰球弧",
      "quote": "罰球弧標示距離罰球點 9.15 公尺的範圍。除主罰者與守門員外，球員須在禁區外、罰球點後方，且離罰球點至少 9.15 公尺。",
      "file": "docs/pitch-data.js"
    }
  },
  {
    "id": "R05",
    "domain": "rules",
    "category": "角球與角旗",
    "difficulty": "easy",
    "q": "輪到你開角球，角旗剛好擋住慣用的助跑路線。球已在角球區內放定，你可以怎麼處理？",
    "opts": [
      "把角旗向外移，讓它留在場邊",
      "保留角旗，調整助跑路線",
      "把角旗拔掉，踢出後再插回"
    ],
    "ans": 1,
    "explain": "角球不能為了助跑而移動角旗桿。球須在角球區內放定，球員要調整自己的助跑路線；先拔再插回也一樣不符合規則。",
    "hint": "球的位置與場地標記，都有各自的規定。",
    "site": {
      "page": "rules",
      "zone": "corner"
    },
    "source": "https://www.theifab.com/laws/latest/the-corner-kick/",
    "diagram": null,
    "checked": "2026-11-28",
    "revision": "site-only-20261128d",
    "evidence": {
      "location": "足球規則／互動球場／角球區",
      "quote": "進攻方開角球的區域，球放在角球區內並保持靜止，角旗桿不能移動。",
      "file": "docs/pitch-data.js"
    }
  },
  {
    "id": "R06",
    "domain": "rules",
    "category": "禁區內接球門球",
    "difficulty": "medium",
    "q": "你是後衛，守門員開球門球短傳給你。球已踢出且明顯移動，你和球都還在禁區內，對手原本在禁區外。你現在能接球嗎？",
    "opts": [
      "不能，球必須先離開禁區",
      "不能，第一個接球者必須站在禁區外",
      "能，球已進入比賽"
    ],
    "ans": 2,
    "explain": "球門球在踢出且明顯移動時就進入比賽，同隊球員可以在禁區內接球。須在重開前待在禁區外的是對手，不是接球的後衛。",
    "hint": "分清楚「球何時進入比賽」和「對手何時可以進禁區」。",
    "site": {
      "page": "rules",
      "note": "球門球"
    },
    "source": "https://www.theifab.com/laws/latest/the-goal-kick/",
    "diagram": null,
    "checked": "2026-11-28",
    "revision": "site-only-20261128d",
    "evidence": {
      "location": "足球規則／先記住這幾個判斷／球門球",
      "quote": "球放在球門區內任一位置；踢出且明顯移動即進入比賽。對手須在禁區外，直到球進入比賽。",
      "file": "docs/app.js"
    }
  },
  {
    "id": "R07",
    "domain": "rules",
    "category": "界外球的完整動作",
    "difficulty": "medium",
    "q": "輪到你擲界外球。你想趕快傳給前方隊友，但又要符合網站介紹的動作要求，應採用哪個方式？",
    "opts": [
      "雙手持球，從頭後方經頭頂擲出，雙腳各有一部分接觸邊線上或線外地面",
      "雙手從頭頂擲出，但整隻後腳在出手時離地",
      "雙腳留在邊線外地面，再用單手從肩旁把球拋出"
    ],
    "ans": 0,
    "explain": "規則筆記要求雙手持球，由頭後方經頭頂擲出；出手時雙腳的一部分須在邊線上或線外地面。動作要同時符合手部、出球路徑與雙腳位置的要求。",
    "hint": "不要只檢查手勢，也看看兩隻腳。",
    "site": {
      "page": "rules",
      "note": "界外球"
    },
    "source": "https://www.theifab.com/laws/latest/the-throw-in/",
    "diagram": null,
    "checked": "2026-11-28",
    "revision": "site-only-20261128d",
    "evidence": {
      "location": "足球規則／先記住這幾個判斷／界外球",
      "quote": "雙手持球，由頭後方經頭頂擲出；擲球時雙腳的一部分須在邊線上或線外地面。對手須離擲球點至少 2 公尺。",
      "file": "docs/app.js"
    }
  },
  {
    "id": "R08",
    "domain": "rules",
    "category": "進球後重新開球",
    "difficulty": "easy",
    "q": "你負責拍攝校園足球賽。剛拍完一隊進球慶祝，想立刻把鏡頭對準接下來重新開球的位置，應轉向哪裡？",
    "opts": [
      "守門員站立的球門區",
      "球場中央的中圈",
      "剛才進球那一側的角球區"
    ],
    "ans": 1,
    "explain": "互動球場的中圈說明指出，每半場開始或進球後，都從中圈重新開球。角球區與球門區各有其他重開用途，這次應把鏡頭轉回場中央。",
    "hint": "回想互動球場裡，哪個區域同時出現在每半場開始與進球之後。",
    "site": {
      "page": "rules",
      "zone": "center-circle"
    },
    "source": "https://www.theifab.com/laws/latest/the-start-and-restart-of-play/",
    "diagram": null,
    "checked": "2026-11-28",
    "revision": "site-only-20261128d",
    "evidence": {
      "location": "足球規則／互動球場／中圈",
      "quote": "開球時，對方球員須距離球至少 9.15 公尺。每半場開始或進球後重新開球都從中圈進行。",
      "file": "docs/pitch-data.js"
    }
  },
  {
    "id": "R09",
    "domain": "rules",
    "category": "直接自由球得分",
    "difficulty": "easy",
    "q": "球隊獲判直接自由球，你繞過人牆直接射進對方球門，球沒碰其他人，也沒有別的犯規。這球怎麼判？",
    "opts": [
      "對方球門球",
      "原地重踢自由球",
      "進球有效"
    ],
    "ans": 2,
    "explain": "直接自由球可以直接射入對方球門得分，不必再碰一名球員。須先碰其他球員的得分條件，屬於間接自由球。",
    "hint": "先確認題目說的是哪一種自由球。",
    "site": {
      "page": "rules",
      "note": "自由球"
    },
    "source": "https://www.theifab.com/laws/latest/free-kicks/",
    "diagram": null,
    "checked": "2026-11-28",
    "revision": "site-only-20261128d",
    "evidence": {
      "location": "足球規則／先記住這幾個判斷／自由球",
      "quote": "直接自由球可直接射入對方球門得分；間接自由球須先碰到另一名球員。",
      "file": "docs/app.js"
    }
  },
  {
    "id": "R10",
    "domain": "rules",
    "category": "間接自由球的配合",
    "difficulty": "medium",
    "q": "球隊獲得間接自由球，你想設計一次符合得分條件的配合。下列哪個安排符合網站的自由球筆記？",
    "opts": [
      "先把球傳給另一名隊友，再由他射門",
      "由主罰者自己直接把球射進門，中間不碰任何人",
      "主罰者先碰一下球，再由自己射門，不讓其他人觸球"
    ],
    "ans": 0,
    "explain": "網站說明，間接自由球須先碰到另一名球員才能得分。傳給另一名隊友再射門，符合這項條件；主罰者自己再碰一次，並不等於另一名球員已觸球。",
    "hint": "關鍵不是總共碰了幾下，而是有沒有另一名球員碰球。",
    "site": {
      "page": "rules",
      "note": "自由球"
    },
    "source": "https://www.theifab.com/laws/latest/free-kicks/",
    "diagram": null,
    "checked": "2026-11-28",
    "revision": "site-only-20261128d",
    "evidence": {
      "location": "足球規則／先記住這幾個判斷／自由球",
      "quote": "直接自由球可直接射入對方球門得分；間接自由球須先碰到另一名球員。",
      "file": "docs/app.js"
    }
  },
  {
    "id": "R11",
    "domain": "rules",
    "category": "防守界外球的距離",
    "difficulty": "medium",
    "q": "對手準備擲界外球，你想貼近擲球點干擾傳球。圖中你距離擲球點只有一公尺。依網站筆記，球擲出前你至少要退到多遠？",
    "opts": [
      "距離擲球點至少九點一五公尺",
      "距離擲球點至少兩公尺",
      "距離擲球點至少一公尺就夠"
    ],
    "ans": 1,
    "explain": "網站的界外球筆記規定，對手須離擲球點至少兩公尺。圖中只有一公尺，仍需退開；不要把中圈開球的九點一五公尺套用到這裡。",
    "hint": "這次是擲界外球，不是中圈開球。",
    "site": {
      "page": "rules",
      "note": "界外球"
    },
    "source": "https://www.theifab.com/laws/latest/the-throw-in/",
    "diagram": "throw-in-distance",
    "checked": "2026-11-28",
    "revision": "site-only-20261128d",
    "evidence": {
      "location": "足球規則／先記住這幾個判斷／界外球",
      "quote": "雙手持球，由頭後方經頭頂擲出；擲球時雙腳的一部分須在邊線上或線外地面。對手須離擲球點至少 2 公尺。",
      "file": "docs/app.js"
    }
  },
  {
    "id": "R12",
    "domain": "rules",
    "category": "越位回放要看哪一刻",
    "difficulty": "hard",
    "q": "轉播只播出A接球時已跑到對方防線後方的畫面，現場立刻有人喊越位。你要協助製作完整判讀回放，還應補上哪組資訊？",
    "opts": [
      "A接球瞬間的位置，以及這次射門最後有沒有進球",
      "進球後所有人的位置，以及下一次由哪一隊開球",
      "隊友傳球瞬間的位置，以及A之後是否參與這次比賽"
    ],
    "ans": 2,
    "explain": "網站的越位筆記給了兩個判斷步驟：先看隊友傳球瞬間的位置，再判斷球員是否參與比賽。只看接球時跑到哪裡，或最後有沒有進球，都不足以取代這兩個步驟。",
    "hint": "把決定站位的時間點，和後續有沒有參與分開檢查。",
    "site": {
      "page": "rules",
      "note": "越位"
    },
    "source": "https://www.theifab.com/laws/latest/offside/",
    "diagram": null,
    "checked": "2026-11-28",
    "revision": "site-only-20261128d",
    "evidence": {
      "location": "足球規則／先記住這幾個判斷／越位",
      "quote": "先看隊友傳球瞬間的位置，再判斷是否參與比賽。站在越位位置本身不是犯規。",
      "file": "docs/app.js"
    }
  },
  {
    "id": "R13",
    "domain": "rules",
    "category": "越位位置不等於犯規",
    "difficulty": "medium",
    "q": "裁判已確認A站在越位位置，但這次球傳往另一側，A沒有接球，也沒有參與或干擾這次進攻。隊長要求只憑A的位置就吹哨，合理嗎？",
    "opts": [
      "不合理，站在越位位置本身不是犯規，還要判斷是否參與",
      "合理，只要有人站在越位位置，比賽就必須停止",
      "要等這一波有沒有進球，再決定同一站位是否犯規"
    ],
    "ans": 0,
    "explain": "網站明確提醒，站在越位位置本身不是犯規，還要判斷是否參與比賽。本題已交代A沒有參與或干擾，不能單靠他的位置就要求判犯規。",
    "hint": "網站為什麼把「位置」和「參與比賽」寫成兩個步驟？",
    "site": {
      "page": "rules",
      "note": "越位"
    },
    "source": "https://www.theifab.com/laws/latest/offside/",
    "diagram": "offside-inactive",
    "checked": "2026-11-28",
    "revision": "site-only-20261128d",
    "evidence": {
      "location": "足球規則／先記住這幾個判斷／越位",
      "quote": "先看隊友傳球瞬間的位置，再判斷是否參與比賽。站在越位位置本身不是犯規。",
      "file": "docs/app.js"
    }
  },
  {
    "id": "R14",
    "domain": "rules",
    "category": "這場比賽一定有VAR嗎",
    "difficulty": "easy",
    "q": "校園賽出現爭議，朋友說每一場足球比賽都一定能要求VAR重播。依互動球場的裁判介紹，你應怎麼回應？",
    "opts": [
      "只要任一隊長提出要求，當場就會自動啟用VAR",
      "先確認這項賽事有沒有採用VAR，不能假設每場都有",
      "每場裁判團都已配備VAR，可以直接要求回放"
    ],
    "ans": 1,
    "explain": "互動球場寫明，VAR只在採用該系統的賽事中使用。不能把職業轉播裡看到的設備，當成每一場校園賽都具備的標準。",
    "hint": "回想裁判介紹中，VAR使用前面有哪個限制。",
    "site": {
      "page": "rules",
      "zone": "referee"
    },
    "source": "https://www.theifab.com/laws/latest/the-referee/",
    "diagram": null,
    "checked": "2026-11-28",
    "revision": "site-only-20261128d",
    "evidence": {
      "location": "足球規則／互動球場／裁判 (Referee)",
      "quote": "主裁判負責執行規則，助理裁判與其他執法人員協助。VAR 只在採用該系統的賽事中使用。",
      "file": "docs/pitch-data.js"
    }
  },
  {
    "id": "R15",
    "domain": "rules",
    "category": "球門球的放球位置",
    "difficulty": "easy",
    "q": "你準備開球門球，原本常放球的位置有一小塊積水。隊友說只能從正中央踢，網站的球門區說明支持哪種處理？",
    "opts": [
      "一定要放在球門區中央，其他位置都不能踢",
      "移到禁區弧上，避開整個球門區",
      "改放在球門區內另一個合適的位置"
    ],
    "ans": 2,
    "explain": "網站說明，球門球可以從球門區內任一位置踢出，並非只能放在中央。可以在球門區內另選位置，但不能因此改到罰球弧上。",
    "hint": "分清楚「球門區內任一位置」和「全場任一位置」。",
    "site": {
      "page": "rules",
      "zone": "goal-area"
    },
    "source": "https://www.theifab.com/laws/latest/the-goal-kick/",
    "diagram": null,
    "checked": "2026-11-28",
    "revision": "site-only-20261128d",
    "evidence": {
      "location": "足球規則／互動球場／球門區 (6碼區)",
      "quote": "球門球可以從球門區內任一位置踢出。球門區不是禁止對手進入的區域，也沒有額外的守門員保護規則。",
      "file": "docs/pitch-data.js"
    }
  },
  {
    "id": "R16",
    "domain": "rules",
    "category": "小禁區是不是禁止進入",
    "difficulty": "easy",
    "q": "角球準備開出，你跑進對手球門前的小禁區接應。後衛說「這裡只有守門員能進」，網站的球門區介紹會怎麼說？",
    "opts": [
      "球門區不是禁止對手進入的區域，不能只因進入就認定違規",
      "對手只要跨進球門區，就一定違規",
      "只有等守門員先離開，其他球員才能進入"
    ],
    "ans": 0,
    "explain": "網站明確指出，球門區不是禁止對手進入的區域，也沒有額外的守門員保護規則。小禁區的範圍本身，並不代表其他球員一踏進去就違規。",
    "hint": "「球門區」是區域名稱，不等於只准某個位置進入。",
    "site": {
      "page": "rules",
      "zone": "goal-area"
    },
    "source": "https://www.theifab.com/laws/latest/the-field-of-play/",
    "diagram": null,
    "checked": "2026-11-28",
    "revision": "site-only-20261128d",
    "evidence": {
      "location": "足球規則／互動球場／球門區 (6碼區)",
      "quote": "球門球可以從球門區內任一位置踢出。球門區不是禁止對手進入的區域，也沒有額外的守門員保護規則。",
      "file": "docs/pitch-data.js"
    }
  },
  {
    "id": "R17",
    "domain": "rules",
    "category": "邊後衛的攻守分工",
    "difficulty": "easy",
    "q": "教練要找一名球員：平時阻擋對手邊路進攻，拿回球權後也能沿邊線插上助攻。哪個位置最符合這項主要分工？",
    "opts": [
      "守門員",
      "邊後衛",
      "中鋒"
    ],
    "ans": 1,
    "explain": "後衛以阻止對手接近球門為主要任務，現代邊後衛也常沿邊路插上助攻。中鋒主要在前場創造得分，守門員則負責球門前的最後一道防線。",
    "hint": "看看這名球員平常守的是哪一條路線，而不只看他能否參與進攻。",
    "site": {
      "page": "rules",
      "position": "defender"
    },
    "source": null,
    "diagram": null,
    "checked": "2026-11-28",
    "revision": "site-only-20261128d",
    "evidence": {
      "location": "足球規則／球員位置／後衛 (Defender)",
      "quote": "後衛是球隊防線的基石，主要任務是阻止對手靠近自家禁區與射門。他們需要強悍的身體對抗能力、出色的制空權（頭槌），以及冷靜的防守判斷。現代的邊後衛更被要求具備強大的插上助攻能力，能在邊路頻繁上下往返。",
      "file": "docs/data.js"
    }
  },
  {
    "id": "R18",
    "domain": "rules",
    "category": "高球來了找誰爭頂",
    "difficulty": "easy",
    "q": "對手不斷把高球傳向你方禁區，教練想在後防安排一名能爭頂、判斷落點，也能阻止對手靠近球門的球員。最符合網站哪個位置的介紹？",
    "opts": [
      "前鋒",
      "中場",
      "後衛"
    ],
    "ans": 2,
    "explain": "後衛介紹列出阻止對手靠近禁區與射門的任務，也強調制空權、頭槌與冷靜的防守判斷。這些特點正對應這次處理高球的後防需求；其他位置也會爭頂，但本題問的是這項主要分工。",
    "hint": "不要只看頭槌，也看這次要保護的是哪一端球門。",
    "site": {
      "page": "rules",
      "position": "defender"
    },
    "source": null,
    "diagram": null,
    "checked": "2026-11-28",
    "revision": "site-only-20261128d",
    "evidence": {
      "location": "足球規則／球員位置／後衛 (Defender)",
      "quote": "後衛是球隊防線的基石，主要任務是阻止對手靠近自家禁區與射門。他們需要強悍的身體對抗能力、出色的制空權（頭槌），以及冷靜的防守判斷。現代的邊後衛更被要求具備強大的插上助攻能力，能在邊路頻繁上下往返。",
      "file": "docs/data.js"
    }
  },
  {
    "id": "R19",
    "domain": "rules",
    "category": "場上執行規則的分工",
    "difficulty": "easy",
    "q": "比賽出現爭議，場邊有人說應把場上執行規則的工作全部交給助理裁判。依網站的裁判介紹，主要負責執行規則的是誰？",
    "opts": [
      "主裁判，其他執法人員協助",
      "助理裁判，主裁判只負責計時",
      "VAR裁判，主裁判只負責轉達"
    ],
    "ans": 0,
    "explain": "互動球場介紹的分工是：主裁判負責執行規則，助理裁判與其他執法人員協助。協助執法和承擔主要職責是不同分工，不能直接互換。",
    "hint": "回想介紹中「負責」與「協助」各指向誰。",
    "site": {
      "page": "rules",
      "zone": "referee"
    },
    "source": "https://www.theifab.com/laws/latest/the-referee/",
    "diagram": null,
    "checked": "2026-11-28",
    "revision": "site-only-20261128d",
    "evidence": {
      "location": "足球規則／互動球場／裁判 (Referee)",
      "quote": "主裁判負責執行規則，助理裁判與其他執法人員協助。VAR 只在採用該系統的賽事中使用。",
      "file": "docs/pitch-data.js"
    }
  },
  {
    "id": "R20",
    "domain": "rules",
    "category": "射門被擋出底線",
    "difficulty": "easy",
    "q": "你方射門碰到防守球員的腳，圖中足球已完全越過守方球門線，而且從門柱外側飛出，沒有進球。下一次應由哪一方在哪裡重開？",
    "opts": [
      "進攻方在邊線擲界外球",
      "進攻方在最近的角球區開角球",
      "防守方在球門區開球門球"
    ],
    "ans": 1,
    "explain": "網站角球筆記列出條件：守方最後碰球，球完全越過本方球門線，而且沒有進球。本題三項條件都符合，因此由進攻方在最近的角球區開角球。",
    "hint": "依序確認最後碰球者、越過哪條線，以及是否進球。",
    "site": {
      "page": "rules",
      "note": "角球"
    },
    "source": "https://www.theifab.com/laws/latest/the-corner-kick/",
    "diagram": "corner-restart",
    "checked": "2026-11-28",
    "revision": "site-only-20261128d",
    "evidence": {
      "location": "足球規則／先記住這幾個判斷／角球",
      "quote": "守方最後碰球，球完全越過本方球門線且未進球時，判角球。球放在最近的角球區內，踢出且明顯移動即進入比賽。",
      "file": "docs/app.js"
    }
  },
  {
    "id": "R21",
    "domain": "rules",
    "category": "十二碼要把球放哪裡",
    "difficulty": "medium",
    "q": "你幫標準足球場的十二碼練習放球。隊友把中圈開球的九點一五公尺拿來套用，但網站的罰球點球筆記說，罰球點距離球門應是多少？",
    "opts": [
      "九點一五公尺",
      "兩公尺",
      "十一公尺"
    ],
    "ans": 2,
    "explain": "網站罰球點球筆記寫明，從距球門十一公尺的罰球點踢出。九點一五公尺出現在其他球員的距離限制；兩公尺則是界外球時對手須保持的距離，不能混用。",
    "hint": "主罰球的放置位置，和其他球員必須退開的距離，是兩件事。",
    "site": {
      "page": "rules",
      "note": "罰球點球"
    },
    "source": "https://www.theifab.com/laws/latest/the-penalty-kick/",
    "diagram": null,
    "checked": "2026-11-28",
    "revision": "site-only-20261128d",
    "evidence": {
      "location": "足球規則／先記住這幾個判斷／罰球點球",
      "quote": "從距球門 11 公尺的罰球點踢出。其他球員須在禁區外、罰球點後方，並離球至少 9.15 公尺。",
      "file": "docs/app.js"
    }
  },
  {
    "id": "R22",
    "domain": "rules",
    "category": "中圈開球的距離",
    "difficulty": "easy",
    "q": "對手準備中圈開球，你已站在自己半場，但離球只有三公尺，打算立刻衝搶。球踢出前，你該退到多遠？",
    "opts": [
      "至少 9.15 公尺",
      "至少 2 公尺",
      "至少 1 公尺"
    ],
    "ans": 0,
    "explain": "互動球場說明，開球時對方球員須距離球至少9.15公尺。兩公尺是界外球筆記中的對手距離；不能把不同重開方式的距離規定混用。",
    "hint": "中圈半徑提供了這個距離的場地標記。",
    "site": {
      "page": "rules",
      "zone": "center-circle"
    },
    "source": "https://www.theifab.com/laws/latest/the-start-and-restart-of-play/",
    "diagram": null,
    "checked": "2026-11-28",
    "revision": "site-only-20261128d",
    "evidence": {
      "location": "足球規則／互動球場／中圈",
      "quote": "開球時，對方球員須距離球至少 9.15 公尺。每半場開始或進球後重新開球都從中圈進行。",
      "file": "docs/pitch-data.js"
    }
  },
  {
    "id": "R23",
    "domain": "rules",
    "category": "中場訓練怎麼安排",
    "difficulty": "hard",
    "q": "教練發現中場兩個問題：丟球後常攔不住對手，搶回球又接不上前鋒。依網站的中場介紹，哪組訓練最能同時回應這兩項任務？",
    "opts": [
      "禁區終結與射門，搭配持球突破後直接起腳",
      "攔截與持續跑動，搭配長短傳串連攻守",
      "門前撲救與手部接球，搭配指揮球門前的防線"
    ],
    "ans": 1,
    "explain": "網站把中場定位為連結防線與鋒線的角色，既要攔截進攻，也要策動攻勢，並需要長短傳能力與充沛體能。攔截、跑動與傳球的組合，最能同時改善題目中的攻守銜接問題。",
    "hint": "選一組同時照顧「搶回球之前」和「搶回球之後」的訓練。",
    "site": {
      "page": "rules",
      "position": "midfielder"
    },
    "source": null,
    "diagram": null,
    "checked": "2026-11-28",
    "revision": "site-only-20261128d",
    "evidence": {
      "location": "足球規則／球員位置／中場 (Midfielder)",
      "quote": "中場是球隊的「大腦與引擎」，負責連結防線與鋒線。他們不僅要攔截對手的進攻，還要策動己方的攻勢。優秀的中場球員具備寬廣的視野、精準的長短傳能力，以及充沛的體能，整場比賽的跑動距離通常是全隊最高。",
      "file": "docs/data.js"
    }
  },
  {
    "id": "R24",
    "domain": "rules",
    "category": "中場串連攻守",
    "difficulty": "easy",
    "q": "圖中黃色區域的球員常回來接後衛的球，再轉送前場；失去球權時也會攔截。教練主要是在安排哪個位置的工作？",
    "opts": [
      "中鋒",
      "邊後衛",
      "中場"
    ],
    "ans": 2,
    "explain": "中場負責串連防線與前場，同時參與傳球組織、攔截與防守。位置會隨戰術流動，本題描述的是中場的核心分工，而非整場只能待在黃色範圍。",
    "hint": "哪個位置的主要任務，是把球隊的前後兩端接起來？",
    "site": {
      "page": "rules",
      "position": "midfielder"
    },
    "source": null,
    "diagram": "midfield",
    "checked": "2026-11-28",
    "revision": "site-only-20261128d",
    "evidence": {
      "location": "足球規則／球員位置／中場 (Midfielder)",
      "quote": "中場是球隊的「大腦與引擎」，負責連結防線與鋒線。他們不僅要攔截對手的進攻，還要策動己方的攻勢。優秀的中場球員具備寬廣的視野、精準的長短傳能力，以及充沛的體能，整場比賽的跑動距離通常是全隊最高。",
      "file": "docs/data.js"
    }
  },
  {
    "id": "R25",
    "domain": "rules",
    "category": "前鋒的第一線壓迫",
    "difficulty": "easy",
    "q": "你是前鋒，對方中衛剛接到球，還來不及轉身。教練要求你參與第一線壓迫，哪個動作最符合這個任務？",
    "opts": [
      "靠近持球中衛，限制他轉身與向前傳球的選擇",
      "退到本方禁區前，和中衛一起等待傳中",
      "停在對方禁區內，等隊友搶回球再傳過來"
    ],
    "ans": 0,
    "explain": "前鋒除了射門，也常是第一線防守壓迫的起點，透過接近持球者與限制傳球方向干擾後場組織。退守禁區或等待下一波進攻，是其他安排，並非題目指定的第一線壓迫。",
    "hint": "看清楚教練要的是前場施壓、低位退守，還是等待反擊。",
    "site": {
      "page": "rules",
      "position": "forward"
    },
    "source": null,
    "diagram": null,
    "checked": "2026-11-28",
    "revision": "site-only-20261128d",
    "evidence": {
      "location": "足球規則／球員位置／前鋒 (Forward / Striker)",
      "quote": "前鋒是球隊中最靠近對方球門的位置，核心任務就是「進球」與創造射門機會。他們需要極高的爆發速度、突破能力與精準的射門直覺。在現代足球戰術中，前鋒也必須參與第一線的防守壓迫，阻礙對手從後場組織進攻。",
      "file": "docs/data.js"
    }
  },
  {
    "id": "H01",
    "domain": "history",
    "category": "萬榮華與校園足球",
    "difficulty": "easy",
    "q": "時光機停在 1914 年的臺南長老教中學。你想找推廣英式足球的校長借球，該去找誰？",
    "opts": [
      "萬榮華",
      "河瀨半四郎",
      "李惠堂"
    ],
    "ans": 0,
    "explain": "1914 年出任臺南長老教中學校長、在校園推廣英式足球的是萬榮華。河瀨半四郎與北臺灣的臺北二中有關；李惠堂則出現在戰後代表隊的組隊與教練工作。",
    "hint": "這位校長是英國宣教士，並與今日長榮中學的發展有關。",
    "site": {
      "page": "history",
      "era": "era1",
      "year": "1914年"
    },
    "source": "https://www.cjshs.tn.edu.tw/p/412-1000-99.php?Lang=zh-tw",
    "diagram": null,
    "checked": "2026-11-28",
    "revision": "site-only-20261128d",
    "evidence": {
      "location": "臺灣足球史／1910 - 1920年代：足球文明的傳入與萌芽／1914年",
      "quote": "英國宣教士萬榮華（Edward Band）出任臺南長老教中學校長，並在校園裡推廣英式足球。足球隨著他的推動進入這所學校，成為臺灣南部早期足球發展的一部分。 臺南長老教中學就是今天的長榮中學。後來的赴日足球交流與全島冠軍，都和這所學校有關；雖然不同時期使用的校名有所改變，仍可連著閱讀它的足球發展。",
      "file": "docs/data.js"
    }
  },
  {
    "id": "H02",
    "domain": "history",
    "category": "臺北二中的今日校名",
    "difficulty": "easy",
    "q": "足球尋根旅行下一站，是 1924 年把足球列為「校技」的臺北二中。用今天的校名查導航，應搜尋哪所學校？",
    "opts": [
      "建國中學",
      "成功高中",
      "長榮中學"
    ],
    "ans": 1,
    "explain": "臺北二中就是今天的成功高中，當年由河瀨半四郎推廣足球。長榮中學是臺南長老教中學的後續校名，不能把南北兩所學校的發展接錯。",
    "hint": "這一站在臺北；臺南推廣英式足球的學校是另一所。",
    "site": {
      "page": "history",
      "era": "era1",
      "year": "1924年"
    },
    "source": "https://www.cite.com.tw/book?id=94038",
    "diagram": null,
    "checked": "2026-11-28",
    "revision": "site-only-20261128d",
    "evidence": {
      "location": "臺灣足球史／1910 - 1920年代：足球文明的傳入與萌芽／1924年",
      "quote": "臺北二中校長河瀨半四郎開始在校內推廣足球，將足球作為學校的「校技」，也就是學校著重推動、具有校內特色的運動項目。這項運動因此與學校的發展連在一起。 臺北二中就是今天的成功高中。從北臺灣校園的足球活動，到長老教中學推廣英式足球，再到臺北二中將足球列為校技，可以讀到幾所學校各自推動足球的過程。",
      "file": "docs/data.js"
    }
  },
  {
    "id": "H03",
    "domain": "history",
    "category": "巴克禮盃",
    "difficulty": "easy",
    "q": "你跟著臺南校隊穿越到 1929 年，準備參加南部蹴球聯盟新辦的首屆盃賽。球場門口應掛著哪個賽名？",
    "opts": [
      "默迪卡盃",
      "全島蹴球大會",
      "巴克禮盃"
    ],
    "ans": 2,
    "explain": "1929 年南部蹴球聯盟成立，並舉辦首屆巴克禮盃。全島蹴球大會在隔年於臺北舉辦；默迪卡盃則是戰後代表隊參加的馬來西亞國際賽事。",
    "hint": "這是南部地方聯盟的盃賽，並非戰後的國際賽。",
    "site": {
      "page": "history",
      "era": "era1",
      "year": "1929年"
    },
    "source": "https://www.cite.com.tw/book?id=94038",
    "diagram": null,
    "checked": "2026-11-28",
    "revision": "site-only-20261128d",
    "evidence": {
      "location": "臺灣足球史／1910 - 1920年代：足球文明的傳入與萌芽／1929年",
      "quote": "南部蹴球聯盟成立，並舉辦首屆「巴克禮盃」。這一年同時有了足球聯盟與盃賽，足球活動的組織形式也從個別學校延伸到地方聯盟。 前面幾所學校的推廣經驗，到了這裡有了不同規模的比賽。接著在臺北舉辦的全島蹴球大會，則進一步把賽事範圍擴展到全島。",
      "file": "docs/data.js"
    }
  },
  {
    "id": "H04",
    "domain": "history",
    "category": "教會學校的參拜壓力",
    "difficulty": "medium",
    "q": "看三○年代長老教中學足球隊的故事時，你發現校方承受殖民政府壓力。當時哪一項要求，與學校的基督教信仰發生衝突？",
    "opts": [
      "帶領學生參拜神社",
      "將足球列為學校校技",
      "讓球隊加入全島性比賽"
    ],
    "ans": 0,
    "explain": "衝突涉及神社參拜要求與基督教信仰，也牽涉殖民政府對教會學校的管控。足球列為校技、參加全島賽是其他校園足球發展事件，並非這次信仰衝突的原因。",
    "hint": "這一段的壓力來自宗教與殖民統治，而不是球隊戰績。",
    "site": {
      "page": "history",
      "era": "era2",
      "year": "1930年代"
    },
    "source": "https://www.cite.com.tw/book?id=94038",
    "diagram": null,
    "checked": "2026-11-28",
    "revision": "site-only-20261128d",
    "evidence": {
      "location": "臺灣足球史／1930 - 1945年：日治時期的巔峰與戰時體制／1930年代",
      "quote": "1930 年代，長老教中學面對殖民政府對教會學校的管控。神社參拜的要求，與學校的基督教信仰發生衝突，師生和校方因此承受壓力。爭議也涉及校方讓步與後續的人事變動。 萬榮華在壓力下卸任校長，卸任後仍留校任職。這項人事變動，並不表示他當時就離開校園或離開臺灣。",
      "file": "docs/data.js"
    }
  },
  {
    "id": "H05",
    "domain": "history",
    "category": "長榮的全國大賽門票",
    "difficulty": "hard",
    "q": "你跟著 1940 年長榮中學隊伍赴日看正式全國大賽。球隊憑什麼成績取得臺灣代表席次，又在哪裡出賽？",
    "opts": [
      "全島冠軍；廣島一中",
      "全島冠軍；南甲子園運動場",
      "巴克禮盃冠軍；神戶一中"
    ],
    "ans": 1,
    "explain": "1940 年長榮中學先取得全島冠軍，再代表臺灣到南甲子園參加正式全國大賽。神戶一中、廣島一中是 1934 年赴日交流的對手，不能拿來替代 1940 年的大會場地。",
    "hint": "這趟要找的是正式全國大賽門票，不是 1934 年的校際交流。",
    "site": {
      "page": "history",
      "era": "era2",
      "year": "1940年"
    },
    "source": "https://www.gjtaiwan.com/new/35043",
    "diagram": null,
    "checked": "2026-11-28",
    "revision": "site-only-20261128d",
    "evidence": {
      "location": "臺灣足球史／1930 - 1945年：日治時期的巔峰與戰時體制／1940年",
      "quote": "1940 年，長榮中學取得全島冠軍，代表臺灣參加在南甲子園運動場舉行的正式全國大賽，也就是這裡所稱的「足球甲子園」。球隊先在臺灣贏得冠軍，再以前往日本出賽的方式，與其他學校競爭。 1934 年與神戶一中、廣島一中交手的赴日足球交流，和這次參加正式大會的經歷，分屬兩次行程。把兩次經歷依時間分開，才能說清楚長老教中學與長榮中學在不同時期的參賽情況。",
      "file": "docs/data.js"
    }
  },
  {
    "id": "H06",
    "domain": "history",
    "category": "亞運金牌隊的球員來源",
    "difficulty": "easy",
    "q": "老球迷拿出 1954、1958 年連奪亞運金牌的中華民國代表隊照片。當年陣中的球員主要來自哪裡？",
    "opts": [
      "臺灣",
      "上海",
      "香港"
    ],
    "ans": 2,
    "explain": "兩屆亞運金牌代表隊以香港球員為主，「港腳」指的就是這些香港球員。代表隊的參賽名義與球員培育來源，是理解當時組隊方式的重要背景。",
    "hint": "代表隊的參賽名義，和球員原本的培育地點，不一定相同。",
    "site": {
      "page": "history",
      "era": "era3",
      "year": "1954、1958年"
    },
    "source": "https://www.cite.com.tw/book?id=94038",
    "diagram": null,
    "checked": "2026-11-28",
    "revision": "site-only-20261128d",
    "evidence": {
      "location": "臺灣足球史／1946 - 1960年代：戰後初期與「港腳」金牌時代／1954、1958年",
      "quote": "以香港球員為主的中華民國代表隊，在 1954 年與 1958 年的亞運足球賽連續奪得金牌。「港腳」指的就是這些來自香港的球員，他們是當時代表隊的重要成員。 兩面金牌是這個時期的重要戰績，而球員來源也同樣關鍵。代表隊以什麼名義參賽、陣中球員來自哪裡，需要放在一起理解，才能說清楚當時的組隊方式。",
      "file": "docs/data.js"
    }
  },
  {
    "id": "H07",
    "domain": "history",
    "category": "默迪卡盃的並列冠軍",
    "difficulty": "hard",
    "q": "你在看 1965 年代表隊的冠軍慶祝照片。這次是哪項賽事、又與哪支隊伍共享冠軍？",
    "opts": [
      "默迪卡盃；韓國",
      "默迪卡盃；馬來西亞",
      "亞運足球賽；韓國"
    ],
    "ans": 0,
    "explain": "代表隊 1963 年贏得默迪卡盃，1965 年則與韓國並列冠軍。默迪卡盃在馬來西亞舉辦，但地主不等於當屆共享冠軍的隊伍；亞運金牌則是另一項賽事的成績。",
    "hint": "六○年代這項國際盃賽在馬來西亞舉辦；想想共同冠軍是哪一隊。",
    "site": {
      "page": "history",
      "era": "era3",
      "year": "1963、1965年"
    },
    "source": "https://www.cite.com.tw/book?id=94038",
    "diagram": null,
    "checked": "2026-11-28",
    "revision": "site-only-20261128d",
    "evidence": {
      "location": "臺灣足球史／1946 - 1960年代：戰後初期與「港腳」金牌時代／1963、1965年",
      "quote": "中華代表隊在 1963 年贏得馬來西亞「默迪卡盃」冠軍，1965 年則與韓國並列冠軍。這兩次成績，成為六○年代代表隊在國際賽場上的重要紀錄。 亞運與默迪卡盃是不同的比賽。前面的亞運金牌與這裡的默迪卡盃成績，分別屬於不同賽事；其中 1965 年的冠軍由兩隊共享。",
      "file": "docs/data.js"
    }
  },
  {
    "id": "H08",
    "domain": "history",
    "category": "來臺指導的西德教練",
    "difficulty": "medium",
    "q": "你翻到六○年代後期臺灣足球訓練的老照片，背面寫著一位來臺指導、協助教練培育的西德教練。網站介紹的是誰？",
    "opts": [
      "赫爾穆特・舍恩（Helmut Schön）",
      "克朗瑪（Dettmar Cramer）",
      "赫爾貝格（Sepp Herberger）"
    ],
    "ans": 1,
    "explain": "網站記載六○年代後期來臺指導的是克朗瑪。他帶來訓練與教練培育的經驗，讓當時的足球交流不只限於國際比賽；另外兩位並非這則來臺紀事的主角。",
    "hint": "回想年表中教練來臺交流的紀事，這位教練的姓氏以 C 開頭。",
    "site": {
      "page": "history",
      "era": "era3",
      "year": "1960年代後期"
    },
    "source": "https://www.cite.com.tw/book?id=94038",
    "diagram": null,
    "checked": "2026-11-28",
    "revision": "site-only-20261128d",
    "evidence": {
      "location": "臺灣足球史／1946 - 1960年代：戰後初期與「港腳」金牌時代／1960年代後期",
      "quote": "1960 年代後期，西德教練克朗瑪（Dettmar Cramer）來臺指導，帶來海外足球訓練與教練培育的經驗。除了舉辦比賽，教練的交流與培訓，也是這段時期足球發展的一部分。",
      "file": "docs/data.js"
    }
  },
  {
    "id": "H09",
    "domain": "history",
    "category": "木蘭在臺北奪冠",
    "difficulty": "easy",
    "q": "時光看球團來到 1977 年的臺北，剛目睹木蘭女足封后。頒獎典禮背板應該是哪項賽事？",
    "opts": [
      "世界女子足球邀請賽",
      "FIFA 女子世界盃",
      "亞洲盃女子足球賽"
    ],
    "ans": 2,
    "explain": "木蘭女足在 1977 年於臺北贏得第二屆亞洲盃女子足球賽冠軍。臺北的首屆世界女子足球邀請賽是 1978 年的另一項賽事，不能把這次亞洲盃冠軍改稱女子世界盃冠軍。",
    "hint": "留意女足年表裡「1977 年奪冠」與「1978 年主辦」的賽事名稱。",
    "site": {
      "page": "history",
      "era": "era4",
      "year": "1977年"
    },
    "source": "https://www.ctfa.com.tw/hotnew/ctfa-news/2518-2015-05-19-14-29-23.html",
    "diagram": null,
    "checked": "2026-11-28",
    "revision": "site-only-20261128d",
    "evidence": {
      "location": "臺灣足球史／1970 - 1980年代：外交轉折與「木蘭」奇蹟／1977年",
      "quote": "木蘭女足在臺北贏得第二屆亞洲盃女子足球賽冠軍。球隊在正式成軍之後，取得了這項國際賽事的成績，亞洲盃冠軍也成為這段女足發展的重要一頁。 這屆比賽的舉辦地就在臺北，臺灣既是賽事的主辦地，木蘭女足也在這裡奪冠。之後同樣在臺北舉行的世界女子足球邀請賽，則是另一項不同的國際賽事。",
      "file": "docs/data.js"
    }
  },
  {
    "id": "H10",
    "domain": "history",
    "category": "轉往大洋洲參賽",
    "difficulty": "medium",
    "q": "球迷時光旅程走到 1974 年後：代表隊離開亞足聯，國際參賽路線也改變。當時曾轉往哪個洲的足球組織與賽事？",
    "opts": [
      "大洋洲",
      "歐洲",
      "北美洲"
    ],
    "ans": 0,
    "explain": "離開亞足聯後，代表隊一度轉往大洋洲，這段歷程常被稱為「大洋洲流浪」。參賽方向的改變與組織身分有關，不是代表臺灣在地理上移到了另一洲。",
    "hint": "回想年表給這段離開亞洲的歷程取了什麼稱呼。",
    "site": {
      "page": "history",
      "era": "era4",
      "year": "1974年"
    },
    "source": "https://www.ctfa.com.tw/aboutus/ctfa-organization/40-about-ctfa/basic-info/46-2011-04-20-07-42-37.html",
    "diagram": null,
    "checked": "2026-11-28",
    "revision": "site-only-20261128d",
    "evidence": {
      "location": "臺灣足球史／1970 - 1980年代：外交轉折與「木蘭」奇蹟／1974年",
      "quote": "中華足協被逐出亞洲足球聯盟（AFC），代表隊參與國際賽事的組織環境隨之改變。離開亞足聯後，代表隊一度轉往大洋洲參賽，直到 1989 年重返亞足聯。 離開亞洲、轉往大洋洲與重返亞洲，是不同階段的變化。這段經歷常被稱為「大洋洲流浪」，但期間的組織身分與參賽方向並非始終相同。",
      "file": "docs/data.js"
    }
  },
  {
    "id": "H11",
    "domain": "history",
    "category": "重返亞足聯的名義",
    "difficulty": "medium",
    "q": "時光旅程到了 1989 年，臺灣重返亞足聯。你要替代表隊製作這一年的參賽名牌，應用哪個名稱？",
    "opts": [
      "臺灣（Taiwan）",
      "中華台北（Chinese Taipei）",
      "中華民國（Republic of China）"
    ],
    "ans": 1,
    "explain": "1989 年臺灣以「中華台北」名義重返亞足聯。這是網站年表用來銜接後續亞洲賽事的重要轉折，題目問的是當時的參賽名義。",
    "hint": "這個名稱也出現在今天足協對外使用的英文名稱裡。",
    "site": {
      "page": "history",
      "era": "era5",
      "year": "1989年"
    },
    "source": "https://www.ctfa.com.tw/aboutus/ctfa-organization/40-about-ctfa/basic-info/46-2011-04-20-07-42-37.html",
    "diagram": null,
    "checked": "2026-11-28",
    "revision": "site-only-20261128d",
    "evidence": {
      "location": "臺灣足球史／1990年代至今：全球化潮流與俱樂部崛起／1989年",
      "quote": "臺灣以「中華台北」名義重返亞洲足球聯盟，結束前面離開亞足聯、轉往大洋洲的那段歷程。代表隊的國際足球組織身分，也在這裡出現一次轉折。 這一段雖然以「1990 年代至今」為題，仍從 1989 年的重返亞足聯談起。這項轉折銜接了前後兩個時期，也交代了之後代表隊參與亞洲足球賽事的背景。",
      "file": "docs/data.js"
    }
  },
  {
    "id": "H12",
    "domain": "history",
    "category": "周台英的旅外足跡",
    "difficulty": "easy",
    "q": "你想沿著周台英八○年代後期的旅外足跡安排看球旅行。她當時前往哪裡的球隊效力？",
    "opts": [
      "日本",
      "英格蘭",
      "西德"
    ],
    "ans": 2,
    "explain": "周台英在八○年代後期赴西德球隊效力。這是網站介紹臺灣球員前往海外聯賽發展的紀錄，與海外球員來臺參加邀請賽是不同的經歷。",
    "hint": "請用當時的國名回想她在歐洲的旅外發展。",
    "site": {
      "page": "history",
      "era": "era4",
      "year": "1980年代後期"
    },
    "source": "https://www.cite.com.tw/book?id=94038",
    "diagram": null,
    "checked": "2026-11-28",
    "revision": "site-only-20261128d",
    "evidence": {
      "location": "臺灣足球史／1970 - 1980年代：外交轉折與「木蘭」奇蹟／1980年代後期",
      "quote": "1980 年代後期，周台英赴西德球隊效力，把她的足球生涯從代表隊賽事延伸到海外聯賽。她的旅外經歷，是臺灣選手前往海外球隊發展的重要紀錄。 前面的女足紀事主要圍繞成軍、亞洲盃與邀請賽，到了這裡，焦點轉向選手個人的旅外發展。",
      "file": "docs/data.js"
    }
  },
  {
    "id": "H13",
    "domain": "history",
    "category": "2004 年在臺灣的世界賽",
    "difficulty": "easy",
    "q": "你拿著 2004 年臺灣主辦的 FIFA 世界賽門票走進林口體育館。比賽開始時，每隊應有幾名球員在場上（含守門員）？",
    "opts": [
      "五人",
      "七人",
      "十一人"
    ],
    "ans": 0,
    "explain": "臺灣 2004 年主辦的是 FIFA 五人制足球世界盃，比賽在臺大與林口體育館舉行。每隊場上五人，和 2002 年日韓主辦的十一人制世界盃不同。",
    "hint": "別把這張室內場館的門票，當成日韓世界盃的球票。",
    "site": {
      "page": "history",
      "era": "era5",
      "year": "2004年"
    },
    "source": "https://www.archives.fifa.com/fifa_futsal_world_cup",
    "diagram": null,
    "checked": "2026-11-28",
    "revision": "site-only-20261128d",
    "evidence": {
      "location": "臺灣足球史／1990年代至今：全球化潮流與俱樂部崛起／2004年",
      "quote": "臺灣主辦 FIFA 五人制足球世界盃，賽事在臺大與林口體育館舉行。這是五人制足球的國際賽事，與前面日韓主辦的世界盃，屬於不同類型的足球比賽。 從 2002 年的觀賽熱潮到這次承辦賽事，臺灣與國際足球的接觸有了不同形式。除了關注在海外舉行的比賽，觀眾也能在臺灣的比賽場館觀看國際球隊交手。",
      "file": "docs/data.js"
    }
  },
  {
    "id": "H14",
    "domain": "history",
    "category": "2011 年的關鍵十二碼",
    "difficulty": "medium",
    "q": "你重看 2011 年世界盃資格賽對馬來西亞的畫面：一萬五千多名球迷在場，鏡頭停在下半場踢進十二碼的海外職業球員。他是誰？",
    "opts": [
      "周定洋",
      "陳昌源",
      "陳柏良"
    ],
    "ans": 1,
    "explain": "網站記載陳昌源在這場比賽下半場踢進十二碼，當天有約一萬五千名觀眾進場。陳柏良的深圳加盟與周定洋加入代表隊，則是年表中的其他紀事。",
    "hint": "這位球員也叫 Xavier Chen，當年接受徵召加入代表隊。",
    "site": {
      "page": "history",
      "era": "era5",
      "year": "2009 - 2011年"
    },
    "source": "https://www.ctfa.com.tw/latest-news/ctfa-news/301-2011-07-04-03-33-38.html",
    "diagram": null,
    "checked": "2026-11-28",
    "revision": "site-only-20261128d",
    "evidence": {
      "location": "臺灣足球史／1990年代至今：全球化潮流與俱樂部崛起／2009 - 2011年",
      "quote": "中華足協發現並徵召華裔職業球員陳昌源（Xavier Chen），讓具有海外職業足球經歷的球員加入代表隊。從徵召到出賽，他原有的職業生涯也與代表隊的比賽產生交集。 2011 年世界盃資格賽對上馬來西亞，這場比賽吸引約一萬五千名觀眾進場，陳昌源在下半場踢進十二碼罰球。海外球員加入、場上取得進球，以及大批球迷到場觀賽，共同構成了這場比賽受到關注的經過。",
      "file": "docs/data.js"
    }
  },
  {
    "id": "H15",
    "domain": "history",
    "category": "陳柏良加盟深圳",
    "difficulty": "easy",
    "q": "足球時光旅程停在 2012 年，你在深圳紅鑽的新援介紹看到一位臺灣本土球員。網站記載加盟的是誰？",
    "opts": [
      "陳昌源",
      "周定洋",
      "陳柏良"
    ],
    "ans": 2,
    "explain": "陳柏良在 2012 年加盟深圳紅鑽，前往中國聯賽發展。陳昌源與周定洋則出現在海外背景球員加入代表隊的故事中，不是這則深圳加盟紀事的主角。",
    "hint": "這位本土球員的故事，和從海外接受代表隊徵召的兩位球員不同。",
    "site": {
      "page": "history",
      "era": "era5",
      "year": "2012年"
    },
    "source": "https://www.cite.com.tw/book?id=94038",
    "diagram": null,
    "checked": "2026-11-28",
    "revision": "site-only-20261128d",
    "evidence": {
      "location": "臺灣足球史／1990年代至今：全球化潮流與俱樂部崛起／2012年",
      "quote": "陳柏良加盟深圳紅鑽，前往中國聯賽發展職業生涯。臺灣本土球員到海外球隊效力，也逐漸成為這個時期的足球生涯選擇之一。 前面陳昌源的徵召，是海外背景球員加入代表隊；陳柏良的加盟，則是本土球員前往海外聯賽發展。兩種不同方向的球員流動，都出現在這段時期的臺灣足球之中。",
      "file": "docs/data.js"
    }
  },
  {
    "id": "L01",
    "domain": "leagues",
    "category": "英格蘭與英超",
    "difficulty": "easy",
    "q": "你到英格蘭旅行，想安排一晚觀看當地的頂級男子聯賽。訂票時應搜尋哪個賽事名稱？",
    "opts": [
      "Premier League（英超）",
      "La Liga（西甲）",
      "Ligue 1（法甲）"
    ],
    "ans": 0,
    "explain": "英格蘭頂級男子聯賽是 Premier League，也就是英超；La Liga 是西班牙的西甲，Ligue 1 是法國的法甲。先認出國家與聯賽，才能找對球票。",
    "hint": "網站五大聯賽的標籤，同時列出國家和中文簡稱。",
    "site": {
      "page": "leagues",
      "tab": "premier"
    },
    "source": "https://www.premierleague.com/",
    "diagram": null,
    "checked": "2026-11-28",
    "revision": "site-only-20261128d",
    "evidence": {
      "location": "五大聯賽／英超",
      "quote": "英格蘭超級聯賽 (Premier League) 接球空間 · 攻防轉換 看英超時，可以留意球員在接球前如何找空間，以及失去球權後的逼搶。從邊路突破、快速反擊到定位球，不同球隊有不同的進攻方法。 代表球星： 進球機器 哈蘭德、創造大師 費爾南德斯 觀看英超介紹",
      "file": "docs/index.html"
    }
  },
  {
    "id": "L02",
    "domain": "leagues",
    "category": "英超觀賽的攻防轉換",
    "difficulty": "medium",
    "q": "你剛開始看英超，筆記裡只有誰射門、誰進球。若想補上網站建議的「接球空間與攻防轉換」，下一段應優先追蹤什麼？",
    "opts": [
      "角旗是否移動，以及球門球放在哪個位置",
      "接球前怎麼找空間，以及丟球後如何逼搶",
      "罰球點球的助跑，以及守門員起腳瞬間的站位"
    ],
    "ans": 1,
    "explain": "英超頁明確提醒觀察接球前找空間，以及失去球權後的逼搶。其他選項也都是可觀察的足球內容，但不屬於這一題指定的英超頁觀賽重點；這些踢法也不是英超獨有。",
    "hint": "這次的觀察任務是接球之前，以及球權剛失去之後。",
    "site": {
      "page": "leagues",
      "tab": "premier"
    },
    "source": null,
    "diagram": null,
    "checked": "2026-11-28",
    "revision": "site-only-20261128d",
    "evidence": {
      "location": "五大聯賽／英超",
      "quote": "英格蘭超級聯賽 (Premier League) 接球空間 · 攻防轉換 看英超時，可以留意球員在接球前如何找空間，以及失去球權後的逼搶。從邊路突破、快速反擊到定位球，不同球隊有不同的進攻方法。 代表球星： 進球機器 哈蘭德、創造大師 費爾南德斯 觀看英超介紹",
      "file": "docs/index.html"
    }
  },
  {
    "id": "L03",
    "domain": "leagues",
    "category": "西甲的國家德比",
    "difficulty": "easy",
    "q": "朋友說想和你去看西甲的「國家德比」。下面三張球票，你應選哪一場？",
    "opts": [
      "皇家馬德里對馬德里競技",
      "巴塞隆納對西班牙人",
      "皇家馬德里對巴塞隆納"
    ],
    "ans": 2,
    "explain": "西甲頁明確介紹，皇家馬德里與巴塞隆納的交手稱為國家德比。選票時要核對這兩支球隊，不能只因同屬西班牙球隊就認定是同一組對戰。",
    "hint": "找的是跨城市的那組對戰，不是同城球隊的交手。",
    "site": {
      "page": "leagues",
      "tab": "laliga"
    },
    "source": "https://www.laliga.com/",
    "diagram": null,
    "checked": "2026-11-28",
    "revision": "site-only-20261128d",
    "evidence": {
      "location": "五大聯賽／西甲",
      "quote": "西班牙甲級聯賽 (La Liga) 控球節奏 · 邊路突破 看西甲時，可以留意中場如何透過短傳調整節奏，邊鋒又如何用假動作、變速和內切製造空間。皇家馬德里與巴塞隆納的交手稱為「國家德比」。 代表球星： 頂尖前鋒 姆巴佩、天才少年 亞馬爾 觀看西甲介紹",
      "file": "docs/index.html"
    }
  },
  {
    "id": "L04",
    "domain": "leagues",
    "category": "西甲的球星觀賽卡",
    "difficulty": "medium",
    "q": "你要依網站的西甲介紹做一張雙人觀賽卡，讓朋友先認識該頁列出的兩名代表球星。下面哪組可以放在這張卡上？",
    "opts": [
      "姆巴佩與亞馬爾",
      "哈蘭德與費爾南德斯",
      "登貝萊與巴爾科拉"
    ],
    "ans": 0,
    "explain": "網站西甲頁列出的代表球星是姆巴佩與亞馬爾。哈蘭德與費爾南德斯出現在英超頁；登貝萊與巴爾科拉出現在法甲頁。本題認識的是網站的球星與聯賽介紹。",
    "hint": "回想西甲頁列出的頂尖前鋒與年輕球員，而不只憑是否聽過名字。",
    "site": {
      "page": "leagues",
      "tab": "laliga"
    },
    "source": null,
    "diagram": null,
    "checked": "2026-11-28",
    "revision": "site-only-20261128d",
    "evidence": {
      "location": "五大聯賽／西甲",
      "quote": "西班牙甲級聯賽 (La Liga) 控球節奏 · 邊路突破 看西甲時，可以留意中場如何透過短傳調整節奏，邊鋒又如何用假動作、變速和內切製造空間。皇家馬德里與巴塞隆納的交手稱為「國家德比」。 代表球星： 頂尖前鋒 姆巴佩、天才少年 亞馬爾 觀看西甲介紹",
      "file": "docs/index.html"
    }
  },
  {
    "id": "L05",
    "domain": "leagues",
    "category": "拜仁與多特蒙德的聯賽",
    "difficulty": "easy",
    "q": "球迷旅行的球票寫著「拜仁慕尼黑對多特蒙德」，而且標明是國內頂級聯賽。這場比賽屬於哪個聯賽？",
    "opts": [
      "英超 Premier League",
      "德甲 Bundesliga",
      "義甲 Serie A"
    ],
    "ans": 1,
    "explain": "德甲頁列出拜仁慕尼黑與多特蒙德兩支球隊，並標示德國甲級聯賽Bundesliga。題目已限定國內頂級聯賽，因此應選德甲。",
    "hint": "先從兩家俱樂部所在的國家，找到聯賽標籤。",
    "site": {
      "page": "leagues",
      "tab": "bundesliga"
    },
    "source": "https://www.bundesliga.com/",
    "diagram": null,
    "checked": "2026-11-28",
    "revision": "site-only-20261128d",
    "evidence": {
      "location": "五大聯賽／德甲",
      "quote": "德國甲級聯賽 (Bundesliga) 快速推進 · 前場跑位 看德甲時，可以留意搶回球權後的快速推進、前鋒的跑位，以及守門員如何參與後場傳球。拜仁慕尼黑與多特蒙德都是常見的入門觀賽選擇。 代表球星： 頂尖神射手 哈里·凱恩 觀看德甲介紹",
      "file": "docs/index.html"
    }
  },
  {
    "id": "L06",
    "domain": "leagues",
    "category": "德甲鏡頭別只追前鋒",
    "difficulty": "medium",
    "q": "你看德甲時總是只追著前鋒跑，這次想補看網站提到的另一個觀賽角度。除了搶回球後快速推進與前鋒跑位，還可以觀察什麼？",
    "opts": [
      "每次界外球是否都直接擲向球門",
      "每次罰球點球是否都採取同一種助跑",
      "守門員如何參與後場傳球"
    ],
    "ans": 2,
    "explain": "德甲頁列出的觀察重點包括快速推進、前鋒跑位，以及守門員參與後場傳球。把鏡頭偶爾拉回後場，也能看到守門員在球隊傳球中的參與。",
    "hint": "網頁提到一個平常容易只被當作撲救者的位置。",
    "site": {
      "page": "leagues",
      "tab": "bundesliga"
    },
    "source": null,
    "diagram": null,
    "checked": "2026-11-28",
    "revision": "site-only-20261128d",
    "evidence": {
      "location": "五大聯賽／德甲",
      "quote": "德國甲級聯賽 (Bundesliga) 快速推進 · 前場跑位 看德甲時，可以留意搶回球權後的快速推進、前鋒的跑位，以及守門員如何參與後場傳球。拜仁慕尼黑與多特蒙德都是常見的入門觀賽選擇。 代表球星： 頂尖神射手 哈里·凱恩 觀看德甲介紹",
      "file": "docs/index.html"
    }
  },
  {
    "id": "L07",
    "domain": "leagues",
    "category": "義甲進攻的三人分工",
    "difficulty": "hard",
    "q": "你看義甲做觀賽筆記，已記下防守端的站位、盯人與補位。轉到進攻端，哪組三人分工最符合網站建議觀察的內容？",
    "opts": [
      "邊後衛插上、中場前進、前鋒拉開防守",
      "邊後衛收窄守中路、中場退到防線旁、前鋒回撤接球",
      "邊後衛留在後場、中場保護中路、前鋒留前等待長傳"
    ],
    "ans": 0,
    "explain": "義甲頁在進攻端列出邊後衛插上、中場前進，以及前鋒拉開防守。觀賽時可以分別追蹤這三個角色如何參與；網站也提醒，實際戰術會隨球隊與對手調整，並不是每次進攻都必須照同一套方式進行。",
    "hint": "把防守端的觀察，和進攻端不同位置的參與分開。",
    "site": {
      "page": "leagues",
      "tab": "seriea"
    },
    "source": null,
    "diagram": null,
    "checked": "2026-11-28",
    "revision": "site-only-20261128d",
    "evidence": {
      "location": "五大聯賽／義甲",
      "quote": "義大利甲級聯賽 (Serie A) 防線站位 · 插上進攻 看義甲時，可以留意防線的站位、盯人與補位；進攻端則觀察邊後衛插上、中場前進，以及前鋒如何拉開防守。戰術安排會隨球隊與對手調整。 代表球星： 邊路推進 萊奧、盤帶與傳球 耶爾德茲 觀看義甲介紹",
      "file": "docs/index.html"
    }
  },
  {
    "id": "L08",
    "domain": "leagues",
    "category": "義大利與義甲",
    "difficulty": "easy",
    "q": "旅行行程到了義大利，你想找當地的頂級男子聯賽，而不是歐洲盃賽。下面哪個賽名才是這一站？",
    "opts": [
      "Ligue 1（法甲）",
      "Serie A（義甲）",
      "La Liga（西甲）"
    ],
    "ans": 1,
    "explain": "義大利的頂級男子聯賽是 Serie A，也就是義甲。La Liga 是西班牙，Ligue 1 是法國，和同為歐洲賽事不代表是同一個國內聯賽。",
    "hint": "五大聯賽中的「義」，對應哪個國家？",
    "site": {
      "page": "leagues",
      "tab": "seriea"
    },
    "source": "https://www.legaseriea.it/",
    "diagram": null,
    "checked": "2026-11-28",
    "revision": "site-only-20261128d",
    "evidence": {
      "location": "五大聯賽／義甲",
      "quote": "義大利甲級聯賽 (Serie A) 防線站位 · 插上進攻 看義甲時，可以留意防線的站位、盯人與補位；進攻端則觀察邊後衛插上、中場前進，以及前鋒如何拉開防守。戰術安排會隨球隊與對手調整。 代表球星： 邊路推進 萊奧、盤帶與傳球 耶爾德茲 觀看義甲介紹",
      "file": "docs/index.html"
    }
  },
  {
    "id": "L09",
    "domain": "leagues",
    "category": "法甲所在的國家",
    "difficulty": "easy",
    "q": "你和朋友訂好一場 Ligue 1 的國內聯賽球票，接著要安排跨國火車。這一站應前往哪個國家？",
    "opts": [
      "葡萄牙",
      "荷蘭",
      "法國"
    ],
    "ans": 2,
    "explain": "Ligue 1是網站法國頁介紹的頂級男子足球聯賽，中文稱法甲。五大聯賽總覽列出英格蘭、西班牙、德國、義大利與法國，這張球票對應的是法國。",
    "hint": "先把 Ligue 1 對回網站使用的中文聯賽名稱。",
    "site": {
      "page": "leagues",
      "tab": "ligue1"
    },
    "source": "https://ligue1.com/",
    "diagram": null,
    "checked": "2026-11-28",
    "revision": "site-only-20261128d",
    "evidence": {
      "location": "五大聯賽／法甲",
      "quote": "法國甲級聯賽 (Ligue 1) 一對一 · 位置流動 看法甲時，可以留意邊路的一對一、對抗後如何護球，以及年輕球員的跑位。以登貝萊為例，左右腳都能處理球，讓防守者難以預測他要走外線還是內切。 代表新銳： 速度極快 登貝萊、年輕新銳 巴爾科拉 觀看法甲介紹",
      "file": "docs/index.html"
    }
  },
  {
    "id": "L10",
    "domain": "leagues",
    "category": "防守登貝萊要留意兩側",
    "difficulty": "easy",
    "q": "你準備防守登貝萊，只研究了封住內切的方式，外側空間卻完全沒準備。依網站對他的介紹，賽前功課還應補上什麼？",
    "opts": [
      "同時準備應對外線與內切，因為他左右腳都能處理球",
      "只研究一隻慣用腳，另一側持球可以不看",
      "只守中路，不必留意他在邊路的一對一"
    ],
    "ans": 0,
    "explain": "法甲頁明確介紹，登貝萊左右腳都能處理球，使防守者難以預測外線或內切的選擇。準備時同時留意兩個方向，才能看懂網站所說的難以預測。",
    "hint": "回想網頁為什麼把左右腳能力，和兩個突破方向放在一起說。",
    "site": {
      "page": "leagues",
      "tab": "ligue1"
    },
    "source": null,
    "diagram": null,
    "checked": "2026-11-28",
    "revision": "site-only-20261128d",
    "evidence": {
      "location": "五大聯賽／法甲",
      "quote": "法國甲級聯賽 (Ligue 1) 一對一 · 位置流動 看法甲時，可以留意邊路的一對一、對抗後如何護球，以及年輕球員的跑位。以登貝萊為例，左右腳都能處理球，讓防守者難以預測他要走外線還是內切。 代表新銳： 速度極快 登貝萊、年輕新銳 巴爾科拉 觀看法甲介紹",
      "file": "docs/index.html"
    }
  }
];
  root.FootballQuizData=bank;
  if(typeof module!=='undefined'&&module.exports)module.exports=bank;
})(typeof window!=='undefined'?window:globalThis);
