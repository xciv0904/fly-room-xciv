/* Firsthand records stay in REVIEWS. New answers are practice drafts, not transcripts. */
window.JXData=(()=>{
  const rows=s=>s.trim().split('\n').map(x=>x.split('|'));
  const checks=['確認 104 履歷、照片與派飛基地','中文自傳','英文自傳','中文影片 30 秒','英文影片 30 秒','確認 YouTube 權限與附件連結','已完成投遞','面試文件備妥'];
  const intros=[
    ['您好，我是張萱利。在凱悅嘉軒飯店櫃檯，我注意到一位準媽媽站得不太舒服，就準備了靠枕，也幫她安排靠近電梯的房間。入住只要幾分鐘，但那段路，她每次回房都要走。我想把這份細心帶到星宇航空。謝謝。','Hello, I’m Shelly Chang. At Hyatt Place, I helped guests in English and Korean. During one busy shift, I promised a caller I’d get back to them. I wrote down the request, helped the guests in line with my team, and called back as promised. That’s how I’d earn passengers’ trust at STARLUX. Thank you.'],
    ['您好，我是張萱利。我在韓國中央大學交換過一學期，後來也在飯店用韓語接待旅客。自己在國外生活過，我知道能用熟悉的語言多問一句，會讓人安心許多。我希望把這份體會帶到星宇航空，和組員一起照顧每位旅客。','Hello, I’m Shelly Chang. At Hyatt Place, I noticed a pregnant guest seemed uncomfortable standing at the desk. I offered her a cushion and arranged a room near the elevator. That meant a shorter walk every time she came back. I’d love to bring that same attention to detail to STARLUX. Thank you.']
  ];
  const real=rows(`在加拿大有什麼難忘的經驗？|Tell us about your experience in Canada.|在加拿大營隊，有些同學來自魁北克，母語是法文。我們一起學英文，這讓我學會先問旅客習慣哪種語言。|Some of my classmates in Canada were from Quebec. We were all learning English together. It taught me to ask what language a guest prefers instead of guessing.
用英文描述舞蹈教室這張圖。|Tell a story about the dancer in this picture.|她可能在準備表演。看到她練習，我想到自己反覆練韓文，直到能用來接待旅客。|A woman is practicing in a dance studio. She might be preparing for a show. It reminds me of studying Korean and how rewarding it felt to use it with a guest.
你的韓文有考證照嗎？|Do you have a Korean language certificate?|我在韓國中央大學交換一學期，已取得 TOPIK 4 級，也用韓文接待過飯店旅客。遇到不確定的重要資訊，我會再確認。|I spent a semester at Chung-Ang University and earned TOPIK Level 4. I’ve used Korean with hotel guests. If I’m unsure about an important detail, I check it before passing it on.
工作上曾有哪些不足？|What did you struggle with at work?|剛進飯店時，我太專注眼前的細節，有時反而拖慢速度。後來我先判斷急迫性，記下要回覆的事情，再和同事分工。|I used to spend too long getting one task just right. Now I check what needs attention first, write down my promises and agree with my team on who does what.
遇到情緒不好的客人怎麼辦？|How did you help an upset guest?|有位旅客因房型問題在櫃檯哭了。我們先聽她說，才知道她早上錯過班機。等她緩和後，我們把沙發整理成另一張床。|A guest started crying over a room issue. When we listened, we learned she’d already missed a flight that day. Once she felt calmer, we made up the sofa bed for her.
工作上還有什麼挑戰？|What other challenges have you faced?|房務下班後，住客反映地上有餅乾屑。我道歉後用吸塵器的細管清乾淨，再留下隔天複查的紀錄。|Housekeeping had gone home when a guest reported crumbs on the floor. I apologized, used the narrow vacuum attachment and left a note for housekeeping to check the room the next day.
工作不順會上網抱怨嗎？|Would you post about a difficult shift online?|不會，通常睡一覺心情就好很多。有需要討論的事，我會跟團隊說，也會保護旅客隱私。|No. A good night’s sleep usually helps me reset. If something needs to change, I’d raise it with my team and protect the guest’s privacy.
還有其他客訴嗎？|Can you give another example of a complaint?|我把迎賓禮交給會員的太太，卻沒確認本人了解禮遇。後來我致歉並重新說明。交付禮物和確認訊息傳達到位，兩件事都要做到。|I handed a welcome gift to a member’s wife without making sure he understood his benefits. I apologized and explained them to him. Giving the gift was only part of my job.
有沒有更難處理的經驗？|Have you handled a more difficult situation?|一位喝了酒的韓國旅客索取私人電話。我禮貌拒絕，提供櫃檯電話並提醒同行導遊留意，讓對方知道仍有正式管道可以求助。|A Korean guest who had been drinking asked for my personal number. I politely declined, offered the front desk number and alerted his tour guide. I wanted to keep a clear boundary while making help available.`);
  const extra=rows(`為什麼想加入星宇？|Why STARLUX?|我認同星宇把細節放進整段旅程。像安排靠近電梯的房間，每次回房都能少走一點。星宇飛釜山，我也期待用韓文協助不知如何開口的旅客。|I like how STARLUX pays attention to the whole journey. At Hyatt Place, a room near the elevator meant a shorter walk every time a guest came back. With STARLUX serving Busan, I’d also love to use Korean to help passengers ask for what they need.
和上次應徵相比，有什麼改變？|What has changed since your last application?|上次我只能估計韓文程度，現在取得 TOPIK 4 級。回看會員客訴，我也更清楚自己應確認本人了解權益。|I’ve earned TOPIK Level 4 since my last interview. Looking back at the complaint about the welcome gift, I can also explain exactly what I missed. I needed to check that the member understood his benefits.
為什麼從飯店轉到客艙？|Why move from a hotel to the cabin?|我喜歡照顧旅客，也希望學習如何在有限的空間裡和組員一起維護安全，這是我想承擔的新責任。|I enjoy helping travelers. I also want to learn to protect passengers in a confined space where the crew has to work closely together. That responsibility is what draws me to the cabin.
為什麼安排靠近電梯的房間？|Why did you choose a room near the elevator?|我看到她站著似乎不舒服。除了準備靠枕，我也想到她進出房間還要走好幾趟。|She seemed uncomfortable standing. A cushion helped at the desk, and a shorter walk would help each time she went back to her room.
如果沒有近電梯的房間呢？|What if no room near the elevator was available?|我會先詢問她最需要什麼，請她坐著休息，再說明現有選擇，避免承諾未確認的房間。|I’d offer her a seat, ask what would help most and check what rooms were available before promising a change.
在飛機上也能直接替人換位嗎？|Could you simply move a passenger on board?|我會先問需求，確認座位限制、安全狀況和組員安排，再說明可行的選項。|I’d ask what the passenger needs and check seat restrictions and safety requirements with my crew before offering a move.
怎麼確保來電旅客不被忘記？|How did you make sure you called back?|我先確認事情不急，說明會回電並記錄需求。現場緩和後，我回電處理完畢。|I checked that it could wait, told the caller I’d call back and wrote down the request. As soon as the rush eased, I followed through.
如果來電的是身體不舒服的旅客？|What if the caller felt unwell?|我會優先確認安全和地點，依工作程序立即請求支援，並請同事接手現場等候者。|I’d first establish where the caller was and whether there was immediate danger, get help under our procedures and ask a colleague to assist those waiting.
如果對方持續糾纏呢？|What if the guest kept insisting?|我會保持距離，清楚重申界線，請同事或主管支援，並依程序通報。|I’d keep a safe distance, repeat the boundary calmly and get support from a colleague or supervisor following our procedures.
哪一次疏失讓你改變做法？|What mistake changed how you work?|會員禮遇的經驗提醒我，資訊有沒有被理解和我有沒有說過一樣重要。我會留時間請對方確認。|The membership issue taught me to check understanding. I’d leave room for questions and make sure the guest had the information they needed.
如果韓文聽不懂怎麼辦？|What if you don’t understand a passenger’s Korean?|我會先用簡單的話重述確認，再請對方換個說法。涉及安全或重要資訊時，我會請組員協助確認。|I’d repeat what I understood, ask the passenger to rephrase and involve another crew member if a safety detail was unclear.
為什麼適合錄取你？|What would you bring to our crew?|在櫃檯我學會觀察，也學會分工後記得回頭確認。我想把這兩個習慣帶進客艙，並從頭學好安全程序。|I notice when someone needs help and follow through even when priorities shift. I’d bring those habits to the crew and learn the safety procedures from the ground up.`);
  const peer=rows(`如果沒去過台南與嘉義，還會推薦哪裡？|What other places would you recommend?|我會推薦台北，搭捷運就能把傳統市場和城市風景排在同一天。|I’d suggest Taipei. Visitors can explore a traditional market and enjoy the skyline on the same day by metro.
在 UNIQLO 工作時有協助過外國旅客嗎？|Have you helped overseas visitors at UNIQLO?|同組考生的經歷。練習時改問飯店，說明自己如何用韓文確認需求。|For my own example, I’d draw on my hotel experience. I’ve used Korean to help guests explain what they needed.`);
  const news=rows(`20261216|清邁冬季增班|冬季加開 51 班，旅客問自己的航班是否改時間，怎麼回答？|Does the added capacity change my departure time?|先看旅客的航班編號與日期，再查正式通知。增班消息本身不能用來判斷個別航班異動。|I’d check the flight number and date against the official update. Extra flights alone don’t mean your own departure time has changed.
20261123|APEX 機上娛樂獎|旅客不會使用娛樂系統，怎麼讓他自在？|How would you help someone use the entertainment system?|我會問對方想看什麼，示範一個操作，讓他自己試一次，再詢問是否需要協助。|I’d ask what they wanted to watch, show one step and let them try it. I’d check back without making them feel rushed.
20261117|大洋洲航線開賣|台北經雪梨至奧克蘭預計 2027/3/23 啟航，以 A330-900 執飛。怎麼向轉機旅客說明？|How would you help a traveler planning the new Oceania route?|先說明預計開航日及經停雪梨，再依機票和官方資訊確認銜接方式，不猜測入境或行李規定。|I’d clarify the planned launch date and Sydney stop, then check the itinerary and official guidance before explaining any connection.
20261025|台中直飛名古屋|台中出發對家庭旅客有什麼意義？|Why might a family prefer departing from Taichung?|對住在中部的家庭來說，可省下跨縣市接駁的時間，帶孩子與行李時也少一次轉乘。|For families in central Taiwan, a nearby departure can save a long transfer with children and luggage.
20260601|台北、台中直飛釜山|韓文能力可以怎麼用在客艙？|How would you use Korean on a Busan flight?|我會先用韓文問旅客哪裡需要說明，聽完再重述確認。涉及安全的內容若不確定，會先找組員核實。|I’d ask in Korean what needs clarification, then repeat the request to confirm it. I’d check any uncertain safety detail with my crew.`);
  const chains=[
    ['飯店客訴與專業界線','r4','r7','r8','x8','x9','x11'],
    ['自傳：孕婦旅客','x3','x4','x5','x0'],
    ['自傳：尖峰與分工','r3','x6','x7','x2'],
    ['韓文與再次應徵','r0','r2','x10','x1','x0'],
    ['同組旅遊追問','p0','r0','r2','x11']
  ];
  const roles=rows(`開場者|Could we agree on our main goal first?|先界定目標和限制，再邀請一位組員補充。
補充者|I like your point. Could we also consider…?|重述對方的一點，加入一個實例。
協調者|Both ideas could work. What if we combine them?|說出兩個方案的共同目標，找折衷。
時間管理者|We have one minute left. Shall we choose our top two ideas?|提醒時間，協助做出取捨。
總結者|It sounds like we agree on two steps. First…|整理共識，確認還有沒有人要補充。`);
  const groups=rows(`If a foreign visitor comes to Taiwan, how would you plan the itinerary and attractions for them, and why?|I’d start in Kaohsiung and try local food in Tainan.|Could we fit Alishan in without rushing?|旅遊｜安排交通、住宿與行程，確認天數。上次小組提到高雄、台南、嘉義。
Plan a rainy day in Taipei for first-time visitors.|Let’s visit a museum.|Could we include a local market too?|雨天備案
Choose a souvenir that tells a Taiwanese story.|Tea travels well.|What if they don’t drink tea?|地方文化
Design a low-budget weekend in central Taiwan.|We could take public transport.|How do we avoid long transfers?|預算與交通
Introduce a night market to guests with dietary needs.|Let’s pick three stalls.|How can we check ingredients?|飲食差異
Rank safety awareness, empathy and efficiency.|Safety should come first.|Can empathy also improve safety?|特質排序
Pick two skills for a new crew workshop.|I’d choose listening.|We also need clear handovers.|新人訓練
Choose a team leader for a time-sensitive task.|Experience matters most.|What about listening to quieter teammates?|選擇領隊
Agree on three rules for team communication.|Keep messages short.|How do we know everyone understood?|團隊溝通
Decide how to share an unpopular assignment.|We could rotate.|What if someone needs training first?|公平分工
Improve a first-time flyer’s experience.|Explain the main steps early.|Too much information may overwhelm them.|初次搭機
Help a family seated apart on a full flight.|Let’s ask the crew what is possible.|What if no seats are available?|家庭需求
A popular meal runs out. Agree on a response.|Offer an alternative.|How do we handle dietary restrictions?|餐點不足
Support a nervous passenger during turbulence.|Use short explanations.|How can we help while seated ourselves?|亂流安撫
A passenger films a service dispute. What should the team do?|I’d calmly listen first.|How do we protect nearby passengers’ privacy?|隱私與客訴
A five-hour delay affects 200 travelers. Meal vouchers are limited.|Prioritize urgent needs.|How can we explain the criteria fairly?|延誤分配
The gate changes at short notice. Plan the communication.|Make an announcement.|Some travelers might not hear it.|登機門異動
Two flights are canceled. Design a help desk queue.|Separate urgent connections.|Can we provide multilingual signs?|取消改簽
A storm disrupts connections. What should we say first?|Share the latest confirmed update.|Should we promise a new flight yet?|不確定資訊
The cabin team is short on time. What can wait?|Protect all safety checks.|How can we explain a delay in service?|工作順序
Design a quieter overnight cabin experience.|Reduce unnecessary interruptions.|How do we identify who wants a meal?|夜航
Suggest a more accessible entertainment menu.|Try larger text.|Could audio instructions help too?|無障礙
Reduce waste without compromising comfort.|Offer items on request.|How will passengers know what is available?|減少浪費
Create a welcome experience for Korean visitors.|Include simple Korean greetings.|What about travelers who prefer English?|韓語服務
Choose a local product for a seasonal menu.|A fruit dessert could work.|How will we manage allergies?|在地餐點
Should phones be put away at team meals?|It helps us listen.|What about urgent messages?|生活習慣
How should a team resolve a disagreement over feedback?|Speak privately first.|Could we agree on one next step?|意見分歧
What makes a city welcoming to strangers?|Clear directions are important.|A friendly local can help too.|友善城市
Choose a community volunteering project.|I suggest a beach cleanup.|Could we make a longer-term impact?|志工活動
How can people with different schedules stay connected?|Let’s plan a regular call.|Would short voice notes be easier?|輪班生活`);

  const photos=rows(`A dancer is practicing in a studio.|rehearse 排練|She may be preparing for a show. I wonder how often she has repeated that move.|What skill have you practiced for months?
A traveler is checking the departure board.|departure board 航班看板|He might be looking for a gate change. I’d ask for his flight number first.|What if the gate has changed?
A grandmother and a child are sharing a snack.|share a snack 分享點心|They seem to be enjoying a break together. A small gesture can make an ordinary day memorable.|How do you build rapport across generations?
Two people are sharing an umbrella.|downpour 大雨|One umbrella is keeping both of them dry. They may have just met on the way to work.|When have you offered help to a stranger?
A cashier is handing a bag to a customer.|night shift 夜班|The shop looks quiet, but the cashier still greets the customer with a smile.|How do you stay attentive on a late shift?
A crew member is speaking to a little girl.|at eye level 與視線同高|She has lowered herself to the child’s eye level. That could make it easier for the child to speak up.|How would you reassure a young traveler?
Friends are taking a photo in the mountains.|summit 山頂|They look proud of the climb. Someone has made sure everyone fits in the photo.|How would you include a quieter teammate?
A family is cycling along a path.|cycle path 自行車道|They may be out for the weekend. I’d keep a pace the youngest rider can follow.|How do you adjust to someone else’s pace?
An older traveler is speaking to a check-in agent.|boarding pass 登機證|He has his documents ready. The agent seems to be walking him through the next step.|How would you confirm he understood?
A traveler is looking for his suitcase.|baggage carousel 行李轉盤|He is scanning several similar bags. Checking the tag could prevent a mix-up.|What if his suitcase never arrives?
A woman is pushing a stroller through the terminal.|stroller 嬰兒車|The child is pointing at something in the distance. I wonder if they can already see their plane.|What might make this trip easier?
A backpacker is reading a map at a bus stop.|route 路線|A bus is approaching. He might need to confirm the direction before he boards.|How would you explain the route in English?
Two travelers are watching a plane take off.|runway 跑道|They have paused by the window. This might be the start of a long-awaited trip.|Which trip changed you?
A receptionist is handing over a key card.|key card 房卡|The guest is ready to head upstairs. It is a good moment to confirm the way to the elevator.|What would you explain before the guest leaves?
An agent is assisting a wheelchair user.|assistance 協助|They appear to be chatting on the way to the gate. Asking how a person prefers to be helped matters.|How do you offer help respectfully?
A visitor is photographing a temple.|architecture 建築|She seems interested in the details of the roof. I’d also pay attention to local photography rules.|What local custom would you explain?
Two teammates are setting up a booth.|assemble 組裝|One person steadies the frame while the other uses a drill. They need to coordinate each step.|Tell me about a time you shared a task.
A chef is showing a trainee how to chop vegetables.|demonstrate 示範|The trainee is watching closely. A slow demonstration can make a difficult task easier to learn.|How do you learn a new procedure?
Two colleagues are discussing a report.|disagreement 意見分歧|Their expressions look tense. I’d suggest checking which figure each person is referring to.|How would you calm a disagreement?
Volunteers are picking up litter on a beach.|shoreline 海岸線|They are working in pairs. Sharing the work could help them cover more ground.|How could an airline reduce waste?
A florist is arranging a bouquet.|bouquet 花束|She is adjusting individual flowers. The customer may have requested a particular color.|Which small details matter in service?
A barista is pouring milk into coffee.|pour 倒入|The pattern looks delicate. It probably takes practice to do this during a rush.|How do you balance speed and quality?
A responder is helping an injured runner.|injury 受傷|The runner looks uncomfortable. I’d give the trained responder space and keep the area clear.|How would you alert a teammate?
Two musicians are performing outdoors.|perform 表演|The singer and violinist have to listen to each other to stay in time.|What makes a team work well?
A child has dropped an ice cream cone.|comfort 安慰|An adult is crouching beside him. She seems to be listening before deciding what to do.|How do you handle disappointment?
Two people are looking at a phone together.|guide 引導|The younger woman seems to be explaining something. The older man looks ready to try it himself.|How do you explain technology simply?
Two friends are hugging in an airport.|reunion 重聚|They might not have seen each other for months. Airports are full of small reunions like this.|What does travel mean to you?
A woman is picking up groceries from the pavement.|spill 散落|The paper bag may have tipped over. I’d ask if she needed a spare bag.|How would you help without taking over?
A man in a queue is checking his watch.|anxious 焦慮的|His expression suggests he may be running late. I’d check how much time he has before suggesting options.|What can you promise someone in a hurry?
A student is asleep at a library desk.|fatigue 疲勞|The books are still open. She may have studied for hours without a break.|How do you manage fatigue?
A young man is offering a seat to an older passenger.|offer a seat 讓座|He gestures toward the seat and leaves the choice to her. I like how discreet that is.|When should you ask before helping?
Friends are celebrating a birthday.|celebration 慶祝|Everyone is watching the candles. A shared moment can make someone feel welcome.|How would you personalize a service?
Passengers are waiting at a desk during a storm.|thunderstorm 雷雨|The weather may have disrupted their plans. Clear updates would help people decide what to do next.|How do you communicate uncertainty?
A crew member is showing passengers a life vest.|life vest 救生衣|She is holding it where everyone can see it. Her gestures help people follow along across languages.|What makes instructions clear?
A passenger is lifting a suitcase overhead.|overhead bin 行李櫃|The bag looks heavy. I’d check whether the aisle was safe and ask the crew about options.|What if there is no space left?
A cup has tipped over on a tray table.|spill 打翻|The passenger looks startled. I’d check whether she was hurt before focusing on the mess.|Which need comes first?
A boy holding a teddy bear is watching planes.|teddy bear 玩偶熊|He looks excited by the view. The toy might make a new experience feel more familiar.|How would you welcome him on board?
Two crew members are reviewing notes in the galley.|handover 交接|One is pointing at a detail while the other takes notes. They might be confirming a special request.|What would you include in a handover?
A cyclist is repairing a wheel.|flat tire 爆胎|He has stopped beside the path and taken out tools. A little preparation can save a long walk.|How do you prepare for disruptions?
A visitor is asking for directions at a market.|landmark 地標|The vendor is pointing out the way. A nearby landmark might be easier to remember than a street name.|How do you check directions were understood?`);
  const readings=rows(`登機提醒|各位旅客您好，請先確認登機證上的座位號碼，將隨身物品妥善放置，並保持走道暢通。謝謝您的配合。|Welcome aboard. Please check your seat number, stow your belongings securely and keep the aisle clear. Thank you for your cooperation.|keep the aisle clear
安全帶|為了您的安全，請在安全帶指示燈熄滅後，再起身拿取行李。|For your safety, please remain seated until the seat belt sign is off. Thank you for your cooperation.|remain seated
抵達釜山|各位旅客，我們已抵達釜山。離機前，請再次確認座椅口袋與隨身物品。祝您旅途愉快。|Welcome to Busan. Before leaving the aircraft, please check your seat pocket and take all your personal belongings with you.|personal belongings
等候消息|目前我們仍在等候進一步消息，確認後將儘快向各位說明。感謝您的耐心等候。|We are still waiting for further information. We will share an update as soon as we have confirmation. Thank you for your patience.|as soon as
短詩・晨光|第一道光，落在窗沿。城市慢慢醒來，旅人將地圖摺好，往下一站出發。|First light slips across the sill. The city wakes, the streets are still. I fold my map and count to three. A distant shore is calling me.|sill / still
短詩・海岸|浪花退去，留下細細的銀線。遠方的帆，慢慢走進天色裡。|The tide draws back, a silver thread. A quiet sail moves on ahead. Beyond the curve of sand and foam, a single light is guiding us home.|thread / ahead
轉機提醒|需要轉機的旅客，請依照機場指標前往轉機櫃檯，並確認下一段航班的登機門。|If you have a connecting flight, please follow the transfer signs and check the departure board for your next gate.|connecting flight
短詩・雨後|雨停了，遠處的山露出輪廓。一班列車穿過田野，帶著窗裡的夕陽。|The rain has passed. The hills appear. A train rolls by, its windows clear. For just a breath, the setting sun rides every carriage, one by one.|one by one`);
  const english=rows(`Please remain ___ until the sign is off.|seated|seating|seat|seats|remain 後接表示狀態的 seated。
Neither of the two bags ___ mine.|is|are|be|have|正式用法以 neither 為單數。
The crew asked us ___ the aisle clear.|to keep|keeping|kept|keep|ask someone to do something。
The flight was delayed ___ heavy fog.|due to|because|although|despite of|due to 後接名詞。
Which word means “help”?|assistance|departure|permission|arrival|assistance 表示協助。
What is a layover?|A stop between flights|A boarding pass|A meal request|A window seat|layover 是航程中途停留。
Boarding begins at 14:20 and closes 15 minutes later. When does it close?|14:35|14:05|14:45|15:20|14:20 加十五分鐘。
Passengers for Busan should proceed to B6 instead of A3. Where should they go?|B6|A3|B3|A6|instead of 表示改往 B6。
If I ___ unsure, I would ask a colleague.|were|am|have been|will be|假設語氣用 were。
Please let me know ___ you need anything else.|if|unless|although|while|if 引導條件。
Which is closest to “promptly”?|Without delay|By accident|In private|With difficulty|promptly 指立即、迅速。
Rows 20 through 28 board first. Who is in this group?|24C|18A|29F|30K|20 到 28 排包含 24 排。`);
  return {checks,intros,real,peer,extra,news,chains,roles,groups,photos,readings,english};
})();
