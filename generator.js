'use strict';

const field = id => document.getElementById(id);
const words = {
    descriptors: ['Amber', 'Arctic', 'Azure', 'Bold', 'Bronze', 'Cloudy', 'Coral', 'Crimson', 'Golden', 'Lunar', 'Marble', 'Neon', 'Polar', 'Quiet', 'Scarlet', 'Silver', 'Solar', 'Steady', 'Velvet', 'Vivid'],
    creatures: ['Badger', 'Bison', 'Crane', 'Gecko', 'Heron', 'Ibis', 'Koala', 'Lemur', 'Mantis', 'Marten', 'Moose', 'Orca', 'Osprey', 'Puffin', 'Quail', 'Seal', 'Stoat', 'Toucan', 'Viper', 'Wren'],
    given: ['Ada', 'Aria', 'Avery', 'Devon', 'Ellis', 'Finn', 'Hazel', 'Iris', 'Jade', 'Jamie', 'Jordan', 'Kai', 'Leah', 'Milo', 'Nadia', 'Rowan', 'Sage', 'Sam', 'Theo', 'Zoe'],
    family: ['Archer', 'Blake', 'Brooks', 'Chase', 'Clarke', 'Cole', 'Cross', 'Dale', 'Frost', 'Hayes', 'Lane', 'Marsh', 'Reed', 'Reeve', 'Rivera', 'Shaw', 'Snow', 'Vale', 'Wells', 'West']
};
const groups = {
    uppercase: 'ABCDEFGHIJKLMNOPQRSTUVWXYZ',
    lowercase: 'abcdefghijklmnopqrstuvwxyz',
    numbers: '0123456789',
    symbols: '!@#$%^&*()_+-=[]{}|;:,.<>?'
};

const chineseSurnames = [
    '王', '李', '张', '刘', '陈', '杨', '黄', '赵', '吴', '周', '徐', '孙',
    '马', '朱', '胡', '郭', '何', '林', '梁', '宋', '郑', '谢', '许', '沈',
    '苏', '叶', '陆', '顾', '孟', '白', '方', '程'
];
const chineseGivenNames = {
    male: [
        '景行', '修远', '明哲', '子谦', '文昊', '启航', '彦博', '思齐',
        '承宇', '嘉树', '明朗', '泽川', '晨阳', '俊逸', '书恒', '云舟',
        '怀瑾', '知远', '立言', '亦安', '宁', '朗', '岳', '谦'
    ],
    female: [
        '清宁', '予曦', '若岚', '书瑶', '诗晴', '雨棠', '静宜', '思齐',
        '映荷', '云舒', '舒雅', '欣然', '念慈', '疏桐', '宛如', '星晚',
        '嘉言', '语恬', '知夏', '亦安', '宁', '悦', '婉', '瑶'
    ]
};

const randomWord = new Uint32Array(1);
function randomBelow(size) {
    const ceiling = 2 ** 32 - (2 ** 32 % size);
    do {
        crypto.getRandomValues(randomWord);
    } while (randomWord[0] >= ceiling);
    return randomWord[0] % size;
}

