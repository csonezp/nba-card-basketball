// V3.3：30 张正式卡，常规进球 1 分；总身价 6850 万。
const CARDS = [
  // 一、联盟权力与裁判组 (01-04)
  {
    id: "01", name: "亚当·肖华", sub: "联盟意志", rarity: "ssr", salary: "400万", jersey: "CEO",
    faction: "联盟裁判", dur: "即时生效", timing: "⏱ 死球发动", timingClass: "timing-dead", starter: "std",
    img: "card_art/card_01.jpg", pos: "center center",
    effect: `亮出此牌，裁判直接为己方队伍 <span class="hl-red">+1 分</span>（不消耗己方进攻球权）。`,
    limit: `⚠ 4:4 及己方已达赛点（4分）时禁用。`,
    quote: "“为了收视率，这轮必须打满。”"
  },
  {
    id: "02", name: "乔伊·克劳福德", sub: "笑就驱逐", rarity: "ssr", salary: "400万", jersey: "REF",
    faction: "联盟裁判", dur: "整局生效", timing: "⏱ 局前亮牌", timingClass: "timing-pre", starter: "std",
    img: "card_art/card_02.jpg", pos: "center center",
    effect: `指定对方 <b>1 名球员</b>本局禁赛离场（强制换替补）。<b>无替补时</b>：该球员留场进入“幽灵模式”，本局<b>禁止投篮与得分</b>（仅可传防）。`,
    quote: "“坐板凳席还敢偷笑？给我出去！”"
  },
  {
    id: "03", name: "斯科特·福斯特", sub: "延场大师", rarity: "r", salary: "100万", jersey: "#48",
    faction: "联盟裁判", dur: "整局生效", timing: "🔥 对方赛点死球", timingClass: "timing-clutch",
    img: "card_art/card_03.jpg", pos: "center center",
    effect: `当对方率先拿到赛点（如 4 分）时发动，强行延长比赛：<b>本局获胜目标分 +2 分</b>（5 分制变先到 <span class="hl-blue">7 分</span> 胜）。`,
    limit: `触发后本局改为 7 分制，双方本局用卡上限放宽至 3 张。`, limitStyle: "tip-mode",
    quote: "“想下班？问过我的哨子没有？”"
  },
  {
    id: "04", name: "丹尼·安吉", sub: "顶级打劫", rarity: "r", salary: "100万", jersey: "GM",
    faction: "联盟裁判", dur: "即时生效", timing: "⏱ 局前 / 死球", timingClass: "timing-dead",
    img: "card_art/card_04.jpg", pos: "center center",
    effect: `从对方剩余手牌中<b>盲抽 1 张</b>收入己手，并将己方手里另外任意 1 张手牌交还给对方。`,
    limit: `⚠ 须对方剩 ≥2 张牌且己方有牌可换；UR 乔丹享“交易否决权”不可被抽走！`,
    quote: "“拿底薪换你王牌，这波血赚！”"
  },

  // 二、超级巨星 · 进攻核武 (05-14)
  {
    id: "05", name: "迈克尔·乔丹", sub: "篮球之神 · 至高神权", rarity: "ur", salary: "500万", jersey: "#23",
    faction: "唯一真神", dur: "连攻2回合", timing: "👑 己方进攻发球前", timingClass: "timing-offense", starter: "goat",
    img: "card_art/card_05.jpg", pos: "center center",
    effect: `己方<b>连续进攻两次</b>：首攻进球记 <b class="hl-red">2 分</b>，进不进都有第二攻；第二攻进球记 <b>1 分</b>。<br>不可封印或交易；发动时解除己方负面状态，生效期间免疫防守限制卡。`,
    limit: `己方已到赛点时，只打首攻。`, limitStyle: "ur-mode",
    quote: "“I'm back. 这场比赛，由神接管！”"
  },
  {
    id: "06", name: "斯蒂芬·库里", sub: "日天模式", rarity: "ssr", salary: "350万", jersey: "#30",
    faction: "进攻核武", dur: "连庄窗口", timing: "🏀 己方进攻发球前", timingClass: "timing-offense", starter: "std",
    img: "card_art/card_06.jpg", pos: "center center",
    effect: `本回合己方在<b>标准三分线外</b>出手：只要命中，<b>直接记 <span class="hl-red">2 分</span> 且立刻保留球权</b>（连庄再攻 1 回合）；<b>若第一次三分打铁</b>，可退回三分线<b>免费重投 1 次三分</b>！`,
    limit: `最多 2 次三分尝试，投进后连庄的下回合按常规 1 分计。`, limitStyle: "tip-mode",
    quote: "“投丢？再拔一个！晚安安！”"
  },
  {
    id: "07", name: "科比·布莱恩特", sub: "曼巴单挑", rarity: "ssr", salary: "300万", jersey: "#24",
    faction: "进攻核武", dur: "连庄窗口", timing: "🏀 己方进攻发球前", timingClass: "timing-offense",
    img: "card_art/card_07.jpg", pos: "center center",
    effect: `清空球场强制 <b>1v1 单挑</b>！己方选攻手、对方选防手，其余人退至三分线外（禁协防/禁传球），<b>15 秒内</b>单打命中<b>直接记 <span class="hl-red">2 分</span> 且保留球权</b>！`,
    limit: `超时或投丢换球权；对手违例协防直接判记 2 分。`, limitStyle: "tip-mode",
    quote: "“把球给我，所有人都给我拉开！”"
  },
  {
    id: "08", name: "达米安·利拉德", sub: "午时已到", rarity: "sr", salary: "250万", jersey: "#0",
    faction: "进攻核武", dur: "单回合", timing: "🔥 己方2~3分平/落后", timingClass: "timing-clutch",
    img: "card_art/card_08.jpg", pos: "center center",
    effect: `使用者拍手腕看表，在<b>标准三分线外</b>直接干拔出手：投进<span class="hl-red">直接绝杀赢下本局（直接满 5 分）</span>！若投丢则<b>不倒扣分</b>，仅正常交换球权。`,
    limit: `⚠ 仅限己方当前得分为 2 分或 3 分且平局/落后时发动。`,
    quote: "“Dame Time！再见，挥手送客！”"
  },
  {
    id: "09", name: "特雷西·麦格雷迪", sub: "35秒13分", rarity: "sr", salary: "200万", jersey: "#1",
    faction: "进攻核武", dur: "连庄窗口", timing: "🔥 平局或落后发球前", timingClass: "timing-clutch",
    img: "card_art/card_09.jpg", pos: "center center",
    effect: `开启<b>连庄冲锋</b>！本回合起只要把球打进，就<b>继续保留球权</b>（最多连续打进 3 球，投丢或失误即终止），期间所有<b>三分线外命中直接记 <span class="hl-red">2 分</span></b>！`,
    limit: `平局或落后时均可发动（领先时不可用）。`, limitStyle: "tip-mode",
    quote: "“只要终场哨没响，奇迹就会发生。”"
  },
  {
    id: "10", name: "勒布朗·詹姆斯", sub: "天龙八步 · 强硬加罚", rarity: "sr", salary: "250万", jersey: "#23",
    faction: "进攻核武", dur: "单回合", timing: "🏀 己方进攻发球前", timingClass: "timing-offense",
    img: "card_art/card_10.jpg", pos: "center center",
    effect: `本回合己方持球人<b>彻底免疫“走步违例”</b>（收球后随便走四五步上篮全算好球！），且若在<b>三秒区内打进（1分），额外获赠 1 次加罚</b>（罚进再 <span class="hl-red">+1 分</span>，合计最高记 2 分）！`,
    limit: `带球撞人、二次运球仍照常吹罚，注意安全对抗。`, limitStyle: "tip-mode",
    quote: "“1、2、3、4、5步……强硬打进再加罚！”"
  },
  {
    id: "11", name: "凯文·杜兰特", sub: "无解干拔", rarity: "sr", salary: "250万", jersey: "#35",
    faction: "进攻核武", dur: "单回合", timing: "🏀 己方进攻发球前", timingClass: "timing-offense", starter: "ext",
    img: "card_art/card_11.jpg", pos: "center center",
    effect: `指定己方 1 人本回合<b>仅限在三秒区外跳投</b>（不可突破上篮），对方防守人<b>禁止起跳封盖</b>（仅可原地伸手干扰视线），命中<b>直接记 <span class="hl-red">2 分</span></b>！`,
    limit: `防守方违例起跳干扰则直接判干扰球记 2 分。`, limitStyle: "tip-mode",
    quote: "“管你是谁，错位小打大直接拔。”"
  },
  {
    id: "12", name: "詹姆斯·哈登", sub: "体毛哨艺术", rarity: "sr", salary: "200万", jersey: "#13",
    faction: "进攻核武", dur: "单回合", timing: "🏀 己方进攻发球前", timingClass: "timing-offense",
    img: "card_art/card_12.jpg", pos: "center center",
    effect: `本回合开启<b>绝对体毛哨</b>：对方防守只要有任何手部接触（拉衣、轻碰、打手），立刻吹犯规，被犯规者站罚球线<b>罚 2 球，只要至少罚进 1 球即得 <span class="hl-red">+1 分</span></b>！`,
    limit: `两罚全中仍记 +1 分；罚完即结束本回合并交换球权。`, limitStyle: "tip-mode",
    quote: "“裁判！他刚吹气把我胡子吹歪了！”"
  },
  {
    id: "13", name: "克莱·汤普森", sub: "佛光普照", rarity: "sr", salary: "200万", jersey: "#11",
    faction: "进攻核武", dur: "单回合", timing: "🏀 己方进攻发球前", timingClass: "timing-offense",
    img: "card_art/card_13.jpg", pos: "center center",
    effect: `指定己方 1 名射手，本回合他<b>接球后禁止运球</b>（必须直接 Catch & Shoot 接球干拔，一旦拍球即失去加成），命中则<b>直接记 <span class="hl-red">2 分</span></b>！`,
    limit: `4v4 跑无球掩护兜出来接球投篮，效果拔群！`, limitStyle: "tip-mode",
    quote: "“运球？那是凡人才干的事。”"
  },
  {
    id: "14", name: "尼古拉·约基奇", sub: "魔术师传导", rarity: "r", salary: "100万", jersey: "#15",
    faction: "进攻核武", dur: "单回合", timing: "🏀 己方进攻发球前", timingClass: "timing-offense",
    img: "card_art/card_14.jpg", pos: "center center",
    effect: `本回合己方全队<b>禁止运球</b>（纯靠传球和空切推进，拍球违例即换球权）；若完成<b>至少 3 次传球</b>后把球打进，本次进球<b>直接记 <span class="hl-red">2 分</span></b>！`,
    limit: `洗球发球算第 1 传，传球次数由裁判大声报数。`, limitStyle: "tip-mode",
    quote: "“传球能让四个人开心，投篮只开心一个。”"
  },

  // 三、防守大师与整活干扰 (15-22)
  {
    id: "15", name: "库珀·弗拉格", sub: "攻防一体", rarity: "sr", salary: "250万", jersey: "#32",
    faction: "攻防双向", dur: "一防一攻", timing: "🛡️ 对方进攻发球前", timingClass: "timing-defense", starter: "std",
    img: "card_art/card_15.jpg", pos: "center center",
    effect: `<b>① 防端锁王牌</b>：点名对方 1 名核心得分手，本回合<b>禁止他出手得分</b>（仅可传球，违例换球权）。<br><b>② 攻端打反击</b>：只要己方成功防下这一回合，紧接着的己方进攻回合<b>全位置任意打进直接记 <span class="hl-red">2 分</span></b>！`,
    limit: `若防端让对手打进，则下回合不触发 2 分反击加成。`, limitStyle: "tip-mode",
    quote: "“先锁死你的王牌，再一条龙反击！”"
  },
  {
    id: "16", name: "沙奎尔·奥尼尔", sub: "砍鲨战术", rarity: "r", salary: "150万", jersey: "#34",
    faction: "防守干扰", dur: "单回合", timing: "🛡️ 对方进攻发球前", timingClass: "timing-defense", starter: "std",
    img: "card_art/card_16.jpg", pos: "center center",
    effect: `跳过本回合对抗！直接<b>点名对方任意 1 名球员</b>（专挑罚球最铁的！）站上罚球线<b>罚 1 球</b>：罚进对方 +1 分结束回合；<b>罚丢直接算失误换球权</b>！`,
    limit: `若对方先亮过进攻卡，需把对方进攻卡退回手牌不浪费。`, limitStyle: "tip-mode",
    quote: "“快去罚球线，别逼我全场起哄！”"
  },
  {
    id: "17", name: "本·西蒙斯", sub: "拒投症候群", rarity: "r", salary: "150万", jersey: "#25",
    faction: "防守干扰", dur: "单回合", timing: "🛡️ 对方进攻发球前", timingClass: "timing-defense",
    img: "card_art/card_17.jpg", pos: "center center",
    effect: `给对手全队传染拒投症！本回合对方<b>全队禁止在三秒区外投篮</b>（中投和三分全禁），所有进攻必须突入三秒区内上篮或勾手；外线出手直接判违例换球权！`,
    limit: `全员收缩油漆区筑起铁桶阵！`, limitStyle: "tip-mode",
    quote: "“空位三分？不了，全队都去篮下！”"
  },
  {
    id: "18", name: "科怀·伦纳德", sub: "死亡缠绕", rarity: "r", salary: "150万", jersey: "#2",
    faction: "防守干扰", dur: "单回合", timing: "🛡️ 对方进攻发球前", timingClass: "timing-defense",
    img: "card_art/card_18.jpg", pos: "center center",
    effect: `发动窒息防守压迫！发球后由场边裁判与观众齐声倒数 <b>8 秒进攻时间</b>，对方在 8 秒倒数结束前未能出手（球离手），直接吹违例交出球权！`,
    limit: `由裁判手势+喊数统一计时，8 秒未出手即鸣哨。`, limitStyle: "tip-mode",
    quote: "“8、7、6、5……窒息感拉满！”"
  },
  {
    id: "19", name: "JR·史密斯", sub: "记错比分", rarity: "sr", salary: "200万", jersey: "#5",
    faction: "防守干扰", dur: "单回合", timing: "🛡️ 对方进攻发球前", timingClass: "timing-defense",
    img: "card_art/card_19.jpg", pos: "center center",
    effect: `对方本回合打进，先不记分，重新洗球打一次<b>确认球</b>。<b>再进才兑现原球的分数和奖励</b>；确认失败，原球不算，换球权。`,
    limit: `确认球本身不另得分。`, limitStyle: "tip-mode",
    quote: "“我以为我们领先着呢！”"
  },
  {
    id: "20", name: "维克托·文班亚马", sub: "外星禁飞区", rarity: "ssr", salary: "300万", jersey: "#1",
    faction: "防守干扰", dur: "连防3回合", timing: "🛡️ 对方进攻发球前", timingClass: "timing-defense",
    img: "card_art/card_20.jpg", pos: "center center",
    effect: `2米24外星禁区统治！在<b>对方连续 3 次进攻回合</b>中，对方<b>全队禁止在三秒区（油漆区）内投篮或上篮</b>——所有出手必须从三秒区外起跳完成（双脚踩线起跳即判违例，进球无效并换球权）！`,
    limit: `连续 3 回合彻底锁死篮下，逼迫对手在外线硬投！`, limitStyle: "tip-mode",
    quote: "“篮下彻底封锁，连防三回合，外面投死我试试？”"
  },
  {
    id: "21", name: "拉塞尔·威斯布鲁克", sub: "激情上头", rarity: "sr", salary: "200万", jersey: "#0",
    faction: "防守干扰", dur: "单回合", timing: "🛡️ 对方进攻发球前", timingClass: "timing-defense",
    img: "card_art/card_21.jpg", pos: "center center",
    effect: `点名对方 1 名球员，对方发球后<b>第一传必须交给他</b>，且他接球后 <b>5 秒内必须自己完成出手</b>（禁止再传球给队友！违例或超时直接换球权）。`,
    limit: `裁判大声倒数 5 秒，专点对面手感冰凉或弱持球手。`, limitStyle: "tip-mode",
    quote: "“别传了，把球给我，我要自己干！”"
  },
  {
    id: "22", name: "德雷蒙德·格林", sub: "哑巴篮球", rarity: "r", salary: "100万", jersey: "#23",
    faction: "防守干扰", dur: "单回合", timing: "🛡️ 对方进攻发球前", timingClass: "timing-defense",
    img: "card_art/card_22.jpg", pos: "center center",
    effect: `本回合对方场上全员<b>全程禁止开口说话</b>（喊挡拆、要球、叹气、笑出声均算），只要任一人出声立刻吹 T 交出球权！己方可在安全距离文明逗笑干扰。`,
    limit: `严禁脏话或肢体挑衅，纯拼憋笑和默契！`, limitStyle: "tip-mode",
    quote: "“只许我开播客，你们统统闭嘴！”"
  },

  // 四、名帅战术与奇兵巨星 (23-30)
  {
    id: "23", name: "道格·里弗斯", sub: "逆转魔咒", rarity: "sr", salary: "250万", jersey: "DOC",
    faction: "名帅奇兵", dur: "即时生效", timing: "🔥 对方赛点且落后≥2", timingClass: "timing-clutch",
    img: "card_art/card_23.jpg", pos: "center center",
    effect: `致敬“3-1 领先被翻盘”！给领先的对手套上魔咒：直接将<span class="hl-blue">对方比分 -1</span>，同时<span class="hl-red">己方比分 +1</span>，瞬间抹平 2 分分差重燃悬念！`,
    limit: `⚠ 仅限对方已达赛点（4分）且己方落后 ≥2 分时发动（如 2:4/1:4/0:4）。`,
    quote: "“3-1 领先？别急，马上就被翻了。”"
  },
  {
    id: "24", name: "吉米·巴特勒", sub: "季后赛硬汉", rarity: "sr", salary: "200万", jersey: "#22",
    faction: "名帅奇兵", dur: "单回合", timing: "🔥 任一方赛点发球前", timingClass: "timing-clutch",
    img: "card_art/card_24.jpg", pos: "center center",
    effect: `黑八硬汉模式启动！当任意一方已拿到赛点（如 4 分）时，本回合己方全队只要把球打进（不论位置），<b>直接记 <span class="hl-red">2 分</span></b>（3:4 落后时可直接一球反杀 5:4！）。`,
    limit: `无投篮位置限制，靠实打实进球触发，允许赛点绝杀！`, limitStyle: "tip-mode",
    quote: "“越到绝境，我的咖啡越提神！”"
  },
  {
    id: "25", name: "马努·吉诺比利", sub: "最佳第六人", rarity: "sr", salary: "200万", jersey: "#20",
    faction: "名帅奇兵", dur: "单回合", timing: "🏀 己方进攻发球前", timingClass: "timing-offense", starter: "ext",
    img: "card_art/card_25.jpg", pos: "center center",
    effect: `本回合己方可以<b>额外多派 1 名替补上场</b>打多打少（4v4 变 <span class="hl-red">5打4</span>，3v3 变 <span class="hl-red">4打3</span>）！<b>若己方无替补</b>，则改为对方自选 1 人本回合暂离球场。`,
    limit: `本回合结束（进球或丢球）后，多上的人员立刻下场。`, limitStyle: "tip-mode",
    quote: "“顺境看首发，绝境妖刀出鞘！”"
  },
  {
    id: "26", name: "格雷格·波波维奇", sub: "老爷子暂停", rarity: "sr", salary: "200万", jersey: "POP",
    faction: "名帅奇兵", dur: "整局生效", timing: "⏱ 局前 / 死球发动", timingClass: "timing-pre",
    img: "card_art/card_26.jpg", pos: "center center",
    effect: `叫一次 30 秒暂停，查看对方手牌，指定其中 <b>1 张本局禁用</b>。本局结束即解封。`,
    limit: `不可封印乔丹。`,
    quote: "“打得什么玩意儿，先暂停把你大招封了。”"
  },
  {
    id: "27", name: "丹尼斯·罗德曼", sub: "篮板痴汉", rarity: "r", salary: "150万", jersey: "#91",
    faction: "名帅奇兵", dur: "单回合", timing: "🏀 己方进攻发球前", timingClass: "timing-offense",
    img: "card_art/card_27.jpg", pos: "center center",
    effect: `本回合自带<b>“复活甲”</b>！己方第一次投篮不中时（含被盖帽、三不沾），<b>直接判为己方抢到前场篮板</b>，原地退回三分线重新洗球再打一次！`,
    limit: `仅触发一次重攻（第二次仍投丢则换球权）；首投打进正常计分。`, limitStyle: "tip-mode",
    quote: "“尽管放心投，篮板球归我了！”"
  },
  {
    id: "28", name: "姚明", sub: "移动长城", rarity: "r", salary: "100万", jersey: "#11",
    faction: "名帅奇兵", dur: "单回合", timing: "🏀 己方进攻发球前", timingClass: "timing-offense", starter: "std",
    img: "card_art/card_28.jpg", pos: "center center",
    effect: `指定己方 1 名球员化身“禁区大塔”：本回合他在<b>三秒区内接球后全程禁止起跳</b>（原地勾手、擦板、颠投），只要双脚不离地把球打进，<b>直接记 <span class="hl-red">2 分</span></b>！`,
    limit: `脚离地起跳即失去加分（按普通 1 分计）；裁判一眼可判！`, limitStyle: "tip-mode",
    quote: "“不用跳，原地小勾手就能终结。”"
  },
  {
    id: "29", name: "卢卡·东契奇", sub: "东契奇魔法", rarity: "ssr", salary: "350万", jersey: "#77",
    faction: "进攻核武", dur: "连庄窗口", timing: "🏀 己方进攻发球前", timingClass: "timing-offense",
    img: "card_art/card_29.jpg", pos: "center center",
    effect: `指定己方 1 名核心化身“东契奇”掌控全场：本回合<b>由他本人在三秒区外投进，或由他最后一传助攻队友打进，均直接记 <span class="hl-red">2 分</span> 且立刻保留球权</b>（连庄再攻 1 回合）！`,
    limit: `包夹就传球、单防就后撤步！连庄的下回合按常规 1 分计。`, limitStyle: "tip-mode",
    quote: "“Luka Magic！包夹我？队友空了！”"
  },
  {
    id: "30", name: "扬尼斯·阿德托昆博", sub: "希腊怪兽", rarity: "ssr", salary: "300万", jersey: "#34",
    faction: "进攻核武", dur: "连庄窗口", timing: "🏀 己方进攻发球前", timingClass: "timing-offense",
    img: "card_art/card_30.jpg", pos: "center center",
    effect: `指定己方 1 人化身“希腊怪兽”：本回合<b>除主防他的 1 名对手外，对方其余球员禁止踏入三秒区协防</b>（踩线协防即判违例记 2 分）；只要他亲自在<b>三秒区内打进</b>，<b>直接记 <span class="hl-red">2 分</span> 且立刻保留球权</b>！`,
    limit: `一星四射清空禁区！连庄的下回合按常规 1 分计。`, limitStyle: "tip-mode",
    quote: "“不包夹防不住，包夹就踩线——禁区我说了算！”"
  }
];
