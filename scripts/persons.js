// 《明朝那些事儿》主要人物数据

// 人物分类颜色
const categoryColors = {
    emperor: '#d4a017',     // 皇帝 - 金色
    minister: '#2d8a6e',    // 文臣 - 深绿色
    general: '#c67b30',     // 武将 - 深橙色
    eunuch: '#c0392b',      // 权宦 - 深红色
    consort: '#8e44ad',     // 后妃 - 紫色
    other: '#5d6d7e'        // 其他 - 灰色
};

// 分类名称映射
const categoryNames = {
    emperor: '皇帝',
    minister: '文臣',
    general: '武将',
    eunuch: '权宦',
    consort: '后妃',
    other: '其他'
};

// 人物详情数据
const personsData = {
    // ==================== 明初开国时期 ====================
    'zhu_yuanzhang': {
        name: '朱元璋',
        category: 'emperor',
        era: '洪武年间',
        tags: ['开国皇帝', '乞丐皇帝', '明太祖'],
        basicInfo: '朱元璋（1328-1398），字国瑞，濠州钟离（今安徽凤阳）人。明朝开国皇帝，年号洪武，在位31年。',
        biography: '出身贫苦，曾为地主放牛，后出家为僧。元末农民起义爆发后，加入红巾军，逐渐崛起。1368年建立明朝，定都南京。在位期间，政治上强化中央集权，废除丞相制度，设立锦衣卫；经济上移民垦荒，兴修水利；文化上推行科举，制定大明律。',
        mainDeeds: '驱逐蒙元，建立大明；制定《大明律》；设立锦衣卫特务机构；废除丞相制度；大肆屠杀功臣（胡惟庸案、蓝玉案）；分封诸王镇守边疆。',
        relations: [
            { target: 'ma_shi', type: '夫妻', desc: '结发夫妻，患难与共' },
            { target: 'zhu_biao', type: '父子', desc: '嫡长子，早逝' },
            { target: 'zhu_di', type: '父子', desc: '第四子，后为明成祖' },
            { target: 'xu_da', type: '君臣', desc: '开国第一功臣' },
            { target: 'chang_yuchun', type: '君臣', desc: '开国名将' },
            { target: 'liu_bowen', type: '君臣', desc: '开国谋士' },
            { target: 'hu_weiyong', type: '君臣', desc: '丞相，后被杀' }
        ]
    },

    'ma_shi': {
        name: '马皇后',
        category: 'consort',
        era: '洪武年间',
        tags: ['贤后', '仁慈', '孝慈高皇后'],
        basicInfo: '马氏（1332-1382），名秀英，宿州（今安徽宿县）人。朱元璋的结发妻子，明朝开国皇后。',
        biography: '出身平民，幼年丧母，被郭子兴收为义女。与朱元璋成婚后，在艰难岁月中不离不弃。朱元璋称帝后，被册立为皇后。马皇后为人仁慈，多次劝谏朱元璋减少杀戮，保护了许多功臣的性命。',
        mainDeeds: '劝谏朱元璋施行仁政；保护功臣；倡导节俭；关爱百姓；著有《内训》教育后宫。',
        relations: [
            { target: 'zhu_yuanzhang', type: '夫妻', desc: '结发夫妻' },
            { target: 'zhu_biao', type: '母子', desc: '嫡长子' },
            { target: 'zhu_di', type: '母子', desc: '第四子' }
        ]
    },

    'zhu_biao': {
        name: '朱标',
        category: 'other',
        era: '洪武年间',
        tags: ['太子', '仁厚', '早逝'],
        basicInfo: '朱标（1355-1392），朱元璋嫡长子，母马皇后。洪武元年被立为皇太子。',
        biography: '性格仁厚，深得朱元璋喜爱。多次受命监国，处理政务有方。曾为保护功臣和兄弟多次向朱元璋求情。洪武二十五年病逝，谥号懿文太子。',
        mainDeeds: '监国理政；保护功臣和兄弟；编纂《礼仪定式》；早逝引发皇位继承问题。',
        relations: [
            { target: 'zhu_yuanzhang', type: '父子', desc: '嫡长子' },
            { target: 'ma_shi', type: '母子', desc: '嫡母' },
            { target: 'zhu_di', type: '兄弟', desc: '四弟' },
            { target: 'zhu_yunwen', type: '父子', desc: '嫡长子' }
        ]
    },

    'xu_da': {
        name: '徐达',
        category: 'general',
        era: '洪武年间',
        tags: ['开国功臣', '中山王', '第一名将'],
        basicInfo: '徐达（1332-1385），字天德，濠州钟离人。明朝开国第一功臣，封魏国公，追封中山王。',
        biography: '早年追随朱元璋，作战勇猛，谋略过人。北伐中原，攻克大都，推翻元朝统治。为人谨慎谦虚，从不居功自傲，深得朱元璋信任。洪武十八年病逝，追封中山王。',
        mainDeeds: '北伐灭元；攻克大都；经略西北；被朱元璋誉为"万里长城"。',
        relations: [
            { target: 'zhu_yuanzhang', type: '君臣', desc: '追随朱元璋' },
            { target: 'chang_yuchun', type: '同僚', desc: '并肩作战' },
            { target: 'xu_huanghou', type: '父女', desc: '长女为永乐皇后' }
        ]
    },

    'chang_yuchun': {
        name: '常遇春',
        category: 'general',
        era: '洪武年间',
        tags: ['开国功臣', '开平王', '猛将'],
        basicInfo: '常遇春（1330-1369），字伯仁，濠州怀远人。明朝开国名将，追封开平王。',
        biography: '天生神力，作战勇猛，号称"常十万"。追随朱元璋南征北战，屡立战功。洪武二年北伐途中病逝，年仅四十岁。朱元璋痛惜，追封开平王。',
        mainDeeds: '采石矶之战率先登岸；大破陈友谅；北伐中原；军中号称"常十万"。',
        relations: [
            { target: 'zhu_yuanzhang', type: '君臣', desc: '开国功臣' },
            { target: 'xu_da', type: '同僚', desc: '并肩作战' }
        ]
    },

    'liu_bowen': {
        name: '刘伯温',
        category: 'minister',
        era: '洪武年间',
        tags: ['谋士', '诚意伯', '神机妙算'],
        basicInfo: '刘基（1311-1375），字伯温，浙江青田人。明朝开国谋士，封诚意伯。',
        biography: '元末进士，精通天文、兵法、数理。被朱元璋聘为谋士，参与谋划灭陈友谅、张士诚等战役。明朝建立后，参与制定典章制度。后被胡惟庸陷害，忧愤而死。',
        mainDeeds: '献策平陈友谅；参与制定《大明律》；预言"烧饼歌"；被后世神化为"神机妙算"的代表。',
        relations: [
            { target: 'zhu_yuanzhang', type: '君臣', desc: '开国谋士' },
            { target: 'hu_weiyong', type: '政敌', desc: '被其陷害' }
        ]
    },

    'hu_weiyong': {
        name: '胡惟庸',
        category: 'minister',
        era: '洪武年间',
        tags: ['丞相', '权臣', '谋反'],
        basicInfo: '胡惟庸（？-1380），定远（今属安徽）人。明初丞相，后因谋反罪被杀。',
        biography: '洪武六年至十三年任丞相，权倾一时。后以谋反罪名被杀，牵连者达三万余人，史称"胡惟庸案"。此案后，朱元璋废除丞相制度。',
        mainDeeds: '把持朝政；陷害刘伯温；被指控谋反；牵连三万余人；导致丞相制度被废除。',
        relations: [
            { target: 'zhu_yuanzhang', type: '君臣', desc: '后被处死' },
            { target: 'liu_bowen', type: '政敌', desc: '陷害刘基' }
        ]
    },

    // ==================== 永乐时期 ====================
    'zhu_di': {
        name: '朱棣',
        category: 'emperor',
        era: '永乐年间',
        tags: ['明成祖', '永乐大帝', '篡位'],
        basicInfo: '朱棣（1360-1424），朱元璋第四子，初封燕王。发动靖难之役夺取帝位，年号永乐，在位22年。',
        biography: '洪武三年封燕王，镇守北平。建文帝削藩，朱棣以"清君侧"为名发动靖难之役，历时四年攻破南京，夺取帝位。在位期间迁都北京，五次北征蒙古，派郑和下西洋，编纂《永乐大典》，开创"永乐盛世"。',
        mainDeeds: '靖难之役夺位；迁都北京；五征蒙古；郑和下西洋；编纂《永乐大典》；设立内阁制度。',
        relations: [
            { target: 'zhu_yuanzhang', type: '父子', desc: '第四子' },
            { target: 'ma_shi', type: '母子', desc: '嫡母' },
            { target: 'zhu_biao', type: '兄弟', desc: '兄长' },
            { target: 'zhu_yunwen', type: '叔侄', desc: '夺其帝位' },
            { target: 'xu_huanghou', type: '夫妻', desc: '仁孝皇后' },
            { target: 'zheng_he', type: '君臣', desc: '亲信宦官' },
            { target: 'dao_yan', type: '君臣', desc: '靖难功臣' },
            { target: 'xie_jin', type: '君臣', desc: '《永乐大典》主编' }
        ]
    },

    'zhu_yunwen': {
        name: '朱允炆',
        category: 'emperor',
        era: '建文年间',
        tags: ['建文帝', '削藩', '失踪'],
        basicInfo: '朱允炆（1377-？），朱标之子，朱元璋之孙。明朝第二位皇帝，年号建文，在位4年。',
        biography: '洪武三十一年继位，推行削藩政策，引发燕王朱棣靖难之役。四年后南京城破，下落成谜，有自焚说、出逃说等多种说法。',
        mainDeeds: '推行削藩政策；重用齐泰、黄子澄；靖难之役失败；下落成谜。',
        relations: [
            { target: 'zhu_biao', type: '父子', desc: '太子朱标之子' },
            { target: 'zhu_yuanzhang', type: '祖孙', desc: '皇太孙' },
            { target: 'zhu_di', type: '叔侄', desc: '被夺帝位' },
            { target: 'fang_xiaoru', type: '君臣', desc: '忠臣' }
        ]
    },

    'xu_huanghou': {
        name: '徐皇后',
        category: 'consort',
        era: '永乐年间',
        tags: ['贤后', '仁孝皇后', '徐达之女'],
        basicInfo: '徐氏（1362-1407），徐达长女，明成祖朱棣皇后。谥号仁孝皇后。',
        biography: '徐达长女，自幼聪慧好学。嫁燕王朱棣，靖难之役中亲登城墙鼓舞士气。朱棣即位后册为皇后，为人贤德，多次劝谏朱棣施行仁政。永乐五年病逝。',
        mainDeeds: '靖难之役守北平；劝谏成祖仁政；著有《内训》；倡导后宫节俭。',
        relations: [
            { target: 'zhu_di', type: '夫妻', desc: '燕王妃后为皇后' },
            { target: 'xu_da', type: '父女', desc: '徐达之女' },
            { target: 'zhu_gaochi', type: '母子', desc: '长子' }
        ]
    },

    'zheng_he': {
        name: '郑和',
        category: 'eunuch',
        era: '永乐年间',
        tags: ['航海家', '三保太监', '下西洋'],
        basicInfo: '郑和（1371-1433），本姓马，小名三保，云南昆阳人。明朝著名航海家、外交家。',
        biography: '少年时入燕王府为宦官，靖难之役中有功，赐姓郑。永乐三年至宣德八年间，七次率船队下西洋，访问三十多个国家和地区，是世界航海史上的壮举。',
        mainDeeds: '七次下西洋；开辟海上丝绸之路；促进中外交流；绘制航海图；传播中华文明。',
        relations: [
            { target: 'zhu_di', type: '君臣', desc: '亲信宦官' }
        ]
    },

    'dao_yan': {
        name: '道衍（姚广孝）',
        category: 'minister',
        era: '永乐年间',
        tags: ['靖难功臣', '和尚', '谋士'],
        basicInfo: '姚广孝（1335-1418），法名道衍，长洲（今江苏苏州）人。靖难之役主要策划者。',
        biography: '十四岁出家为僧，精通佛学、兵法。与燕王朱棣交好，劝其起兵靖难。靖难之役中运筹帷幄，功成后拒不受赏，仍居寺庙。晚年主持重修《永乐大典》。',
        mainDeeds: '劝说朱棣起兵；策划靖难之役；辅佐成祖；主持重修《永乐大典》。',
        relations: [
            { target: 'zhu_di', type: '君臣', desc: '靖难功臣' }
        ]
    },

    'fang_xiaoru': {
        name: '方孝孺',
        category: 'minister',
        era: '建文年间',
        tags: ['忠臣', '大儒', '诛十族'],
        basicInfo: '方孝孺（1357-1402），字希直，浙江宁海人。建文帝主要谋臣，著名大儒。',
        biography: '宋濂弟子，以文章著称。建文帝即位后，任翰林侍讲学士，参与削藩决策。靖难之役后拒绝为朱棣起草即位诏书，被诛十族，是中国历史上唯一被诛十族的人。',
        mainDeeds: '参与削藩决策；拒绝为朱棣草诏；被诛十族；著《逊志斋集》。',
        relations: [
            { target: 'zhu_yunwen', type: '君臣', desc: '建文帝忠臣' },
            { target: 'zhu_di', type: '政敌', desc: '被其处死' }
        ]
    },

    'xie_jin': {
        name: '解缙',
        category: 'minister',
        era: '永乐年间',
        tags: ['才子', '《永乐大典》', '内阁首辅'],
        basicInfo: '解缙（1369-1415），字大绅，江西吉水人。明初著名才子，《永乐大典》总编纂。',
        biography: '洪武二十一年进士，才华横溢。永乐初年参与机务，主持编纂《永乐大典》。后因卷入皇位继承问题，被汉王朱高煦陷害，下狱冻死。',
        mainDeeds: '主持编纂《永乐大典》；参与内阁政务；支持太子朱高炽；被陷害致死。',
        relations: [
            { target: 'zhu_di', type: '君臣', desc: '《永乐大典》主编' },
            { target: 'zhu_gaochi', type: '君臣', desc: '支持其为太子' }
        ]
    },

    // ==================== 仁宣之治 ====================
    'zhu_gaochi': {
        name: '朱高炽',
        category: 'emperor',
        era: '洪熙年间',
        tags: ['明仁宗', '仁宣之治', '肥胖'],
        basicInfo: '朱高炽（1378-1425），朱棣长子，年号洪熙，在位仅十个月。',
        biography: '为人仁厚，体态肥胖。靖难之役中坚守北平。永乐二年立为太子，因体胖行动不便，多次受汉王朱高煦攻击。即位后推行仁政，减轻赋税，赦免建文旧臣。在位仅十个月病逝。',
        mainDeeds: '靖难守北平；推行仁政；赦免建文旧臣；为"仁宣之治"奠基。',
        relations: [
            { target: 'zhu_di', type: '父子', desc: '长子' },
            { target: 'xu_huanghou', type: '母子', desc: '嫡长子' },
            { target: 'zhu_gaoxu', type: '兄弟', desc: '汉王，争储' },
            { target: 'zhu_zhanji', type: '父子', desc: '长子' }
        ]
    },

    'zhu_zhanji': {
        name: '朱瞻基',
        category: 'emperor',
        era: '宣德年间',
        tags: ['明宣宗', '仁宣之治', '太平天子'],
        basicInfo: '朱瞻基（1399-1435），朱高炽长子，年号宣德，在位10年。',
        biography: '英明果决，文武双全。永乐时深得朱棣喜爱。即位后平定汉王朱高煦叛乱，继续推行仁政，政治清明，经济繁荣，史称"仁宣之治"。宣德十年病逝。',
        mainDeeds: '平定汉王叛乱；延续仁政；宣德炉闻名于世；促织天子；开创"仁宣之治"。',
        relations: [
            { target: 'zhu_gaochi', type: '父子', desc: '长子' },
            { target: 'zhu_di', type: '祖孙', desc: '深得喜爱' },
            { target: 'zhu_qizhen', type: '父子', desc: '长子' },
            { target: 'san_yang', type: '君臣', desc: '三杨内阁' }
        ]
    },

    'san_yang': {
        name: '三杨（杨士奇、杨荣、杨溥）',
        category: 'minister',
        era: '仁宣之治',
        tags: ['内阁', '名臣', '三杨'],
        basicInfo: '三杨指杨士奇、杨荣、杨溥三位名臣，历仕永乐、洪熙、宣德、正统四朝，主持内阁政务。',
        biography: '三人均为内阁重臣。杨士奇（1365-1444），江西泰和人，为首辅；杨荣（1371-1440），福建建安人；杨溥（1372-1446），湖广石首人。三人在仁宣之治和正统初期发挥重要作用。',
        mainDeeds: '辅佐四朝皇帝；主持内阁政务；开创盛世；稳定政局；扶持幼主。',
        relations: [
            { target: 'zhu_zhanji', type: '君臣', desc: '宣德朝重臣' },
            { target: 'zhu_qizhen', type: '君臣', desc: '辅佐幼主' }
        ]
    },

    // ==================== 土木堡之变 ====================
    'zhu_qizhen': {
        name: '朱祁镇',
        category: 'emperor',
        era: '正统/天顺年间',
        tags: ['明英宗', '土木堡之变', '复辟'],
        basicInfo: '朱祁镇（1427-1464），朱瞻基长子，年号正统、天顺，两度为帝。',
        biography: '九岁即位，由三杨辅政。宠信宦官王振，导致土木堡之变，被瓦剌俘虏。其弟朱祁钰继位后，被尊为太上皇。后通过"夺门之变"复辟，改元天顺。杀于谦等功臣。',
        mainDeeds: '宠信王振；土木堡之变被俘；夺门之变复辟；杀于谦；废除殉葬制度。',
        relations: [
            { target: 'zhu_zhanji', type: '父子', desc: '长子' },
            { target: 'zhu_qiyu', type: '兄弟', desc: '被其夺位' },
            { target: 'wang_zhen', type: '君臣', desc: '宠信宦官' },
            { target: 'yu_qian', type: '君臣', desc: '后将其杀害' }
        ]
    },

    'zhu_qiyu': {
        name: '朱祁钰',
        category: 'emperor',
        era: '景泰年间',
        tags: ['明代宗', '景泰帝', '北京保卫战'],
        basicInfo: '朱祁钰（1428-1457），朱瞻基次子，年号景泰，在位8年。',
        biography: '土木堡之变后被拥立为帝，任用于谦等大臣，成功保卫北京。英宗复辟后被废为郕王，不久病逝。后追谥为代宗。',
        mainDeeds: '任用于谦；北京保卫战；稳定政局；后被废黜。',
        relations: [
            { target: 'zhu_zhanji', type: '父子', desc: '次子' },
            { target: 'zhu_qizhen', type: '兄弟', desc: '兄长' },
            { target: 'yu_qian', type: '君臣', desc: '重用于谦' }
        ]
    },

    'wang_zhen': {
        name: '王振',
        category: 'eunuch',
        era: '正统年间',
        tags: ['权宦', '土木堡之变', '祸国'],
        basicInfo: '王振（？-1449），蔚州（今河北蔚县）人。明英宗时期权宦。',
        biography: '本为儒士，后自阉入宫。英宗即位后掌司礼监，擅权乱政。怂恿英宗亲征瓦剌，导致土木堡之变，明军大败，英宗被俘，王振被乱军所杀。',
        mainDeeds: '擅权乱政；怂恿亲征；导致土木堡之变；被乱军所杀。',
        relations: [
            { target: 'zhu_qizhen', type: '君臣', desc: '受其宠信' }
        ]
    },

    'yu_qian': {
        name: '于谦',
        category: 'minister',
        era: '景泰年间',
        tags: ['民族英雄', '北京保卫战', '忠臣'],
        basicInfo: '于谦（1398-1457），字廷益，浙江钱塘人。明代名臣，民族英雄。',
        biography: '永乐十九年进士，历任兵部右侍郎等职。土木堡之变后，力排众议，拥立景帝，组织北京保卫战，击退瓦剌。英宗复辟后，被诬陷杀害。万历年间平反，谥号忠肃。',
        mainDeeds: '北京保卫战；拥立景帝；稳定政局；著有《石灰吟》；英宗复辟后被杀。',
        relations: [
            { target: 'zhu_qiyu', type: '君臣', desc: '景帝重臣' },
            { target: 'zhu_qizhen', type: '君臣', desc: '被其杀害' }
        ]
    },

    // ==================== 成化至弘治 ====================
    'zhu_jianshen': {
        name: '朱见深',
        category: 'emperor',
        era: '成化年间',
        tags: ['明宪宗', '万贵妃', '特务政治'],
        basicInfo: '朱见深（1447-1487），朱祁镇长子，年号成化，在位23年。',
        biography: '土木堡之变后，太子之位几度废立。即位后宠爱年长自己十七岁的万贵妃，设立西厂，加强特务统治。平反于谦冤案，恢复朱祁钰帝号。',
        mainDeeds: '宠爱万贵妃；设立西厂；平反于谦；恢复景帝帝号；万氏专宠。',
        relations: [
            { target: 'zhu_qizhen', type: '父子', desc: '长子' },
            { target: 'wan_guifei', type: '妃嫔', desc: '专宠' },
            { target: 'wang_zhi', type: '君臣', desc: '西厂提督' }
        ]
    },

    'wan_guifei': {
        name: '万贵妃',
        category: 'consort',
        era: '成化年间',
        tags: ['宠妃', '万贞儿', '专宠'],
        basicInfo: '万氏（1430-1487），小名贞儿，山东诸城人。明宪宗宠妃。',
        biography: '四岁入宫，为孙太后宫女。后侍奉朱见深，年长十七岁。朱见深即位后封为贵妃，宠冠后宫。为人嫉妒，迫害其他妃嫔和皇子。成化二十三年暴亡，宪宗不久亦崩。',
        mainDeeds: '专宠后宫；迫害妃嫔皇子；宪宗专情一生；死后谥号恭肃贵妃。',
        relations: [
            { target: 'zhu_jianshen', type: '妃嫔', desc: '专宠' }
        ]
    },

    'wang_zhi': {
        name: '汪直',
        category: 'eunuch',
        era: '成化年间',
        tags: ['权宦', '西厂', '特务'],
        basicInfo: '汪直（？-？），大藤峡瑶族人。明宪宗时期权宦，西厂提督。',
        biography: '少年入宫，受万贵妃推荐得宠。成化十三年设立西厂，任提督，权势熏天。后因权力过大，被宪宗疏远，贬往南京御马监，不知所终。',
        mainDeeds: '提督西厂；迫害忠良；后失宠被贬。',
        relations: [
            { target: 'zhu_jianshen', type: '君臣', desc: '受其宠信' },
            { target: 'wan_guifei', type: '主仆', desc: '受其推荐' }
        ]
    },

    'zhu_youtang': {
        name: '朱祐樘',
        category: 'emperor',
        era: '弘治年间',
        tags: ['明孝宗', '中兴之主', '一夫一妻'],
        basicInfo: '朱祐樘（1470-1505），朱见深第三子，年号弘治，在位18年。',
        biography: '幼年险被万贵妃所害，由宫女太监秘密抚养。即位后励精图治，任用贤臣，驱除奸佞，开创"弘治中兴"。一生只娶张皇后一人，是历史上唯一实行一夫一妻制的皇帝。',
        mainDeeds: '弘治中兴；驱除奸佞；勤政爱民；一夫一妻；宽厚仁慈。',
        relations: [
            { target: 'zhu_jianshen', type: '父子', desc: '第三子' },
            { target: 'liu_jian', type: '君臣', desc: '弘治名臣' }
        ]
    },

    'liu_jian': {
        name: '刘健',
        category: 'minister',
        era: '弘治/正德年间',
        tags: ['名臣', '首辅', '顾命大臣'],
        basicInfo: '刘健（1433-1526），字希贤，河南洛阳人。弘治、正德朝名臣。',
        biography: '天顺四年进士，弘治朝任吏部尚书、谨身殿大学士。与谢迁、李东阳并称"天下三贤"。正德初年与宦官刘瑾斗争失败，辞官归乡。嘉靖年间追谥文靖。',
        mainDeeds: '辅佐孝宗；弘治中兴；正德初与刘瑾斗争；辞官归乡。',
        relations: [
            { target: 'zhu_youtang', type: '君臣', desc: '弘治重臣' },
            { target: 'liu_jin', type: '政敌', desc: '斗争失败' }
        ]
    },

    // ==================== 正德至嘉靖 ====================
    'zhu_houzhao': {
        name: '朱厚照',
        category: 'emperor',
        era: '正德年间',
        tags: ['明武宗', '荒唐', '豹房'],
        basicInfo: '朱厚照（1491-1521），朱祐樘独子，年号正德，在位16年。',
        biography: '为人聪明但荒唐，宠信宦官刘瑾，建造豹房，自称"威武大将军朱寿"。曾多次御驾亲征，击败蒙古小王子。正德十六年落水染病身亡，无子嗣。',
        mainDeeds: '宠信刘瑾；建造豹房；御驾亲征；自称大将军；无嗣而终。',
        relations: [
            { target: 'zhu_youtang', type: '父子', desc: '独子' },
            { target: 'liu_jin', type: '君臣', desc: '宠信宦官' },
            { target: 'wang_yangming', type: '君臣', desc: '平宁王之乱' }
        ]
    },

    'liu_jin': {
        name: '刘瑾',
        category: 'eunuch',
        era: '正德年间',
        tags: ['权宦', '八虎', '世界首富'],
        basicInfo: '刘瑾（？-1510），陕西兴平人。明武宗时期权宦，"八虎"之首。',
        biography: '本姓淡，自阉入宫。武宗即位后掌司礼监，权倾天下，与马永成、高凤等七人号称"八虎"。贪婪敛财，据说是当时世界首富。后被揭发谋反，凌迟处死。',
        mainDeeds: '把持朝政；迫害忠良；贪婪敛财；被判凌迟；据传为当时世界首富。',
        relations: [
            { target: 'zhu_houzhao', type: '君臣', desc: '受其宠信' },
            { target: 'liu_jian', type: '政敌', desc: '迫害忠臣' }
        ]
    },

    'wang_yangming': {
        name: '王阳明',
        category: 'minister',
        era: '正德/嘉靖年间',
        tags: ['心学', '哲学家', '立德立功立言'],
        basicInfo: '王守仁（1472-1529），字伯安，号阳明，浙江余姚人。明代著名思想家、军事家。',
        biography: '弘治十二年进士，因得罪刘瑾被贬贵州龙场，悟出"心即理"，创立心学。后平定宁王朱宸濠叛乱，功勋卓著。提出"知行合一""致良知"等思想，影响深远。',
        mainDeeds: '创立心学；龙场悟道；平定宁王叛乱；知行合一；立德立功立言三不朽。',
        relations: [
            { target: 'zhu_houzhao', type: '君臣', desc: '平宁王之乱' },
            { target: 'liu_jin', type: '政敌', desc: '被其迫害' }
        ]
    },

    'zhu_houcong': {
        name: '朱厚熜',
        category: 'emperor',
        era: '嘉靖年间',
        tags: ['明世宗', '大礼议', '修道'],
        basicInfo: '朱厚熜（1507-1567），朱见深之孙，年号嘉靖，在位45年。',
        biography: '正德十六年以堂弟身份继位，引发"大礼议"事件，追尊生父为帝。早期励精图治，后期崇信道教，二十余年不上朝。严嵩专权，倭寇横行，北虏南倭。',
        mainDeeds: '大礼议事件；崇信道教；严嵩专权；倭寇之患；庚戌之变；二十余年不上朝。',
        relations: [
            { target: 'zhu_houzhao', type: '堂兄弟', desc: '以堂弟继位' },
            { target: 'yan_song', type: '君臣', desc: '权臣' },
            { target: 'qi_jiguang', type: '君臣', desc: '抗倭名将' },
            { target: 'hai_rui', type: '君臣', desc: '直言进谏' }
        ]
    },

    'yan_song': {
        name: '严嵩',
        category: 'minister',
        era: '嘉靖年间',
        tags: ['权臣', '奸臣', '青词宰相'],
        basicInfo: '严嵩（1480-1567），字惟中，江西分宜人。嘉靖朝权臣，把持朝政二十余年。',
        biography: '弘治十八年进士，善写青词得世宗宠爱。嘉靖二十一年入阁，二十七年为首辅，专权擅政。其子严世蕃更是贪得无厌。嘉靖四十一年倒台，家产被抄，晚景凄凉。',
        mainDeeds: '把持朝政；写青词媚上；迫害忠良；父子贪腐；倒台抄家。',
        relations: [
            { target: 'zhu_houcong', type: '君臣', desc: '权倾朝野' },
            { target: 'hai_rui', type: '政敌', desc: '被其弹劾' },
            { target: 'xu_jie', type: '政敌', desc: '被其扳倒' }
        ]
    },

    'hai_rui': {
        name: '海瑞',
        category: 'minister',
        era: '嘉靖/万历年间',
        tags: ['清官', '刚正不阿', '海青天'],
        basicInfo: '海瑞（1514-1587），字汝贤，号刚峰，广东琼山人。明代著名清官。',
        biography: '嘉靖二十八年举人，历任知县、户部主事等职。嘉靖四十五年上《治安疏》，直指世宗过失，被下狱。世宗死后获释，后任应天巡抚，疏浚吴淞江。万历十五年病逝。',
        mainDeeds: '上《治安疏》直谏；抬棺死谏；廉洁奉公；疏浚吴淞江；被称为"海青天"。',
        relations: [
            { target: 'zhu_houcong', type: '君臣', desc: '抬棺死谏' },
            { target: 'yan_song', type: '政敌', desc: '弹劾权臣' },
            { target: 'zhang_juzheng', type: '同僚', desc: '对其有微词' }
        ]
    },

    // ==================== 万历时期 ====================
    'zhu_yijun': {
        name: '朱翊钧',
        category: 'emperor',
        era: '万历年间',
        tags: ['明神宗', '万历怠政', '三十年不上朝'],
        basicInfo: '朱翊钧（1563-1620），朱厚熜之孙，年号万历，在位48年。',
        biography: '隆庆六年继位，年幼由张居正辅政。张居正改革，国力强盛。后因立太子问题与大臣争执，三十年不上朝。万历三大征耗费国力，努尔哈赤崛起于东北。',
        mainDeeds: '张居正改革；万历三大征；争国本；三十年不上朝；明朝由盛转衰。',
        relations: [
            { target: 'zhu_houcong', type: '祖孙', desc: '孙子' },
            { target: 'zhang_juzheng', type: '君臣', desc: '首辅' },
            { target: 'li_ruzhen', type: '君臣', desc: '抗倭援朝' },
            { target: 'hai_rui', type: '君臣', desc: '清官' }
        ]
    },

    'zhang_juzheng': {
        name: '张居正',
        category: 'minister',
        era: '万历年间',
        tags: ['改革家', '首辅', '一条鞭法'],
        basicInfo: '张居正（1525-1582），字叔大，号太岳，湖广江陵人。万历朝首辅，著名改革家。',
        biography: '嘉靖二十六年进士，隆庆时入阁。万历元年任首辅，推行考成法、一条鞭法等改革，使明朝国力强盛，史称"万历中兴"。死后被抄家，改革成果逐渐废弃。',
        mainDeeds: '推行一条鞭法；考成法整顿吏治；万历中兴；死后被抄家；明朝最有作为的首辅。',
        relations: [
            { target: 'zhu_yijun', type: '君臣', desc: '辅佐幼主' },
            { target: 'qi_jiguang', type: '同僚', desc: '支持其练兵' },
            { target: 'hai_rui', type: '同僚', desc: '对其有微词' }
        ]
    },

    'qi_jiguang': {
        name: '戚继光',
        category: 'general',
        era: '嘉靖/万历年间',
        tags: ['抗倭英雄', '戚家军', '民族英雄'],
        basicInfo: '戚继光（1528-1588），字元敬，山东蓬莱人。明代抗倭名将，民族英雄。',
        biography: '承袭父职任登州卫指挥佥事。嘉靖年间在浙江、福建等地抗击倭寇，组建"戚家军"，发明鸳鸯阵。后调任北方，修筑长城，镇守蓟州。张居正死后受排挤，晚景凄凉。',
        mainDeeds: '组建戚家军；发明鸳鸯阵；平定倭患；修筑长城；著有《纪效新书》。',
        relations: [
            { target: 'zhu_houcong', type: '君臣', desc: '抗倭将领' },
            { target: 'zhang_juzheng', type: '同僚', desc: '受其支持' },
            { target: 'yu_dayou', type: '同僚', desc: '并肩抗倭' }
        ]
    },

    'yu_dayou': {
        name: '俞大猷',
        category: 'general',
        era: '嘉靖年间',
        tags: ['抗倭名将', '武功大师', '俞龙戚虎'],
        basicInfo: '俞大猷（1503-1579），字志辅，福建晋江人。明代抗倭名将。',
        biography: '嘉靖元年武进士，精通剑术，威震江湖。在东南沿海抗击倭寇二十余年，与戚继光并称"俞龙戚虎"。为人正直，屡遭权贵排挤。晚年归乡，贫困而终。',
        mainDeeds: '抗倭二十余年；精通武艺；与戚继光齐名；著有《剑经》。',
        relations: [
            { target: 'zhu_houcong', type: '君臣', desc: '抗倭将领' },
            { target: 'qi_jiguang', type: '同僚', desc: '并肩作战' }
        ]
    },

    'li_ruzhen': {
        name: '李如松',
        category: 'general',
        era: '万历年间',
        tags: ['名将', '抗倭援朝', '平壤大捷'],
        basicInfo: '李如松（1549-1598），字子茂，辽东铁岭人。万历朝名将。',
        biography: '名将李成梁之子，骁勇善战。万历二十年平定宁夏哱拜叛乱。二十一年率军抗倭援朝，取得平壤大捷。后在与蒙古作战中阵亡，追赠少保。',
        mainDeeds: '平定哱拜叛乱；抗倭援朝；平壤大捷；战死沙场。',
        relations: [
            { target: 'zhu_yijun', type: '君臣', desc: '万历三大征' },
            { target: 'li_chengliang', type: '父子', desc: '名将之后' }
        ]
    },

    'li_chengliang': {
        name: '李成梁',
        category: 'general',
        era: '万历年间',
        tags: ['辽东总兵', '名将', '养寇自重'],
        basicInfo: '李成梁（1526-1615），字汝器，铁岭人。镇守辽东三十年，威震东北。',
        biography: '隆庆四年任辽东总兵，前后镇守辽东三十年，战功赫赫。但养寇自重，纵容努尔哈赤壮大。晚年父子把持辽东军权，朝廷忌惮。万历四十三年病逝，后金随即崛起。',
        mainDeeds: '镇守辽东三十年；战功赫赫；养寇自重；纵容努尔哈赤；其死与后金崛起相关。',
        relations: [
            { target: 'zhu_yijun', type: '君臣', desc: '辽东总兵' },
            { target: 'li_ruzhen', type: '父子', desc: '名将之子' },
            { target: 'nuerhachi', type: '敌对', desc: '纵容其壮大' }
        ]
    },

    // ==================== 明末 ====================
    'nuerhachi': {
        name: '努尔哈赤',
        category: 'other',
        era: '万历/天启年间',
        tags: ['后金汗', '清朝奠基者', '十三副遗甲起兵'],
        basicInfo: '努尔哈赤（1559-1626），姓爱新觉罗，建州女真人。后金建立者，清朝追尊为太祖。',
        biography: '万历十一年以十三副遗甲起兵，统一女真各部。万历四十四年建立后金，年号天命。萨尔浒之战大败明军，后攻占辽东。宁远之战被袁崇焕击败，不久病逝。',
        mainDeeds: '统一女真；建立后金；萨尔浒之战；攻占辽东；宁远之战失利。',
        relations: [
            { target: 'li_chengliang', type: '敌对', desc: '受其纵容壮大' },
            { target: 'yuan_chonghuan', type: '敌对', desc: '被其击败' },
            { target: 'zhu_yijun', type: '敌对', desc: '明朝敌人' }
        ]
    },

    'zhu_changluo': {
        name: '朱常洛',
        category: 'emperor',
        era: '泰昌年间',
        tags: ['明光宗', '在位一月', '红丸案'],
        basicInfo: '朱常洛（1582-1620），朱翊钧长子，年号泰昌，在位仅一个月。',
        biography: '万历二十九年立为太子，历经"争国本"风波。万历四十八年继位，即位后立即补发边饷，起用人才。因服用李可灼进献的红丸，即位一月而亡，史称"红丸案"。',
        mainDeeds: '争国本的主角；补发边饷；起用人才；红丸案暴亡。',
        relations: [
            { target: 'zhu_yijun', type: '父子', desc: '长子' },
            { target: 'zhu_youjiao', type: '父子', desc: '长子' },
            { target: 'wei_zhongxian', type: '君臣', desc: '宦官专权' }
        ]
    },

    'zhu_youjiao': {
        name: '朱由校',
        category: 'emperor',
        era: '天启年间',
        tags: ['明熹宗', '木匠皇帝', '魏忠贤专权'],
        basicInfo: '朱由校（1605-1627），朱常洛长子，年号天启，在位7年。',
        biography: '十六岁继位，不善朝政，喜好木工。宠信乳母客氏和宦官魏忠贤，形成"阉党"，迫害东林党人。天启七年落水染病，服"仙药"身亡。',
        mainDeeds: '宠信魏忠贤；阉党专权；迫害东林党；喜好木工；无嗣而终。',
        relations: [
            { target: 'zhu_changluo', type: '父子', desc: '长子' },
            { target: 'wei_zhongxian', type: '君臣', desc: '宠信宦官' },
            { target: 'zhu_youjian', type: '兄弟', desc: '五弟' }
        ]
    },

    'wei_zhongxian': {
        name: '魏忠贤',
        category: 'eunuch',
        era: '天启年间',
        tags: ['权宦', '九千岁', '阉党'],
        basicInfo: '魏忠贤（1568-1627），北直隶肃宁人。天启朝权宦，号称"九千岁"。',
        biography: '本名李进忠，自阉入宫。与客氏勾结，得熹宗宠信。掌司礼监，提督东厂，权倾朝野，人称"九千岁"。迫害东林党，建生祠遍布全国。崇祯即位后被贬，畏罪自缢。',
        mainDeeds: '把持朝政；迫害东林党；建生祠无数；称"九千岁"；崇祯即位后自缢。',
        relations: [
            { target: 'zhu_youjiao', type: '君臣', desc: '受其宠信' },
            { target: 'zhu_youjian', type: '君臣', desc: '被其清算' },
            { target: 'donglin_dang', type: '政敌', desc: '迫害东林党' }
        ]
    },

    'donglin_dang': {
        name: '东林党',
        category: 'other',
        era: '万历至崇祯',
        tags: ['朋党', '东林书院', '清议'],
        basicInfo: '东林党是明末以江南士大夫为主的政治集团，因东林书院而得名。',
        biography: '万历三十二年顾宪成等重建东林书院，讲学议政，形成政治集团。天启年间被魏忠贤迫害，杨涟、左光斗等被杀。崇祯初年平反，但党争持续，加速明朝灭亡。',
        mainDeeds: '讲学议政；清议朝政；天启年被迫害；崇祯初平反；党争误国。',
        relations: [
            { target: 'wei_zhongxian', type: '政敌', desc: '被迫害' },
            { target: 'zhu_youjian', type: '君臣', desc: '被平反' }
        ]
    },

    'yuan_chonghuan': {
        name: '袁崇焕',
        category: 'general',
        era: '崇祯年间',
        tags: ['名将', '宁远大捷', '凌迟'],
        basicInfo: '袁崇焕（1584-1630），字元素，广东东莞人。明末抗清名将。',
        biography: '万历四十七年进士，天启年间守宁远，取得宁远大捷，努尔哈赤受创。崇祯元年任蓟辽督师。后被皇太极施反间计，崇祯中计，以通敌罪凌迟处死。',
        mainDeeds: '宁远大捷；宁锦大捷；蓟辽督师；被反间计陷害；凌迟处死。',
        relations: [
            { target: 'zhu_youjian', type: '君臣', desc: '被其处死' },
            { target: 'nuerhachi', type: '敌对', desc: '击败努尔哈赤' },
            { target: 'huang_taiji', type: '敌对', desc: '被其离间' }
        ]
    },

    'zhu_youjian': {
        name: '朱由检',
        category: 'emperor',
        era: '崇祯年间',
        tags: ['明思宗', '亡国之君', '勤政'],
        basicInfo: '朱由检（1611-1644），朱常洛第五子，年号崇祯，在位17年，明朝末代皇帝。',
        biography: '天启七年继位，铲除魏忠贤，励精图治。但刚愎自用，多疑善变，频繁更换大臣。内有李自成起义，外有后金入侵。崇祯十七年李自成攻破北京，煤山自缢。',
        mainDeeds: '铲除阉党；勤政爱民；多疑善变；冤杀袁崇焕；煤山自缢。',
        relations: [
            { target: 'zhu_youjiao', type: '兄弟', desc: '五弟' },
            { target: 'wei_zhongxian', type: '君臣', desc: '铲除阉党' },
            { target: 'yuan_chonghuan', type: '君臣', desc: '冤杀名将' },
            { target: 'li_zicheng', type: '敌对', desc: '亡于其手' },
            { target: 'donglin_dang', type: '君臣', desc: '平反东林党' }
        ]
    },

    'li_zicheng': {
        name: '李自成',
        category: 'other',
        era: '崇祯年间',
        tags: ['农民起义', '闯王', '大顺'],
        basicInfo: '李自成（1606-1645），原名鸿基，陕西米脂人。明末农民起义领袖。',
        biography: '崇祯年间参加起义，后成为闯王高迎祥部下。高迎祥死后继任闯王，提出"均田免赋"。崇祯十七年建立大顺政权，攻破北京，明朝灭亡。后被清军击败，不知所终。',
        mainDeeds: '领导农民起义；提出"均田免赋"；建立大顺政权；攻破北京；后被清军击败。',
        relations: [
            { target: 'zhu_youjian', type: '敌对', desc: '灭亡明朝' },
            { target: 'wu_sangui', type: '敌对', desc: '被其联合清军击败' }
        ]
    },

    'wu_sangui': {
        name: '吴三桂',
        category: 'general',
        era: '崇祯/清初',
        tags: ['叛将', '引清入关', '平西王'],
        basicInfo: '吴三桂（1612-1678），字长伯，辽东中后所人。明末清初将领。',
        biography: '崇祯时任山海关总兵。李自成攻破北京后，其爱妾陈圆圆被掠，遂引清兵入关。后被封平西王，镇守云南。康熙年间反清，建立吴周政权，病死衡州。',
        mainDeeds: '引清兵入关；追击李自成；镇守云南；三藩之乱；建立吴周。',
        relations: [
            { target: 'li_zicheng', type: '敌对', desc: '引清军击败' },
            { target: 'huang_taiji', type: '合作', desc: '引清入关' }
        ]
    },

    'huang_taiji': {
        name: '皇太极',
        category: 'other',
        era: '天聪/崇德年间',
        tags: ['清太宗', '改国号清', '反间计'],
        basicInfo: '皇太极（1592-1643），努尔哈赤第八子，清朝开国皇帝。',
        biography: '天命十一年继位为后金汗。崇德元年改国号为清，改族名为满洲。五次入关劫掠，施反间计除袁崇焕。崇德八年病逝，其子福临继位，即顺治帝。',
        mainDeeds: '改国号为清；五入中原；反间计除袁崇焕；建立清朝；奠定入关基础。',
        relations: [
            { target: 'nuerhachi', type: '父子', desc: '第八子' },
            { target: 'yuan_chonghuan', type: '敌对', desc: '施反间计' },
            { target: 'wu_sangui', type: '合作', desc: '联合入关' }
        ]
    }
};

// 关系类型样式
const relationStyles = {
    '父子': { color: '#3b82f6', width: 2.5 },
    '母子': { color: '#3b82f6', width: 2.5 },
    '兄弟': { color: '#8b5cf6', width: 2 },
    '夫妻': { color: '#ec4899', width: 2.5 },
    '妃嫔': { color: '#ec4899', width: 1.5, dashes: [6, 4] },
    '君臣': { color: '#64748b', width: 1, dashes: [4, 4] },
    '同僚': { color: '#10b981', width: 1.5 },
    '政敌': { color: '#ef4444', width: 1.5, dashes: [4, 2] },
    '敌对': { color: '#dc2626', width: 2 },
    '主仆': { color: '#f59e0b', width: 1, dashes: [3, 3] },
    '父女': { color: '#3b82f6', width: 2 },
    '祖孙': { color: '#3b82f6', width: 2, dashes: [6, 3] },
    '堂兄弟': { color: '#8b5cf6', width: 1.5 },
    '合作': { color: '#10b981', width: 1.5 }
};
