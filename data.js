/* 今天先不努力 —— 数据与核心逻辑（纯前端，localStorage） */

/* ===== 文案库 ===== */
var QUOTES = [
  "别卷了，先活着。",
  "人类的悲欢并不相通，我只觉得他们吵闹。—— 鲁迅",
  "在隆冬，我终于知道，我身上有一个不可战胜的夏天。—— 加缪",
  "今天不想跑，所以才去跑。—— 村上春树",
  "不是所有的鱼，都生活在同一片海里。—— 村上春树",
  "所谓无底深渊，下去，也是前程万里。—— 木心",
  "有些烦恼，丢掉了，才有云淡风轻的机会。——《龙猫》",
  "你才二十来岁，可以成为任何你想成为的人。——《步履不停》",
  "世界那么大，我想去看看；宿舍那么软，我先躺躺。",
  "摆烂也是一门需要勇气的手艺。",
  "人不是机器，累了就关机一会儿。",
  "生活已经够卷了，我选择横着。",
  "先把今天熬过去，明天的事明天再说。",
  "别人在冲刺，我在充电。",
  "允许自己今天电量只剩 1%。",
  "大学里最难的一门课，是学会休息。",
  "消息可以等会儿再回，人可以先缓缓。",
  "你不需要对所有人的期待负责。",
  "拒绝内耗，从少刷两个群开始。",
  "人生不是打游戏，不用一直打排位。",
  "别人卷别人的，我过我的慢节奏。",
  "偶尔掉线，不耽误你上线。",
  "真正的自由，是敢在大家卷的时候发呆。",
  "别把日子过成待办清单。",
  "你又不是手机，不用随时满电。",
  "地球不会因为你休息一天就不转了。",
  "偶尔做点没用的事，人生才够有趣。—— 化用自王尔德",
  "慢慢来，比较快。",
  "我们一路奋战，不是为了改变世界，而是为了不让世界改变我们。——《熔炉》",
  "愿你被这个世界温柔以待；如果没有，就自己对自己好一点。",
  "世上只有一种真正的英雄主义，那就是认清生活真相之后依然热爱生活。—— 罗曼·罗兰",
  "时间会治愈很多事，但请先给我一点时间。",
  "你可以不发光，但要允许自己先歇一会儿。",
  "天大的事，睡一觉再说。",
  "焦虑的反面是具体，而我现在只想具体地躺平。",
  "别催了，我的人生进度条正在加载。",
  "今天不营业，明天看心情。",
  "我不在卷，我在给自己充电。",
  "努力是为了有得选，休息是为了有得用。",
  "没有人规定，二十岁必须活成什么样。",
  "生活不是冲刺，是散步。",
  "你抬头看看天，天又没有 KPI。",
  "有些路要慢慢走，有些事要慢慢来。",
  "别把别人的剧本，硬套在自己身上。",
  "允许一切发生，然后继续活着。",
  "事情总会一件一件一件做完的。",
  "今天的不开心，就到此为止吧。",
  "你已经做得很好了，先夸夸自己。",
  "不必为了迎合任何人，把自己搞得那么累。",
  "风景一直都在，你慢慢来。",
  "放空不是浪费时间，是给大脑重启。",
  "能让你快乐的事，就是正经事。",
  "生活明朗，万物可爱。—— 丰子恺",
  "人间有味是清欢。—— 苏轼",
  "此心安处是吾乡。—— 苏轼",
  "行到水穷处，坐看云起时。—— 王维",
  "采菊东篱下，悠然见南山。—— 陶渊明",
  "万物静观皆自得，四时佳兴与人同。—— 程颢",
  "纵浪大化中，不喜亦不惧。—— 陶渊明",
  "人生如逆旅，我亦是行人。—— 苏轼",
  "若无闲事挂心头，便是人间好时节。—— 无门慧开",
  "心远地自偏。—— 陶渊明",
  "慢一点，才能看见生活的纹理。",
  "今天也要允许自己做点没用的事。",
  "你只管慢慢长成自己的样子。",
  "世界匆忙，你要学会暂停。",
  "不必追赶落日，它明天还会升起。",
  "好好吃饭，好好睡觉，已经赢了一半。",
  "情绪也需要下班。",
  "谁还不是一边崩溃一边自愈。",
  "别为还没发生的事提前焦虑。",
  "你以为的末日，也许只是下个路口。",
  "走慢一点，让灵魂跟上来。",
  "把日子过成自己喜欢的样子，而不是别人期待的样子。",
  "你不需要向世界证明你有多忙。",
  "允许自己偶尔一事无成。",
  "真正的强大，是允许自己脆弱。",
  "累了就停，这不是逃跑，是战术性休息。",
  "人生是旷野，不是轨道。",
  "每个人都有自己的时区，你既没领先，也没落后。",
  "别慌，月亮也还在海里迷茫。",
  "你今天笑了吗？没笑也没关系。",
  "对自己温柔一点，你也是第一次当大人。",
  "所有的失去，都会以另一种方式回来。",
  "山高路远，看世界，也找自己。",
  "风吹哪页读哪页，哪页不懂撕哪页。",
  "活着不是为了赶路，是为了感受路。",
  "你才二十几岁，可以成为任何想成为的人，除了别人。",
  "别让内耗，偷走你为数不多的快乐。",
  "此刻的你就很好，不必立刻变好。",
  "世界很大，烦恼很小。",
  "你已经坚持到这里了，了不起。",
  "允许自己慢慢来，是一种很高级的能力。",
  "日子难熬的时候，就熬点好吃的。",
  "别怕，大多数事情最后都挺好的。",
  "你现在难过，说明你在乎，这没有错。",
  "给自己放个假，不违法。",
  "山不见我，我自去见山。",
  "把生活调成静音模式，听自己呼吸。",
  "今天，也请优先照顾自己的情绪。"
];

