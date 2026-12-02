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
const hobbies = [
    ['骑行', 'Cycling'], ['摄影', 'Photography'], ['烘焙', 'Baking'],
    ['徒步', 'Hiking'], ['速写', 'Sketching'], ['园艺', 'Gardening'],
    ['桌游', 'Board games'], ['收集唱片', 'Collecting records']
];
const outfits = [
    ['深绿帆布夹克、直筒牛仔裤', 'Dark green canvas jacket and straight-leg jeans'],
    ['米白粗针织衫、深灰长裤', 'Cream chunky-knit sweater and charcoal trousers'],
    ['浅蓝亚麻衬衫、卡其长裤', 'Light blue linen shirt and khaki trousers'],
    ['灰色连帽衫、黑色运动裤', 'Grey hoodie and black joggers'],
    ['藏蓝开衫、浅色牛仔裤', 'Navy cardigan and light-wash jeans'],
    ['黑色外套、橄榄绿工装裤', 'Black coat and olive cargo trousers']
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
const humanDetails = {
    expression: [
        ['嘴角微扬', 'A slight smile'], ['眉梢轻挑', 'One eyebrow slightly raised'],
        ['眼神专注', 'A focused gaze'], ['神情放松', 'A relaxed expression']
    ],
    posture: [
        ['重心落在一条腿上', 'Weight shifted onto one leg'],
        ['身体略微侧转', 'Torso turned slightly to one side'],
        ['肩膀自然放松', 'Shoulders naturally relaxed']
    ],
    gesture: [
        ['拇指轻捻袖口', 'Thumb brushing a cuff'], ['用手指整理衣摆', 'Fingers straightening the hem'],
        ['一只手轻握另一只手腕', 'One hand loosely holding the other wrist'],
        ['指尖轻触自己的下巴', 'Fingertips lightly touching the chin']
    ]
};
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
        outfit: localized(choose(outfits)),
        voice: Object.values(voiceTraits).map(options => localized(choose(options))).join(chineseInterface ? '、' : ', '),
        expression: localized(choose(humanDetails.expression)),
        posture: localized(choose(humanDetails.posture)),
        gesture: localized(choose(humanDetails.gesture)),
        personality: type + ' · ' + localized(description),
        interest: localized(choose(hobbies))
    };
    for (const [key, value] of Object.entries(details)) {
        document.querySelector('[data-person="' + key + '"]').textContent = value;
    }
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
            '说话声音：' + detail('voice') + '。',
            '表情：' + detail('expression') + '。姿态：' + detail('posture') + '。习惯动作：' + detail('gesture') + '。',
            '用柔和侧光表现面部、手部与衣料的质感。背景简洁，画面中不添加文字。'
        ].join('\n');
    }
    return [
        'Create a full-body 2D illustration of a fictional adult.',
        'Name: ' + name + '. Gender: ' + detail('gender') + '. Age: ' + detail('age') +
            '. Height: ' + detail('height') + '. Weight: ' + detail('weight') + '. Appearance: ' +
            detail('appearance') + '. Outfit: ' + detail('outfit') + '.',
        'Personality: ' + detail('personality') + '. Interest: ' + detail('interest') + '.',
        'Speaking voice: ' + detail('voice') + '.',
        'Expression: ' + detail('expression') + '. Posture: ' + detail('posture') + '. Mannerism: ' + detail('gesture') + '.',
        'Use soft side lighting to reveal the texture of the face, hands and clothing. Keep the background simple and text-free.'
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
    refreshAll();
}