const choose = list => list[randomBelow(list.length)];
const personLocale = document.documentElement.lang;
const chineseInterface = personLocale === 'zh-CN';
const localized = pair => pair[chineseInterface ? 0 : 1];
const occupations = [
    ['书店店员', 'Bookshop clerk'], ['产品设计师', 'Product designer'],
    ['咖啡师', 'Barista'], ['花艺师', 'Florist'], ['剪辑师', 'Video editor'],
    ['档案助理', 'Archives assistant'], ['排版员', 'Typesetter'], ['维修技师', 'Repair technician']
];
const leisureScenes = [
    {
        interest: ['骑行', 'Cycling'],
        scene: ['周末清晨的河堤，停下来检查自行车', 'On a riverside path early Saturday, stops to check the bike'],
        outfit: ['轻薄防风外套、骑行长裤和头盔', 'Light windbreaker, cycling tights and a helmet'],
        posture: ['站在自行车一侧，身体略向前倾', 'Standing beside the bike, leaning slightly forward'],
        gesture: ['一手扶车把，另一手捏了捏刹把', 'One hand steadies the handlebar while the other squeezes the brake lever']
    },
    {
        interest: ['阅读', 'Reading'],
        scene: ['下班后在街角书店翻阅旧书', 'After work, browses a used book in a corner bookshop'],
        outfit: ['米白粗针织衫、深灰长裤', 'Cream chunky-knit sweater and charcoal trousers'],
        posture: ['站在书架旁，肩膀放松', 'Standing beside a shelf with relaxed shoulders'],
        gesture: ['一手托住书脊，拇指夹着一张旧书签', 'Supports the spine with one hand and holds an old bookmark under the thumb']
    },
    {
        interest: ['摄影', 'Photography'],
        scene: ['傍晚在街巷拍摄橱窗里的倒影', 'At dusk, photographs a reflection in a shop window'],
        outfit: ['深绿帆布夹克、直筒牛仔裤', 'Dark green canvas jacket and straight-leg jeans'],
        posture: ['站在人行道上，身体微微侧转', 'Standing on the sidewalk with the torso turned slightly'],
        gesture: ['一手托镜头，另一手调整相机拨盘', 'Supports the lens with one hand and turns a camera dial with the other']
    },
    {
        interest: ['烘焙', 'Baking'],
        scene: ['周日下午在家给刚出炉的面包刷油', 'On Sunday afternoon, brushes oil over freshly baked bread at home'],
        outfit: ['浅蓝亚麻衬衫、卡其长裤和棉布围裙', 'Light blue linen shirt, khaki trousers and a cotton apron'],
        posture: ['站在厨房台面前，手肘微弯', 'Standing at the kitchen counter with elbows slightly bent'],
        gesture: ['捏着刷柄沿面包表面轻轻扫过', 'Holds a pastry brush lightly and sweeps it over the loaf']
    },
    {
        interest: ['园艺', 'Gardening'],
        scene: ['傍晚在阳台检查盆栽和新叶', 'In the evening, checks potted plants and new leaves on the balcony'],
        outfit: ['灰色连帽衫、工装裤和园艺手套', 'Grey hoodie, work trousers and gardening gloves'],
        posture: ['站在盆栽架前，俯身凑近叶片', 'Standing by the plant rack and leaning in to examine a leaf'],
        gesture: ['一手拨开叶片，另一手扶稳花盆', 'Parts the leaves with one hand and steadies the pot with the other']
    },
    {
        interest: ['速写', 'Sketching'],
        scene: ['周末在公园树荫下画路过的行人', 'Sketches passersby from the shade of a park tree'],
        outfit: ['淡黄色亚麻衬衫、宽松牛仔裤', 'Pale yellow linen shirt and relaxed jeans'],
        posture: ['坐在长椅边缘，一只脚略向前伸', 'Sits on the edge of a bench with one foot extended slightly'],
        gesture: ['一手托速写本，另一手用铅笔勾线', 'Supports a sketchbook with one hand and draws with a pencil']
    },
    {
        interest: ['徒步', 'Hiking'],
        scene: ['在山间步道的转弯处停下看路线', 'Pauses at a bend in a hillside trail to check the route'],
        outfit: ['橄榄绿抓绒外套、速干长裤和登山鞋', 'Olive fleece, quick-dry trousers and hiking boots'],
        posture: ['双脚站稳在碎石路上，低头看地图', 'Stands firmly on the gravel and looks down at the map'],
        gesture: ['双手展开户外地图，用拇指压住折痕', 'Unfolds a trail map with both hands and flattens a crease with a thumb']
    }
];
const workScenes = [
    {
        scene: ['上班后在工作台前核对当天的任务', 'Checks the day’s tasks at a workbench after arriving'],
        outfit: ['深蓝棉质衬衫、灰色直筒长裤', 'Navy cotton shirt and straight-leg grey trousers'],
        posture: ['站在台前，身体略微前倾', 'Standing at the bench and leaning forward slightly'],
        gesture: ['一手按住清单，另一手用笔圈出第一项', 'Holds a checklist flat and circles the first item with a pen']
    },
    {
        scene: ['午后在休息区准备一杯咖啡', 'Makes an afternoon coffee in the staff break room'],
        outfit: ['米白针织开衫、藏蓝长裤', 'Cream knit cardigan and navy trousers'],
        posture: ['站在水吧旁，肩膀自然放松', 'Standing at the counter with relaxed shoulders'],
        gesture: ['拿着杯柄，将杯子推到咖啡机出水口下', 'Holds the mug by its handle and slides it under the coffee spout']
    },
    {
        scene: ['下班前整理工作台和随身笔记', 'Tidies the workstation and personal notes before leaving'],
        outfit: ['浅灰牛津纺衬衫、黑色长裤', 'Light grey Oxford shirt and black trousers'],
        posture: ['站在工作台一侧，身体微微侧转', 'Standing at one side of the workstation with the torso turned slightly'],
        gesture: ['把笔夹进记事本，随后用手掌合上本子', 'Clips a pen into a notebook and closes it with a palm']
    }
];
const commuteScenes = [
    {
        scene: ['工作日早晨在地铁站台等车', 'Waits on a subway platform on a weekday morning'],
        outfit: ['驼色短风衣、深色长裤和帆布托特包', 'Short camel trench coat, dark trousers and a canvas tote'],
        posture: ['站在安全线后，身体朝向来车方向', 'Standing behind the safety line and facing the approaching train'],
        gesture: ['一手扶住肩上的包带，抬眼看站台指示灯', 'Steadies a shoulder strap with one hand and looks up at the platform lights']
    },
    {
        scene: ['小雨中沿街步行去车站', 'Walks toward the station in light rain'],
        outfit: ['灰蓝防水外套、直筒长裤和防水短靴', 'Slate blue rain jacket, straight-leg trousers and waterproof boots'],
        posture: ['迈步绕开水洼，身体略向前倾', 'Steps around a puddle with a slight forward lean'],
        gesture: ['一手撑伞，另一手把背包带往肩上提', 'Holds an umbrella and pulls a backpack strap higher on the shoulder']
    },
    {
        scene: ['下班后在公交站等回家的车', 'Waits for the bus home after work'],
        outfit: ['烟灰色羊毛外套、卡其长裤和围巾', 'Charcoal wool coat, khaki trousers and a scarf'],
        posture: ['站在候车亭里，重心落在一条腿上', 'Standing in a bus shelter with weight shifted onto one leg'],
        gesture: ['抬手把围巾拢紧，朝车来的方向看', 'Pulls the scarf closer with one hand and looks down the road']
    }
];
const scenePools = { work: workScenes, commute: commuteScenes, leisure: leisureScenes };
const residenceCities = [
    ['北京', 'Beijing'], ['上海', 'Shanghai'], ['广州', 'Guangzhou'],
    ['深圳', 'Shenzhen'], ['杭州', 'Hangzhou'], ['成都', 'Chengdu'],
    ['南京', 'Nanjing'], ['武汉', 'Wuhan'], ['西安', "Xi'an"],
    ['厦门', 'Xiamen'], ['青岛', 'Qingdao'], ['昆明', 'Kunming']
];
const appearances = [
    ['🧑‍🦱', '卷发', 'Curly hair'], ['🧑‍🦰', '红发', 'Red hair'],
    ['🧑‍🦳', '银白发', 'Silver hair'], ['🧑‍🦲', '光头', 'Shaved head']
];
const voiceTraits = {
    tone: [['清亮', 'Clear'], ['温润', 'Warm'], ['略带沙哑', 'Slightly husky'], ['柔和', 'Soft']],
    pitch: [['音高偏低', 'Lower pitch'], ['音高中等', 'Mid-range pitch'], ['音高偏高', 'Higher pitch']],
    pace: [['语速偏慢', 'Unhurried pace'], ['语速适中', 'Moderate pace'], ['语速偏快', 'Brisk pace']],
    phrasing: [['句间稍作停顿', 'Brief pauses between sentences'], ['咬字清楚', 'Crisp articulation'], ['语调起伏明显', 'Expressive intonation']]
};
const expressions = [
    ['嘴角微扬', 'A slight smile'], ['眉梢轻挑', 'One eyebrow slightly raised'],
    ['眼神专注', 'A focused gaze'], ['神情放松', 'A relaxed expression']
];
const personalities = [
    ['INTJ', '喜欢先想清楚再行动', 'Likes to plan before acting'],
    ['INTP', '爱琢磨事物的原理', 'Enjoys figuring out how things work'],
    ['ENTJ', '习惯先定目标再分工', 'Sets a goal, then divides the work'],
    ['ENTP', '喜欢试一试不同的做法', 'Likes trying different approaches'],
    ['INFJ', '善于倾听，也重视独处', 'Listens closely and values quiet time'],
    ['INFP', '容易被故事和创意打动', 'Drawn to stories and creative ideas'],
    ['ENFJ', '乐于鼓励身边的人', 'Enjoys encouraging people around them'],
    ['ENFP', '对新鲜事物充满好奇', 'Curious about new experiences'],
    ['ISTJ', '习惯按清单办事', 'Likes working through a checklist'],
    ['ISFJ', '会记住别人提过的小事', 'Remembers little things people mention'],
    ['ESTJ', '喜欢把事情安排得井井有条', 'Enjoys keeping things organized'],
    ['ESFJ', '爱张罗聚会，照顾大家感受', 'Likes hosting and helping people feel welcome'],
    ['ISTP', '遇到问题常先动手试试', 'Often tries a hands-on fix first'],
    ['ISFP', '留意生活里的色彩和细节', 'Notices colors and everyday details'],
    ['ESTP', '遇到变化时擅长临场应对', 'Adapts quickly when plans change'],
    ['ESFP', '喜欢热闹，也乐于分享趣事', 'Enjoys lively company and sharing stories']
];