/* ===== 出逃方案池（40条，4大类） ===== */
var PLAN_POOL = [
  /* 独处安静 */
  { name: "戴耳机绕校园慢走一圈", time: "40分钟", timeMinutes: 40, cost: "0元", drain: 15, tags: ["独处", "低消费", "安静"], reason: "不用思考，只用走路感受风", rule: "不许听网课、不许背单词、不许复盘作业", category: "独处安静", studyish: false },
  { name: "找无人楼梯间坐着听歌", time: "30分钟", timeMinutes: 30, cost: "0元", drain: 10, tags: ["独处", "安静"], reason: "狭小安静的空间，隔绝外界消息", rule: "不要刷学习相关内容，单纯听歌", category: "独处安静", studyish: false },
  { name: "去食堂买一杯温水，静坐发呆", time: "25分钟", timeMinutes: 25, cost: "0元", drain: 8, tags: ["独处", "低消费"], reason: "不用吃饭，只是坐着看人来人往", rule: "不刷学习资料，不回棘手消息", category: "独处安静", studyish: false },
  { name: "找一部老短片，随便播放", time: "50分钟", timeMinutes: 50, cost: "0元", drain: 12, tags: ["独处", "安静"], reason: "不用追求看完，走神也没关系", rule: "不许一边看一边赶任务", category: "独处安静", studyish: false },
  { name: "在宿舍拉上窗帘躺平，闭眼休息", time: "1小时", timeMinutes: 60, cost: "0元", drain: 5, tags: ["独处", "安静"], reason: "单纯闭目，不用强制入睡", rule: "不刷短视频、不看课程", category: "独处安静", studyish: false },
  { name: "带上本子随便乱画，不用讲究好看", time: "40分钟", timeMinutes: 40, cost: "0元", drain: 10, tags: ["独处", "无效快乐"], reason: "没有创作目标，随便涂鸦", rule: "不画思维导图、不整理笔记", category: "独处安静", studyish: false },
  { name: "去图书馆休闲阅览区，不刷题", time: "1小时", timeMinutes: 60, cost: "0元", drain: 18, tags: ["独处", "安静"], reason: "只是感受安静氛围，不必学习", rule: "不打开课本、不写作业", category: "独处安静", studyish: true },
  { name: "坐在操场看台，看云慢慢飘", time: "35分钟", timeMinutes: 35, cost: "0元", drain: 12, tags: ["独处", "户外", "安静"], reason: "云没有进度，你也不用赶进度", rule: "不规划接下来的任务", category: "独处安静", studyish: false },

  /* 半天松弛 */
  { name: "随便坐一趟公交，到陌生站点再返程", time: "2h", timeMinutes: 120, cost: "4元", drain: 30, tags: ["户外", "随机"], reason: "放弃导航，看看路边陌生风景", rule: "不提前查目的地，到哪算哪", category: "半天松弛", studyish: false },
  { name: "去附近超市，挑选一款从没吃过的零食", time: "1h", timeMinutes: 60, cost: "10元内", drain: 22, tags: ["低消费", "无效快乐"], reason: "单纯为新鲜感，不为填饱肚子", rule: "不买代餐、功能性食品", category: "半天松弛", studyish: false },
  { name: "公园长椅坐着，观察来往行人", time: "1.5h", timeMinutes: 90, cost: "0元", drain: 25, tags: ["户外", "安静"], reason: "不用拍照打卡，单纯观察", rule: "不搜攻略、不打卡网红点位", category: "半天松弛", studyish: false },
  { name: "找一家小店，点最便宜的饮品坐着", time: "1.5h", timeMinutes: 90, cost: "12元", drain: 28, tags: ["低消费"], reason: "拥有一个短暂的独立空间", rule: "不打开电脑写作业", category: "半天松弛", studyish: false },
  { name: "漫无目的骑车，遇到好看的地方停下", time: "2h", timeMinutes: 120, cost: "租车费", drain: 35, tags: ["户外", "随机"], reason: "路线随时更改，没有终点", rule: "不规划打卡清单", category: "半天松弛", studyish: false },
  { name: "去文具店闲逛，随便翻看本子笔", time: "1h", timeMinutes: 60, cost: "0元", drain: 20, tags: ["低消费", "无效快乐"], reason: "只是逛逛，不一定买东西", rule: "不买备考资料", category: "半天松弛", studyish: false },
  { name: "找一家小众书店翻闲书，不看专业书", time: "1.5h", timeMinutes: 90, cost: "0元", drain: 26, tags: ["安静", "低消费"], reason: "随手翻，看不进去就放下", rule: "不翻阅教材、习题集", category: "半天松弛", studyish: true },
  { name: "沿着河道散步，看水面波纹", time: "1h", timeMinutes: 60, cost: "0元", drain: 24, tags: ["户外", "安静"], reason: "脚步快慢完全由自己决定", rule: "不计时、不设目标", category: "半天松弛", studyish: false },

  /* 昆明本地 */
  { name: "斗南花市闲逛，只看花，不强求买花", time: "2.5h", timeMinutes: 150, cost: "按需", drain: 40, tags: ["昆明本地", "户外"], reason: "鲜花本身就是风景，买不买无所谓", rule: "不做比价攻略，看到喜欢再考虑", category: "昆明本地", studyish: false },
  { name: "海洪湿地散步，看水杉", time: "2.5h", timeMinutes: 150, cost: "公交费", drain: 42, tags: ["昆明本地", "户外", "独处"], reason: "慢慢走，不用走完整个湿地", rule: "不追求拍完所有网红机位", category: "昆明本地", studyish: false },
  { name: "昆明老街随机逛，避开网红店铺", time: "3h", timeMinutes: 180, cost: "按需", drain: 45, tags: ["昆明本地", "户外"], reason: "钻进小巷，随便走走", rule: "不挨个打卡网红店", category: "昆明本地", studyish: false },
  { name: "滇池东岸骑行一段，累了就折返", time: "2.5h", timeMinutes: 150, cost: "租车+公交", drain: 43, tags: ["昆明本地", "户外", "独处"], reason: "不用骑完全程，累了随时回头", rule: "不强行环湖", category: "昆明本地", studyish: false },
  { name: "呈贡老街随便吃小吃，吃到饱为止", time: "2h", timeMinutes: 120, cost: "25元左右", drain: 38, tags: ["昆明本地", "低消费"], reason: "凭直觉选想吃的，不看测评", rule: "不拍照修图发社交平台", category: "昆明本地", studyish: false },
  { name: "海埂大坝看海鸥，安静吹风", time: "3h", timeMinutes: 180, cost: "公交费", drain: 44, tags: ["昆明本地", "户外"], reason: "喂不喂海鸥都可以", rule: "不卡点等最佳拍照光线", category: "昆明本地", studyish: false },
  { name: "坐地铁到市中心，随便逛商场", time: "3h", timeMinutes: 180, cost: "按需", drain: 46, tags: ["昆明本地"], reason: "只逛不买也没关系", rule: "不提前列购物清单", category: "昆明本地", studyish: false },
  { name: "洛龙公园闲逛，看湖水和树木", time: "2h", timeMinutes: 120, cost: "公交费", drain: 36, tags: ["昆明本地", "户外", "安静", "独处"], reason: "人少安静，适合慢悠悠晃", rule: "不设置打卡目标", category: "昆明本地", studyish: false },

  /* 无效快乐 */
  { name: "花20分钟静静看鱼缸里的鱼游动", time: "20分钟", timeMinutes: 20, cost: "0元", drain: 10, tags: ["无效快乐", "安静"], reason: "鱼没有目标，你也暂时放下目标", rule: "不一边看一边背知识点", category: "无效快乐", studyish: false },
  { name: "拿出手机，专门拍10张天上的云", time: "30分钟", timeMinutes: 30, cost: "0元", drain: 14, tags: ["无效快乐", "户外"], reason: "不用修图，拍完就可以搁置", rule: "不发朋友圈、不对比构图", category: "无效快乐", studyish: false },
  { name: "去超市观察其他人购物", time: "40分钟", timeMinutes: 40, cost: "0元", drain: 16, tags: ["无效快乐"], reason: "单纯观察人间烟火", rule: "不买计划外刚需物品", category: "无效快乐", studyish: false },
  { name: "蹲在路边看蚂蚁搬家", time: "20分钟", timeMinutes: 20, cost: "0元", drain: 9, tags: ["无效快乐", "户外"], reason: "很小的事情，也可以占据一段时间", rule: "不赶时间，看多久算多久", category: "无效快乐", studyish: false },
  { name: "循环播放一首喜欢的歌，发呆", time: "40分钟", timeMinutes: 40, cost: "0元", drain: 11, tags: ["无效快乐", "独处"], reason: "不用思考，跟着旋律放空", rule: "不一边听歌一边学习", category: "无效快乐", studyish: false },
  { name: "拆开一包小零食，慢慢品尝", time: "25分钟", timeMinutes: 25, cost: "5元", drain: 10, tags: ["无效快乐", "低消费"], reason: "慢慢吃，不快速解决", rule: "不边吃边赶作业", category: "无效快乐", studyish: false },
  { name: "翻旧相册，翻看以前随手拍的照片", time: "50分钟", timeMinutes: 50, cost: "0元", drain: 13, tags: ["无效快乐", "独处"], reason: "不用整理，单纯回忆", rule: "不对比现在、不焦虑未来", category: "无效快乐", studyish: false },
  { name: "站在窗边看树影晃动", time: "30分钟", timeMinutes: 30, cost: "0元", drain: 8, tags: ["无效快乐", "安静"], reason: "光影变化很慢，和快节奏隔绝", rule: "不看消息、不惦记任务", category: "无效快乐", studyish: false },

  /* 课堂微放松 */
  { name: "把笔放下，做三次深呼吸", time: "1分钟", timeMinutes: 1, cost: "0元", drain: 0, tags: ["安静", "独处"], reason: "先让身体从紧绷里松下来", rule: "不许边呼吸边看手机", category: "课堂微放松", studyish: false },
  { name: "趴在桌上闭眼 30 秒", time: "30秒", timeMinutes: 0.5, cost: "0元", drain: 0, tags: ["安静", "独处"], reason: "不是睡觉，就是给眼睛和脑子断电一下", rule: "不要偷偷刷消息", category: "课堂微放松", studyish: false },
  { name: "在草稿纸上画几圈乱线", time: "3分钟", timeMinutes: 3, cost: "0元", drain: 1, tags: ["无效快乐", "独处"], reason: "手在动，脑子可以放空", rule: "不许整理成笔记", category: "课堂微放松", studyish: false },
  { name: "抬头看窗外 30 秒，不思考", time: "30秒", timeMinutes: 0.5, cost: "0元", drain: 0, tags: ["安静", "户外", "独处"], reason: "换个焦点，让眼睛休息", rule: "不要想着接下来要做什么", category: "课堂微放松", studyish: false },
  { name: "把听不懂的地方标个问号，先翻过去", time: "2分钟", timeMinutes: 2, cost: "0元", drain: 1, tags: ["无效快乐", "独处"], reason: "不较劲，先放过这一段", rule: "不许立刻搜答案", category: "课堂微放松", studyish: false },
  { name: "轻轻活动一下脖子和手腕", time: "1分钟", timeMinutes: 1, cost: "0元", drain: 0, tags: ["安静", "独处"], reason: "身体不动会越来越僵", rule: "动作要小，别打扰别人", category: "课堂微放松", studyish: false },
  { name: "喝一口水，慢慢咽", time: "30秒", timeMinutes: 0.5, cost: "0元", drain: 0, tags: ["无效快乐", "独处"], reason: "用喝水给自己按个暂停", rule: "不要一边喝一边看课件", category: "课堂微放松", studyish: false },
  { name: "在笔记角落画一个小表情", time: "1分钟", timeMinutes: 1, cost: "0元", drain: 1, tags: ["无效快乐", "独处"], reason: "给现在的自己留个记号", rule: "不许画满一页", category: "课堂微放松", studyish: false },

  /* 一日出逃 */
  { name: "西山登高，累了就坐索道", time: "一天", timeMinutes: 360, cost: "门票+索道费", drain: 48, tags: ["昆明本地", "户外", "独处"], reason: "换个高度看城市，心情也换一层", rule: "不追求登顶，走不动就坐索道", category: "一日出逃", studyish: false },
  { name: "环滇池东岸慢骑，风景好就多停", time: "4h", timeMinutes: 240, cost: "租车费", drain: 45, tags: ["昆明本地", "户外", "独处"], reason: "没有目的地，骑到哪算哪", rule: "不强行环湖一圈", category: "一日出逃", studyish: false },
  { name: "地铁一日游：呈贡—市区慢慢晃", time: "一天", timeMinutes: 360, cost: "地铁费", drain: 42, tags: ["昆明本地", "随机"], reason: "沿着地铁线乱走，不看攻略", rule: "不提前列打卡清单", category: "一日出逃", studyish: false },
  { name: "海洪湿地+斗南花市串着逛", time: "5h", timeMinutes: 300, cost: "公交费", drain: 44, tags: ["昆明本地", "户外"], reason: "湿地慢走，花市看花，一趟两得", rule: "不追求把每个点都逛完", category: "一日出逃", studyish: false }
];

