const courseWords = [
  {
    "en": "swallow",
    "pos": "vi.",
    "zh": "（紧张地）吞咽",
    "photo": 1,
    "important": false,
    "cet6": false
  },
  {
    "en": "jut",
    "pos": "v.",
    "zh": "（使）突出，伸出",
    "photo": 1,
    "important": false,
    "cet6": false
  },
  {
    "en": "jut out",
    "pos": "短语",
    "zh": "（使）突出，伸出",
    "photo": 1,
    "important": false,
    "cet6": false
  },
  {
    "en": "jerk",
    "pos": "vt.",
    "zh": "猛地一扭（或一拉等）",
    "photo": 1,
    "important": false,
    "cet6": true
  },
  {
    "en": "frank",
    "pos": "adj.",
    "zh": "坦白的，直率的",
    "photo": 1,
    "important": true,
    "cet6": false
  },
  {
    "en": "humiliate",
    "pos": "vt.",
    "zh": "羞辱，使丢脸",
    "photo": 2,
    "important": true,
    "cet6": true
  },
  {
    "en": "heavy hand",
    "pos": "短语",
    "zh": "高压手段，强制措施",
    "photo": 2,
    "important": false,
    "cet6": false
  },
  {
    "en": "interference",
    "pos": "n.",
    "zh": "干涉，干扰",
    "photo": 2,
    "important": true,
    "cet6": false
  },
  {
    "en": "dread",
    "pos": "n. / vt.",
    "zh": "名词：畏惧，恐怖。动词：畏惧，担忧",
    "photo": 2,
    "important": true,
    "cet6": true
  },
  {
    "en": "disaster",
    "pos": "n.",
    "zh": "灾难",
    "photo": 2,
    "important": false,
    "cet6": false
  },
  {
    "en": "executive",
    "pos": "n.",
    "zh": "高管",
    "photo": 2,
    "important": false,
    "cet6": false
  },
  {
    "en": "in charge of",
    "pos": "短语",
    "zh": "负责，主管",
    "photo": 2,
    "important": true,
    "cet6": false
  },
  {
    "en": "exceptional",
    "pos": "adj.",
    "zh": "优异的",
    "photo": 2,
    "important": false,
    "cet6": false
  },
  {
    "en": "fill out",
    "pos": "短语",
    "zh": "填写",
    "photo": 3,
    "important": false,
    "cet6": false
  },
  {
    "en": "proof",
    "pos": "n.",
    "zh": "证据，证明",
    "photo": 3,
    "important": true,
    "cet6": false
  },
  {
    "en": "vaccination",
    "pos": "n.",
    "zh": "疫苗接种",
    "photo": 3,
    "important": false,
    "cet6": true
  },
  {
    "en": "carry on (with sth.)",
    "pos": "短语",
    "zh": "继续做（某事）",
    "photo": 3,
    "important": false,
    "cet6": false
  },
  {
    "en": "over and over",
    "pos": "短语",
    "zh": "一再地，多次",
    "photo": 3,
    "important": true,
    "cet6": false
  },
  {
    "en": "junior",
    "pos": "adj.",
    "zh": "较年幼的，地位较低的",
    "photo": 3,
    "important": true,
    "cet6": false
  },
  {
    "en": "county",
    "pos": "n.",
    "zh": "县，郡",
    "photo": 3,
    "important": false,
    "cet6": false
  },
  {
    "en": "annual",
    "pos": "adj.",
    "zh": "年度的，一年一次的",
    "photo": 3,
    "important": true,
    "cet6": false
  },
  {
    "en": "spelling bee",
    "pos": "短语",
    "zh": "拼字比赛",
    "photo": 3,
    "important": false,
    "cet6": false
  },
  {
    "en": "angel",
    "pos": "n.",
    "zh": "天使",
    "photo": 3,
    "important": false,
    "cet6": false
  },
  {
    "en": "address",
    "pos": "vt.",
    "zh": "向……讲话，着手解决（问题等）",
    "photo": 4,
    "important": true,
    "cet6": false
  },
  {
    "en": "embarrass",
    "pos": "vt.",
    "zh": "使……尴尬、羞愧或紧张",
    "photo": 4,
    "important": true,
    "cet6": false
  },
  {
    "en": "guitar",
    "pos": "n.",
    "zh": "吉他",
    "photo": 4,
    "important": false,
    "cet6": false
  },
  {
    "en": "dumb",
    "pos": "adj.",
    "zh": "愚蠢的，哑的",
    "photo": 4,
    "important": true,
    "cet6": false
  },
  {
    "en": "unison",
    "pos": "n.",
    "zh": "一致，齐唱，齐奏",
    "photo": 4,
    "important": false,
    "cet6": false
  },
  {
    "en": "in unison",
    "pos": "短语",
    "zh": "一致地，一起",
    "photo": 4,
    "important": true,
    "cet6": false
  },
  {
    "en": "consist",
    "pos": "vi.",
    "zh": "组成，构成",
    "photo": 4,
    "important": false,
    "cet6": false
  },
  {
    "en": "consist of",
    "pos": "短语",
    "zh": "由……组成",
    "photo": 4,
    "important": true,
    "cet6": false
  },
  {
    "en": "scream",
    "pos": "v.",
    "zh": "尖叫",
    "photo": 5,
    "important": false,
    "cet6": false
  },
  {
    "en": "know better (than that / to do sth.)",
    "pos": "短语",
    "zh": "明事理而不至于做某事",
    "photo": 5,
    "important": true,
    "cet6": false
  },
  {
    "en": "fade",
    "pos": "vi.",
    "zh": "变黯淡，褪色，逐渐消失",
    "photo": 5,
    "important": false,
    "cet6": false
  },
  {
    "en": "overall",
    "pos": "adv.",
    "zh": "总的来说",
    "photo": 5,
    "important": false,
    "cet6": false
  },
  {
    "en": "suspense",
    "pos": "n.",
    "zh": "悬念",
    "photo": 6,
    "important": false,
    "cet6": false
  },
  {
    "en": "keep (sb.) in suspense",
    "pos": "短语",
    "zh": "使（某人）产生悬念，故意迟迟不告诉",
    "photo": 6,
    "important": true,
    "cet6": false
  },
  {
    "en": "bet",
    "pos": "v.",
    "zh": "敢肯定，确信",
    "photo": 6,
    "important": true,
    "cet6": false
  },
  {
    "en": "sweetheart",
    "pos": "n.",
    "zh": "亲爱的（称呼），男朋友或女朋友",
    "photo": 6,
    "important": false,
    "cet6": false
  },
  {
    "en": "distract",
    "pos": "vt.",
    "zh": "使分心",
    "photo": 6,
    "important": true,
    "cet6": false
  },
  {
    "en": "simultaneously",
    "pos": "adv.",
    "zh": "同时地",
    "photo": 6,
    "important": false,
    "cet6": false
  },
  {
    "en": "simultaneous",
    "pos": "adj.",
    "zh": "同时的",
    "photo": 6,
    "important": false,
    "cet6": false
  },
  {
    "en": "now then",
    "pos": "短语",
    "zh": "那么",
    "photo": 7,
    "important": false,
    "cet6": false
  },
  {
    "en": "prom",
    "pos": "n.",
    "zh": "（高中或大学等的）班级舞会（美式）",
    "photo": 7,
    "important": false,
    "cet6": false
  },
  {
    "en": "oops",
    "pos": "interj.",
    "zh": "哎哟（非正式）",
    "photo": 7,
    "important": false,
    "cet6": false
  },
  {
    "en": "clench",
    "pos": "vt.",
    "zh": "咬紧，握紧",
    "photo": 7,
    "important": true,
    "cet6": true
  },
  {
    "en": "monotone",
    "pos": "n.",
    "zh": "（语调、色彩等的）单调",
    "photo": 7,
    "important": false,
    "cet6": false
  },
  {
    "en": "evenly",
    "pos": "adv.",
    "zh": "平均地，均等地",
    "photo": 7,
    "important": false,
    "cet6": false
  },
  {
    "en": "space",
    "pos": "vt.",
    "zh": "将……隔开",
    "photo": 7,
    "important": false,
    "cet6": false
  },
  {
    "en": "hysterical",
    "pos": "adj.",
    "zh": "歇斯底里的",
    "photo": 7,
    "important": true,
    "cet6": true
  },
  {
    "en": "somewhat",
    "pos": "adv.",
    "zh": "有几分",
    "photo": 8,
    "important": true,
    "cet6": false
  },
  {
    "en": "get on with",
    "pos": "短语",
    "zh": "把……说完或做完",
    "photo": 8,
    "important": false,
    "cet6": false
  },
  {
    "en": "glorious",
    "pos": "adj.",
    "zh": "极好的，辉煌的，光荣的",
    "photo": 8,
    "important": true,
    "cet6": false
  },
  {
    "en": "dessert",
    "pos": "n.",
    "zh": "（餐后）甜点",
    "photo": 8,
    "important": false,
    "cet6": false
  },
  {
    "en": "recipe",
    "pos": "n.",
    "zh": "烹饪法，秘诀",
    "photo": 8,
    "important": false,
    "cet6": true
  },
  {
    "en": "hand down (to sb.)",
    "pos": "短语",
    "zh": "把……传下去",
    "photo": 8,
    "important": true,
    "cet6": false
  },
  {
    "en": "at any rate",
    "pos": "短语",
    "zh": "无论如何，不管怎样",
    "photo": 8,
    "important": true,
    "cet6": false
  },
  {
    "en": "guy",
    "pos": "n.",
    "zh": "男人，人（非正式）",
    "photo": 8,
    "important": false,
    "cet6": false
  },
  {
    "en": "community",
    "pos": "n.",
    "zh": "社区，社会",
    "photo": 8,
    "important": true,
    "cet6": false
  },
  {
    "en": "welfare",
    "pos": "n.",
    "zh": "福利，幸福",
    "photo": 8,
    "important": true,
    "cet6": false
  },
  {
    "en": "mumble",
    "pos": "v.",
    "zh": "咕哝，含糊地说",
    "photo": 8,
    "important": false,
    "cet6": false
  },
  {
    "en": "narrow down",
    "pos": "短语",
    "zh": "缩小……的范围",
    "photo": 8,
    "important": true,
    "cet6": false
  },
  {
    "en": "repeatedly",
    "pos": "adv.",
    "zh": "反复地",
    "photo": 9,
    "important": true,
    "cet6": false
  },
  {
    "en": "come over",
    "pos": "短语",
    "zh": "（某种感觉）突然影响（某人）",
    "photo": 9,
    "important": true,
    "cet6": false
  },
  {
    "en": "get sth. over (with)",
    "pos": "短语",
    "zh": "熬过，做完了事",
    "photo": 9,
    "important": false,
    "cet6": false
  },
  {
    "en": "scheme",
    "pos": "n.",
    "zh": "阴谋，诡计，计划",
    "photo": 9,
    "important": true,
    "cet6": false
  },
  {
    "en": "worthwhile",
    "pos": "adj.",
    "zh": "值得做的",
    "photo": 9,
    "important": true,
    "cet6": false
  },
  {
    "en": "highlight",
    "pos": "n.",
    "zh": "最精彩的部分",
    "photo": 10,
    "important": true,
    "cet6": false
  },
  {
    "en": "grace",
    "pos": "n.",
    "zh": "优美，优雅，雅致",
    "photo": 10,
    "important": true,
    "cet6": false
  },
  {
    "en": "gymnast",
    "pos": "n.",
    "zh": "体操运动员",
    "photo": 10,
    "important": false,
    "cet6": false
  },
  {
    "en": "element",
    "pos": "n.",
    "zh": "成分，要素",
    "photo": 10,
    "important": false,
    "cet6": false
  },
  {
    "en": "fantasy",
    "pos": "n.",
    "zh": "幻想",
    "photo": 10,
    "important": true,
    "cet6": false
  },
  {
    "en": "numerous",
    "pos": "adj.",
    "zh": "许多的，无数的",
    "photo": 10,
    "important": true,
    "cet6": false
  },
  {
    "en": "bird’s-eye view",
    "pos": "短语",
    "zh": "鸟瞰，俯视",
    "photo": 10,
    "important": false,
    "cet6": false
  },
  {
    "en": "excitement",
    "pos": "n.",
    "zh": "兴奋，激动",
    "photo": 10,
    "important": true,
    "cet6": false
  },
  {
    "en": "detail",
    "pos": "n.",
    "zh": "细节",
    "photo": 10,
    "important": false,
    "cet6": false
  },
  {
    "en": "recur",
    "pos": "vi.",
    "zh": "再来，再发生",
    "photo": 10,
    "important": true,
    "cet6": true
  },
  {
    "en": "outrun",
    "pos": "vt.",
    "zh": "跑得比……快或好，超过",
    "photo": 10,
    "important": false,
    "cet6": false
  },
  {
    "en": "locomotive",
    "pos": "n.",
    "zh": "机车，火车头（美式）",
    "photo": 10,
    "important": false,
    "cet6": true
  },
  {
    "en": "pass by",
    "pos": "短语",
    "zh": "经过",
    "photo": 10,
    "important": true,
    "cet6": false
  },
  {
    "en": "eagle",
    "pos": "n.",
    "zh": "鹰",
    "photo": 10,
    "important": false,
    "cet6": false
  },
  {
    "en": "coincide",
    "pos": "vi.",
    "zh": "同时发生，一致",
    "photo": 10,
    "important": true,
    "cet6": true
  },
  {
    "en": "on the other hand",
    "pos": "短语",
    "zh": "另一方面",
    "photo": 10,
    "important": true,
    "cet6": false
  },
  {
    "en": "dreamer",
    "pos": "n.",
    "zh": "幻想家，空想家",
    "photo": 10,
    "important": false,
    "cet6": false
  },
  {
    "en": "hard-core",
    "pos": "adj.",
    "zh": "顽固不化的",
    "photo": 10,
    "important": false,
    "cet6": false
  },
  {
    "en": "realist",
    "pos": "n.",
    "zh": "现实主义者",
    "photo": 10,
    "important": false,
    "cet6": false
  },
  {
    "en": "motto",
    "pos": "n.",
    "zh": "格言，座右铭",
    "photo": 10,
    "important": false,
    "cet6": false
  },
  {
    "en": "work out",
    "pos": "短语",
    "zh": "锻炼身体",
    "photo": 10,
    "important": true,
    "cet6": false
  },
  {
    "en": "every other day/week/year",
    "pos": "短语",
    "zh": "每隔一天／一周／一年",
    "photo": 11,
    "important": false,
    "cet6": false
  },
  {
    "en": "weightlifting",
    "pos": "n.",
    "zh": "举重（运动）",
    "photo": 11,
    "important": false,
    "cet6": false
  },
  {
    "en": "alternate",
    "pos": "adj.",
    "zh": "间隔的，轮流的",
    "photo": 11,
    "important": true,
    "cet6": true
  },
  {
    "en": "monitor",
    "pos": "vt.",
    "zh": "密切监视，监督",
    "photo": 11,
    "important": false,
    "cet6": false
  },
  {
    "en": "coach",
    "pos": "n.",
    "zh": "（体育运动的）教练",
    "photo": 11,
    "important": false,
    "cet6": false
  },
  {
    "en": "dedication",
    "pos": "n.",
    "zh": "奉献，献身",
    "photo": 11,
    "important": true,
    "cet6": true
  },
  {
    "en": "determination",
    "pos": "n.",
    "zh": "决心，毅力",
    "photo": 11,
    "important": true,
    "cet6": false
  },
  {
    "en": "discipline",
    "pos": "n.",
    "zh": "自控能力",
    "photo": 11,
    "important": false,
    "cet6": false
  },
  {
    "en": "chore",
    "pos": "n.",
    "zh": "（家庭）日常杂务",
    "photo": 11,
    "important": false,
    "cet6": false
  },
  {
    "en": "occasion",
    "pos": "n.",
    "zh": "时刻，场合",
    "photo": 11,
    "important": false,
    "cet6": false
  },
  {
    "en": "on one/two/several occasion(s)",
    "pos": "短语",
    "zh": "有一（两、几）次",
    "photo": 11,
    "important": true,
    "cet6": false
  },
  {
    "en": "reward",
    "pos": "n.",
    "zh": "报答，报偿",
    "photo": 11,
    "important": true,
    "cet6": false
  },
  {
    "en": "vain",
    "pos": "adj.",
    "zh": "虚荣的，自负的",
    "photo": 11,
    "important": true,
    "cet6": false
  },
  {
    "en": "bar",
    "pos": "n.",
    "zh": "横杆，条，块",
    "photo": 11,
    "important": false,
    "cet6": false
  },
  {
    "en": "inflate",
    "pos": "v.",
    "zh": "（使）充气，（使）膨胀",
    "photo": 11,
    "important": false,
    "cet6": false
  },
  {
    "en": "mat",
    "pos": "n.",
    "zh": "垫子，席子",
    "photo": 11,
    "important": false,
    "cet6": false
  },
  {
    "en": "unaware",
    "pos": "adj.",
    "zh": "不知道的，未意识到的",
    "photo": 11,
    "important": false,
    "cet6": false
  },
  {
    "en": "competitor",
    "pos": "n.",
    "zh": "竞争者，对手",
    "photo": 11,
    "important": true,
    "cet6": false
  },
  {
    "en": "emotion",
    "pos": "n.",
    "zh": "激情，感情，情绪",
    "photo": 11,
    "important": true,
    "cet6": false
  },
  {
    "en": "vaulter",
    "pos": "n.",
    "zh": "撑竿跳高运动员",
    "photo": 11,
    "important": false,
    "cet6": false
  },
  {
    "en": "finger-tipped",
    "pos": "adj.",
    "zh": "用手指尖的",
    "photo": 12,
    "important": false,
    "cet6": false
  },
  {
    "en": "push-up",
    "pos": "n.",
    "zh": "俯卧撑（美式）",
    "photo": 12,
    "important": false,
    "cet6": false
  },
  {
    "en": "runway",
    "pos": "n.",
    "zh": "跑道",
    "photo": 12,
    "important": false,
    "cet6": false
  },
  {
    "en": "startle",
    "pos": "vt.",
    "zh": "使大吃一惊",
    "photo": 12,
    "important": true,
    "cet6": false
  },
  {
    "en": "brief",
    "pos": "adj.",
    "zh": "短暂的",
    "photo": 12,
    "important": false,
    "cet6": false
  },
  {
    "en": "bale",
    "pos": "n.",
    "zh": "（一）大捆，（一）大包",
    "photo": 12,
    "important": false,
    "cet6": false
  },
  {
    "en": "hay",
    "pos": "n.",
    "zh": "干草",
    "photo": 12,
    "important": false,
    "cet6": false
  },
  {
    "en": "intensity",
    "pos": "n.",
    "zh": "紧张，强烈",
    "photo": 12,
    "important": true,
    "cet6": false
  },
  {
    "en": "tension",
    "pos": "n.",
    "zh": "紧张，不安",
    "photo": 12,
    "important": true,
    "cet6": false
  },
  {
    "en": "scared",
    "pos": "adj.",
    "zh": "惊恐的，害怕的",
    "photo": 13,
    "important": true,
    "cet6": false
  },
  {
    "en": "stretch out",
    "pos": "短语",
    "zh": "伸展",
    "photo": 13,
    "important": true,
    "cet6": false
  },
  {
    "en": "upper",
    "pos": "adj.",
    "zh": "上部的",
    "photo": 13,
    "important": false,
    "cet6": false
  },
  {
    "en": "breeze",
    "pos": "n.",
    "zh": "微风，轻风",
    "photo": 13,
    "important": false,
    "cet6": false
  },
  {
    "en": "pound",
    "pos": "vi.",
    "zh": "（心等）剧烈跳动",
    "photo": 13,
    "important": false,
    "cet6": false
  },
  {
    "en": "deafen",
    "pos": "vt.",
    "zh": "使耳聋",
    "photo": 13,
    "important": false,
    "cet6": false
  },
  {
    "en": "sprint",
    "pos": "vi.",
    "zh": "疾跑，冲刺",
    "photo": 13,
    "important": false,
    "cet6": false
  },
  {
    "en": "vision",
    "pos": "n.",
    "zh": "幻影，幻象",
    "photo": 13,
    "important": false,
    "cet6": false
  },
  {
    "en": "effortless",
    "pos": "adj.",
    "zh": "容易的，不费力气的",
    "photo": 13,
    "important": false,
    "cet6": false
  },
  {
    "en": "eruption",
    "pos": "n.",
    "zh": "爆发",
    "photo": 13,
    "important": false,
    "cet6": true
  },
  {
    "en": "thump",
    "pos": "n.",
    "zh": "重击（声）",
    "photo": 13,
    "important": false,
    "cet6": false
  },
  {
    "en": "bring (sb.) back to earth",
    "pos": "短语",
    "zh": "使（某人）回到现实中",
    "photo": 13,
    "important": true,
    "cet6": false
  },
  {
    "en": "in one’s mind’s eye",
    "pos": "短语",
    "zh": "在想象中",
    "photo": 13,
    "important": true,
    "cet6": false
  },
  {
    "en": "hug",
    "pos": "vt.",
    "zh": "拥抱",
    "photo": 14,
    "important": true,
    "cet6": false
  },
  {
    "en": "surround",
    "pos": "vt.",
    "zh": "围绕，包围",
    "photo": 14,
    "important": true,
    "cet6": false
  },
  {
    "en": "congratulate",
    "pos": "vt.",
    "zh": "祝贺，庆贺",
    "photo": 14,
    "important": true,
    "cet6": false
  },
  {
    "en": "accomplishment",
    "pos": "n.",
    "zh": "成就",
    "photo": 14,
    "important": true,
    "cet6": false
  },
  {
    "en": "media",
    "pos": "n.",
    "zh": "大众传播媒介（可接单数或复数动词）",
    "photo": 14,
    "important": true,
    "cet6": false
  },
  {
    "en": "sponsorship",
    "pos": "n.",
    "zh": "资助，赞助",
    "photo": 14,
    "important": false,
    "cet6": false
  },
  {
    "en": "profession",
    "pos": "n.",
    "zh": "职业",
    "photo": 15,
    "important": true,
    "cet6": false
  },
  {
    "en": "for a moment",
    "pos": "短语",
    "zh": "片刻，一会儿",
    "photo": 15,
    "important": true,
    "cet6": false
  },
  {
    "en": "amaze",
    "pos": "vt.",
    "zh": "使惊奇",
    "photo": 15,
    "important": true,
    "cet6": false
  },
  {
    "en": "by oneself",
    "pos": "短语",
    "zh": "独自，单独地",
    "photo": 15,
    "important": true,
    "cet6": false
  },
  {
    "en": "lug",
    "pos": "vt.",
    "zh": "吃力地携带，使劲拉",
    "photo": 15,
    "important": false,
    "cet6": false
  },
  {
    "en": "magical",
    "pos": "adj.",
    "zh": "神奇的，不可思议的",
    "photo": 15,
    "important": false,
    "cet6": false
  },
  {
    "en": "now and then",
    "pos": "短语",
    "zh": "偶尔，有时",
    "photo": 15,
    "important": true,
    "cet6": false
  },
  {
    "en": "pause",
    "pos": "n.",
    "zh": "（行为、讲话的）暂停",
    "photo": 15,
    "important": false,
    "cet6": false
  },
  {
    "en": "daydream",
    "pos": "n. / v.",
    "zh": "（做）白日梦",
    "photo": 15,
    "important": false,
    "cet6": false
  },
  {
    "en": "rhythm",
    "pos": "n.",
    "zh": "韵律，节奏",
    "photo": 15,
    "important": false,
    "cet6": false
  },
  {
    "en": "magnificent",
    "pos": "adj.",
    "zh": "壮丽的",
    "photo": 15,
    "important": true,
    "cet6": false
  },
  {
    "en": "be big on",
    "pos": "短语",
    "zh": "对……热心，对……偏爱",
    "photo": 15,
    "important": true,
    "cet6": false
  },
  {
    "en": "the hard way",
    "pos": "短语",
    "zh": "以吃力的方式或付出高昂代价",
    "photo": 15,
    "important": true,
    "cet6": false
  },
  {
    "en": "frugality",
    "pos": "n.",
    "zh": "节俭",
    "photo": 15,
    "important": false,
    "cet6": false
  },
  {
    "en": "memento",
    "pos": "n.",
    "zh": "纪念品",
    "photo": 15,
    "important": false,
    "cet6": false
  },
  {
    "en": "assignment",
    "pos": "n.",
    "zh": "作业",
    "photo": 16,
    "important": true,
    "cet6": false
  },
  {
    "en": "interview",
    "pos": "vt.",
    "zh": "采访，面试",
    "photo": 16,
    "important": true,
    "cet6": false
  },
  {
    "en": "gut-level",
    "pos": "adj.",
    "zh": "来自内心深处的",
    "photo": 16,
    "important": false,
    "cet6": false
  },
  {
    "en": "recollection",
    "pos": "n.",
    "zh": "回忆",
    "photo": 16,
    "important": false,
    "cet6": false
  },
  {
    "en": "turn sth. on its head",
    "pos": "短语",
    "zh": "倒过来，使完全不一样",
    "photo": 16,
    "important": true,
    "cet6": false
  },
  {
    "en": "take in",
    "pos": "短语",
    "zh": "看，记住",
    "photo": 16,
    "important": true,
    "cet6": false
  },
  {
    "en": "mint-green",
    "pos": "adj.",
    "zh": "薄荷绿的",
    "photo": 16,
    "important": false,
    "cet6": false
  },
  {
    "en": "mushroom",
    "pos": "n.",
    "zh": "蘑菇",
    "photo": 16,
    "important": false,
    "cet6": false
  },
  {
    "en": "stout",
    "pos": "adj.",
    "zh": "肥胖的，粗壮的，坚固的",
    "photo": 16,
    "important": false,
    "cet6": true
  },
  {
    "en": "thunderbolt",
    "pos": "n.",
    "zh": "雷电",
    "photo": 16,
    "important": false,
    "cet6": false
  },
  {
    "en": "recognition",
    "pos": "n.",
    "zh": "认出，识别",
    "photo": 16,
    "important": true,
    "cet6": false
  },
  {
    "en": "gasp",
    "pos": "vi.",
    "zh": "喘气",
    "photo": 16,
    "important": false,
    "cet6": true
  },
  {
    "en": "decade",
    "pos": "n.",
    "zh": "十年",
    "photo": 16,
    "important": false,
    "cet6": false
  },
  {
    "en": "whisk",
    "pos": "vt.",
    "zh": "迅速移动",
    "photo": 16,
    "important": false,
    "cet6": false
  },
  {
    "en": "precise",
    "pos": "adj.",
    "zh": "确切的",
    "photo": 16,
    "important": false,
    "cet6": false
  },
  {
    "en": "tsk",
    "pos": "n.",
    "zh": "啧啧声",
    "photo": 16,
    "important": false,
    "cet6": false
  },
  {
    "en": "muffle",
    "pos": "vt.",
    "zh": "使（声音）减弱或消失",
    "photo": 16,
    "important": false,
    "cet6": false
  },
  {
    "en": "patron",
    "pos": "n.",
    "zh": "顾客",
    "photo": 16,
    "important": false,
    "cet6": true
  },
  {
    "en": "creak",
    "pos": "n.",
    "zh": "嘎吱声",
    "photo": 16,
    "important": false,
    "cet6": false
  },
  {
    "en": "scar",
    "pos": "vt.",
    "zh": "使有疤痕",
    "photo": 16,
    "important": false,
    "cet6": false
  },
  {
    "en": "bulletin",
    "pos": "n.",
    "zh": "公告，告示",
    "photo": 16,
    "important": false,
    "cet6": false
  },
  {
    "en": "steady",
    "pos": "adj.",
    "zh": "持续的，平稳的",
    "photo": 17,
    "important": true,
    "cet6": false
  },
  {
    "en": "busyness",
    "pos": "n.",
    "zh": "忙碌",
    "photo": 17,
    "important": false,
    "cet6": false
  },
  {
    "en": "simmer",
    "pos": "n.",
    "zh": "炖，文火慢煮",
    "photo": 17,
    "important": false,
    "cet6": false
  },
  {
    "en": "dam",
    "pos": "vt.",
    "zh": "筑坝拦住",
    "photo": 17,
    "important": false,
    "cet6": false
  },
  {
    "en": "dam up",
    "pos": "短语",
    "zh": "堵住",
    "photo": 17,
    "important": false,
    "cet6": false
  },
  {
    "en": "narrative",
    "pos": "n.",
    "zh": "故事",
    "photo": 17,
    "important": true,
    "cet6": false
  },
  {
    "en": "glimpse",
    "pos": "v. / n.",
    "zh": "动词：瞥见，看一眼。名词：一瞥",
    "photo": 17,
    "important": true,
    "cet6": false
  },
  {
    "en": "immortality",
    "pos": "n.",
    "zh": "永存，不朽",
    "photo": 17,
    "important": false,
    "cet6": false
  },
  {
    "en": "encounter",
    "pos": "vt.",
    "zh": "遇到，遭遇",
    "photo": 18,
    "important": true,
    "cet6": false
  },
  {
    "en": "reveal",
    "pos": "vt.",
    "zh": "展示，揭露",
    "photo": 18,
    "important": true,
    "cet6": false
  },
  {
    "en": "feat",
    "pos": "n.",
    "zh": "技艺，本领，壮举",
    "photo": 18,
    "important": false,
    "cet6": true
  },
  {
    "en": "captivity",
    "pos": "n.",
    "zh": "被俘，监禁",
    "photo": 18,
    "important": false,
    "cet6": false
  },
  {
    "en": "dominant",
    "pos": "adj.",
    "zh": "统治的，占优势的",
    "photo": 18,
    "important": true,
    "cet6": false
  },
  {
    "en": "species",
    "pos": "n.",
    "zh": "物种（单复数同形）",
    "photo": 18,
    "important": false,
    "cet6": false
  },
  {
    "en": "make a deal",
    "pos": "短语",
    "zh": "达成交易",
    "photo": 18,
    "important": false,
    "cet6": false
  },
  {
    "en": "conservationist",
    "pos": "n.",
    "zh": "自然资源保护论者",
    "photo": 18,
    "important": false,
    "cet6": false
  },
  {
    "en": "gorilla",
    "pos": "n.",
    "zh": "大猩猩",
    "photo": 18,
    "important": false,
    "cet6": false
  },
  {
    "en": "handle",
    "pos": "vt.",
    "zh": "拿，摸，处理",
    "photo": 18,
    "important": false,
    "cet6": false
  },
  {
    "en": "suspicious",
    "pos": "adj.",
    "zh": "可疑的，猜疑的",
    "photo": 18,
    "important": false,
    "cet6": false
  },
  {
    "en": "on the scene",
    "pos": "短语",
    "zh": "到场，在场",
    "photo": 18,
    "important": false,
    "cet6": false
  },
  {
    "en": "peanut",
    "pos": "n.",
    "zh": "花生",
    "photo": 18,
    "important": false,
    "cet6": false
  },
  {
    "en": "only to",
    "pos": "短语",
    "zh": "结果却，不料（后接动词短语）",
    "photo": 18,
    "important": true,
    "cet6": false
  },
  {
    "en": "negotiate",
    "pos": "vi.",
    "zh": "谈判，协商",
    "photo": 18,
    "important": true,
    "cet6": false
  },
  {
    "en": "stake",
    "pos": "n.",
    "zh": "筹码，赌注，奖品，奖金（常用复数）",
    "photo": 18,
    "important": false,
    "cet6": false
  },
  {
    "en": "pineapple",
    "pos": "n.",
    "zh": "凤梨，菠萝",
    "photo": 18,
    "important": false,
    "cet6": false
  },
  {
    "en": "maintain",
    "pos": "vt.",
    "zh": "维持，保持",
    "photo": 18,
    "important": true,
    "cet6": false
  },
  {
    "en": "relieve",
    "pos": "vt.",
    "zh": "解除或减轻（痛苦、焦虑等）",
    "photo": 18,
    "important": true,
    "cet6": false
  },
  {
    "en": "relieved",
    "pos": "adj.",
    "zh": "放心的，如释重负的",
    "photo": 18,
    "important": true,
    "cet6": false
  },
  {
    "en": "gaze",
    "pos": "n. / vi.",
    "zh": "凝视，注视",
    "photo": 19,
    "important": true,
    "cet6": false
  },
  {
    "en": "give in",
    "pos": "短语",
    "zh": "让步，屈服",
    "photo": 19,
    "important": true,
    "cet6": false
  },
  {
    "en": "underneath",
    "pos": "prep. / adv.",
    "zh": "在（……）下面，在（……）底下",
    "photo": 19,
    "important": true,
    "cet6": false
  },
  {
    "en": "survival",
    "pos": "n.",
    "zh": "生存，幸存",
    "photo": 19,
    "important": false,
    "cet6": false
  },
  {
    "en": "pea-brained",
    "pos": "adj.",
    "zh": "脑容量小的，笨的",
    "photo": 19,
    "important": false,
    "cet6": false
  },
  {
    "en": "turtle",
    "pos": "n.",
    "zh": "（海）龟",
    "photo": 19,
    "important": false,
    "cet6": true
  },
  {
    "en": "survive",
    "pos": "v.",
    "zh": "幸存，幸免于难",
    "photo": 19,
    "important": true,
    "cet6": false
  },
  {
    "en": "wipe out",
    "pos": "短语",
    "zh": "消灭，消除",
    "photo": 19,
    "important": true,
    "cet6": false
  },
  {
    "en": "dinosaur",
    "pos": "n.",
    "zh": "恐龙",
    "photo": 19,
    "important": false,
    "cet6": true
  },
  {
    "en": "stand back",
    "pos": "短语",
    "zh": "置身事外思考",
    "photo": 19,
    "important": false,
    "cet6": false
  },
  {
    "en": "horizon",
    "pos": "n.",
    "zh": "眼界，见识，地平线",
    "photo": 19,
    "important": true,
    "cet6": false
  },
  {
    "en": "desirable",
    "pos": "adj.",
    "zh": "值得有的，值得做的",
    "photo": 20,
    "important": true,
    "cet6": false
  },
  {
    "en": "invent",
    "pos": "vt.",
    "zh": "发明",
    "photo": 20,
    "important": true,
    "cet6": false
  },
  {
    "en": "be supposed to do",
    "pos": "短语",
    "zh": "应该做",
    "photo": 20,
    "important": true,
    "cet6": false
  },
  {
    "en": "fascinating",
    "pos": "adj.",
    "zh": "迷人的，有极大吸引力的",
    "photo": 20,
    "important": true,
    "cet6": false
  },
  {
    "en": "fascinate",
    "pos": "v.",
    "zh": "（使）着迷",
    "photo": 20,
    "important": false,
    "cet6": false
  },
  {
    "en": "strictly speaking",
    "pos": "短语",
    "zh": "严格地讲",
    "photo": 20,
    "important": true,
    "cet6": false
  },
  {
    "en": "manufacturer",
    "pos": "n.",
    "zh": "制造商",
    "photo": 20,
    "important": false,
    "cet6": false
  },
  {
    "en": "put together",
    "pos": "短语",
    "zh": "放在一起，组合，建造，创造",
    "photo": 20,
    "important": false,
    "cet6": false
  },
  {
    "en": "tolerance",
    "pos": "n.",
    "zh": "容忍，宽容，忍耐",
    "photo": 20,
    "important": true,
    "cet6": false
  },
  {
    "en": "extent",
    "pos": "n.",
    "zh": "范围，程度",
    "photo": 20,
    "important": true,
    "cet6": false
  },
  {
    "en": "to a (very real, certain, etc.) extent",
    "pos": "短语",
    "zh": "在（极大、某种）程度上",
    "photo": 20,
    "important": true,
    "cet6": false
  },
  {
    "en": "identity",
    "pos": "n.",
    "zh": "身份",
    "photo": 20,
    "important": false,
    "cet6": false
  },
  {
    "en": "necessity",
    "pos": "n.",
    "zh": "必需品，必要（性）",
    "photo": 21,
    "important": false,
    "cet6": false
  },
  {
    "en": "Anglo-Saxon",
    "pos": "n. / adj.",
    "zh": "盎格鲁-撒克逊人（的）",
    "photo": 21,
    "important": false,
    "cet6": false
  },
  {
    "en": "core",
    "pos": "n.",
    "zh": "核心，果核",
    "photo": 21,
    "important": true,
    "cet6": false
  },
  {
    "en": "arouse",
    "pos": "vt.",
    "zh": "唤起，激起",
    "photo": 21,
    "important": true,
    "cet6": false
  },
  {
    "en": "surrender",
    "pos": "v.",
    "zh": "投降",
    "photo": 21,
    "important": false,
    "cet6": false
  },
  {
    "en": "Norman",
    "pos": "n. / adj.",
    "zh": "诺曼人（的），诺曼语（的），诺曼文化的",
    "photo": 21,
    "important": false,
    "cet6": false
  },
  {
    "en": "opportunity",
    "pos": "n.",
    "zh": "机会",
    "photo": 21,
    "important": true,
    "cet6": false
  },
  {
    "en": "for effect",
    "pos": "短语",
    "zh": "为了增强效果，为了引起注意",
    "photo": 21,
    "important": true,
    "cet6": false
  },
  {
    "en": "invade",
    "pos": "vt.",
    "zh": "侵入，侵略",
    "photo": 21,
    "important": true,
    "cet6": false
  },
  {
    "en": "B.C.",
    "pos": "缩写",
    "zh": "公元前（before Christ）",
    "photo": 21,
    "important": false,
    "cet6": false
  },
  {
    "en": "Celt",
    "pos": "n.",
    "zh": "凯尔特人",
    "photo": 21,
    "important": false,
    "cet6": false
  },
  {
    "en": "inhabit",
    "pos": "vt.",
    "zh": "居住于",
    "photo": 21,
    "important": false,
    "cet6": true
  },
  {
    "en": "Welsh",
    "pos": "n. / adj.",
    "zh": "威尔士语（的），威尔士人（的）",
    "photo": 22,
    "important": false,
    "cet6": false
  },
  {
    "en": "mystery",
    "pos": "n.",
    "zh": "神秘的事物",
    "photo": 22,
    "important": true,
    "cet6": false
  },
  {
    "en": "Sanskrit",
    "pos": "n.",
    "zh": "梵语",
    "photo": 22,
    "important": false,
    "cet6": false
  },
  {
    "en": "resemble",
    "pos": "vt.",
    "zh": "与……相似",
    "photo": 22,
    "important": true,
    "cet6": false
  },
  {
    "en": "resemblance",
    "pos": "n.",
    "zh": "相似（之处）",
    "photo": 22,
    "important": true,
    "cet6": false
  },
  {
    "en": "Latin",
    "pos": "n. / adj.",
    "zh": "拉丁语（的）",
    "photo": 22,
    "important": false,
    "cet6": false
  },
  {
    "en": "systematic",
    "pos": "adj.",
    "zh": "有系统的",
    "photo": 22,
    "important": false,
    "cet6": false
  },
  {
    "en": "descend",
    "pos": "vi.",
    "zh": "起源于，下降，下来",
    "photo": 22,
    "important": true,
    "cet6": false
  },
  {
    "en": "write down",
    "pos": "短语",
    "zh": "写下，用文字记载",
    "photo": 22,
    "important": false,
    "cet6": false
  },
  {
    "en": "linguist",
    "pos": "n.",
    "zh": "语言学家",
    "photo": 22,
    "important": false,
    "cet6": false
  },
  {
    "en": "come up with",
    "pos": "短语",
    "zh": "想出（计划、回答等），提出",
    "photo": 22,
    "important": true,
    "cet6": false
  },
  {
    "en": "Indo-European",
    "pos": "adj.",
    "zh": "印欧语系的",
    "photo": 22,
    "important": false,
    "cet6": false
  },
  {
    "en": "wolf",
    "pos": "n.",
    "zh": "狼",
    "photo": 22,
    "important": false,
    "cet6": false
  },
  {
    "en": "scholar",
    "pos": "n.",
    "zh": "学者",
    "photo": 22,
    "important": false,
    "cet6": false
  },
  {
    "en": "establish",
    "pos": "vt.",
    "zh": "建立，确立",
    "photo": 22,
    "important": true,
    "cet6": false
  },
  {
    "en": "climate",
    "pos": "n.",
    "zh": "气候（区）",
    "photo": 23,
    "important": false,
    "cet6": false
  },
  {
    "en": "Germanic",
    "pos": "adj.",
    "zh": "日耳曼（人）的，日耳曼语的，德国（人）的",
    "photo": 23,
    "important": false,
    "cet6": false
  },
  {
    "en": "tribe",
    "pos": "n.",
    "zh": "部落",
    "photo": 23,
    "important": false,
    "cet6": true
  },
  {
    "en": "etc. (et cetera)",
    "pos": "adv.",
    "zh": "等等",
    "photo": 23,
    "important": false,
    "cet6": false
  },
  {
    "en": "slip",
    "pos": "vi.",
    "zh": "悄悄地走",
    "photo": 23,
    "important": true,
    "cet6": false
  },
  {
    "en": "pass (sth.) on / pass on (sth.) to (sb.)",
    "pos": "短语",
    "zh": "将……传给……",
    "photo": 23,
    "important": true,
    "cet6": false
  },
  {
    "en": "laughter",
    "pos": "n.",
    "zh": "笑（声）",
    "photo": 23,
    "important": false,
    "cet6": false
  },
  {
    "en": "Christianity",
    "pos": "n.",
    "zh": "基督教",
    "photo": 23,
    "important": false,
    "cet6": false
  },
  {
    "en": "enrich",
    "pos": "vt.",
    "zh": "使富裕，使丰富",
    "photo": 23,
    "important": false,
    "cet6": false
  },
  {
    "en": "disciple",
    "pos": "n.",
    "zh": "信徒，门徒",
    "photo": 24,
    "important": false,
    "cet6": false
  },
  {
    "en": "martyr",
    "pos": "n.",
    "zh": "殉难者，烈士",
    "photo": 24,
    "important": false,
    "cet6": true
  },
  {
    "en": "rear",
    "pos": "vt.",
    "zh": "抚养",
    "photo": 24,
    "important": false,
    "cet6": false
  },
  {
    "en": "craft",
    "pos": "n.",
    "zh": "技能，手艺",
    "photo": 24,
    "important": false,
    "cet6": false
  },
  {
    "en": "hide",
    "pos": "n.",
    "zh": "皮肤，兽皮",
    "photo": 24,
    "important": false,
    "cet6": false
  },
  {
    "en": "royal",
    "pos": "adj.",
    "zh": "国王或女王的，皇家的",
    "photo": 24,
    "important": false,
    "cet6": false
  },
  {
    "en": "sovereign",
    "pos": "adj.",
    "zh": "拥有最高统治权的，至高无上的，拥有主权的",
    "photo": 24,
    "important": false,
    "cet6": true
  },
  {
    "en": "alternative",
    "pos": "n.",
    "zh": "供选择的东西",
    "photo": 24,
    "important": false,
    "cet6": false
  },
  {
    "en": "replace",
    "pos": "vt.",
    "zh": "取代",
    "photo": 24,
    "important": true,
    "cet6": false
  },
  {
    "en": "modify",
    "pos": "vt.",
    "zh": "修改，更改",
    "photo": 24,
    "important": true,
    "cet6": false
  },
  {
    "en": "principle",
    "pos": "n.",
    "zh": "原则，主义",
    "photo": 25,
    "important": true,
    "cet6": false
  },
  {
    "en": "shoot",
    "pos": "n.",
    "zh": "嫩芽，新枝",
    "photo": 25,
    "important": false,
    "cet6": false
  },
  {
    "en": "spring up",
    "pos": "短语",
    "zh": "涌现",
    "photo": 25,
    "important": true,
    "cet6": false
  },
  {
    "en": "preserve",
    "pos": "n. / vt.",
    "zh": "名词：独占的地区或范围，禁猎地。动词：保护，保存",
    "photo": 25,
    "important": true,
    "cet6": false
  },
  {
    "en": "grammarian",
    "pos": "n.",
    "zh": "语法学家",
    "photo": 25,
    "important": false,
    "cet6": false
  },
  {
    "en": "intellectual",
    "pos": "adj. / n.",
    "zh": "形容词：智力的。名词：知识分子",
    "photo": 25,
    "important": true,
    "cet6": false
  },
  {
    "en": "elite",
    "pos": "n.",
    "zh": "（总称）出类拔萃的人，精英",
    "photo": 25,
    "important": false,
    "cet6": false
  },
  {
    "en": "location",
    "pos": "n.",
    "zh": "地点，场所",
    "photo": 26,
    "important": true,
    "cet6": false
  },
  {
    "en": "fast-food",
    "pos": "adj.",
    "zh": "供应快餐的",
    "photo": 26,
    "important": false,
    "cet6": false
  },
  {
    "en": "squat",
    "pos": "vi.",
    "zh": "蹲",
    "photo": 27,
    "important": false,
    "cet6": false
  },
  {
    "en": "deserve",
    "pos": "vt.",
    "zh": "应受，应得",
    "photo": 27,
    "important": false,
    "cet6": false
  },
  {
    "en": "typical",
    "pos": "adj.",
    "zh": "有代表性的，典型的",
    "photo": 27,
    "important": true,
    "cet6": false
  },
  {
    "en": "assure",
    "pos": "vt.",
    "zh": "向（某人）保证，使确信",
    "photo": 27,
    "important": true,
    "cet6": false
  },
  {
    "en": "palm",
    "pos": "n.",
    "zh": "手掌",
    "photo": 28,
    "important": false,
    "cet6": false
  },
  {
    "en": "sweat",
    "pos": "vi. / n.",
    "zh": "动词：出汗。名词：汗水",
    "photo": 28,
    "important": true,
    "cet6": false
  },
  {
    "en": "towel",
    "pos": "n.",
    "zh": "毛巾，手巾",
    "photo": 28,
    "important": false,
    "cet6": false
  },
  {
    "en": "competition",
    "pos": "n.",
    "zh": "竞赛，比赛",
    "photo": 28,
    "important": true,
    "cet6": false
  },
  {
    "en": "confront",
    "pos": "vt.",
    "zh": "面对（尤指比赛或敌对行动），应对，处理",
    "photo": 28,
    "important": true,
    "cet6": false
  },
  {
    "en": "pole-vault",
    "pos": "vi.",
    "zh": "撑竿跳高",
    "photo": 28,
    "important": false,
    "cet6": false
  },
  {
    "en": "brick-faced",
    "pos": "adj.",
    "zh": "外立面用砖砌的",
    "photo": 29,
    "important": false,
    "cet6": false
  },
  {
    "en": "system",
    "pos": "n.",
    "zh": "系统",
    "photo": 29,
    "important": true,
    "cet6": false
  },
  {
    "en": "throughout",
    "pos": "prep.",
    "zh": "自始至终，到处",
    "photo": 29,
    "important": true,
    "cet6": false
  },
  {
    "en": "split up",
    "pos": "短语",
    "zh": "分成两组或多组",
    "photo": 30,
    "important": false,
    "cet6": false
  },
  {
    "en": "favorite",
    "pos": "adj. / n.",
    "zh": "形容词：中意的，特别喜爱的。名词：喜爱的人或物",
    "photo": 30,
    "important": true,
    "cet6": false
  },
  {
    "en": "section",
    "pos": "n.",
    "zh": "部分，区域",
    "photo": 30,
    "important": false,
    "cet6": false
  },
  {
    "en": "independence",
    "pos": "n.",
    "zh": "独立",
    "photo": 30,
    "important": false,
    "cet6": false
  },
  {
    "en": "go off",
    "pos": "短语",
    "zh": "离开",
    "photo": 30,
    "important": false,
    "cet6": false
  },
  {
    "en": "checkout",
    "pos": "n.",
    "zh": "借书处，结账台",
    "photo": 30,
    "important": false,
    "cet6": false
  },
  {
    "en": "chunk",
    "pos": "n.",
    "zh": "单调的啪嗒声",
    "photo": 30,
    "important": false,
    "cet6": false
  },
  {
    "en": "crooked",
    "pos": "adj.",
    "zh": "弯曲的，歪歪斜斜的",
    "photo": 30,
    "important": false,
    "cet6": false
  },
  {
    "en": "previous",
    "pos": "adj.",
    "zh": "先前的",
    "photo": 30,
    "important": false,
    "cet6": false
  },
  {
    "en": "bountiful",
    "pos": "adj.",
    "zh": "丰富的，充足的",
    "photo": 30,
    "important": false,
    "cet6": false
  },
  {
    "en": "wander",
    "pos": "vi.",
    "zh": "漫步，漫游",
    "photo": 30,
    "important": true,
    "cet6": false
  },
  {
    "en": "scan",
    "pos": "vt.",
    "zh": "浏览，细看",
    "photo": 30,
    "important": true,
    "cet6": false
  },
  {
    "en": "spine",
    "pos": "n.",
    "zh": "书脊，脊柱",
    "photo": 30,
    "important": false,
    "cet6": true
  },
  {
    "en": "catch sb.’s eye",
    "pos": "短语",
    "zh": "引起某人的注意",
    "photo": 30,
    "important": true,
    "cet6": false
  },
  {
    "en": "dreamy",
    "pos": "adj.",
    "zh": "梦幻般的",
    "photo": 30,
    "important": false,
    "cet6": false
  },
  {
    "en": "frictionless",
    "pos": "adj.",
    "zh": "无摩擦的，顺利的",
    "photo": 30,
    "important": false,
    "cet6": false
  },
  {
    "en": "guarantee",
    "pos": "vt.",
    "zh": "承诺，保证",
    "photo": 30,
    "important": true,
    "cet6": false
  },
  {
    "en": "tug-of-war",
    "pos": "n.",
    "zh": "拔河，拉锯战",
    "photo": 30,
    "important": false,
    "cet6": false
  },
  {
    "en": "stack",
    "pos": "vt. / n.",
    "zh": "动词：叠放。名词：（一）叠，（一）堆",
    "photo": 30,
    "important": true,
    "cet6": false
  },
  {
    "en": "stick to",
    "pos": "短语",
    "zh": "粘住",
    "photo": 30,
    "important": true,
    "cet6": false
  },
  {
    "en": "thigh",
    "pos": "n.",
    "zh": "大腿，股",
    "photo": 30,
    "important": false,
    "cet6": true
  },
  {
    "en": "thrill",
    "pos": "n. / vt.",
    "zh": "名词：兴奋，激动。动词：使激动",
    "photo": 30,
    "important": false,
    "cet6": true
  },
  {
    "en": "anticipate",
    "pos": "vt.",
    "zh": "期待",
    "photo": 30,
    "important": true,
    "cet6": false
  },
  {
    "en": "solemn",
    "pos": "adj.",
    "zh": "严肃的，庄重的",
    "photo": 30,
    "important": false,
    "cet6": false
  },
  {
    "en": "pace",
    "pos": "vt.",
    "zh": "规定……速率，调整生活和活动节奏",
    "photo": 30,
    "important": true,
    "cet6": false
  },
  {
    "en": "charm",
    "pos": "vt.",
    "zh": "吸引，使陶醉",
    "photo": 30,
    "important": true,
    "cet6": false
  },
  {
    "en": "obtain",
    "pos": "vt.",
    "zh": "获得",
    "photo": 31,
    "important": true,
    "cet6": false
  },
  {
    "en": "souvenir",
    "pos": "n.",
    "zh": "纪念品",
    "photo": 31,
    "important": false,
    "cet6": false
  },
  {
    "en": "wistfully",
    "pos": "adv.",
    "zh": "渴望地",
    "photo": 31,
    "important": false,
    "cet6": false
  },
  {
    "en": "amusement",
    "pos": "n.",
    "zh": "娱乐，消遣",
    "photo": 31,
    "important": false,
    "cet6": false
  },
  {
    "en": "unexpectedly",
    "pos": "adv.",
    "zh": "出乎意料地，意外地",
    "photo": 31,
    "important": false,
    "cet6": false
  },
  {
    "en": "canyon",
    "pos": "n.",
    "zh": "峡谷",
    "photo": 31,
    "important": false,
    "cet6": false
  },
  {
    "en": "forth",
    "pos": "adv.",
    "zh": "向前，向前方",
    "photo": 31,
    "important": false,
    "cet6": false
  },
  {
    "en": "back and forth",
    "pos": "短语",
    "zh": "来来回回地",
    "photo": 31,
    "important": true,
    "cet6": false
  },
  {
    "en": "not give a second thought",
    "pos": "短语",
    "zh": "不再考虑，不担心，不在乎",
    "photo": 31,
    "important": true,
    "cet6": false
  },
  {
    "en": "assume",
    "pos": "vt.",
    "zh": "认为，想当然",
    "photo": 31,
    "important": true,
    "cet6": false
  },
  {
    "en": "glassy",
    "pos": "adj.",
    "zh": "（像）玻璃的",
    "photo": 31,
    "important": false,
    "cet6": false
  },
  {
    "en": "landscape",
    "pos": "n.",
    "zh": "风景，地貌",
    "photo": 31,
    "important": false,
    "cet6": false
  },
  {
    "en": "hollow",
    "pos": "v.",
    "zh": "使或变空心",
    "photo": 31,
    "important": false,
    "cet6": false
  },
  {
    "en": "hollow out",
    "pos": "短语",
    "zh": "变成空心",
    "photo": 31,
    "important": false,
    "cet6": false
  },
  {
    "en": "extensively",
    "pos": "adv.",
    "zh": "广泛地，大量地",
    "photo": 32,
    "important": false,
    "cet6": false
  },
  {
    "en": "extensive",
    "pos": "adj.",
    "zh": "广泛的，大量的",
    "photo": 32,
    "important": false,
    "cet6": false
  },
  {
    "en": "controversy",
    "pos": "n.",
    "zh": "争论，争议",
    "photo": 32,
    "important": true,
    "cet6": false
  },
  {
    "en": "explore",
    "pos": "vt.",
    "zh": "探究，探索",
    "photo": 32,
    "important": true,
    "cet6": false
  },
  {
    "en": "serve the/one’s (own) purpose(s)",
    "pos": "短语",
    "zh": "满足（某人自身的）需要（正式）",
    "photo": 32,
    "important": false,
    "cet6": false
  },
  {
    "en": "vet",
    "pos": "n.",
    "zh": "兽医（veterinarian 的缩写）",
    "photo": 32,
    "important": false,
    "cet6": false
  },
  {
    "en": "researcher",
    "pos": "n.",
    "zh": "研究员",
    "photo": 32,
    "important": true,
    "cet6": false
  },
  {
    "en": "keeper",
    "pos": "n.",
    "zh": "（动物园的）饲养员",
    "photo": 32,
    "important": false,
    "cet6": false
  },
  {
    "en": "bargainer",
    "pos": "n.",
    "zh": "讨价还价者，交易者",
    "photo": 33,
    "important": false,
    "cet6": false
  },
  {
    "en": "link",
    "pos": "n.",
    "zh": "（链状物的）环、节、圈",
    "photo": 33,
    "important": false,
    "cet6": false
  },
  {
    "en": "trade sth. (for sth.)",
    "pos": "短语",
    "zh": "以……换取……",
    "photo": 33,
    "important": false,
    "cet6": false
  },
  {
    "en": "orangutan",
    "pos": "n.",
    "zh": "猩猩",
    "photo": 33,
    "important": false,
    "cet6": false
  },
  {
    "en": "sign-language",
    "pos": "n.",
    "zh": "手语，手势语",
    "photo": 33,
    "important": false,
    "cet6": false
  },
  {
    "en": "undertake",
    "pos": "vt.",
    "zh": "着手做，从事，承担（任务等）",
    "photo": 33,
    "important": true,
    "cet6": false
  },
  {
    "en": "anthropologist",
    "pos": "n.",
    "zh": "人类学者",
    "photo": 33,
    "important": false,
    "cet6": false
  },
  {
    "en": "figure out",
    "pos": "短语",
    "zh": "理解，推断出",
    "photo": 33,
    "important": true,
    "cet6": false
  },
  {
    "en": "dealing",
    "pos": "n.",
    "zh": "交易，买卖（常用复数）",
    "photo": 33,
    "important": false,
    "cet6": false
  },
  {
    "en": "chip",
    "pos": "n.",
    "zh": "薄片，碎片，集成电路芯片",
    "photo": 33,
    "important": false,
    "cet6": false
  },
  {
    "en": "switch",
    "pos": "v.",
    "zh": "转换，变换",
    "photo": 33,
    "important": true,
    "cet6": false
  },
  {
    "en": "foil",
    "pos": "n.",
    "zh": "金属薄片，箔",
    "photo": 33,
    "important": false,
    "cet6": true
  },
  {
    "en": "virtuous",
    "pos": "adj.",
    "zh": "有道德的，善良的",
    "photo": 33,
    "important": false,
    "cet6": false
  },
  {
    "en": "promptly",
    "pos": "adv.",
    "zh": "立即，迅速地",
    "photo": 33,
    "important": false,
    "cet6": false
  },
  {
    "en": "prompt",
    "pos": "adj.",
    "zh": "立刻的",
    "photo": 33,
    "important": false,
    "cet6": false
  },
  {
    "en": "whale",
    "pos": "n.",
    "zh": "鲸",
    "photo": 34,
    "important": false,
    "cet6": false
  },
  {
    "en": "cooperate",
    "pos": "vi.",
    "zh": "合作，协作",
    "photo": 34,
    "important": true,
    "cet6": false
  },
  {
    "en": "behaviorist",
    "pos": "n.",
    "zh": "行为心理学家",
    "photo": 34,
    "important": false,
    "cet6": false
  },
  {
    "en": "in sb.’s interest(s)",
    "pos": "短语",
    "zh": "为了某人的利益",
    "photo": 34,
    "important": true,
    "cet6": false
  },
  {
    "en": "go far",
    "pos": "短语",
    "zh": "帮助很大，很有成效",
    "photo": 34,
    "important": true,
    "cet6": false
  },
  {
    "en": "consultant",
    "pos": "n.",
    "zh": "顾问",
    "photo": 34,
    "important": false,
    "cet6": false
  },
  {
    "en": "speak of",
    "pos": "短语",
    "zh": "谈起，提到",
    "photo": 34,
    "important": false,
    "cet6": false
  },
  {
    "en": "killer whale",
    "pos": "短语",
    "zh": "虎鲸，逆戟鲸",
    "photo": 34,
    "important": false,
    "cet6": false
  },
  {
    "en": "assess",
    "pos": "vt.",
    "zh": "评估，估量",
    "photo": 34,
    "important": true,
    "cet6": false
  },
  {
    "en": "judgment",
    "pos": "n.",
    "zh": "判断，意见，看法",
    "photo": 34,
    "important": true,
    "cet6": false
  },
  {
    "en": "mate",
    "pos": "n.",
    "zh": "配偶，伙伴，同事",
    "photo": 34,
    "important": false,
    "cet6": false
  },
  {
    "en": "give birth",
    "pos": "短语",
    "zh": "产仔，生孩子",
    "photo": 34,
    "important": false,
    "cet6": false
  },
  {
    "en": "at first",
    "pos": "短语",
    "zh": "起先",
    "photo": 34,
    "important": true,
    "cet6": false
  },
  {
    "en": "stretcher",
    "pos": "n.",
    "zh": "担架",
    "photo": 34,
    "important": false,
    "cet6": false
  },
  {
    "en": "emergency",
    "pos": "n.",
    "zh": "紧急情况，突发事件",
    "photo": 34,
    "important": true,
    "cet6": false
  },
  {
    "en": "go wrong",
    "pos": "短语",
    "zh": "出问题，出故障",
    "photo": 34,
    "important": true,
    "cet6": false
  },
  {
    "en": "halt",
    "pos": "v.",
    "zh": "停住，停止",
    "photo": 34,
    "important": false,
    "cet6": false
  },
  {
    "en": "throw up",
    "pos": "短语",
    "zh": "呕吐（非正式）",
    "photo": 34,
    "important": false,
    "cet6": false
  },
  {
    "en": "size up",
    "pos": "短语",
    "zh": "估量，判断",
    "photo": 35,
    "important": true,
    "cet6": false
  },
  {
    "en": "slide",
    "pos": "v.",
    "zh": "（使）滑动",
    "photo": 35,
    "important": false,
    "cet6": false
  },
  {
    "en": "within reach (of sth.)",
    "pos": "短语",
    "zh": "伸手可及，靠近",
    "photo": 35,
    "important": true,
    "cet6": false
  },
  {
    "en": "primate",
    "pos": "n.",
    "zh": "灵长目动物",
    "photo": 35,
    "important": false,
    "cet6": false
  },
  {
    "en": "shell game",
    "pos": "短语",
    "zh": "骗术，骗人的赌博游戏（美式）",
    "photo": 35,
    "important": false,
    "cet6": false
  },
  {
    "en": "evidence",
    "pos": "n.",
    "zh": "证据，迹象",
    "photo": 35,
    "important": true,
    "cet6": false
  },
  {
    "en": "deceive",
    "pos": "v.",
    "zh": "欺骗",
    "photo": 35,
    "important": true,
    "cet6": false
  },
  {
    "en": "look sb. in the eye(s)",
    "pos": "短语",
    "zh": "直视某人",
    "photo": 35,
    "important": false,
    "cet6": false
  },
  {
    "en": "inaccessible",
    "pos": "adj.",
    "zh": "够不到的，达不到的，难得到的",
    "photo": 35,
    "important": false,
    "cet6": false
  },
  {
    "en": "move off",
    "pos": "短语",
    "zh": "离开",
    "photo": 35,
    "important": false,
    "cet6": false
  },
  {
    "en": "colony",
    "pos": "n.",
    "zh": "（同地生长的动植物）群、群体，殖民地",
    "photo": 35,
    "important": false,
    "cet6": false
  },
  {
    "en": "messiness",
    "pos": "n.",
    "zh": "杂乱状况",
    "photo": 36,
    "important": false,
    "cet6": false
  },
  {
    "en": "messy",
    "pos": "adj.",
    "zh": "杂乱的",
    "photo": 36,
    "important": false,
    "cet6": false
  },
  {
    "en": "massive",
    "pos": "adj.",
    "zh": "大量的，大规模的",
    "photo": 36,
    "important": false,
    "cet6": false
  },
  {
    "en": "snack",
    "pos": "n.",
    "zh": "快餐，点心",
    "photo": 36,
    "important": false,
    "cet6": false
  },
  {
    "en": "snack bar",
    "pos": "短语",
    "zh": "快餐柜，小吃店",
    "photo": 36,
    "important": false,
    "cet6": false
  },
  {
    "en": "parade",
    "pos": "n.",
    "zh": "游行，阅兵队列",
    "photo": 36,
    "important": false,
    "cet6": false
  },
  {
    "en": "hit parade",
    "pos": "短语",
    "zh": "流行音乐唱片排行榜",
    "photo": 36,
    "important": false,
    "cet6": false
  },
  {
    "en": "corrupt",
    "pos": "vt.",
    "zh": "讹用，使（语言）变得不标准，腐蚀，贿赂",
    "photo": 36,
    "important": true,
    "cet6": false
  },
  {
    "en": "ban",
    "pos": "vt.",
    "zh": "禁止，取缔",
    "photo": 36,
    "important": true,
    "cet6": false
  },
  {
    "en": "spring from",
    "pos": "短语",
    "zh": "源于",
    "photo": 37,
    "important": true,
    "cet6": false
  },
  {
    "en": "Renaissance",
    "pos": "n.",
    "zh": "（欧洲 14–16 世纪的）文艺复兴",
    "photo": 37,
    "important": false,
    "cet6": true
  },
  {
    "en": "Roman",
    "pos": "adj.",
    "zh": "古罗马的",
    "photo": 37,
    "important": false,
    "cet6": false
  },
  {
    "en": "classic",
    "pos": "n.",
    "zh": "经典（著作）",
    "photo": 37,
    "important": false,
    "cet6": false
  },
  {
    "en": "capsule",
    "pos": "n.",
    "zh": "密封小容器，胶囊，航天舱",
    "photo": 37,
    "important": false,
    "cet6": true
  },
  {
    "en": "habitual",
    "pos": "adj.",
    "zh": "惯常的",
    "photo": 37,
    "important": false,
    "cet6": false
  },
  {
    "en": "catastrophe",
    "pos": "n.",
    "zh": "大灾难",
    "photo": 37,
    "important": false,
    "cet6": true
  },
  {
    "en": "thermometer",
    "pos": "n.",
    "zh": "温度计",
    "photo": 37,
    "important": false,
    "cet6": false
  },
  {
    "en": "cyberspace",
    "pos": "n.",
    "zh": "网络空间，虚拟空间",
    "photo": 37,
    "important": false,
    "cet6": false
  },
  {
    "en": "source",
    "pos": "n.",
    "zh": "源头，来源",
    "photo": 37,
    "important": true,
    "cet6": false
  },
  {
    "en": "out of control",
    "pos": "短语",
    "zh": "失去控制，不受约束",
    "photo": 37,
    "important": true,
    "cet6": false
  },
  {
    "en": "academy",
    "pos": "n.",
    "zh": "学会，学院，研究院",
    "photo": 37,
    "important": false,
    "cet6": false
  },
  {
    "en": "put into practice",
    "pos": "短语",
    "zh": "将……付诸实施",
    "photo": 37,
    "important": true,
    "cet6": false
  },
  {
    "en": "represent",
    "pos": "vt.",
    "zh": "代表，象征",
    "photo": 37,
    "important": true,
    "cet6": false
  },
  {
    "en": "Danish",
    "pos": "adj.",
    "zh": "丹麦（人）的，丹麦语（的）",
    "photo": 37,
    "important": false,
    "cet6": false
  },
  {
    "en": "liberty",
    "pos": "n.",
    "zh": "自由",
    "photo": 37,
    "important": false,
    "cet6": false
  },
  {
    "en": "individual",
    "pos": "n. / adj.",
    "zh": "名词：个人，个体。形容词：个人的，个体的",
    "photo": 37,
    "important": true,
    "cet6": false
  },
  {
    "en": "strike out",
    "pos": "短语",
    "zh": "创造，设计，启程",
    "photo": 37,
    "important": true,
    "cet6": false
  },
  {
    "en": "nourish",
    "pos": "vt.",
    "zh": "滋养，培育",
    "photo": 37,
    "important": true,
    "cet6": false
  }
];