function setPersonDetails(details) {
    for (const [key, value] of Object.entries(details)) {
        document.querySelector('[data-person="' + key + '"]').textContent = value;
    }
}

function refreshScene() {
    const category = field('scene-category').value;
    const pool = category === 'random' ? Object.values(scenePools).flat() : scenePools[category];
    const currentScene = document.querySelector('[data-person="scene"]').textContent;
    const scene = choose(pool.filter(candidate => localized(candidate.scene) !== currentScene));
    const details = {
        ...scene,
        interest: scene.interest || choose(leisureScenes).interest
    };
    setPersonDetails(Object.fromEntries(Object.entries(details).map(([key, pair]) => [key, localized(pair)])));
}

function refreshPersonDetails() {
    const today = new Date();
    const age = 18 + randomBelow(48);
    const dayOfYear = new Date(Date.UTC(2001, 0, 1 + randomBelow(365)));
    const month = dayOfYear.getUTCMonth();
    const day = dayOfYear.getUTCDate();
    const birthdayPending = month > today.getMonth() || (month === today.getMonth() && day > today.getDate());
    const birthYear = today.getFullYear() - age - Number(birthdayPending);
    const birthday = new Date(Date.UTC(birthYear, month, day));
    const height = 150 + randomBelow(46);
    const weight = Math.round((height / 100) ** 2 * (19 + randomBelow(81) / 10));
    const [avatar, ...appearance] = choose(appearances);
    const [type, ...description] = choose(personalities);

    field('persona-avatar').textContent = avatar;
    const details = {
        age: chineseInterface ? age + ' 岁' : String(age),
        birthday: new Intl.DateTimeFormat(personLocale, {
            year: 'numeric', month: 'long', day: 'numeric', timeZone: 'UTC'
        }).format(birthday),
        height: height + ' cm',
        weight: weight + ' kg',
        appearance: localized(appearance),
        voice: Object.values(voiceTraits).map(options => localized(choose(options))).join(chineseInterface ? '、' : ', '),
        expression: localized(choose(expressions)),
        personality: type + ' · ' + localized(description),
        city: localized(choose(residenceCities)),
        occupation: localized(choose(occupations))
    };
    setPersonDetails(details);
    refreshScene();
}
const usernameFormats = {
    adjective_noun: () => [choose(words.descriptors), choose(words.creatures)],
    noun_number: () => [choose(words.creatures), String(10 + randomBelow(90))],
    firstname_lastname: () => [choose(words.given), choose(words.family)],
    random_mix: () => [...usernameFormats.adjective_noun(), String(randomBelow(10))],
    adjective_noun_three_digits: () => [...usernameFormats.adjective_noun(), String(100 + randomBelow(900))]
};