/* 地点推荐（按方案名索引） */
var PLAN_PLACES = {
  "斗南花市闲逛，只看花，不强求买花": "呈贡区斗南花卉市场（地铁1号线斗南站附近）",
  "海洪湿地散步，看水杉": "滇池海洪湿地公园",
  "昆明老街随机逛，避开网红店铺": "五华区昆明老街",
  "滇池东岸骑行一段，累了就折返": "滇池东岸环湖路",
  "呈贡老街随便吃小吃，吃到饱为止": "呈贡区老城区（呈贡老街）",
  "海埂大坝看海鸥，安静吹风": "西山区海埂大坝",
  "坐地铁到市中心，随便逛商场": "南屏街 / 正义坊商圈",
  "洛龙公园闲逛，看湖水和树木": "呈贡区洛龙公园",
  "西山登高，累了就坐索道": "西山区西山风景区",
  "环滇池东岸慢骑，风景好就多停": "滇池东岸环湖路",
  "地铁一日游：呈贡—市区慢慢晃": "地铁1号线沿线",
  "海洪湿地+斗南花市串着逛": "海洪湿地 → 斗南花市"
};

/* 方案专属表情（结果页动画主视觉） */
var PLAN_EMOJI = {
  "戴耳机绕校园慢走一圈": "🎧",
  "找无人楼梯间坐着听歌": "🎵",
  "去食堂买一杯温水，静坐发呆": "🥤",
  "找一部老短片，随便播放": "🎬",
  "在宿舍拉上窗帘躺平，闭眼休息": "🛏️",
  "带上本子随便乱画，不用讲究好看": "🖍️",
  "去图书馆休闲阅览区，不刷题": "📚",
  "坐在操场看台，看云慢慢飘": "☁️",
  "随便坐一趟公交，到陌生站点再返程": "🚌",
  "去附近超市，挑选一款从没吃过的零食": "🍬",
  "公园长椅坐着，观察来往行人": "🛋️",
  "找一家小店，点最便宜的饮品坐着": "☕",
  "漫无目的骑车，遇到好看的地方停下": "🚲",
  "去文具店闲逛，随便翻看本子笔": "✒️",
  "找一家小众书店翻闲书，不看专业书": "📖",
  "沿着河道散步，看水面波纹": "🌊",
  "斗南花市闲逛，只看花，不强求买花": "💐",
  "海洪湿地散步，看水杉": "🌲",
  "昆明老街随机逛，避开网红店铺": "🏮",
  "滇池东岸骑行一段，累了就折返": "🚴",
  "呈贡老街随便吃小吃，吃到饱为止": "🍜",
  "海埂大坝看海鸥，安静吹风": "🕊️",
  "坐地铁到市中心，随便逛商场": "🚇",
  "洛龙公园闲逛，看湖水和树木": "🌳",
  "花20分钟静静看鱼缸里的鱼游动": "🐟",
  "拿出手机，专门拍10张天上的云": "📸",
  "去超市观察其他人购物": "🛒",
  "蹲在路边看蚂蚁搬家": "🐜",
  "循环播放一首喜欢的歌，发呆": "🎧",
  "拆开一包小零食，慢慢品尝": "🍿",
  "翻旧相册，翻看以前随手拍的照片": "📷",
  "站在窗边看树影晃动": "🌿",
  "把笔放下，做三次深呼吸": "🌬️",
  "趴在桌上闭眼 30 秒": "😴",
  "在草稿纸上画几圈乱线": "✏️",
  "抬头看窗外 30 秒，不思考": "🪟",
  "把听不懂的地方标个问号，先翻过去": "❓",
  "轻轻活动一下脖子和手腕": "🤸",
  "喝一口水，慢慢咽": "💧",
  "在笔记角落画一个小表情": "🙂",
  "西山登高，累了就坐索道": "⛰️",
  "环滇池东岸慢骑，风景好就多停": "🚴",
  "地铁一日游：呈贡—市区慢慢晃": "🚇",
  "海洪湿地+斗南花市串着逛": "🌸"
};

