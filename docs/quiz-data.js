/* Script and site curriculum revision. Sources identify supplied narration, not an asserted transcript of the finished video. */
(function(root){
  'use strict';
  const bank=[
  {
    "id": "R01",
    "domain": "rules",
    "category": "空中的球也要完全出界",
    "difficulty": "easy",
    "q": "你沿邊線追球，足球在空中飛出一些，但圖中仍有一部分和邊線重疊，裁判也沒鳴哨。你應該怎麼做？",
    "opts": [
      "繼續追球，比賽仍在進行",
      "停下來，空中的球只要球心越線就出界",
      "立即擲界外球，不必等整顆球越線"
    ],
    "ans": 0,
    "explain": "不論足球在地面或空中，都必須整顆完全越過邊線才算出界。圖中還有一部分和線重疊，應繼續比賽，不能只用球心的位置判斷。",
    "hint": "判斷的是整顆球，不是球心；也別被它正在空中影響。",
    "diagram": "touchline",
    "site": {
      "page": "rules",
      "videoId": "HsHl4lugo6k",
      "videoTitle": "9. 球在比賽中及外"
    },
    "source": "https://www.theifab.com/laws/latest/the-ball-in-and-out-of-play/",
    "evidence": {
      "kind": "script",
      "key": "rules-106",
      "file": "足球規則腳本.docx",
      "section": 9,
      "title": "球在比賽中及比賽外",
      "time": "05-20s",
      "block": 106,
      "quote": "首先，球必須「整個球體全部越過」球門線或邊線，不論是在地面還是空中，才算比賽外。就算只壓到一點點線，它還是算在比賽中喔！",
      "videoId": "HsHl4lugo6k",
      "videoTitle": "9. 球在比賽中及外",
      "location": "足球規則腳本／9 球在比賽中及比賽外／05-20s旁白",
      "websiteLocation": "足球規則／1分鐘看懂足球規則／9. 球在比賽中及外"
    },
    "alsoEvidence": [],
    "checked": "2026-11-28",
    "revision": "script-site-20261128e"
  },
  {
    "id": "R02",
    "domain": "rules",
    "category": "傳球途中足球破了",
    "difficulty": "easy",
    "q": "中場一次正常傳球途中，足球突然破損，沒有同時發生犯規。裁判停賽、換上合格足球後，應怎麼重開？",
    "opts": [
      "由較靠近邊線的一隊擲界外球",
      "墜球",
      "由原傳球者踢間接自由球"
    ],
    "ans": 1,
    "explain": "足球腳本介紹，比賽中的球破損，裁判會停賽、換球，再以墜球重新開始。本題是一般運動戰中的傳球，並不是某次定點重開還沒完成就發生破球。",
    "hint": "這次停下來的原因是用球破損，並非犯規或出界。",
    "diagram": null,
    "site": {
      "page": "rules",
      "videoId": "ewoiMRdSmOo",
      "videoTitle": "2. 足球"
    },
    "source": "https://www.theifab.com/laws/latest/the-ball/",
    "evidence": {
      "kind": "script",
      "key": "rules-19",
      "file": "足球規則腳本.docx",
      "section": 2,
      "title": "足球",
      "time": "45-55s",
      "block": 19,
      "quote": "如果比賽中球破了怎麼辦？別擔心，裁判會停止比賽，換一顆新的球，並以「墜球」重新開始！",
      "videoId": "ewoiMRdSmOo",
      "videoTitle": "2. 足球",
      "location": "足球規則腳本／2 足球／45-55s旁白",
      "websiteLocation": "足球規則／1分鐘看懂足球規則／2. 足球"
    },
    "alsoEvidence": [],
    "checked": "2026-11-28",
    "revision": "script-site-20261128e"
  },
  {
    "id": "R03",
    "domain": "rules",
    "category": "只到六人能先開賽嗎",
    "difficulty": "easy",
    "q": "標準十一人制比賽準備開賽，你隊目前只到六人，其中一人是守門員。隊友想先踢，等其他人到了再加入。裁判應怎麼處理？",
    "opts": [
      "可以先開賽，有守門員就足夠",
      "必須等滿十一人，七到十人也不能開賽",
      "不能先開賽，至少須有七名球員"
    ],
    "ans": 2,
    "explain": "腳本指出，標準十一人制比賽每隊最多十一人，其中一名須是守門員；一隊少於七人，不能開始或繼續。六人不足最低人數，但也不是一定要滿十一人才可開始。",
    "hint": "最高上場人數，和最低可開賽人數，是兩個數字。",
    "diagram": null,
    "site": {
      "page": "rules",
      "videoId": "neazaxCd-M4",
      "videoTitle": "3. 球員"
    },
    "source": "https://www.theifab.com/laws/latest/the-players/",
    "evidence": {
      "kind": "script",
      "key": "rules-29",
      "file": "足球規則腳本.docx",
      "section": 3,
      "title": "球員",
      "time": "05-15s",
      "block": 29,
      "quote": "每隊最多 11 名球員上場，其中一個必須是守門員。如果一隊少於 7 個人，比賽就不能開始或繼續囉！",
      "videoId": "neazaxCd-M4",
      "videoTitle": "3. 球員",
      "location": "足球規則腳本／3 球員／05-15s旁白",
      "websiteLocation": "足球規則／1分鐘看懂足球規則／3. 球員"
    },
    "alsoEvidence": [],
    "checked": "2026-11-28",
    "revision": "script-site-20261128e"
  },
  {
    "id": "R04",
    "domain": "rules",
    "category": "換兩人會用掉兩次機會嗎",
    "difficulty": "hard",
    "q": "本場規程採用最多五名替補、三次換人機會，中場休息不計。你隊已在兩次停賽換了三人，現在想在同一次停賽換上另外兩人。就名額與機會而言，做得到嗎？",
    "opts": [
      "可以，還有兩個名額，這次同時換人用一次機會",
      "不可以，同時換兩人一定要兩次換人機會",
      "不可以，最後一次換人機會最多只能換一人"
    ],
    "ans": 0,
    "explain": "在題目明定的賽制中，名額計算換了幾名球員，機會計算用了幾次換人時段。已換三人、用兩次機會，還有兩個名額與一次機會；可在這次停賽同時換兩人。",
    "hint": "把「換了幾個人」與「在哪幾次停賽換人」分開計算。",
    "diagram": null,
    "site": {
      "page": "rules",
      "videoId": "neazaxCd-M4",
      "videoTitle": "3. 球員"
    },
    "source": "https://www.theifab.com/laws/latest/the-players/",
    "evidence": {
      "kind": "script",
      "key": "rules-30",
      "file": "足球規則腳本.docx",
      "section": 3,
      "title": "球員",
      "time": "15-25s",
      "block": 30,
      "quote": "累了怎麼辦？在正式比賽中，每隊最多有 5 次替補名額，但為了節省時間，只有 3 次替補機會（中場休息不計）。",
      "videoId": "neazaxCd-M4",
      "videoTitle": "3. 球員",
      "location": "足球規則腳本／3 球員／15-25s旁白",
      "websiteLocation": "足球規則／1分鐘看懂足球規則／3. 球員"
    },
    "alsoEvidence": [],
    "checked": "2026-11-28",
    "revision": "script-site-20261128e"
  },
  {
    "id": "R05",
    "domain": "rules",
    "category": "項鍊貼膠帶就能上場嗎",
    "difficulty": "easy",
    "q": "熱身完才發現自己還戴著項鍊。隊友遞來膠帶，另一人建議把項鍊塞進球衣。裝備檢查前，你應怎麼做？",
    "opts": [
      "把項鍊藏進球衣，避免露出來",
      "取下項鍊後再上場",
      "用膠帶把項鍊包牢就可以"
    ],
    "ans": 1,
    "explain": "球員裝備腳本明確說明，飾品必須移除，不能用膠布遮蓋代替。藏在球衣內也仍是佩戴項鍊，沒有完成這項裝備要求。",
    "hint": "規定要求移除的是飾品本身。",
    "diagram": null,
    "site": {
      "page": "rules",
      "videoId": "XsOPO-wbRqY",
      "videoTitle": "4. 球員裝備"
    },
    "source": "https://www.theifab.com/laws/latest/the-players-equipment/",
    "evidence": {
      "kind": "script",
      "key": "rules-42",
      "file": "足球規則腳本.docx",
      "section": 4,
      "title": "球員裝備",
      "time": "05-15s",
      "block": 42,
      "quote": "第一點：安全至上！ 絕對不能配戴飾品，耳環、項鍊都不行，也不能用膠布遮蓋，必須全部移除喔！",
      "videoId": "XsOPO-wbRqY",
      "videoTitle": "4. 球員裝備",
      "location": "足球規則腳本／4 球員裝備／05-15s旁白",
      "websiteLocation": "足球規則／1分鐘看懂足球規則／4. 球員裝備"
    },
    "alsoEvidence": [],
    "checked": "2026-11-28",
    "revision": "script-site-20261128e"
  },
  {
    "id": "R06",
    "domain": "rules",
    "category": "守門員倒數後還抱著球",
    "difficulty": "medium",
    "q": "守門員在本方禁區內用手控制球。裁判已舉手倒數最後五秒，他仍未釋球，總控制時間超過八秒。依腳本介紹的規則，應怎麼重開？",
    "opts": [
      "判給對方間接自由球",
      "仍由守門員繼續持球，直到有人逼近",
      "判給對方角球"
    ],
    "ans": 2,
    "explain": "腳本介紹的規定是，守門員在本方禁區內用手或手臂控制球超過八秒，判給對方角球。舉手倒數的是最後五秒，不能把五秒當成全部持球時限；本題也不是在算腳下帶球的時間。",
    "hint": "分清楚總時限八秒，和裁判最後五秒的倒數。",
    "diagram": null,
    "site": {
      "page": "rules",
      "videoId": "mAEIoRm60z4",
      "videoTitle": "5. 裁判"
    },
    "source": "https://www.theifab.com/laws/latest/fouls-and-misconduct/",
    "evidence": {
      "kind": "script",
      "key": "rules-57",
      "file": "足球規則腳本.docx",
      "section": 5,
      "title": "裁判",
      "time": "30-45s",
      "block": 57,
      "quote": "看這招：五秒倒數！ 守門員持球不能超過 8 秒。裁判會舉手倒數最後 5 秒，超時的話會判給對方角球喔！",
      "videoId": "mAEIoRm60z4",
      "videoTitle": "5. 裁判",
      "location": "足球規則腳本／5 裁判／30-45s旁白",
      "websiteLocation": "足球規則／1分鐘看懂足球規則／5. 裁判"
    },
    "alsoEvidence": [],
    "checked": "2026-11-28",
    "revision": "script-site-20261128e"
  },
  {
    "id": "R07",
    "domain": "rules",
    "category": "場邊舉板的是誰",
    "difficulty": "easy",
    "q": "你隊準備換人，場邊一名執法人員管理換人程序，稍後又舉板顯示補時。他最符合腳本介紹的哪個角色？",
    "opts": [
      "第四裁判",
      "沿邊線持旗的助理裁判",
      "在影像室工作的VAR裁判"
    ],
    "ans": 0,
    "explain": "其他賽事執法人員腳本把第四裁判稱為場邊管家，介紹的工作包括管理換人、檢查裝備與舉補時牌。助理裁判與VAR則有各自的協助任務。",
    "hint": "留意他處理的是場邊換人與補時顯示。",
    "diagram": null,
    "site": {
      "page": "rules",
      "videoId": "raYIKsclevo",
      "videoTitle": "6. 其他賽事執法人員"
    },
    "source": "https://www.theifab.com/laws/latest/the-other-match-officials/",
    "evidence": {
      "kind": "script",
      "key": "rules-69",
      "file": "足球規則腳本.docx",
      "section": 6,
      "title": "其他賽事執法人員",
      "time": "20-35s",
      "block": 69,
      "quote": "接著是第四裁判！他是「場邊管家」，負責管理球員換人、檢查裝備，還要負責舉牌告訴大家這半場要補時幾分鐘！",
      "videoId": "raYIKsclevo",
      "videoTitle": "6. 其他賽事執法人員",
      "location": "足球規則腳本／6 其他賽事執法人員／20-35s旁白",
      "websiteLocation": "足球規則／1分鐘看懂足球規則／6. 其他賽事執法人員"
    },
    "alsoEvidence": [],
    "checked": "2026-11-28",
    "revision": "script-site-20261128e"
  },
  {
    "id": "R08",
    "domain": "rules",
    "category": "領先也要繼續踢補時",
    "difficulty": "easy",
    "q": "記分板到了九十分鐘，你隊仍領先一球，第四裁判卻舉出補時牌。朋友說只有平手才需要多踢。你應怎麼解釋？",
    "opts": [
      "只要落後的一隊提出要求，就會增加追分時間",
      "補時是補回換人、傷停與慶祝等流失的時間，和是否平手不同",
      "九十分鐘後繼續踢，一定代表已進入延長賽"
    ],
    "ans": 1,
    "explain": "比賽時間腳本說明，換人、受傷檢查與慶祝進球消耗的時間，可能由裁判補回。補時屬於原來半場的時間調整，不必等到平手才有，也不同於另行安排的延長賽。",
    "hint": "先想想半場中有哪些事情讓比賽暫停。",
    "diagram": null,
    "site": {
      "page": "rules",
      "videoId": "Qyk5Wv8RpJg",
      "videoTitle": "7. 比賽時間"
    },
    "source": "https://www.theifab.com/laws/latest/the-duration-of-the-match/",
    "evidence": {
      "kind": "script",
      "key": "rules-83",
      "file": "足球規則腳本.docx",
      "section": 7,
      "title": "比賽時間",
      "time": "20-35s",
      "block": 83,
      "quote": "為什麼時間到了還不吹哨？因為有「補時」！替補球員、受傷檢查、甚至是慶祝進球消耗的時間，裁判都會補回來！",
      "videoId": "Qyk5Wv8RpJg",
      "videoTitle": "7. 比賽時間",
      "location": "足球規則腳本／7 比賽時間／20-35s旁白",
      "websiteLocation": "足球規則／1分鐘看懂足球規則／7. 比賽時間"
    },
    "alsoEvidence": [],
    "checked": "2026-11-28",
    "revision": "script-site-20261128e"
  },
  {
    "id": "R09",
    "domain": "rules",
    "category": "墜球時同隊也要退開",
    "difficulty": "medium",
    "q": "裁判準備墜球給你。圖中另一名同隊球員離球只有三公尺，他說只有對手才要退開。球落地進入比賽前，正確做法是什麼？",
    "opts": [
      "同隊可以留在三公尺，只有對手須退四公尺",
      "所有人連同接球者，都須離球九點一五公尺",
      "除接球者外，其他人都須離球至少四公尺，同隊也一樣"
    ],
    "ans": 2,
    "explain": "重開比賽腳本指出，墜球時除了接球球員，其他人須退後四公尺；這包含雙方隊伍。圖中的同隊球員也應退開，不能把中圈開球的九點一五公尺混用。",
    "hint": "注意腳本說的是「其他人」，並沒有只限對手。",
    "diagram": "dropped-ball-distance",
    "site": {
      "page": "rules",
      "videoId": "AP3VnRGNn5c",
      "videoTitle": "8. 開始與重開比賽"
    },
    "source": "https://www.theifab.com/laws/latest/the-start-and-restart-of-play/",
    "evidence": {
      "kind": "script",
      "key": "rules-96",
      "file": "足球規則腳本.docx",
      "section": 8,
      "title": "開始比賽及重新開始比賽",
      "time": "45-55s",
      "block": 96,
      "quote": "距離也很關鍵！中場開球時，對手要離球至少 9.15 公尺；墜球時，除了接球球員，其他人都要退後 4 公尺喔！",
      "videoId": "AP3VnRGNn5c",
      "videoTitle": "8. 開始與重開比賽",
      "location": "足球規則腳本／8 開始比賽及重新開始比賽／45-55s旁白",
      "websiteLocation": "足球規則／1分鐘看懂足球規則／8. 開始與重開比賽"
    },
    "alsoEvidence": [],
    "checked": "2026-11-28",
    "revision": "script-site-20261128e"
  },
  {
    "id": "R10",
    "domain": "rules",
    "category": "球碰裁判後換了一隊拿球",
    "difficulty": "medium",
    "q": "你隊在中場傳球，球意外碰到裁判，仍留在場內，卻因此變成對手拿到球。沒有其他犯規，裁判應怎麼處理？",
    "opts": [
      "停止比賽，以墜球重開",
      "繼續比賽，球沒出界就永遠不用停",
      "判給你隊直接自由球，因為裁判碰球等同球員犯規"
    ],
    "ans": 0,
    "explain": "球在比賽中及外腳本指出，球碰裁判後若造成控球權改變，應停止比賽並以墜球重新開始。不能只看球仍在場內，就忽略這項特定停賽條件。",
    "hint": "除了有沒有出界，這次接著發生了什麼變化？",
    "diagram": null,
    "site": {
      "page": "rules",
      "videoId": "HsHl4lugo6k",
      "videoTitle": "9. 球在比賽中及外"
    },
    "source": "https://www.theifab.com/laws/latest/the-ball-in-and-out-of-play/",
    "evidence": {
      "kind": "script",
      "key": "rules-108",
      "file": "足球規則腳本.docx",
      "section": 9,
      "title": "球在比賽中及比賽外",
      "time": "35-50s",
      "block": 108,
      "quote": "注意！ 如果球撞到裁判後「直接進門」、「控球權改變」或「發起有威脅的進攻」，這時球就算比賽外，要改以「墜球」重新開始！",
      "videoId": "HsHl4lugo6k",
      "videoTitle": "9. 球在比賽中及外",
      "location": "足球規則腳本／9 球在比賽中及比賽外／35-50s旁白",
      "websiteLocation": "足球規則／1分鐘看懂足球規則／9. 球在比賽中及外"
    },
    "alsoEvidence": [],
    "checked": "2026-11-28",
    "revision": "script-site-20261128e"
  },
  {
    "id": "R11",
    "domain": "rules",
    "category": "門線救球能不能算進",
    "difficulty": "easy",
    "q": "你準備慶祝，防守球員卻把球從門線上勾走。圖中是救球前的俯視位置：足球仍有一部分壓在球門線上，且沒有其他犯規。應判進球嗎？",
    "opts": [
      "判進球，只要碰到白線就算",
      "不判進球，整顆球還沒有完全越過球門線",
      "判進球，球心一到球門線就算"
    ],
    "ans": 1,
    "explain": "場地與決定比賽結果的腳本都介紹，進球需要整顆球完全越過球門線。圖中仍有一部分與線重疊，尚未達到進球條件，不能用球心或碰線代替完全越線。",
    "hint": "把整顆球的外緣都看進去。",
    "diagram": "goal-line",
    "site": {
      "page": "rules",
      "videoId": "_2Eq6lJ6uBM",
      "videoTitle": "1. 比賽場地"
    },
    "source": "https://www.theifab.com/laws/latest/determining-the-outcome-of-a-match/",
    "evidence": {
      "kind": "script",
      "key": "rules-7",
      "file": "足球規則腳本.docx",
      "section": 1,
      "title": "比賽場地",
      "time": "40-50s",
      "block": 7,
      "quote": "球門必須是白色的，寬 7.32 公尺、高 2.44 公尺。球必須完全越過球門線，才算是一次精彩的進球！",
      "videoId": "_2Eq6lJ6uBM",
      "videoTitle": "1. 比賽場地",
      "location": "足球規則腳本／1 比賽場地／40-50s旁白",
      "websiteLocation": "足球規則／1分鐘看懂足球規則／1. 比賽場地"
    },
    "alsoEvidence": [
      {
        "kind": "script",
        "key": "rules-119",
        "file": "足球規則腳本.docx",
        "section": 10,
        "title": "決定比賽結果的方法",
        "time": "05-20s",
        "block": 119,
        "quote": "規則一：進球定義。 整個足球必須「全部越過」球門線，且進球前攻方沒有犯規才算數。就算只壓到一點點線，都不算進球喔！",
        "videoId": "kEPbnlkJhuY",
        "videoTitle": "10. 決定勝負",
        "location": "足球規則腳本／10 決定比賽結果的方法／05-20s旁白",
        "websiteLocation": "足球規則／1分鐘看懂足球規則／10. 決定勝負"
      }
    ],
    "checked": "2026-11-28",
    "revision": "script-site-20261128e"
  },
  {
    "id": "R12",
    "domain": "rules",
    "category": "PK大戰前的一黃會帶進去嗎",
    "difficulty": "hard",
    "q": "一名球員在比賽中領過一張黃牌，終場時仍具備參加PK大戰的資格。PK期間他又領到一張黃牌。單看這兩張跨階段的黃牌，會合併成兩黃罰下嗎？",
    "opts": [
      "會，任何兩張黃牌都要跨階段合併",
      "他原本就不能參加PK，賽中一張黃牌已取消資格",
      "不會，賽中黃牌不帶入PK大戰累計"
    ],
    "ans": 2,
    "explain": "決定比賽結果腳本說明，賽中的黃牌紀錄不會帶入PK大戰，因此題目這兩張黃牌不會跨階段合併成兩黃。這和已被紅牌罰下、不能參加的情況不同；本題已交代球員仍具參加資格。",
    "hint": "先分清楚比賽本身，和終場後的PK大戰。",
    "diagram": null,
    "site": {
      "page": "rules",
      "videoId": "kEPbnlkJhuY",
      "videoTitle": "10. 決定勝負"
    },
    "source": "https://www.theifab.com/laws/latest/determining-the-outcome-of-a-match/",
    "evidence": {
      "kind": "script",
      "key": "rules-122",
      "file": "足球規則腳本.docx",
      "section": 10,
      "title": "決定比賽結果的方法",
      "time": "45-55s",
      "block": 122,
      "quote": "PK 小祕密： 裁判會先擲硬幣選球門，再擲一次決定誰先踢。而且，比賽中的黃牌紀錄「不會」帶進 PK 大戰，大家都是從零開始！",
      "videoId": "kEPbnlkJhuY",
      "videoTitle": "10. 決定勝負",
      "location": "足球規則腳本／10 決定比賽結果的方法／45-55s旁白",
      "websiteLocation": "足球規則／1分鐘看懂足球規則／10. 決定勝負"
    },
    "alsoEvidence": [],
    "checked": "2026-11-28",
    "revision": "script-site-20261128e"
  },
  {
    "id": "R13",
    "domain": "rules",
    "category": "直傳射門為什麼被舉旗",
    "difficulty": "hard",
    "q": "圖示停在隊友傳球的瞬間，進攻方向向右。A在對方半場，比球和倒數第二名對手都更靠近球門線，之後接到直傳射門。裁判應怎麼判？",
    "opts": [
      "越位犯規，以間接自由球重開",
      "沒有越位，只要A前面還有守門員就行",
      "等A接球時才比較站位，因此傳球瞬間不用看"
    ],
    "ans": 0,
    "explain": "越位腳本要求看隊友傳球瞬間的位置，再判斷球員是否參與。A當時比球與倒數第二名對手都更靠近球門線，之後又接球參與，所以構成越位犯規，以間接自由球重開。不能只數前方有沒有守門員。",
    "hint": "一起確認傳球時間點、位置，以及A後來有沒有參與。",
    "diagram": "offside",
    "site": {
      "page": "rules",
      "videoId": "AI_DgLz_jFY",
      "videoTitle": "11. 越位"
    },
    "source": "https://www.theifab.com/laws/latest/offside/",
    "evidence": {
      "kind": "script",
      "key": "rules-132",
      "file": "足球規則腳本.docx",
      "section": 11,
      "title": "越位",
      "time": "05-20s",
      "block": 132,
      "quote": "越位就像是「防偷跑」機制。當隊友傳球那一刻，你的頭、身體或腳（手不算喔！），比足球和倒數第二名對手更靠近球門，你就是在「越位位置」！",
      "videoId": "AI_DgLz_jFY",
      "videoTitle": "11. 越位",
      "location": "足球規則腳本／11 越位／05-20s旁白",
      "websiteLocation": "足球規則／1分鐘看懂足球規則／11. 越位"
    },
    "alsoEvidence": [
      {
        "kind": "script",
        "key": "rules-133",
        "file": "足球規則腳本.docx",
        "section": 11,
        "title": "越位",
        "time": "20-35s",
        "block": 133,
        "quote": "但注意！光是站在「越位位置」並不犯規。你要參與玩球、干擾對手，或是從反彈的球中獲利，才算真正的「越位犯規」！",
        "videoId": "AI_DgLz_jFY",
        "videoTitle": "11. 越位",
        "location": "足球規則腳本／11 越位／20-35s旁白",
        "websiteLocation": "足球規則／1分鐘看懂足球規則／11. 越位"
      },
      {
        "kind": "script",
        "key": "rules-136",
        "file": "足球規則腳本.docx",
        "section": 11,
        "title": "越位",
        "time": "55-60s",
        "block": 136,
        "quote": "違規會判給對方「間接自由球」。學會越位，看球賽保證熱血翻倍！快分享給你的小白朋友吧！",
        "videoId": "AI_DgLz_jFY",
        "videoTitle": "11. 越位",
        "location": "足球規則腳本／11 越位／55-60s旁白",
        "websiteLocation": "足球規則／1分鐘看懂足球規則／11. 越位"
      }
    ],
    "checked": "2026-11-28",
    "revision": "script-site-20261128e"
  },
  {
    "id": "R14",
    "domain": "rules",
    "category": "直接接界外球的越位例外",
    "difficulty": "medium",
    "q": "隊友擲界外球時，你已在對方半場、站到倒數第二名對手身後，直接接到這次擲球。只看這次直接接球，會判越位嗎？",
    "opts": [
      "只有用頭接球才例外，用腳接仍越位",
      "不會，直接接界外球屬於越位例外",
      "會，只要跑在倒數第二名對手身後就算"
    ],
    "ans": 1,
    "explain": "越位腳本介紹，直接接到界外球、角球或球門球，沒有越位犯規。這項例外不取決於用頭或用腳接球；若之後再由隊友傳球，就要依那一次傳球重新判斷。",
    "hint": "先辨認這球是一般隊友傳球，還是直接來自某種重開方式。",
    "diagram": null,
    "site": {
      "page": "rules",
      "videoId": "AI_DgLz_jFY",
      "videoTitle": "11. 越位"
    },
    "source": "https://www.theifab.com/laws/latest/offside/",
    "evidence": {
      "kind": "script",
      "key": "rules-135",
      "file": "足球規則腳本.docx",
      "section": 11,
      "title": "越位",
      "time": "45-55s",
      "block": 135,
      "quote": "懶人包記起來！如果是直接接到界外球、角球或球門球，就算你跑再前面，通通不犯規！",
      "videoId": "AI_DgLz_jFY",
      "videoTitle": "11. 越位",
      "location": "足球規則腳本／11 越位／45-55s旁白",
      "websiteLocation": "足球規則／1分鐘看懂足球規則／11. 越位"
    },
    "alsoEvidence": [],
    "checked": "2026-11-28",
    "revision": "script-site-20261128e"
  },
  {
    "id": "R15",
    "domain": "rules",
    "category": "球碰到手就一定犯規嗎",
    "difficulty": "medium",
    "q": "防守球員的手臂在自然、貼近身體的位置，被來球意外碰到，沒有蓄意用手擋球。朋友只因看到球碰手，就認定一定犯規。這種判斷足夠嗎？",
    "opts": [
      "足夠，任何碰手都必須判手球",
      "只要是在禁區外，碰手就永遠不算犯規",
      "不夠，還要判斷是否蓄意，以及手臂是否使身體不自然地變大等條件"
    ],
    "ans": 2,
    "explain": "犯規腳本提醒，手觸球不能只用有沒有碰到手判斷，還要看蓄意行為與手臂是否讓身體不自然地變大等條件。本題問的是判斷方法，不是把所有意外碰手都當成同一種犯規。",
    "hint": "注意腳本特別提醒的「不是碰到手就算」。",
    "diagram": null,
    "site": {
      "page": "rules",
      "videoId": "qVHbpXZaw1w",
      "videoTitle": "12. 犯規及不正當行為"
    },
    "source": "https://www.theifab.com/laws/latest/fouls-and-misconduct/",
    "evidence": {
      "kind": "script",
      "key": "rules-146",
      "file": "足球規則腳本.docx",
      "section": 12,
      "title": "犯規及不正當行為",
      "time": "20-35s",
      "block": 146,
      "quote": "大家都聽過的「手觸球」也有學問！不是碰到手就算，而是要蓄意或是你的手讓身體不自然地變大才算犯規。",
      "videoId": "qVHbpXZaw1w",
      "videoTitle": "12. 犯規及不正當行為",
      "location": "足球規則腳本／12 犯規及不正當行為／20-35s旁白",
      "websiteLocation": "足球規則／1分鐘看懂足球規則／12. 犯規及不正當行為"
    },
    "alsoEvidence": [],
    "checked": "2026-11-28",
    "revision": "script-site-20261128e"
  },
  {
    "id": "R16",
    "domain": "rules",
    "category": "直接自由球不用再碰一人",
    "difficulty": "easy",
    "q": "球隊獲判直接自由球，你把球繞過人牆，直接射進對方球門，沒有其他人碰球，也沒有其他犯規。這球怎麼判？",
    "opts": [
      "進球有效",
      "不算，任何自由球都須先碰另一名球員",
      "由同一人原地重踢，直到有人碰到"
    ],
    "ans": 0,
    "explain": "自由球腳本與網站筆記都說明，直接自由球可以直接射入對方球門得分。先碰另一名球員才能得分，是間接自由球的條件，不能套用到這一球。",
    "hint": "先確認題目已經指定的是哪一種自由球。",
    "diagram": null,
    "site": {
      "page": "rules",
      "videoId": "Zl8kivUPk8E",
      "videoTitle": "13. 自由球"
    },
    "source": "https://www.theifab.com/laws/latest/free-kicks/",
    "evidence": {
      "kind": "script",
      "key": "rules-157",
      "file": "足球規則腳本.docx",
      "section": 13,
      "title": "自由球",
      "time": "05-20s",
      "block": 157,
      "quote": "看手勢是關鍵！ 裁判沒舉手，是「直接自由球」，可以直接射門得分；裁判單手高舉過頭，則是「間接自由球」，這球必須碰到別的人才能算進球喔！",
      "videoId": "Zl8kivUPk8E",
      "videoTitle": "13. 自由球",
      "location": "足球規則腳本／13 自由球／05-20s旁白",
      "websiteLocation": "足球規則／1分鐘看懂足球規則／13. 自由球"
    },
    "alsoEvidence": [],
    "checked": "2026-11-28",
    "revision": "script-site-20261128e"
  },
  {
    "id": "R17",
    "domain": "rules",
    "category": "裁判舉手後直接射進門",
    "difficulty": "medium",
    "q": "裁判已判間接自由球，並高舉一隻手臂示意。隊友卻直接把球踢進對方球門，中間沒有任何其他球員觸球。接下來應怎麼重開？",
    "opts": [
      "讓主罰方一直重踢，直到射門先碰到別人",
      "判給對方球門球，進球不算",
      "進球有效，由對方中圈開球"
    ],
    "ans": 1,
    "explain": "自由球腳本介紹，間接自由球若沒有碰到另一名球員就直接進入對方球門，進球不算，改判對方球門球。本題裁判已正確舉手示意，不能把它當直接自由球得分。",
    "hint": "把裁判手勢、觸球人數和進球後的重開方式連起來看。",
    "diagram": null,
    "site": {
      "page": "rules",
      "videoId": "Zl8kivUPk8E",
      "videoTitle": "13. 自由球"
    },
    "source": "https://www.theifab.com/laws/latest/free-kicks/",
    "evidence": {
      "kind": "script",
      "key": "rules-158",
      "file": "足球規則腳本.docx",
      "section": 13,
      "title": "自由球",
      "time": "20-35s",
      "block": 158,
      "quote": "如果間接自由球沒碰到人就飛進球門，進球是不算的，會改判「球門球」給對方重新開始！",
      "videoId": "Zl8kivUPk8E",
      "videoTitle": "13. 自由球",
      "location": "足球規則腳本／13 自由球／20-35s旁白",
      "websiteLocation": "足球規則／1分鐘看懂足球規則／13. 自由球"
    },
    "alsoEvidence": [
      {
        "kind": "script",
        "key": "rules-157",
        "file": "足球規則腳本.docx",
        "section": 13,
        "title": "自由球",
        "time": "05-20s",
        "block": 157,
        "quote": "看手勢是關鍵！ 裁判沒舉手，是「直接自由球」，可以直接射門得分；裁判單手高舉過頭，則是「間接自由球」，這球必須碰到別的人才能算進球喔！",
        "videoId": "Zl8kivUPk8E",
        "videoTitle": "13. 自由球",
        "location": "足球規則腳本／13 自由球／05-20s旁白",
        "websiteLocation": "足球規則／1分鐘看懂足球規則／13. 自由球"
      }
    ],
    "checked": "2026-11-28",
    "revision": "script-site-20261128e"
  },
  {
    "id": "R18",
    "domain": "rules",
    "category": "進攻方能貼著三人人牆嗎",
    "difficulty": "medium",
    "q": "對手排成三人人牆，你想擋守門員視線，站到圖中距人牆只有0.5公尺的位置。自由球還沒踢出，應怎麼調整？",
    "opts": [
      "留在原位，只有防守方才有距離限制",
      "退到距離人牆九點一五公尺，否則一定違規",
      "退開到距離人牆至少一公尺"
    ],
    "ans": 2,
    "explain": "腳本說明，防守方有三人或以上組成人牆時，進攻球員須距離人牆至少一公尺。九點一五公尺是防守方通常須離球的距離，不是這題進攻球員到人牆的距離。",
    "hint": "這題在量你到人牆的距離，並不是人牆到足球的距離。",
    "diagram": "wall",
    "site": {
      "page": "rules",
      "videoId": "Zl8kivUPk8E",
      "videoTitle": "13. 自由球"
    },
    "source": "https://www.theifab.com/laws/latest/free-kicks/",
    "evidence": {
      "kind": "script",
      "key": "rules-159",
      "file": "足球規則腳本.docx",
      "section": 13,
      "title": "自由球",
      "time": "35-50s",
      "block": 159,
      "quote": "場上的社交距離： 踢自由球時，對手必須離球至少 9.15 公尺。而且如果防守方有 3 個人以上排成「人牆」，進攻方必須離這道牆 1 公尺遠，不能亂入喔！",
      "videoId": "Zl8kivUPk8E",
      "videoTitle": "13. 自由球",
      "location": "足球規則腳本／13 自由球／35-50s旁白",
      "websiteLocation": "足球規則／1分鐘看懂足球規則／13. 自由球"
    },
    "alsoEvidence": [],
    "checked": "2026-11-28",
    "revision": "script-site-20261128e"
  },
  {
    "id": "R19",
    "domain": "rules",
    "category": "補射前先退出罰球弧",
    "difficulty": "easy",
    "q": "隊友準備踢十二碼，你想等著補射。圖中你雖在禁區外、罰球點後方，卻仍站在罰球弧內。球踢出前，你還要怎麼調整？",
    "opts": [
      "退到距罰球點至少九點一五公尺的位置",
      "原地不動，只要在禁區外就符合全部條件",
      "站到任一條禁區線上，不必再量距離"
    ],
    "ans": 0,
    "explain": "罰球點球腳本說，其他球員須在禁區外，並離罰球點至少九點一五公尺；網站罰球弧說明也補充罰球點後方的要求。圖中球員雖已在禁區外，仍離罰球點太近，需要退開。",
    "hint": "罰球弧用來提醒哪一段距離？",
    "diagram": "penalty-arc",
    "site": {
      "page": "rules",
      "videoId": "W3KJwuEmz2k",
      "videoTitle": "14. 罰球點球"
    },
    "source": "https://www.theifab.com/laws/latest/the-penalty-kick/",
    "evidence": {
      "kind": "script",
      "key": "rules-171",
      "file": "足球規則腳本.docx",
      "section": 14,
      "title": "罰球點球",
      "time": "25-40s",
      "block": 171,
      "quote": "規則規定，除了主罰者與守門員，其他球員必須待在罰球區域外，且距離罰球點至少 9.15 公尺。",
      "videoId": "W3KJwuEmz2k",
      "videoTitle": "14. 罰球點球",
      "location": "足球規則腳本／14 罰球點球／25-40s旁白",
      "websiteLocation": "足球規則／1分鐘看懂足球規則／14. 罰球點球"
    },
    "alsoEvidence": [
      {
        "location": "足球規則／互動球場／罰球弧",
        "quote": "罰球弧標示距離罰球點 9.15 公尺的範圍。除主罰者與守門員外，球員須在禁區外、罰球點後方，且離罰球點至少 9.15 公尺。",
        "file": "docs/pitch-data.js",
        "kind": "site",
        "lesson": {
          "page": "rules",
          "zone": "penalty-arc"
        }
      }
    ],
    "checked": "2026-11-28",
    "revision": "script-site-20261128e"
  },
  {
    "id": "R20",
    "domain": "rules",
    "category": "完成助跑後還能假射嗎",
    "difficulty": "easy",
    "q": "你主罰十二碼，已完成助跑、到達球前的起腳階段，打算假裝踢球又停下，等守門員先撲再射。依腳本介紹，這個做法可以嗎？",
    "opts": [
      "不可以，但這個動作一律直接出示紅牌",
      "不可以，完成助跑後的假射動作會受到黃牌警告",
      "可以，只要還沒有碰到球，任何起腳假動作都行"
    ],
    "ans": 1,
    "explain": "罰球點球腳本特別指出，完成助跑後不能使用假射動作，否則會受到黃牌警告。題目已把時間點限定在完成助跑後的起腳階段，不能只用還沒碰球就認定合法。",
    "hint": "重點在假動作發生的階段，而不只是球有沒有移動。",
    "diagram": null,
    "site": {
      "page": "rules",
      "videoId": "W3KJwuEmz2k",
      "videoTitle": "14. 罰球點球"
    },
    "source": "https://www.theifab.com/laws/latest/the-penalty-kick/",
    "evidence": {
      "kind": "script",
      "key": "rules-172",
      "file": "足球規則腳本.docx",
      "section": 14,
      "title": "罰球點球",
      "time": "40-50s",
      "block": 172,
      "quote": "哨聲響起後，球必須向前踢出。注意！球員在完成助跑後，絕對不可以使用假動作射門，否則會被黃牌警告喔！",
      "videoId": "W3KJwuEmz2k",
      "videoTitle": "14. 罰球點球",
      "location": "足球規則腳本／14 罰球點球／40-50s旁白",
      "websiteLocation": "足球規則／1分鐘看懂足球規則／14. 罰球點球"
    },
    "alsoEvidence": [],
    "checked": "2026-11-28",
    "revision": "script-site-20261128e"
  },
  {
    "id": "R21",
    "domain": "rules",
    "category": "界外球直接飛進球門",
    "difficulty": "easy",
    "q": "你用力擲出界外球，球直接飛進對方球門，中間沒碰到任何球員。隊友已開始慶祝，裁判應怎麼判？",
    "opts": [
      "進球有效，界外球也能直接得分",
      "不算進球，但由你在原處重擲一次",
      "不算進球，判對方球門球"
    ],
    "ans": 2,
    "explain": "擲球入場腳本說明，界外球不能直接射入對方球門得分；沒碰其他球員就直接進門，應判對方球門球。不是因為沒得分，就讓原隊重擲一次。",
    "hint": "這次用的是擲界外球，和用腳踢出的角球不同。",
    "diagram": null,
    "site": {
      "page": "rules",
      "videoId": "SMiKiETswpM",
      "videoTitle": "15. 擲球入場"
    },
    "source": "https://www.theifab.com/laws/latest/the-throw-in/",
    "evidence": {
      "kind": "script",
      "key": "rules-185",
      "file": "足球規則腳本.docx",
      "section": 15,
      "title": "擲球入場",
      "time": "45-55s",
      "block": 185,
      "quote": "這球能進嗎？ 擲界外球直接進對方球門不算進球，會判球門球；要是進了自家球門，則是判角球！",
      "videoId": "SMiKiETswpM",
      "videoTitle": "15. 擲球入場",
      "location": "足球規則腳本／15 擲球入場／45-55s旁白",
      "websiteLocation": "足球規則／1分鐘看懂足球規則／15. 擲球入場"
    },
    "alsoEvidence": [],
    "checked": "2026-11-28",
    "revision": "script-site-20261128e"
  },
  {
    "id": "R22",
    "domain": "rules",
    "category": "球門球還在禁區內能接嗎",
    "difficulty": "easy",
    "q": "你是後衛，守門員把放定的球門球短傳給你。球已踢出且明顯移動，但你和球都還在禁區內，對手原本在禁區外。現在能接嗎？",
    "opts": [
      "能，球已進入比賽",
      "不能，必須等球完全離開禁區",
      "不能，第一名接球者必須站在禁區外"
    ],
    "ans": 0,
    "explain": "球門球腳本與網站筆記都說，球踢出且明顯移動時就進入比賽，不必先離開禁區。因此同隊後衛可以在禁區內接球。踢出前須在禁區外等候的是對手。",
    "hint": "把球何時進入比賽，和對手原本要站哪裡分開看。",
    "diagram": "goal-kick-inside",
    "site": {
      "page": "rules",
      "videoId": "FejpZNqzoKg",
      "videoTitle": "16. 球門球"
    },
    "source": "https://www.theifab.com/laws/latest/the-goal-kick/",
    "evidence": {
      "kind": "script",
      "key": "rules-196",
      "file": "足球規則腳本.docx",
      "section": 16,
      "title": "球門球",
      "time": "15-30s",
      "block": 196,
      "quote": "開球規則： 球必須放定，由守方球員在球門區域（小框框）內任何一點踢出。只要球被踢到且「明顯移動」，比賽就正式開始！",
      "videoId": "FejpZNqzoKg",
      "videoTitle": "16. 球門球",
      "location": "足球規則腳本／16 球門球／15-30s旁白",
      "websiteLocation": "足球規則／1分鐘看懂足球規則／16. 球門球"
    },
    "alsoEvidence": [
      {
        "kind": "script",
        "key": "rules-197",
        "file": "足球規則腳本.docx",
        "section": 16,
        "title": "球門球",
        "time": "30-45s",
        "block": 197,
        "quote": "社交距離： 當球還沒踢出前，對手必須留在罰球區域（大框框）外面。如果不小心太早跑進去搶球，裁判可是會判重開的喔！",
        "videoId": "FejpZNqzoKg",
        "videoTitle": "16. 球門球",
        "location": "足球規則腳本／16 球門球／30-45s旁白",
        "websiteLocation": "足球規則／1分鐘看懂足球規則／16. 球門球"
      }
    ],
    "checked": "2026-11-28",
    "revision": "script-site-20261128e"
  },
  {
    "id": "R23",
    "domain": "rules",
    "category": "角球沒人碰也能進嗎",
    "difficulty": "easy",
    "q": "你從角球區合法踢出角球，球劃過弧線，沒碰任何人就直接進入對方球門，過程中沒有其他犯規。這球怎麼判？",
    "opts": [
      "不算，必須先由隊友觸球，否則一律重開角球",
      "進球有效，角球可直接射入對方球門得分",
      "不算，角球和界外球一樣不能直接得分"
    ],
    "ans": 1,
    "explain": "角球腳本明確介紹，角球可以直接射入對方球門得分。這和界外球、間接自由球的得分條件不同，不能把它們混成同一種重開方式。",
    "hint": "回想腳本特別介紹的角球直接進球。",
    "diagram": null,
    "site": {
      "page": "rules",
      "videoId": "r2MOkjPDzyY",
      "videoTitle": "17. 角球"
    },
    "source": "https://www.theifab.com/laws/latest/the-corner-kick/",
    "evidence": {
      "kind": "script",
      "key": "rules-209",
      "file": "足球規則腳本.docx",
      "section": 17,
      "title": "角球",
      "time": "15-25s",
      "block": 209,
      "quote": "神祕冷知識： 角球是可以直接射門得分的！但記得，只有射進對方球門才算喔！",
      "videoId": "r2MOkjPDzyY",
      "videoTitle": "17. 角球",
      "location": "足球規則腳本／17 角球／15-25s旁白",
      "websiteLocation": "足球規則／1分鐘看懂足球規則／17. 角球"
    },
    "alsoEvidence": [],
    "checked": "2026-11-28",
    "revision": "script-site-20261128e"
  },
  {
    "id": "R24",
    "domain": "rules",
    "category": "中場要把攻守接起來",
    "difficulty": "easy",
    "q": "教練發現球隊搶回球後常接不上前鋒，丟球後也攔不住對手。他要圖中串連前後場的球員加強訓練，哪組最符合網站的中場介紹？",
    "opts": [
      "只練門前射門與突破，把回防全部交給其他人",
      "只練門前撲救與手部接球，不必處理前場傳導",
      "攔截與持續跑動，搭配長短傳串連攻守"
    ],
    "ans": 2,
    "explain": "網站把中場介紹為連結防線與鋒線的角色，既要攔截對手進攻，也要策動攻勢，並需要長短傳能力與充沛體能。因此攔截、跑動與傳球的組合，最符合題目的攻守銜接需求。",
    "hint": "選一組同時照顧搶回球之前，以及搶回球之後的工作。",
    "diagram": "midfield",
    "site": {
      "page": "rules",
      "position": "midfielder"
    },
    "source": null,
    "evidence": {
      "location": "足球規則／球員位置／中場 (Midfielder)",
      "quote": "中場是球隊的「大腦與引擎」，負責連結防線與鋒線。他們不僅要攔截對手的進攻，還要策動己方的攻勢。優秀的中場球員具備寬廣的視野、精準的長短傳能力，以及充沛的體能，整場比賽的跑動距離通常是全隊最高。",
      "file": "docs/data.js",
      "kind": "site",
      "lesson": {
        "page": "rules",
        "position": "midfielder"
      }
    },
    "alsoEvidence": [],
    "checked": "2026-11-28",
    "revision": "script-site-20261128e"
  },
  {
    "id": "R25",
    "domain": "rules",
    "category": "前場施壓和邊路往返誰負責",
    "difficulty": "easy",
    "q": "教練希望前場有人先干擾對手出球，邊路也有人兼顧防守與插上。依網站的位置介紹，哪組主要分工最符合這兩個任務？",
    "opts": [
      "前鋒參與第一線壓迫；邊後衛在邊路防守並插上助攻",
      "前鋒只在門前等球；邊後衛獨自追到對方中路施壓",
      "前鋒退到自家禁區守候；邊後衛長駐對方禁區等射門"
    ],
    "ans": 0,
    "explain": "前鋒介紹寫到第一線防守壓迫，干擾對手從後場組織；後衛介紹則提到現代邊後衛的邊路攻守與插上助攻。題目要求同時完成這兩項任務，應把對應角色的分工接起來。",
    "hint": "先把前場干擾出球，和邊路攻守往返分成兩項任務。",
    "diagram": null,
    "site": {
      "page": "rules",
      "position": "forward"
    },
    "source": null,
    "evidence": {
      "location": "足球規則／球員位置／前鋒 (Forward / Striker)",
      "quote": "前鋒是球隊中最靠近對方球門的位置，核心任務就是「進球」與創造射門機會。他們需要極高的爆發速度、突破能力與精準的射門直覺。在現代足球戰術中，前鋒也必須參與第一線的防守壓迫，阻礙對手從後場組織進攻。",
      "file": "docs/data.js",
      "kind": "site",
      "lesson": {
        "page": "rules",
        "position": "forward"
      }
    },
    "alsoEvidence": [
      {
        "location": "足球規則／球員位置／後衛 (Defender)",
        "quote": "後衛是球隊防線的基石，主要任務是阻止對手靠近自家禁區與射門。他們需要強悍的身體對抗能力、出色的制空權（頭槌），以及冷靜的防守判斷。現代的邊後衛更被要求具備強大的插上助攻能力，能在邊路頻繁上下往返。",
        "file": "docs/data.js",
        "kind": "site",
        "lesson": {
          "page": "rules",
          "position": "defender"
        }
      }
    ],
    "checked": "2026-11-28",
    "revision": "script-site-20261128e"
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
    "revision": "script-site-20261128e",
    "evidence": {
      "location": "臺灣足球史／1910 - 1920年代：足球文明的傳入與萌芽／1914年",
      "quote": "英國宣教士萬榮華（Edward Band）出任臺南長老教中學校長，並在校園裡推廣英式足球。足球隨著他的推動進入這所學校，成為臺灣南部早期足球發展的一部分。 臺南長老教中學就是今天的長榮中學。後來的赴日足球交流與全島冠軍，都和這所學校有關；雖然不同時期使用的校名有所改變，仍可連著閱讀它的足球發展。",
      "file": "docs/data.js",
      "kind": "site",
      "lesson": {
        "page": "history",
        "era": "era1",
        "year": "1914年"
      }
    },
    "alsoEvidence": []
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
    "revision": "script-site-20261128e",
    "evidence": {
      "location": "臺灣足球史／1910 - 1920年代：足球文明的傳入與萌芽／1924年",
      "quote": "臺北二中校長河瀨半四郎開始在校內推廣足球，將足球作為學校的「校技」，也就是學校著重推動、具有校內特色的運動項目。這項運動因此與學校的發展連在一起。 臺北二中就是今天的成功高中。從北臺灣校園的足球活動，到長老教中學推廣英式足球，再到臺北二中將足球列為校技，可以讀到幾所學校各自推動足球的過程。",
      "file": "docs/data.js",
      "kind": "site",
      "lesson": {
        "page": "history",
        "era": "era1",
        "year": "1924年"
      }
    },
    "alsoEvidence": []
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
    "revision": "script-site-20261128e",
    "evidence": {
      "location": "臺灣足球史／1910 - 1920年代：足球文明的傳入與萌芽／1929年",
      "quote": "南部蹴球聯盟成立，並舉辦首屆「巴克禮盃」。這一年同時有了足球聯盟與盃賽，足球活動的組織形式也從個別學校延伸到地方聯盟。 前面幾所學校的推廣經驗，到了這裡有了不同規模的比賽。接著在臺北舉辦的全島蹴球大會，則進一步把賽事範圍擴展到全島。",
      "file": "docs/data.js",
      "kind": "site",
      "lesson": {
        "page": "history",
        "era": "era1",
        "year": "1929年"
      }
    },
    "alsoEvidence": []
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
    "revision": "script-site-20261128e",
    "evidence": {
      "location": "臺灣足球史／1930 - 1945年：日治時期的巔峰與戰時體制／1930年代",
      "quote": "1930 年代，長老教中學面對殖民政府對教會學校的管控。神社參拜的要求，與學校的基督教信仰發生衝突，師生和校方因此承受壓力。爭議也涉及校方讓步與後續的人事變動。 萬榮華在壓力下卸任校長，卸任後仍留校任職。這項人事變動，並不表示他當時就離開校園或離開臺灣。",
      "file": "docs/data.js",
      "kind": "site",
      "lesson": {
        "page": "history",
        "era": "era2",
        "year": "1930年代"
      }
    },
    "alsoEvidence": []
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
    "revision": "script-site-20261128e",
    "evidence": {
      "location": "臺灣足球史／1930 - 1945年：日治時期的巔峰與戰時體制／1940年",
      "quote": "1940 年，長榮中學取得全島冠軍，代表臺灣參加在南甲子園運動場舉行的正式全國大賽，也就是這裡所稱的「足球甲子園」。球隊先在臺灣贏得冠軍，再以前往日本出賽的方式，與其他學校競爭。 1934 年與神戶一中、廣島一中交手的赴日足球交流，和這次參加正式大會的經歷，分屬兩次行程。把兩次經歷依時間分開，才能說清楚長老教中學與長榮中學在不同時期的參賽情況。",
      "file": "docs/data.js",
      "kind": "site",
      "lesson": {
        "page": "history",
        "era": "era2",
        "year": "1940年"
      }
    },
    "alsoEvidence": []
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
    "revision": "script-site-20261128e",
    "evidence": {
      "location": "臺灣足球史／1946 - 1960年代：戰後初期與「港腳」金牌時代／1954、1958年",
      "quote": "以香港球員為主的中華民國代表隊，在 1954 年與 1958 年的亞運足球賽連續奪得金牌。「港腳」指的就是這些來自香港的球員，他們是當時代表隊的重要成員。 兩面金牌是這個時期的重要戰績，而球員來源也同樣關鍵。代表隊以什麼名義參賽、陣中球員來自哪裡，需要放在一起理解，才能說清楚當時的組隊方式。",
      "file": "docs/data.js",
      "kind": "site",
      "lesson": {
        "page": "history",
        "era": "era3",
        "year": "1954、1958年"
      }
    },
    "alsoEvidence": []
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
    "revision": "script-site-20261128e",
    "evidence": {
      "location": "臺灣足球史／1946 - 1960年代：戰後初期與「港腳」金牌時代／1963、1965年",
      "quote": "中華代表隊在 1963 年贏得馬來西亞「默迪卡盃」冠軍，1965 年則與韓國並列冠軍。這兩次成績，成為六○年代代表隊在國際賽場上的重要紀錄。 亞運與默迪卡盃是不同的比賽。前面的亞運金牌與這裡的默迪卡盃成績，分別屬於不同賽事；其中 1965 年的冠軍由兩隊共享。",
      "file": "docs/data.js",
      "kind": "site",
      "lesson": {
        "page": "history",
        "era": "era3",
        "year": "1963、1965年"
      }
    },
    "alsoEvidence": []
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
    "revision": "script-site-20261128e",
    "evidence": {
      "location": "臺灣足球史／1946 - 1960年代：戰後初期與「港腳」金牌時代／1960年代後期",
      "quote": "1960 年代後期，西德教練克朗瑪（Dettmar Cramer）來臺指導，帶來海外足球訓練與教練培育的經驗。除了舉辦比賽，教練的交流與培訓，也是這段時期足球發展的一部分。",
      "file": "docs/data.js",
      "kind": "site",
      "lesson": {
        "page": "history",
        "era": "era3",
        "year": "1960年代後期"
      }
    },
    "alsoEvidence": []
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
    "revision": "script-site-20261128e",
    "evidence": {
      "location": "臺灣足球史／1970 - 1980年代：外交轉折與「木蘭」奇蹟／1977年",
      "quote": "木蘭女足在臺北贏得第二屆亞洲盃女子足球賽冠軍。球隊在正式成軍之後，取得了這項國際賽事的成績，亞洲盃冠軍也成為這段女足發展的重要一頁。 這屆比賽的舉辦地就在臺北，臺灣既是賽事的主辦地，木蘭女足也在這裡奪冠。之後同樣在臺北舉行的世界女子足球邀請賽，則是另一項不同的國際賽事。",
      "file": "docs/data.js",
      "kind": "site",
      "lesson": {
        "page": "history",
        "era": "era4",
        "year": "1977年"
      }
    },
    "alsoEvidence": []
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
    "revision": "script-site-20261128e",
    "evidence": {
      "location": "臺灣足球史／1970 - 1980年代：外交轉折與「木蘭」奇蹟／1974年",
      "quote": "中華足協被逐出亞洲足球聯盟（AFC），代表隊參與國際賽事的組織環境隨之改變。離開亞足聯後，代表隊一度轉往大洋洲參賽，直到 1989 年重返亞足聯。 離開亞洲、轉往大洋洲與重返亞洲，是不同階段的變化。這段經歷常被稱為「大洋洲流浪」，但期間的組織身分與參賽方向並非始終相同。",
      "file": "docs/data.js",
      "kind": "site",
      "lesson": {
        "page": "history",
        "era": "era4",
        "year": "1974年"
      }
    },
    "alsoEvidence": []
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
    "revision": "script-site-20261128e",
    "evidence": {
      "location": "臺灣足球史／1990年代至今：全球化潮流與俱樂部崛起／1989年",
      "quote": "臺灣以「中華台北」名義重返亞洲足球聯盟，結束前面離開亞足聯、轉往大洋洲的那段歷程。代表隊的國際足球組織身分，也在這裡出現一次轉折。 這一段雖然以「1990 年代至今」為題，仍從 1989 年的重返亞足聯談起。這項轉折銜接了前後兩個時期，也交代了之後代表隊參與亞洲足球賽事的背景。",
      "file": "docs/data.js",
      "kind": "site",
      "lesson": {
        "page": "history",
        "era": "era5",
        "year": "1989年"
      }
    },
    "alsoEvidence": []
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
    "revision": "script-site-20261128e",
    "evidence": {
      "location": "臺灣足球史／1970 - 1980年代：外交轉折與「木蘭」奇蹟／1980年代後期",
      "quote": "1980 年代後期，周台英赴西德球隊效力，把她的足球生涯從代表隊賽事延伸到海外聯賽。她的旅外經歷，是臺灣選手前往海外球隊發展的重要紀錄。 前面的女足紀事主要圍繞成軍、亞洲盃與邀請賽，到了這裡，焦點轉向選手個人的旅外發展。",
      "file": "docs/data.js",
      "kind": "site",
      "lesson": {
        "page": "history",
        "era": "era4",
        "year": "1980年代後期"
      }
    },
    "alsoEvidence": []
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
    "revision": "script-site-20261128e",
    "evidence": {
      "location": "臺灣足球史／1990年代至今：全球化潮流與俱樂部崛起／2004年",
      "quote": "臺灣主辦 FIFA 五人制足球世界盃，賽事在臺大與林口體育館舉行。這是五人制足球的國際賽事，與前面日韓主辦的世界盃，屬於不同類型的足球比賽。 從 2002 年的觀賽熱潮到這次承辦賽事，臺灣與國際足球的接觸有了不同形式。除了關注在海外舉行的比賽，觀眾也能在臺灣的比賽場館觀看國際球隊交手。",
      "file": "docs/data.js",
      "kind": "site",
      "lesson": {
        "page": "history",
        "era": "era5",
        "year": "2004年"
      }
    },
    "alsoEvidence": []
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
    "revision": "script-site-20261128e",
    "evidence": {
      "location": "臺灣足球史／1990年代至今：全球化潮流與俱樂部崛起／2009 - 2011年",
      "quote": "中華足協發現並徵召華裔職業球員陳昌源（Xavier Chen），讓具有海外職業足球經歷的球員加入代表隊。從徵召到出賽，他原有的職業生涯也與代表隊的比賽產生交集。 2011 年世界盃資格賽對上馬來西亞，這場比賽吸引約一萬五千名觀眾進場，陳昌源在下半場踢進十二碼罰球。海外球員加入、場上取得進球，以及大批球迷到場觀賽，共同構成了這場比賽受到關注的經過。",
      "file": "docs/data.js",
      "kind": "site",
      "lesson": {
        "page": "history",
        "era": "era5",
        "year": "2009 - 2011年"
      }
    },
    "alsoEvidence": []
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
    "revision": "script-site-20261128e",
    "evidence": {
      "location": "臺灣足球史／1990年代至今：全球化潮流與俱樂部崛起／2012年",
      "quote": "陳柏良加盟深圳紅鑽，前往中國聯賽發展職業生涯。臺灣本土球員到海外球隊效力，也逐漸成為這個時期的足球生涯選擇之一。 前面陳昌源的徵召，是海外背景球員加入代表隊；陳柏良的加盟，則是本土球員前往海外聯賽發展。兩種不同方向的球員流動，都出現在這段時期的臺灣足球之中。",
      "file": "docs/data.js",
      "kind": "site",
      "lesson": {
        "page": "history",
        "era": "era5",
        "year": "2012年"
      }
    },
    "alsoEvidence": []
  },
  {
    "id": "L01",
    "domain": "leagues",
    "category": "英超Big6缺了哪一隊",
    "difficulty": "easy",
    "q": "你收集影片介紹的英超傳統Big6球隊卡，已經有曼聯、曼城、切爾西、阿森納和利物浦。還差哪一隊才是這六支？",
    "opts": [
      "熱刺",
      "多特蒙德",
      "馬賽"
    ],
    "ans": 0,
    "explain": "英超腳本列出的Big6是曼聯、曼城、切爾西、阿森納、利物浦與熱刺。這個稱呼指傳統豪門群體，不能直接當作每一季積分榜前六名。",
    "hint": "找的是英超影片列出的第六支傳統豪門，不是最近排名第六的球隊。",
    "diagram": null,
    "site": {
      "page": "leagues",
      "videoId": "ikM-KCzl1wQ",
      "videoTitle": "英超介紹",
      "tab": "premier"
    },
    "source": "https://www.premierleague.com/en/news/4322001",
    "evidence": {
      "kind": "script",
      "key": "leagues-36",
      "file": "歐洲五大聯賽.docx",
      "section": 3,
      "title": "英格蘭超級足球聯賽",
      "time": "15-25s",
      "block": 36,
      "quote": "這裡有你一定聽過的「 Big 6」豪門：曼聯、曼城、切爾西、阿森納、利物浦還有熱刺。",
      "videoId": "ikM-KCzl1wQ",
      "videoTitle": "英超介紹",
      "location": "歐洲五大聯賽／3 英格蘭超級足球聯賽／15-25s旁白",
      "websiteLocation": "五大聯賽／英超／英超介紹"
    },
    "alsoEvidence": [],
    "checked": "2026-11-28",
    "revision": "script-site-20261128e"
  },
  {
    "id": "L02",
    "domain": "leagues",
    "category": "創造機會與完成射門",
    "difficulty": "easy",
    "q": "你想剪一段英超觀賽筆記，呈現影片介紹的兩種球星分工。依腳本對費爾南德斯與哈蘭德的描述，哪組鏡頭搭配最合適？",
    "opts": [
      "費爾南德斯靠界外球發動，哈蘭德在後場以長傳組織",
      "費爾南德斯傳出助攻機會，哈蘭德接應完成射門",
      "費爾南德斯負責禁區終結，哈蘭德掌握中場傳球節奏"
    ],
    "ans": 1,
    "explain": "英超腳本把費爾南德斯介紹為能送出精準助攻的創造者，把哈蘭德介紹為進球好手。觀賽時可以分別追蹤機會如何被創造，以及射門如何完成；這是在辨認影片介紹的分工。",
    "hint": "回想影片把誰和助攻連在一起，把誰和進球連在一起。",
    "diagram": null,
    "site": {
      "page": "leagues",
      "videoId": "ikM-KCzl1wQ",
      "videoTitle": "英超介紹",
      "tab": "premier"
    },
    "source": null,
    "evidence": {
      "kind": "script",
      "key": "leagues-38",
      "file": "歐洲五大聯賽.docx",
      "section": 3,
      "title": "英格蘭超級足球聯賽",
      "time": "35-45s",
      "block": 38,
      "quote": "這裡星光熠熠！有進球如麻的機器哈蘭德，還有能送出精準助攻的創造大師布魯諾·費爾南德斯。",
      "videoId": "ikM-KCzl1wQ",
      "videoTitle": "英超介紹",
      "location": "歐洲五大聯賽／3 英格蘭超級足球聯賽／35-45s旁白",
      "websiteLocation": "五大聯賽／英超／英超介紹"
    },
    "alsoEvidence": [],
    "checked": "2026-11-28",
    "revision": "script-site-20261128e"
  },
  {
    "id": "L03",
    "domain": "leagues",
    "category": "國家德比的球票",
    "difficulty": "easy",
    "q": "朋友說要帶你去看西甲的國家德比。訂票時看到三組對戰，應選哪一組？",
    "opts": [
      "皇家馬德里對馬德里競技",
      "巴塞隆納對西班牙人",
      "皇家馬德里對巴塞隆納"
    ],
    "ans": 2,
    "explain": "西甲腳本與網站都介紹，皇家馬德里與巴塞隆納之間的對決稱為國家德比。訂票時要核對這兩支球隊，不能只看它們是不是西班牙球隊。",
    "hint": "回想影片一左一右介紹的兩大豪門。",
    "diagram": null,
    "site": {
      "page": "leagues",
      "videoId": "2vh6gLm6Rmc",
      "videoTitle": "西甲介紹",
      "tab": "laliga"
    },
    "source": null,
    "evidence": {
      "kind": "script",
      "key": "leagues-19",
      "file": "歐洲五大聯賽.docx",
      "section": 2,
      "title": "西班牙甲級足球聯賽",
      "time": "25-35s",
      "block": 19,
      "quote": "他們之間的對決被稱為「國家德比」，是足球界每賽季必看的巔峰之戰！",
      "videoId": "2vh6gLm6Rmc",
      "videoTitle": "西甲介紹",
      "location": "歐洲五大聯賽／2 西班牙甲級足球聯賽／25-35s旁白",
      "websiteLocation": "五大聯賽／西甲／西甲介紹"
    },
    "alsoEvidence": [],
    "checked": "2026-11-28",
    "revision": "script-site-20261128e"
  },
  {
    "id": "L04",
    "domain": "leagues",
    "category": "西甲不只看最後一腳",
    "difficulty": "medium",
    "q": "朋友看西甲時只記錄誰射門，想進一步看懂影片所說的細膩控球與戰術配合。依網站的提示，最適合加上哪個觀察任務？",
    "opts": [
      "追蹤中場如何透過短傳調整進攻節奏",
      "追蹤前鋒丟球後在什麼位置發動壓迫",
      "追蹤後衛防守高球時的爭頂與落點判斷"
    ],
    "ans": 0,
    "explain": "網站西甲頁明確建議觀察中場如何透過短傳調整節奏，腳本也強調控球與戰術配合。把注意力從最後射門往前拉，才能看見進攻過程中的傳球組織。",
    "hint": "這次想補看的，是射門之前球隊如何組織。",
    "diagram": null,
    "site": {
      "page": "leagues",
      "tab": "laliga",
      "videoId": "2vh6gLm6Rmc",
      "videoTitle": "西甲介紹"
    },
    "source": null,
    "evidence": {
      "location": "五大聯賽／西甲",
      "quote": "西班牙甲級聯賽 (La Liga) 控球節奏 · 邊路突破 看西甲時，可以留意中場如何透過短傳調整節奏，邊鋒又如何用假動作、變速和內切製造空間。皇家馬德里與巴塞隆納的交手稱為「國家德比」。 代表球星： 頂尖前鋒 姆巴佩、天才少年 亞馬爾 觀看西甲介紹",
      "file": "docs/index.html",
      "kind": "site",
      "lesson": {
        "page": "leagues",
        "tab": "laliga"
      }
    },
    "alsoEvidence": [
      {
        "kind": "script",
        "key": "leagues-21",
        "file": "歐洲五大聯賽.docx",
        "section": 2,
        "title": "西班牙甲級足球聯賽",
        "time": "45-55s",
        "block": 21,
        "quote": "不同於英超的高強度對抗，西甲更注重細膩的控球與戰術配合，像是在球場上跳舞一樣。",
        "videoId": "2vh6gLm6Rmc",
        "videoTitle": "西甲介紹",
        "location": "歐洲五大聯賽／2 西班牙甲級足球聯賽／45-55s旁白",
        "websiteLocation": "五大聯賽／西甲／西甲介紹"
      }
    ],
    "checked": "2026-11-28",
    "revision": "script-site-20261128e"
  },
  {
    "id": "L05",
    "domain": "leagues",
    "category": "拜仁與多特的國內聯賽",
    "difficulty": "easy",
    "q": "球迷旅行的門票寫著拜仁慕尼黑對多特蒙德，而且註明是國內頂級聯賽。這張票對應哪個聯賽？",
    "opts": [
      "義甲Serie A",
      "德甲Bundesliga",
      "英超Premier League"
    ],
    "ans": 1,
    "explain": "網站德甲頁列出拜仁慕尼黑與多特蒙德，德甲腳本也介紹這兩支球隊。題目已限定國內頂級聯賽，因此應選德國甲級聯賽Bundesliga。",
    "hint": "先認出這兩支球隊，再對上它們的國內聯賽。",
    "diagram": null,
    "site": {
      "page": "leagues",
      "tab": "bundesliga",
      "videoId": "-sQf5PtxS1I",
      "videoTitle": "德甲介紹"
    },
    "source": null,
    "evidence": {
      "location": "五大聯賽／德甲",
      "quote": "德國甲級聯賽 (Bundesliga) 快速推進 · 前場跑位 看德甲時，可以留意搶回球權後的快速推進、前鋒的跑位，以及守門員如何參與後場傳球。拜仁慕尼黑與多特蒙德都是常見的入門觀賽選擇。 代表球星： 頂尖神射手 哈里·凱恩 觀看德甲介紹",
      "file": "docs/index.html",
      "kind": "site",
      "lesson": {
        "page": "leagues",
        "tab": "bundesliga"
      }
    },
    "alsoEvidence": [
      {
        "kind": "script",
        "key": "leagues-4",
        "file": "歐洲五大聯賽.docx",
        "section": 1,
        "title": "歐洲五大聯賽",
        "time": "05-15s",
        "block": 4,
        "quote": "這五大聯賽分別是：商業最成功的英超、技術流的西甲、重防守的義甲、進球火熱的德甲，還有球星雲集的法甲。",
        "videoId": "vktjlaI_xu4",
        "videoTitle": "五大聯賽總覽",
        "location": "歐洲五大聯賽／1 歐洲五大聯賽／05-15s旁白",
        "websiteLocation": "五大聯賽／總覽／五大聯賽總覽"
      },
      {
        "kind": "script",
        "key": "leagues-73",
        "file": "歐洲五大聯賽.docx",
        "section": 5,
        "title": "德國足球甲級聯賽",
        "time": "15-25s",
        "block": 73,
        "quote": "這裡有霸主拜仁慕尼黑，以及擁有超狂主場氣氛的多特蒙德。",
        "videoId": "-sQf5PtxS1I",
        "videoTitle": "德甲介紹",
        "location": "歐洲五大聯賽／5 德國足球甲級聯賽／15-25s旁白",
        "websiteLocation": "五大聯賽／德甲／德甲介紹"
      }
    ],
    "checked": "2026-11-28",
    "revision": "script-site-20261128e"
  },
  {
    "id": "L06",
    "domain": "leagues",
    "category": "球迷希望能參與俱樂部決策",
    "difficulty": "medium",
    "q": "一位德國球迷希望俱樂部引入資金後，會員仍能參與球隊方向的決策。德甲影片提到哪個制度，最直接和這個目標有關？",
    "opts": [
      "財務公平規則",
      "聯賽升降級制度",
      "50+1制度"
    ],
    "ans": 2,
    "explain": "德甲腳本把50+1與球迷參與俱樂部決策連在一起。這項制度的重點是會員協會保有控制球隊方向的權利，不能理解成每位一般觀眾都直接擁有球隊，或只要買票就能決定陣容。",
    "hint": "找和俱樂部決策參與有關的制度，而不是場上的成績紀錄。",
    "diagram": null,
    "site": {
      "page": "leagues",
      "videoId": "-sQf5PtxS1I",
      "videoTitle": "德甲介紹",
      "tab": "bundesliga"
    },
    "source": "https://www.bundesliga.com/en/faq/what-are-the-rules-and-regulations-of-soccer/50-1-fifty-plus-one-german-football-soccer-rule-explained-ownership-22832/",
    "evidence": {
      "kind": "script",
      "key": "leagues-76",
      "file": "歐洲五大聯賽.docx",
      "section": 5,
      "title": "德國足球甲級聯賽",
      "time": "45-55s",
      "block": 76,
      "quote": "這都要歸功於著名的「50+1」制度，讓球隊真正屬於球迷而非金主。",
      "videoId": "-sQf5PtxS1I",
      "videoTitle": "德甲介紹",
      "location": "歐洲五大聯賽／5 德國足球甲級聯賽／45-55s旁白",
      "websiteLocation": "五大聯賽／德甲／德甲介紹"
    },
    "alsoEvidence": [
      {
        "kind": "script",
        "key": "leagues-75",
        "file": "歐洲五大聯賽.docx",
        "section": 5,
        "title": "德國足球甲級聯賽",
        "time": "35-45s",
        "block": 75,
        "quote": "德甲場均上座率全球第一，因為門票親民，球迷甚至能參與俱樂部決策！",
        "videoId": "-sQf5PtxS1I",
        "videoTitle": "德甲介紹",
        "location": "歐洲五大聯賽／5 德國足球甲級聯賽／35-45s旁白",
        "websiteLocation": "五大聯賽／德甲／德甲介紹"
      }
    ],
    "checked": "2026-11-28",
    "revision": "script-site-20261128e"
  },
  {
    "id": "L07",
    "domain": "leagues",
    "category": "義甲球衣上的兩顆金星",
    "difficulty": "medium",
    "q": "你看到一件義甲球隊球衣，胸前繡著兩顆金星，想知道這和球隊的聯賽歷史有什麼關係。依影片介紹的金星傳統，至少代表哪項成績？",
    "opts": [
      "累積至少二十次聯賽冠軍",
      "剛好只有兩次聯賽冠軍",
      "同一季踢進二十顆球"
    ],
    "ans": 0,
    "explain": "義甲腳本介紹，每十次聯賽冠軍可繡一顆金星；兩顆星代表至少已達二十冠的里程碑。它不是當季進球數，也不能僅靠星數判定球隊現在剛好有幾冠。",
    "hint": "金星對應的是累積聯賽冠軍，而不是單季的進球。",
    "diagram": null,
    "site": {
      "page": "leagues",
      "videoId": "ykQ1CmBEgk0",
      "videoTitle": "義甲介紹",
      "tab": "seriea"
    },
    "source": "https://www.inter.it/en/news/scudetto-inter-history-second-star",
    "evidence": {
      "kind": "script",
      "key": "leagues-54",
      "file": "歐洲五大聯賽.docx",
      "section": 4,
      "title": "義大利甲級足球聯賽",
      "time": "15-25s",
      "block": 54,
      "quote": "注意球衣上的金星了嗎？在義甲，每拿 10 次冠軍就能繡一顆星！尤文圖斯有 3 顆，國米 2 顆，AC 米蘭 1 顆。",
      "videoId": "ykQ1CmBEgk0",
      "videoTitle": "義甲介紹",
      "location": "歐洲五大聯賽／4 義大利甲級足球聯賽／15-25s旁白",
      "websiteLocation": "五大聯賽／義甲／義甲介紹"
    },
    "alsoEvidence": [],
    "checked": "2026-11-28",
    "revision": "script-site-20261128e"
  },
  {
    "id": "L08",
    "domain": "leagues",
    "category": "朋友說要看小世界盃",
    "difficulty": "easy",
    "q": "朋友邀你追小世界盃，你原本以為又是國家隊大賽。依這支短影音的介紹，他其實指的是哪個俱樂部聯賽？",
    "opts": [
      "法甲Ligue 1",
      "義甲Serie A",
      "西甲La Liga"
    ],
    "ans": 1,
    "explain": "義甲腳本以小世界盃這個稱呼帶出義甲的聯賽歷史與文化。這裡介紹的是義大利的俱樂部聯賽，不能把這個稱呼直接當成FIFA世界盃賽事。",
    "hint": "回想哪支聯賽影片用小世界盃作為開場。",
    "diagram": null,
    "site": {
      "page": "leagues",
      "videoId": "ykQ1CmBEgk0",
      "videoTitle": "義甲介紹",
      "tab": "seriea"
    },
    "source": null,
    "evidence": {
      "kind": "script",
      "key": "leagues-52",
      "file": "歐洲五大聯賽.docx",
      "section": 4,
      "title": "義大利甲級足球聯賽",
      "time": "00-05s",
      "block": 52,
      "quote": "聽說過足球界的「小世界盃」嗎？那就是防守與戰術的最高殿堂——義甲！",
      "videoId": "ykQ1CmBEgk0",
      "videoTitle": "義甲介紹",
      "location": "歐洲五大聯賽／4 義大利甲級足球聯賽／00-05s旁白",
      "websiteLocation": "五大聯賽／義甲／義甲介紹"
    },
    "alsoEvidence": [],
    "checked": "2026-11-28",
    "revision": "script-site-20261128e"
  },
  {
    "id": "L09",
    "domain": "leagues",
    "category": "球探想找新星搖籃",
    "difficulty": "easy",
    "q": "你扮演球探實習生，想從影片稱為超級新星搖籃的聯賽，長期觀察年輕球員的成長。應先查哪個國家的頂級聯賽？",
    "opts": [
      "義大利的義甲",
      "西班牙的西甲",
      "法國的法甲"
    ],
    "ans": 2,
    "explain": "法甲腳本以超級新星搖籃介紹這個聯賽，網站總覽也把法甲對應到法國。這項觀賽方向是追蹤年輕球員如何發展，而不是保證每一名新秀日後都會成為巨星。",
    "hint": "把影片對聯賽的稱呼，和網站列出的國家對起來。",
    "diagram": null,
    "site": {
      "page": "leagues",
      "videoId": "kr-rPsLtphQ",
      "videoTitle": "法甲介紹",
      "tab": "ligue1"
    },
    "source": null,
    "evidence": {
      "kind": "script",
      "key": "leagues-89",
      "file": "歐洲五大聯賽.docx",
      "section": 6,
      "title": "法國甲級足球聯賽",
      "time": "00-05s",
      "block": 89,
      "quote": "想在球星成名之前就先認識他們嗎？那你一定要關注被譽為「超級新星搖籃」的——法甲！",
      "videoId": "kr-rPsLtphQ",
      "videoTitle": "法甲介紹",
      "location": "歐洲五大聯賽／6 法國甲級足球聯賽／00-05s旁白",
      "websiteLocation": "五大聯賽／法甲／法甲介紹"
    },
    "alsoEvidence": [
      {
        "location": "五大聯賽／法甲",
        "quote": "法國甲級聯賽 (Ligue 1) 一對一 · 位置流動 看法甲時，可以留意邊路的一對一、對抗後如何護球，以及年輕球員的跑位。以登貝萊為例，左右腳都能處理球，讓防守者難以預測他要走外線還是內切。 代表新銳： 速度極快 登貝萊、年輕新銳 巴爾科拉 觀看法甲介紹",
        "file": "docs/index.html",
        "kind": "site",
        "lesson": {
          "page": "leagues",
          "tab": "ligue1"
        }
      }
    ],
    "checked": "2026-11-28",
    "revision": "script-site-20261128e"
  },
  {
    "id": "L10",
    "domain": "leagues",
    "category": "只防登貝萊一邊夠嗎",
    "difficulty": "easy",
    "q": "你準備防守登貝萊，只研究封住內切的方法，外側空間卻完全沒準備。依網站對他的介紹，賽前功課還應補上什麼？",
    "opts": [
      "同時準備應對外線與內切，因為他左右腳都能處理球",
      "只研究其中一隻腳，另一側持球可以完全不看",
      "只守中路，不必留意他在邊路的一對一"
    ],
    "ans": 0,
    "explain": "網站法甲頁明確介紹，登貝萊左右腳都能處理球，使防守者難以預測外線或內切的選擇。因此防守準備應同時留意兩個突破方向。",
    "hint": "回想頁面為什麼把左右腳能力，和兩個突破方向一起介紹。",
    "diagram": null,
    "site": {
      "page": "leagues",
      "tab": "ligue1"
    },
    "source": null,
    "evidence": {
      "location": "五大聯賽／法甲",
      "quote": "法國甲級聯賽 (Ligue 1) 一對一 · 位置流動 看法甲時，可以留意邊路的一對一、對抗後如何護球，以及年輕球員的跑位。以登貝萊為例，左右腳都能處理球，讓防守者難以預測他要走外線還是內切。 代表新銳： 速度極快 登貝萊、年輕新銳 巴爾科拉 觀看法甲介紹",
      "file": "docs/index.html",
      "kind": "site",
      "lesson": {
        "page": "leagues",
        "tab": "ligue1"
      }
    },
    "alsoEvidence": [],
    "checked": "2026-11-28",
    "revision": "script-site-20261128e"
  }
];
  root.FootballQuizData=bank;
  if(typeof module!=='undefined'&&module.exports)module.exports=bank;
})(typeof window!=='undefined'?window:globalThis);