function refreshProfile() {
    const format = usernameFormats[field('usernameStyle').value];
    const output = field('username');
    let parts;
    let name;
    do {
        parts = format();
        name = parts.join('');
    } while (name === output.textContent);
    output.textContent = name;
    field('displayName').textContent = parts.join(' ');
    field('testEmail').textContent = name.toLowerCase() + '@example.com';
    document.querySelector('[data-person="username"]').textContent = name;
    document.querySelector('[data-person="email"]').textContent = field('testEmail').textContent;
}

const lengthControl = field('passwordLength');
function refreshPassword() {
    const enabled = Object.keys(groups).filter(id => field(id).checked).map(id => groups[id]);
    if (enabled.length === 0) enabled.push(groups.lowercase);

    const pool = enabled.join('');
    const length = Number(lengthControl.value);
    // Reject candidates missing an enabled group so valid passwords are sampled uniformly.
    let password;
    do {
        password = Array.from({ length }, () => choose(pool)).join('');
    } while (enabled.some(group => !Array.from(password).some(character => group.includes(character))));
    field('password').textContent = password;
}

function refreshUuid() {
    if (typeof crypto.randomUUID === 'function') {
        field('testUuid').textContent = crypto.randomUUID();
        return;
    }
    const bytes = crypto.getRandomValues(new Uint8Array(16));
    bytes[6] = (bytes[6] & 15) | 64;
    bytes[8] = (bytes[8] & 63) | 128;
    const hex = [...bytes].map(byte => byte.toString(16).padStart(2, '0')).join('');
    field('testUuid').textContent = hex.replace(/^(........)(....)(....)(....)(............)$/, '$1-$2-$3-$4-$5');
}