var CATEGORY_EMOJI = {
  "独处安静": "🎧",
  "半天松弛": "☕",
  "昆明本地": "🌸",
  "无效快乐": "🐟",
  "课堂微放松": "✏️",
  "一日出逃": "🧭"
};

var CATEGORY_PARTICLES = {
  "独处安静": ["🎵", "🍃", "💤"],
  "半天松弛": ["☁️", "🍂", "🕊️"],
  "昆明本地": ["🏞️", "🚌", "🌊"],
  "无效快乐": ["✨", "💤", "🎈"],
  "课堂微放松": ["📖", "💤", "🪟"],
  "一日出逃": ["⛰️", "🚴", "🗺️"]
};

function getPlanEmoji(plan) {
  return PLAN_EMOJI[plan.name] || CATEGORY_EMOJI[plan.category] || "🎲";
}

function getPlanParticles(plan) {
  return CATEGORY_PARTICLES[plan.category] || ["✨", "🍃"];
}

function planDialogue(plan) {
  var openers = {
    "独处安静": "这次不用社交，就你和耳机。",
    "半天松弛": "给自己留一个慢下来的半天。",
    "昆明本地": "既然在昆明，不如去这里换口气。",
    "无效快乐": "这件事没什么用，但会让你好一点。",
    "课堂微放松": "不用等下课，现在就能偷偷松一下。",
    "一日出逃": "把今天整块交给外面。"
  };
  return [
    openers[plan.category] || "抽到了，就听它的。",
    plan.reason,
    "底线就一条：" + plan.rule
  ];
}

