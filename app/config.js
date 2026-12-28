/* Vision Training v7.0.0 — Single Source of Truth (180-Day Cycle x 14 Templates) */
(function (global) {
  'use strict';

  const VT_CONFIG = {
    VERSION: 'v7.3.0',
    VER_NUM: '7300',
    TOTAL_DAYS: 180,
    TEMPLATE_COUNT: 14,
    START_DATE_KEY: 'vt_start_date_v1',
    DEFAULT_START_DATE: '2026-12-13',
    STORE_KEY: 'vision_training_progress_v1',
    CAL_KEY: 'vt_anaglyph_cal_v1',
    TIER_KEY: 'vt_precision_tier_v1',
    STREAK_KEY: 'vt_tier_streak_v1'
  };

  const VT_TEMPLATES = [
  {
    "tpl": 1,
    "tabletType": "dots",
    "tabletTitle": "光栅铅笔画 · 16图精细连线",
    "tabletShort": "光栅铅笔画",
    "tabletTags": [
      "100%无遮光栅",
      "16套图形+镜像",
      "3档精细升级"
    ],
    "tabletDesc": "100%无遮挡8模式高对比动态光栅下，对照左侧图形精准连接右侧点阵：扩充至16套不重样图形（含钻石/圣诞树/蝴蝶结/城堡/机器人/铠甲星徽），第17关起自动开启水平镜像挑战，3档精细收紧节点尺寸并带成图能量光束！",
    "tabletHint": "按住右侧蓝点拖向相邻蓝点（或依次点击两点），对照左侧连出完整图形，第17关起要挑战镜像图形哦！",
    "isRedBlue": false,
    "vrTheme": 1,
    "vrTitle": "太空虫洞大冒险",
    "vrShort": "太空虫洞",
    "vrTags": [
      "原创5幕太空奇观",
      "10×10彩窗脱抑制",
      "满10分钟配音"
    ],
    "vrDesc": "彻底重制的5幕原创太空立体奇观：深空虫洞光环融合、土星3D斜向双轨飞越、太空舱10×10彩窗4秒交替脱抑制、黄金护盾流星雨精细追视与蓝星轨道温柔巡航放松，左右眼各1位半尺寸铠甲30秒互换。",
    "audioTrack": "./audio/day001_full.mp3",
    "hasStudioAudio": true
  },
  {
    "tpl": 2,
    "tabletType": "catch",
    "tabletTitle": "光栅接躲大球 · 双倍星核版",
    "tabletShort": "光栅接躲大球",
    "tabletTags": [
      "100%无遮光栅",
      "双倍星核追视",
      "3档精细升级"
    ],
    "tabletDesc": "100%无遮挡8模式高对比动态光栅下，左右滑动或按键控制五大铠甲接住能量球与高速金色双倍星核（+6⭐），拾取护盾弹开红闪电，3档精细收紧球体尺寸强化动态追视！",
    "tabletHint": "按住画面直接左右拖动铠甲（或点击左右按钮），接住彩色能量球和金色双倍星核，躲开红闪电！",
    "isRedBlue": false,
    "vrTheme": 2,
    "vrTitle": "深海潜艇寻宝记",
    "vrShort": "深海潜艇",
    "vrTags": [
      "原创5幕深海奇观",
      "10×10舷窗脱抑制",
      "满10分钟零静音"
    ],
    "vrDesc": "彻底重制的5幕原创深海立体奇观：潜艇光环隧道下潜、双层荧光水母立体追视、潜艇舷窗10×10彩格4秒交替蓝鲸侦察、宝箱六边形护盾呼吸聚焦与发光珊瑚礁柔和巡航放松（无烟花），左右眼各1位半尺寸铠甲30秒互换。",
    "audioTrack": "./audio/day002_full.mp3",
    "hasStudioAudio": true
  },
  {
    "tpl": 3,
    "tabletType": "penalty",
    "tabletTitle": "点球世界杯（红蓝零串色）",
    "tabletShort": "点球世界杯",
    "tabletTags": [
      "红蓝分视",
      "零串色球场",
      "3档精细升级"
    ],
    "tabletDesc": "纯白底+黑白灰零串色红蓝分视球场：每关1:1互换红蓝主副眼角色，瞄准游走靶心起脚射门（含必杀球），预判虚线落点飞身扑救。",
    "tabletHint": "射门时直接点击球门里会移动的靶心（避开铠甲门将）起脚射门；守门时点击球门内的虚线落点圈完成扑救。",
    "isRedBlue": true,
    "vrTheme": 3,
    "vrTitle": "恐龙谷小火车",
    "vrShort": "恐龙小火车",
    "vrTags": [
      "原创5幕恐龙谷",
      "10×10车窗脱抑制",
      "满10分钟零静音"
    ],
    "vrDesc": "彻底重制的5幕原创恐龙谷立体奇观：铠甲列车穿旋涡隧道、长颈龙与翼龙双层立体追视、车窗10×10彩格4秒交替火山泡泡谷、霸王龙音波护盾彩虹恐龙蛋呼吸凝视与夕阳湖畔慢车柔和巡航（无烟花），左右眼各1位半尺寸铠甲30秒互换。",
    "audioTrack": "./audio/day003_full.mp3",
    "hasStudioAudio": true
  },
  {
    "tpl": 4,
    "tabletType": "pipes",
    "tabletTitle": "铠甲水晶管道拼图",
    "tabletShort": "水晶管道",
    "tabletTags": [
      "8色光栅",
      "空间推理",
      "20关零死局"
    ],
    "tabletDesc": "在8模式动态光栅背景下，滑移水晶管道接通铠甲能源轨道，开局金光预演路线，智能提示每一步。",
    "tabletHint": "观察开局金光路线，点击空位旁边的管道方块滑入空位；拼通后铠甲能量球自动沿轨道冲向奖杯。",
    "isRedBlue": false,
    "vrTheme": 4,
    "vrTitle": "魔幻立体水晶城",
    "vrShort": "立体水晶城",
    "vrTags": [
      "正弦Gabor",
      "视标阶梯缩放",
      "真人广播剧"
    ],
    "vrDesc": "专攻正弦Gabor波纹与彩色精细视标阶梯缩放（每30秒双眼1:1互换），伴随《水晶小王子》10分钟真人双角色广播剧，寻找金色魔法钥匙。",
    "audioTrack": "./audio/day004_full.mp3",
    "hasStudioAudio": true
  },
  {
    "tpl": 5,
    "tabletType": "bricks",
    "tabletTitle": "铠甲能量打砖块",
    "tabletShort": "能量打砖块",
    "tabletTags": [
      "8色光栅",
      "三连能量球",
      "12关阵型"
    ],
    "tabletDesc": "在8模式动态光栅背景下滑动铠甲护盾接球消砖，收集三连球、宽盾、穿透火球与铠甲双激光道具，底部安全弹回零挫败。",
    "tabletHint": "手指左右滑动控制底部铠甲护盾接住能量球，撞碎全部高对比度砖块，接住掉落的✨🛡️🔥道具更过瘾！",
    "isRedBlue": false,
    "vrTheme": 5,
    "vrTitle": "彩虹云端飞行员",
    "vrShort": "云端飞行员",
    "vrTags": [
      "中心周边互补",
      "星芒云环",
      "真人广播剧"
    ],
    "vrDesc": "专攻中心旋转星芒×周边同心云环互补刺激（每30秒双眼1:1互换），伴随《谁吹跑了云朵风车》10分钟真人双角色广播剧寻找金色皇冠云。",
    "audioTrack": "./audio/day005_full.mp3",
    "hasStudioAudio": true
  },
  {
    "tpl": 6,
    "tabletType": "cards",
    "tabletTitle": "铠甲红蓝双瞳防空战",
    "tabletShort": "红蓝防空战",
    "tabletTags": [
      "零识字直觉",
      "不挡手滑控",
      "1:1红蓝互换"
    ],
    "tabletDesc": "专为5岁儿童重构的红蓝分视防空射击：中性灰阶森林基地背景零漏色，底部独立滑轨左右移动铠甲战机自动发射激光（绝不挡画面），一只眼看战机与激光、另一只眼看怪兽飞碟与掉落星星，接满3星触发三连超级炮，每关1:1红蓝眼互换。",
    "tabletHint": "佩戴左红右蓝眼镜，手指在最下面滑轨左右滑动战机，对准上方飞碟自动发射激光！接住掉落的星星就能触发三连超级激光炮！",
    "isRedBlue": true,
    "vrTheme": 6,
    "vrTitle": "童话森林昼夜奇遇",
    "vrShort": "童话森林",
    "vrTags": [
      "昼夜彩窗交替",
      "5幕铠甲护林",
      "真人故事配音"
    ],
    "vrDesc": "专攻4秒昼夜彩窗马赛克×月光薄雾双眼脱抑制交替，5幕轮换风鹰/炎龙/雪獒/地虎/帝皇铠甲携手小狐狸寻找发光萤火虫罐，全程10分钟真人连续故事配音。",
    "audioTrack": "./audio/day006_full.mp3",
    "hasStudioAudio": true
  },
  {
    "tpl": 7,
    "tabletType": "maze",
    "tabletTitle": "铠甲回路涂鸦迷宫",
    "tabletShort": "回路涂鸦",
    "tabletTags": [
      "零识字涂鸦",
      "动态光栅",
      "15关能量迷宫"
    ],
    "tabletDesc": "高对比动态光栅回路涂鸦精修版：滑动或点按让3D铠甲能量球带尾迹冲刺、涂满迷宫全部通道并触发喷溅粒子与连贯滑动缓冲，零识字直觉操作，内置BFS最优路径提示。",
    "tabletHint": "朝上下左右任意方向滑动（或点同行同列通道），让铠甲能量球把暗色通道全部点亮即可过关！",
    "isRedBlue": false,
    "vrTheme": 7,
    "vrTitle": "超级奇观周度巡游",
    "vrShort": "奇观总巡游",
    "vrTags": [
      "5幕铠甲集结",
      "五大奇观大串联",
      "真人故事配音"
    ],
    "vrDesc": "第一周视力训练大满贯收官：5幕串联太空虫洞、深海水晶、魔幻城堡、彩虹云海与童话森林（10×10 60%马赛克交替），风鹰/雪獒/地虎/炎龙/帝皇五大铠甲齐聚，全程10分钟无缝真人故事配音。",
    "audioTrack": "./audio/day007_full.mp3",
    "hasStudioAudio": true
  },
  {
    "tpl": 8,
    "tabletType": "mole",
    "tabletTitle": "铠甲地鼠闪电敲",
    "tabletShort": "闪电敲地鼠",
    "tabletTags": [
      "8色光栅",
      "每2关Boss战",
      "冰冻+全屏大招"
    ],
    "tabletDesc": "高对比8模式动态光栅精修版：含3×3/4×3三套换肤能量舱、铁甲头盔怪、4秒冰冻蓝水晶、5连击帝皇全屏雷电大招与每2关巨型机甲Boss战，全程零识字直觉操作，10分钟新鲜不枯燥。",
    "tabletHint": "点紫角/金冠小怪兽发闪电、两下震飞铁甲头盔、点蓝水晶冰冻全场、5连击触发全屏雷电，每2关还有巨型Boss连点破盾！",
    "isRedBlue": false,
    "vrTheme": 8,
    "vrTitle": "极光冰川极速滑行",
    "vrShort": "极光冰川",
    "vrTags": [
      "原创极光冰川",
      "分视小尺寸铠甲",
      "每幕指标标注"
    ],
    "vrDesc": "全新独立绘制5幕极光冰川（零复用老背景）：极光光栅雪道、六角冰晶隧道×3D六角雪花、企鹅冰河×阶梯缩放冰川罗盘、蓝冰宫殿高对比星芒与暖光冰屋极光夜，左右眼各1位半尺寸铠甲30秒分视互换。",
    "audioTrack": "./audio/day008_full.mp3",
    "hasStudioAudio": true
  },
  {
    "tpl": 9,
    "tabletType": "bubble",
    "tabletTitle": "铠甲泡泡彩虹炮",
    "tabletShort": "彩虹泡泡炮",
    "tabletTags": [
      "8色光栅",
      "每2关Boss战",
      "彩虹泡+炸弹泡"
    ],
    "tabletDesc": "高对比8模式动态光栅精修版：底部装甲彩虹炮支持墙壁折射激光瞄准与点击炮台换色，内置彩虹万能泡、烈焰炸弹泡、三套炮台换肤与每2关熔岩泡泡Boss战，绝不挡手且10分钟新鲜好玩。",
    "tabletHint": "在屏幕下方左右拖动瞄准同色泡泡（支持撞墙反弹），松手发射连消；点击底部炮台可切换下颗泡泡，遇到彩虹泡和炸弹泡能大范围清屏！",
    "isRedBlue": false,
    "vrTheme": 9,
    "vrTitle": "火山熔岩能量矿洞",
    "vrShort": "火山能量洞",
    "vrTags": [
      "原创火山矿洞",
      "分视小尺寸铠甲",
      "每幕指标标注"
    ],
    "vrDesc": "全新独立绘制5幕火山宝石矿洞（零复用老背景）：熔岩光栅矿道、3D红宝石晶簇、阶梯缩放黑金棱镜、熔岩锻炉高对比星芒与宝石山谷天灯，左右眼各1位半尺寸铠甲30秒分视互换，每幕标注锻炼指标。",
    "audioTrack": "./audio/day009_full.mp3",
    "hasStudioAudio": true
  },
  {
    "tpl": 10,
    "tabletType": "bowling",
    "tabletTitle": "铠甲红蓝双瞳保龄球",
    "tabletShort": "红蓝保龄球",
    "tabletTags": [
      "红蓝分视",
      "每2关Boss战",
      "巨无霸+分裂球"
    ],
    "tabletDesc": "纯白+中性灰阶零漏色精修球道：佩戴左红右蓝眼镜，一只眼看铠甲保龄球与瞄准线、另一只眼看怪兽球瓶，底部不挡手滑轨瞄准发射，内置每3发巨无霸球、每5发闪电分裂球、每2关机甲球瓶Boss战与1:1红蓝互换。",
    "tabletHint": "戴好左红右蓝眼镜！只能用底部三颗按键操作（不挡视线）：左侧滑轨移球、中间按键切换↖↑↗反弹角度、右侧▲按键发射！碰到挡板反弹撞瓶得分翻倍！",
    "isRedBlue": true,
    "vrTheme": 10,
    "vrTitle": "星际空间站零重力营救",
    "vrShort": "星际空间站",
    "vrTags": [
      "铠甲+原创空间站",
      "10×10 60%马赛克",
      "地球日出流星雨"
    ],
    "vrDesc": "风鹰、雪獒与终极帝皇铠甲走进全新绘制的5幕星际空间站（零复用老背景）：ISS对接环、地球弧面×太阳能站×10×10 60%马赛克、零重力3D陀螺仪、离子反应堆星芒与地球日出流星雨，每幕底部直接标注锻炼指标。",
    "audioTrack": "./audio/day010_full.mp3",
    "hasStudioAudio": true
  },
  {
    "tpl": 11,
    "tabletType": "memory",
    "tabletTitle": "精细辨形翻翻乐",
    "tabletShort": "精细辨形翻翻乐",
    "tabletTags": [
      "8色光栅",
      "同色去色块作弊",
      "朝向+细节分辨"
    ],
    "tabletDesc": "专为提升精细视力重构：取消五颜六色色块提示，全牌采用视力表级纯黑白高对比图形（缺口环朝向、箭矢/火箭方向、条纹角度与细微数量差），逼迫黄斑中心凹真正看清轮廓与细节，叠加8模式动态光栅刺激。",
    "tabletHint": "这一关不能靠颜色猜啦！仔细看清黑白图案的缺口方向、条纹角度或细节数量，找出完全一样的配对消除！",
    "isRedBlue": false,
    "vrTheme": 11,
    "vrTitle": "古代金字塔光影密室",
    "vrShort": "金字塔密室",
    "vrTags": [
      "原创5幕金字塔",
      "分视小尺寸铠甲",
      "每幕指标标注"
    ],
    "vrDesc": "全新独立绘制5幕金字塔密室（零复用老道具）：沙海金字塔太阳光栅、法老石柱廊3D带翼圣甲虫、圣甲虫密室阶梯缩放条纹盘×荷鲁斯之眼、太阳神石盘与沙海星河莲花灯夜，左右眼各1位半尺寸铠甲30秒分视互换。",
    "audioTrack": "./audio/day011_full.mp3",
    "hasStudioAudio": true
  },
  {
    "tpl": 12,
    "tabletType": "trace",
    "tabletTitle": "精细追视描轨",
    "tabletShort": "精细追视描轨",
    "tabletTags": [
      "全屏无遮挡光栅",
      "12套星轨+镜像",
      "绿灯闸门+加速门"
    ],
    "tabletDesc": "8模式高对比动态光栅全屏无遮挡：扩充至12套不同几何星轨（波浪/8字/五角星/螺旋/爱心/三叶草/皇冠/蝴蝶结/六芒星等，13关起镜像反转不重样），加入匀速领航光环、紫金加速门、红绿灯脉冲闸门、双倍金星与3套战机升级换肤。",
    "tabletHint": "按住小战机跟着金色领航光环稳稳前进！穿过紫金加速门爆星、遇到脉冲闸门等绿灯再滑过，12关不重样！",
    "isRedBlue": false,
    "vrTheme": 12,
    "vrTitle": "糖果云梯奇幻工厂",
    "vrShort": "糖果云梯",
    "vrTags": [
      "彻底去模板5幕",
      "摩天轮/隧道/小火车",
      "满10分钟配音"
    ],
    "vrDesc": "彻底打破旧5幕模具的全新糖果工厂：棉花糖摩天轮圆周追视、棒棒糖传送带中心周边拼合强分视、第一人称巧克力曲折隧道纵深穿梭、多景深3D弹跳泡泡糖工坊与云端糖果小火车横向巡游，配满10分钟无静音断层配音。",
    "audioTrack": "./audio/day012_full.mp3",
    "hasStudioAudio": true
  },
  {
    "tpl": 13,
    "tabletType": "claw",
    "tabletTitle": "红蓝双瞳抓娃娃",
    "tabletShort": "红蓝抓娃娃",
    "tabletTags": [
      "纯白零漏色",
      "底部独立滑控",
      "传送带+双层+挡板"
    ],
    "tabletDesc": "纯白+中性灰阶零漏色红蓝娃娃机：严格锁死底部独立滑轨与大抓取键（上部零误触），一只眼看机械爪、另一只眼看扭蛋与星光礼盒，Lv2起传送带动态追视、Lv3起双层高低架、Lv4起巡逻灰阶挡板与双层重蛋，3档精细自动缩短瞄准线逼出双眼融合！",
    "tabletHint": "戴好左红右蓝眼镜！只在最下方滑轨左右移动机械爪，对准目标后点右下角▼键下爪抓取！",
    "isRedBlue": true,
    "vrTheme": 13,
    "vrTitle": "冬日冰雪圣诞夜空",
    "vrShort": "圣诞冰雪夜",
    "vrTags": [
      "原创5幕圣诞奇观",
      "10×10彩窗脱抑制",
      "满10分钟配音"
    ],
    "vrDesc": "彻底不套旧模具的5幕圣诞立体奇观：3D旋转魔法水晶球雪村、10×10彩窗雪屋4秒交替脱抑制、驯鹿雪橇斜向掠月远近视差、螺旋点亮圣诞树垂直扫视与冰湖极光倒影雪夜，左右眼各1位半尺寸铠甲30秒互换。",
    "audioTrack": "./audio/day013_full.mp3",
    "hasStudioAudio": true
  },
  {
    "tpl": 14,
    "tabletType": "slice",
    "tabletTitle": "铠甲光刃切水果",
    "tabletShort": "光刃切水果",
    "tabletTags": [
      "8色无遮光栅",
      "避炸弹精细辨认",
      "切半飞溅+连斩"
    ],
    "tabletDesc": "第二周收官升级版：100%无遮挡8模式高对比光栅下，高对比西瓜、菠萝、草莓、能量水晶升空并切开一分为二飞溅；Lv2起加入黑红刺刺炸弹逼迫看清再切，Lv3起双刀装甲椰子，Lv4起冰晶慢动作星果，Lv5起连斩浪潮，完整适配3档精细！",
    "tabletHint": "看清目标再划动光刃！切开飞起的水果和能量水晶，千万避开带刺的黑红炸弹！",
    "isRedBlue": false,
    "vrTheme": 14,
    "vrTitle": "第二周超级奇观总巡游",
    "vrShort": "第二周总巡游",
    "vrTags": [
      "原创5幕大满贯",
      "五大铠甲轮护",
      "满10分钟配音"
    ],
    "vrDesc": "彻底告别旧模具的5幕收官奇观：极地冰川高空缆车景深融合、熔岩星河纵深隧道、10×10彩窗星际瞭望台4秒交替脱抑制、金字塔星盘同心聚光与银河港湾星空巡航柔和放松，左右眼各1位半尺寸铠甲30秒互换。",
    "audioTrack": "./audio/day014_full.mp3",
    "hasStudioAudio": true
  }
];

  const VR_THEME_META = {
    1: {
        name: '太空虫洞大冒险', egg: '金色铠甲召唤器',
        chapters: ['深空虫洞入口 · 纵深立体融合', '土星光环飞越 · 斜向立体视差', '太空彩窗侦察 · 脱抑制交替', '护盾星河追视 · 中心精细凝视', '蓝星轨道巡航 · 柔和双目放松'],
        forestStory: true,
        storyLines: [
          '深空虫洞大门开启，黑白金蓝纵深光环迎面放大，炎龙与风鹰护航立体融合！',
          '飞越3D倾斜土星冰晶光环，金色探测船一前一后绕行拉开斜向视差！',
          '太空舱亮起10×10彩色玻璃窗，每4秒左右眼交替清晰唤醒双眼！',
          '黄金六边形能量护盾呼吸缩放，多景深流星雨斜掠星河锻炼精细凝视！',
          '金色空间站沿蓝色地球轨道柔和巡航，帝皇铠甲陪楚宁温柔放松双眼！'
        ]
      },
    2: {
        name: '深海潜艇寻宝记', egg: '金色铠甲海星召唤器',
        chapters: ['潜艇光环下潜 · 纵深立体融合', '荧光水母迷阵 · 立体视差追视', '潜艇舷窗蓝鲸 · 脱抑制交替', '宝箱护盾章鱼 · 中心精细凝视', '发光珊瑚巡航 · 柔和双目放松'],
        notes: [329.6, 392.0, 440.0, 523.3, 493.9, 440.0, 392.0, 329.6, 440.0, 523.3, 587.3, 659.3, 587.3, 523.3, 440.0, 392.0],
        bass: [130.8, 164.8, 146.8, 196.0],
        seaHeroStory: true
      },
    3: {
        name: '恐龙谷小火车', egg: '彩虹铠甲恐龙蛋',
        chapters: ['铠甲列车穿旋涡 · 纵深立体融合', '长颈龙与翼龙谷 · 立体视差追视', '车窗火山泡泡谷 · 脱抑制交替', '霸王龙音波护盾 · 中心精细凝视', '夕阳湖畔慢车 · 柔和双目放松'],
        notes: [261.6, 329.6, 392.0, 523.3, 440.0, 523.3, 587.3, 523.3, 392.0, 440.0, 523.3, 659.3, 587.3, 523.3, 440.0, 392.0],
        bass: [130.8, 164.8, 174.6, 196.0],
        dinoHeroStory: true
      },
    4: {
        name: '魔幻立体水晶城', egg: '金色魔法钥匙', crystalStory: true,
        chapters: ['推开立体水晶大门', '折纸飞机穿长廊', '发光蝴蝶魔法花房', '铠甲水晶钟楼', '魔法城堡烟花派对'],
        notes: [329.6, 392.0, 493.9, 587.3, 659.3, 587.3, 493.9, 392.0],
        bass: [164.8, 196.0, 220.0, 196.0]
      },
    5: {
        name: '彩虹云端飞行员', egg: '金色皇冠云', skyPilotStory: true,
        chapters: ['螺旋桨起飞冲上云霄', '穿越棉花糖云环隧道', '彩虹太阳圈迷宫', '热气球云海大巡游', '高空彩虹烟花派对'],
        notes: [261.6, 329.6, 392.0, 440.0, 523.3, 440.0, 392.0, 329.6],
        bass: [130.8, 164.8, 196.0, 164.8]
      },
    6: {
        name: '童话森林昼夜奇遇', egg: '发光萤火虫罐', forestStory: true,
        chapters: ['清晨木屋 · 风鹰侦察', '草地寻罐 · 炎龙暖光', '猫头鹰树 · 雪獒地虎护卫', '极光星空 · 双光萤火虫罐', '森林灯笼 · 帝皇烟花派对'],
        notes: [293.7, 329.6, 392.0, 440.0, 493.9, 440.0, 392.0, 329.6],
        bass: [146.8, 164.8, 196.0, 164.8]
      },
    7: {
        name: '超级奇观周度大巡游', egg: '金色超级奖杯', paradeStory: true,
        chapters: ['第一站：太空虫洞', '第二站：深海立体水晶', '第三站：魔幻水晶城', '第四站：彩虹云端王国', '终点站：童话森林总派对'],
        notes: [261.6, 329.6, 392.0, 523.3, 440.0, 392.0, 329.6, 293.7],
        bass: [130.8, 164.8, 196.0, 146.8]
      },
    8: { name: "极光冰川极速滑行", chapters: ["极光营地 · 双眼融合","冰晶隧道 · 立体视差","企鹅冰河 · 远近对焦","蓝冰宫殿 · 黄斑刺激","极光雪原 · 双眼脱抑制"], egg: '金色能量星', storyLines: ["欢迎来到极光冰川！雪獒铠甲和风鹰铠甲已经穿好冰刀，准备带你滑过亮晶晶的极地光栅冰道。","哇，前方出现旋转的冰晶隧道！左眼右眼一起看清中间发光的雪花水晶，能量环正在加速转动！","小企鹅在冰河上招手啦！雪獒铠甲释放银白护盾波，帮我们稳稳飞跃冰裂谷！","蓝冰宫殿的大门打开了，风鹰铠甲发射蓝色光束点亮冰柱，极光在头顶跳舞呢！","太棒了！极光雪原绽放盛大3D烟花，第一天极地探险大成功！"] },
    9: { name: "火山熔岩能量矿洞", chapters: ["熔岩矿道 · 双眼融合","火山晶簇 · 立体视差","晶矿大厅 · 远近对焦","熔岩锻炉 · 黄斑刺激","宝石山谷 · 双眼脱抑制"], egg: '金色能量星', storyLines: ["出发！炎龙铠甲和黑金地虎铠甲启动了能量矿车，带我们驶入闪闪发光的地下宝石矿洞。","快看四周脉冲跳动的熔岩光环，炎龙铠甲正用火焰护盾挡开火星，盯住正中央的亮点！","哇，地虎铠甲发现了神奇的条纹水晶！每过三十秒，左右眼会轮流看条纹和宝石，帮眼睛做广播体操。","能量核心开始锻造啦，金色能量束连成一道桥，把整座矿洞照得亮堂堂！","宝石山谷响起礼炮，漫天金色火花绽放，今天矿洞探险大圆满！"] },
    10: { name: "星际空间站零重力营救", chapters: ["环形对接舱 · 双眼融合","彩窗气闸 · 双眼脱抑制","零重力陀螺仪 · 远近对焦","离子反应堆 · 黄斑刺激","日出流星雨 · 立体视差"], egg: "金色能量星", storyLines: ["风鹰与终极帝皇铠甲抵达ISS环形对接舱，高对比光栅环帮两只眼稳稳融合！","地球弧面之上，风鹰护航10×10 60%彩窗马赛克4秒平台交替（对侧眼100%清晰），锻炼双眼脱抑制！","零重力实验舱里，雪獒与风鹰守护3D三轴陀螺仪远近缩放，黑白青转盘每30秒互换锻炼调节灵敏度！","帝皇与风鹰在反应堆发射双色光束，中心高对比黑黄星芒配合10×10彩窗唤醒黄斑中心！","地球日出与流星雨拉开多层立体视差，帝皇与风鹰致敬，五颗金色太空勋章集齐！"] },
    11: { name: "古代金字塔光影密室", chapters: ["沙海金字塔 · 双眼融合","法老石柱廊 · 立体视差","圣甲虫密室 · 远近对焦","太阳神石盘 · 黄斑刺激","沙海星河夜 · 双眼脱抑制"], egg: '金色圣甲虫', storyLines: ["欢迎来到金色大沙漠！地虎铠甲与炎龙铠甲在三座金字塔两侧守护着你。","走进法老石柱廊，会飞的3D金色带翼圣甲虫在火把前扇动翅膀。","进入圣甲虫密室，太阳条纹盘与荷鲁斯之眼一步步缩放，锻炼远近对焦。","太阳神大殿里，16道高对比黑金太阳石盘旋转点亮黄斑中心。","沙海星河夜降临，金色萤火虫与莲花灯缓缓升空，帝皇与地虎铠甲为你点赞！"] },
    12: { name: "糖果云梯奇幻工厂", chapters: ["棉花糖摩天轮 · 圆周追视融合","棒棒糖传送带 · 中心周边分视","巧克力曲折隧道 · 纵深立体穿梭","泡泡糖弹跳工坊 · 多景深立体视","云端糖果小火车 · 横向全景巡游"], egg: '金色糖果座舱', storyLines: ["棉花糖摩天轮正在云海里缓缓转动，跟着最亮的金色座舱做圆周追视！","棒棒糖传送带车间里，一只眼看外圈彩色软糖环、一只眼看正中螺旋棒棒糖！","冲进弯弯曲曲的巧克力饼干隧道，感受强烈的纵深立体视差！","三层远近不同的透明糖果泡泡在工坊里弹跳，配合柔和的双眼清晰度交替！","发光的糖果小火车从星轨大桥缓缓横穿而过，帝皇与雪獒铠甲为你鼓掌！"] },
    13: { name: "冬日冰雪圣诞夜空", chapters: ["魔法水晶球 · 立体旋转融合","彩窗圣诞雪屋 · 脱抑制交替","驯鹿雪橇掠月 · 斜向远近视差","螺旋点亮圣诞树 · 垂直扫视凝视","冰湖极光雪夜 · 柔和双目放松"], forestStory: true, egg: '圣诞金星', storyLines: ["透明魔法水晶球里藏着360度旋转的迷你圣诞雪村！","魔法雪屋开启10×10彩色玻璃窗，左右眼每4秒轮流清晰交替！","金色驯鹿拉着圣诞雪橇由远及近斜向掠过满月！","彩灯丝带沿圣诞树螺旋攀升，点亮树顶最闪亮的金色五角星！","平安夜极光倒映在冰湖湖面，帝皇与炎龙铠甲祝楚宁圣诞快乐！"] },
    14: { name: "第二周超级奇观总巡游", chapters: ["冰川高空缆车 · 景深立体融合","熔岩星河隧道 · 前向纵深视差","彩窗星际瞭望台 · 脱抑制交替","金字塔星盘聚光 · 同心精细扫视","银河港湾巡航 · 柔和双目放松"], forestStory: true, egg: '银河星辰徽章', storyLines: ["极地冰川高空缆车由远及近滑行，雪獒与风鹰铠甲守护景深融合！","飞进金色熔岩星河隧道，能量光环迎面放大掠过，炎龙与地虎护航！","太空瞭望台开启10×10彩窗马赛克，左右眼每4秒交替唤醒双眼！","金字塔星盘光束由外向内聚拢，跟着光点完成同心精细扫视！","星光帆船沿银河港湾柔和巡航，五大铠甲祝贺楚宁完成两周大冒险！"] }
  };

  function getLocalDateStr(d) {
    const now = d || new Date();
    return now.getFullYear() + '-' + String(now.getMonth() + 1).padStart(2, '0') + '-' + String(now.getDate()).padStart(2, '0');
  }

  function getStartDateStr() {
    try {
      const v = localStorage.getItem(VT_CONFIG.START_DATE_KEY);
      if (v && /^\d{4}-\d{2}-\d{2}$/.test(v)) return v;
    } catch (_) {}
    return VT_CONFIG.DEFAULT_START_DATE;
  }

  function getExpectedDay(nowDate) {
    const startStr = getStartDateStr();
    const [sy, sm, sd] = startStr.split('-').map(Number);
    const now = nowDate || new Date();
    const startMid = new Date(sy, sm - 1, sd);
    const todayMid = new Date(now.getFullYear(), now.getMonth(), now.getDate());
    const diffDays = Math.floor((todayMid - startMid) / 86400000);
    return Math.max(1, Math.min(VT_CONFIG.TOTAL_DAYS, diffDays + 1));
  }

  function resolveDayPlan(dayNum) {
    const d = Math.max(1, Math.min(VT_CONFIG.TOTAL_DAYS, Math.floor(Number(dayNum) || 1)));
    const tplIdx = (d - 1) % VT_CONFIG.TEMPLATE_COUNT;
    const cycle = Math.floor((d - 1) / VT_CONFIG.TEMPLATE_COUNT) + 1;
    const tpl = VT_TEMPLATES[tplIdx];
    const code = 'day-' + String(d).padStart(3, '0');
    return Object.assign({}, tpl, {
      day: d,
      cycle,
      code,
      label: 'DAY ' + String(d).padStart(3, '0'),
      cycleLabel: cycle > 1 ? ('第 ' + cycle + ' 轮 · 模版 ' + String(tpl.tpl).padStart(2, '0')) : ('模版 ' + String(tpl.tpl).padStart(2, '0'))
    });
  }

  global.VT_CONFIG = VT_CONFIG;
  global.VT_TEMPLATES = VT_TEMPLATES;
  global.VR_THEME_META = VR_THEME_META;
  global.VT_getLocalDateStr = getLocalDateStr;
  global.VT_getStartDateStr = getStartDateStr;
  global.VT_getExpectedDay = getExpectedDay;
  global.VT_resolveDayPlan = resolveDayPlan;
})(window);