function refreshPin() {
    field('testPin').textContent = String(randomBelow(1_000_000)).padStart(6, '0');
}

function refreshChineseName() {
    const genderControl = field('chineseNameGender');
    const gender = genderControl.value === 'random'
        ? choose(['male', 'female'])
        : genderControl.value;
    const name = choose(chineseSurnames) + choose(chineseGivenNames[gender]);
    field('chineseName').textContent = name;
    field('chineseNameGenderResult').textContent =
        genderControl.querySelector('option[value="' + gender + '"]').textContent;
    field('persona-name').textContent = name;
    document.querySelector('[data-person="gender"]').textContent = field('chineseNameGenderResult').textContent;
}

function refreshAll() {
    refreshProfile();
    refreshPassword();
    refreshUuid();
    refreshPin();
    refreshChineseName();
    refreshPersonDetails();
}

function personPrompt() {
    const name = field('persona-name').textContent;
    const detail = key => document.querySelector('[data-person="' + key + '"]').textContent;
    if (chineseInterface) {
        return [
            '创作一名虚构成年人的全身平面人物插画。',
            '角色名为' + name + '，' + detail('gender') + '，' + detail('age') + '，身高 ' +
                detail('height') + '，体重 ' + detail('weight') + '。外观为' + detail('appearance') +
                '，穿着' + detail('outfit') + '。',
            '性格设定：' + detail('personality') + '。兴趣：' + detail('interest') + '。',
            '角色背景：现居' + detail('city') + '，职业为' + detail('occupation') + '。',
            '当下场景：' + detail('scene') + '。',
            '说话声音：' + detail('voice') + '。',
            '表情：' + detail('expression') + '。姿态：' + detail('posture') + '。当下动作：' + detail('gesture') + '。',
            '用符合场景的光线表现面部、手部与衣料质感，保留活动所需的道具。画面中不添加文字。'
        ].join('\n');
    }
    return [
        'Create a full-body 2D illustration of a fictional adult.',
        'Name: ' + name + '. Gender: ' + detail('gender') + '. Age: ' + detail('age') +
            '. Height: ' + detail('height') + '. Weight: ' + detail('weight') + '. Appearance: ' +
            detail('appearance') + '. Outfit: ' + detail('outfit') + '.',
        'Personality: ' + detail('personality') + '. Interest: ' + detail('interest') + '.',
        'Character background: Lives in ' + detail('city') + '. Occupation: ' + detail('occupation') + '.',
        'Current scene: ' + detail('scene') + '.',
        'Speaking voice: ' + detail('voice') + '.',
        'Expression: ' + detail('expression') + '. Posture: ' + detail('posture') + '. Current action: ' + detail('gesture') + '.',
        'Use lighting that fits the scene to reveal the texture of the face, hands and clothing. Include the props needed for the activity and keep the image text-free.'
    ].join('\n');
}