/* ===== 电量计算规则 ===== */
var MOOD_SCORES = {
  "焦虑": -15,
  "疲惫": -20,
  "烦躁": -15,
  "想躲起来": -25,
  "无聊": -10,
  "还好，还能撑": 5,
  "卷不动了": -18,
  "想摆烂": -12,
  "麻木了": -8,
  "莫名emo": -16,
  "想逃离地球": -22,
  "电量满格": 15,
  "期待放假": 10,
  "有点小开心": 12
};

var EVENT_SCORES = {
  "上完课": 0,
  "小组汇报": -18,
  "开会": -12,
  "刷消息轰炸": -15,
  "被导师叮嘱": -20,
  "什么都没干但很累": 0,
  "早八": -10,
  "小组作业有人摆烂": -16,
  "被艾特全员": -8,
  "班级群接龙打卡": -6,
  "抢课没抢到": -14,
  "熬夜没睡好": -12,
  "食堂踩雷": -5,
  "绩点焦虑": -18,
  "被催交材料": -10,
  "社团学生工作": -10,
  "和室友有点摩擦": -14,
  "上课听不懂": -12,
  "图书馆学不进去": -10,
  "通勤路上": 0
};

var DURATION_LIMITS = {
  "20分钟": 20,
  "1h以内": 60,
  "2h": 120,
  "3h": 180,
  "一个下午": 180,
  "半天": Infinity,
  "一整天": Infinity,
  "随便多久，只想逃": Infinity
};

/* 经历 → 方案倾向标签（结合实际匹配） */
var EVENT_AFFINITY = {
  "上课听不懂": ["安静", "户外"],
  "图书馆学不进去": ["安静", "无效快乐"],
  "小组作业有人摆烂": ["独处"],
  "被艾特全员": ["安静", "独处"],
  "绩点焦虑": ["无效快乐"],
  "熬夜没睡好": ["安静"],
  "食堂踩雷": ["低消费"],
  "和室友有点摩擦": ["独处", "户外"],
  "抢课没抢到": ["无效快乐"],
  "早八": ["安静"],
  "通勤路上": ["户外", "昆明本地"]
};

/* 场景规则：不同场景限制方案范围并给出说明 */
var CONTEXT_RULES = {
  "在教室上课": { categories: ["课堂微放松"], note: "不用等下课，现在就能做：" },
  "在图书馆自习": { categories: ["独处安静", "无效快乐", "半天松弛"], maxMinutes: 90, note: "从自习状态里抽离一下，去：" },
  "在宿舍": { categories: ["独处安静", "无效快乐"], maxMinutes: 60, note: "不用走太远，宿舍附近就能完成：" },
  "在外面通勤": { categories: ["半天松弛", "昆明本地", "无效快乐"], maxMinutes: 180, note: "既然已经在外面了，顺手就去：" },
  "刚下课，正闲着": { categories: null, maxMinutes: 180, note: "刚好有一段空档，就去做：" },
  "躺在床上": { categories: ["无效快乐", "独处安静"], maxMinutes: 30, note: "不想动弹的话，选个最省力的：" }
};