const notice = field('notification');
let hideNotice;
async function copyText(value) {
    try {
        await navigator.clipboard.writeText(value);
        notice.textContent = notice.dataset.success;
    } catch {
        notice.textContent = notice.dataset.failure;
    }
    clearTimeout(hideNotice);
    notice.classList.add('show');
    hideNotice = setTimeout(() => notice.classList.remove('show'), 2000);
}

function configureLanguage() {
    const link = document.querySelector('.language-switch a');
    if (location.protocol === 'file:') link.pathname += 'index.html';
    link.search = location.search;

    const current = document.documentElement.lang;
    const manual = location.hash === '#language';
    let saved;
    try {
        if (manual) localStorage.setItem('account-details-language', current);
        saved = localStorage.getItem('account-details-language');
    } catch {
        // Local files and privacy settings may block storage.
    }

    const supported = (navigator.languages || [navigator.language])
        .map(language => language?.split('-')[0].toLowerCase())
        .find(language => language === 'en' || language === 'zh');
    if (!manual && current === 'zh-CN' && (saved ? saved === 'en' : supported === 'en')) {
        location.replace(link.href);
        return false;
    }
    link.hash = 'language';
    return true;
}

if (configureLanguage()) {
    const query = location.search.slice(1);
    const input = new URLSearchParams(query).get('length') ?? query;
    const requested = Number(input);
    if (/^\d+$/.test(input) && requested >= Number(lengthControl.min) && requested <= Number(lengthControl.max)) {
        lengthControl.value = String(requested);
    }
    const showLength = () => { field('passwordLengthValue').textContent = lengthControl.value; };
    showLength();
    lengthControl.addEventListener('input', showLength);

    const generators = {
        profile: refreshProfile,
        password: refreshPassword,
        uuid: refreshUuid,
        pin: refreshPin,
        chineseName: refreshChineseName
    };
    document.querySelectorAll('[data-generate]').forEach(button => {
        button.addEventListener('click', generators[button.dataset.generate]);
    });
    document.querySelectorAll('[data-copy]').forEach(button => {
        button.addEventListener('click', () => copyText(field(button.dataset.copy).textContent));
    });
    field('copy-persona').addEventListener('click', () => {
        const details = Array.from(document.querySelectorAll('.persona-details div'), row =>
            row.querySelector('dt').textContent + ' · ' + row.querySelector('dd').textContent);
        copyText([field('persona-name').textContent, ...details].join('\n'));
    });
    field('copy-persona-prompt').addEventListener('click', () => copyText(personPrompt()));
    field('generate-all').addEventListener('click', refreshAll);
    field('generate-scene').addEventListener('click', refreshScene);
    refreshAll();
}