function calcBattery(moodKey, eventKeys) {
  var score = 60;
  if (moodKey && MOOD_SCORES[moodKey] !== undefined) {
    score += MOOD_SCORES[moodKey];
  }
  (eventKeys || []).forEach(function (k) {
    if (EVENT_SCORES[k] !== undefined) {
      score += EVENT_SCORES[k];
    }
  });
  return Math.max(0, Math.min(100, score));
}

function batteryLevel(b) {
  if (b < 20) {
    return { code: "dead", short: "电量耗尽", text: "电量耗尽，强制零社交模式，禁止出门社交" };
  }
  if (b < 40) {
    return { code: "low", short: "电量偏低", text: "电量偏低，优先独处，减少与人接触" };
  }
  if (b < 70) {
    return { code: "mid", short: "电量中等", text: "电量中等，只适合低强度活动" };
  }
  return { code: "high", short: "电量充足", text: "电量充足，可以出门、轻度社交" };
}

function batteryColor(b) {
  if (b >= 70) return "#5B9279";
  if (b >= 40) return "#D9A441";
  if (b >= 20) return "#E08B5F";
  return "#C9684E";
}

/* ===== 本地存储 ===== */
function getStore(key) {
  try {
    return JSON.parse(localStorage.getItem(key));
  } catch (e) {
    return null;
  }
}

function setStore(key, val) {
  localStorage.setItem(key, JSON.stringify(val));
}

function getBattery() {
  var v = getStore("battery");
  return v === null || v === undefined ? 60 : v;
}

function setBattery(v) {
  setStore("battery", v);
}

function getDuration() {
  return getStore("duration") || "随便多久，只想逃";
}

function setDuration(v) {
  setStore("duration", v);
}

function getDislikes() {
  return getStore("dislikes") || [];
}

function setDislikes(v) {
  setStore("dislikes", v);
}

function getContext() {
  return getStore("context") || "";
}

function setContext(v) {
  setStore("context", v);
}

function getEvents() {
  return getStore("events") || [];
}

function setEvents(v) {
  setStore("events", v);
}

function getPressure() {
  return getStore("pressure") || "";
}

function setPressure(v) {
  setStore("pressure", v);
}

function getLastPlan() {
  return getStore("lastPlan");
}

function setLastPlan(p) {
  setStore("lastPlan", p);
}

/* ===== 重抽提示逻辑 ===== */
function getLastPlanDone() {
  return getStore("lastPlanDone") === true;
}

function setLastPlanDone(v) {
  setStore("lastPlanDone", v === true);
}

function redrawCheck() {
  var plan = getLastPlan();
  if (!plan) {
    return { prompt: "" };
  }
  if (getLastPlanDone()) {
    return { prompt: "" };
  }
  return { prompt: "上一个方案还没执行，确定要再抽一个吗？" };
}

/* ===== 方案筛选逻辑 ===== */
function shuffle(arr) {
  var a = arr.slice();
  for (var i = a.length - 1; i > 0; i--) {
    var j = Math.floor(Math.random() * (i + 1));
    var tmp = a[i];
    a[i] = a[j];
    a[j] = tmp;
  }
  return a;
}

function scorePlans(pool, events, boostTags) {
  var tags = [];
  (events || []).forEach(function (e) {
    var a = EVENT_AFFINITY[e];
    if (a) {
      tags = tags.concat(a);
    }
  });
  (boostTags || []).forEach(function (t) {
    tags.push(t);
  });
  if (tags.length === 0) {
    return shuffle(pool);
  }

  var scored = pool.map(function (p) {
    var s = 0;
    tags.forEach(function (t) {
      if (p.tags.indexOf(t) !== -1) {
        s++;
      }
    });
    return { p: p, s: s };
  });

  var max = 0;
  scored.forEach(function (x) {
    if (x.s > max) {
      max = x.s;
    }
  });

  if (max === 0) {
    return shuffle(pool);
  }

  var weighted = [];
  scored.forEach(function (x) {
    var w = x.s + 1;
    for (var i = 0; i < w; i++) {
      weighted.push(x.p);
    }
  });
  return shuffle(weighted);
}

function uniquePlans(pool) {
  var seen = {};
  var out = [];
  pool.forEach(function (p) {
    if (!seen[p.name]) {
      seen[p.name] = true;
      out.push(p);
    }
  });
  return out;
}

function getContextNote(context) {
  var rule = CONTEXT_RULES[context];
  return rule && rule.note ? rule.note : "";
}

function getPlanPlace(name) {
  return PLAN_PLACES[name] || "";
}

function getPressureNote(pressure) {
  if (pressure === "最近一直高压") {
    return "最近绷得太久了，出门透透气比硬撑更有用";
  }
  return "";
}

function filterPlans(battery, durationLabel, dislikes, context, events, pressure) {
  dislikes = dislikes || [];
  events = events || [];
  var highPressure = pressure === "最近一直高压";

  // 不想做选择 → 关闭筛选，从全部方案随机抽取
  if (dislikes.indexOf("不想做选择") !== -1) {
    var freePool = PLAN_POOL.slice();
    var freeRule = CONTEXT_RULES[context];
    var freeStuck = context === "在教室上课";
    if (freeRule && freeRule.categories && (!highPressure || freeStuck)) {
      freePool = freePool.filter(function (p) {
        return freeRule.categories.indexOf(p.category) !== -1;
      });
      if (freePool.length === 0) {
        freePool = PLAN_POOL.slice();
      }
    }
    return shuffle(freePool);
  }

  var pool = PLAN_POOL.slice();

  // 按电量分级过滤（长期高压时放开，允许出门散心）
  if (!highPressure) {
    if (battery < 40) {
      pool = pool.filter(function (p) {
        return p.category === "独处安静" || p.category === "无效快乐" || p.category === "课堂微放松";
      });
    } else if (battery < 70) {
      pool = pool.filter(function (p) {
        return p.category !== "昆明本地" && p.category !== "一日出逃";
      });
    }
  }

  // 按时长过滤
  var limit = DURATION_LIMITS[durationLabel];
  if (limit !== undefined && isFinite(limit)) {
    pool = pool.filter(function (p) {
      return p.timeMinutes <= limit;
    });
  }

  // 场景限制（长期高压且不在教室时，放开室内限制）
  var rule = CONTEXT_RULES[context];
  var stuckInClass = context === "在教室上课";
  if (rule && (!highPressure || stuckInClass)) {
    if (rule.categories) {
      pool = pool.filter(function (p) {
        return rule.categories.indexOf(p.category) !== -1;
      });
    }
    if (rule.maxMinutes !== undefined && isFinite(rule.maxMinutes)) {
      pool = pool.filter(function (p) {
        return p.timeMinutes <= rule.maxMinutes;
      });
    }
  }

  // 不想见人 → 只保留独处方案
  if (dislikes.indexOf("不想见人") !== -1) {
    pool = pool.filter(function (p) {
      return p.tags.indexOf("独处") !== -1;
    });
  }

  // 不想努力 → 剔除学习类方案
  if (dislikes.indexOf("不想努力") !== -1) {
    pool = pool.filter(function (p) {
      return !p.studyish;
    });
  }

  // 不想花钱 → 只保留免费方案
  if (dislikes.indexOf("不想花钱") !== -1) {
    pool = pool.filter(function (p) {
      return p.cost === "0元";
    });
  }

  // 不想出校门 → 剔除昆明本地和一日出逃方案
  if (dislikes.indexOf("不想出校门") !== -1) {
    pool = pool.filter(function (p) {
      return p.category !== "昆明本地" && p.category !== "一日出逃";
    });
  }

  if (pool.length === 0) {
    pool = PLAN_POOL.slice();
  }
  var boost = highPressure ? ["户外", "昆明本地"] : [];
  return scorePlans(pool, events, boost);
}

function pickPlan(pool) {
  return pool[Math.floor(Math.random() * pool.length)];
}

/* ===== 收藏逻辑 ===== */
function getCollectedPlans() {
  return getStore("collectPlans") || [];
}

function saveCollectedPlan(plan) {
  var arr = getCollectedPlans();
  var exists = arr.some(function (x) {
    return x.name === plan.name;
  });
  if (!exists) {
    arr.push(plan);
    setStore("collectPlans", arr);
  }
  return arr.length;
}

function isPlanCollected(name) {
  return getCollectedPlans().some(function (x) {
    return x.name === name;
  });
}

function getCollectedQuotes() {
  return getStore("collectQuotes") || [];
}

function saveCollectedQuote(q) {
  var arr = getCollectedQuotes();
  if (arr.indexOf(q) === -1) {
    arr.push(q);
    setStore("collectQuotes", arr);
  }
  return arr.length;
}
