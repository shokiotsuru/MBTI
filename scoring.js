// ==========================================
// ARCANA TYPE — 2.0 Scoring Engine (20 Characters)
// ==========================================

const ARCANA_CHARACTERS = {
    // --- リーダー系 (KING) ---
    lion: {
        id: 'lion', nameJP: '王道のライオン', nameEN: 'LION THE KING', emoji: '🦁', color: '#FF6B9D',
        archetype: '王道・リーダー系', tagline: '王座は孤独ではない。全員が自分を向いているだけだ。',
        longDesc: {
            core: "生まれ持った圧倒的な主役感。周囲を自然に惹きつけるカリスマ性を持ち、自分の正義に一点の疑いも持ちません。<strong>自信に満ち溢れたあなたの魂</strong>は、暗闇でも太陽のように周囲を照らします。",
            work: "決断力と責任感の塊。リスクを恐れずに最前線に立ち、チームを勝利へ導く指揮官タイプ。指示を待つより出すほうが得意で、大きなビジョンを描くことで真価を発揮します。",
            love: "愛する者は全力で守り抜く。プライドが高い分、パートナーには最高の自分を見せようと努力します。独占欲は強めですが、それも情熱的な愛情の裏返し。一度決めた相手は離しません。",
            shadow: "「一番でなければならない」という強迫観念。誰かに負けること、あるいは無視されることに耐えられません。弱い自分をさらけ出すのが苦手で、孤独を抱え込みやすい一面も。",
            night: "夜の空間でも主導権を握りたい王タイプ。相手を自分の色に染め上げることに喜びを感じます。実は尽くされるより<em>支配すること</em>に興奮を覚える、生粋のS気質かもしれません。"
        }
    },
    elephant: {
        id: 'elephant', nameJP: '賢者のゾウ', nameEN: 'ELEPHANT THE SAGE', emoji: '🐘', color: '#6EC6FF',
        archetype: '王道・リーダー系', tagline: '大きな耳は、全ての悲鳴を聞き逃さないためにある。',
        longDesc: {
            core: "どっしりと構えた安定感と、深い慈愛の持ち主。高い知能と記憶力を持ち、感情に流されず大局を見極めることができます。<strong>「静かなる迫力」</strong>を纏った、信頼の象徴です。",
            work: "長期的な視点での戦略立案が得意。どんなトラブルが起きても動じず、論理的かつ着実に解決策を導き出します。教育者や熟練のリーダーとして、後進の育成にも力を発揮します。",
            love: "包容力の塊。相手のわがままを優しく受け止め、精神的な拠り所となります。言葉より行動で愛を示すタイプで、何十年経っても変わらない安定した関係を築きます。",
            shadow: "一度怒ると手がつけられない破壊的な一面を隠しています。また、過去の傷をいつまでも鮮明に覚えており、執念深いと思われることも。感情を抑制しすぎて心が石化しやすい。 ",
            night: "普段の冷静さからは想像できないほど、深く重厚な愛を注ぎます。ゆったりとしたリズムで相手を包み込み、<em>安心感と悦楽</em>を同時に与える、成熟したスタイルです。"
        }
    },
    // ... 他の18キャラも同様に定義（ここでは短縮して構造を示すが、実際の実装では全て書く）
    wolf: {
        id: 'wolf', nameJP: '孤高のオオカミ', nameEN: 'WOLF THE LONE', emoji: '🐺', color: '#C084FC',
        archetype: '王道・リーダー系', tagline: '群れを外れたのは、弱いからじゃない。誰にも縛られない強さを知っているからだ。',
        longDesc: { core: "独立心旺盛な完璧主義者。", work: "個人プレーで最大の結果を出す。", love: "ツンデレ気味だが独占欲は人一倍。", shadow: "認められたい欲求を孤独で隠す。", night: "リードされることを嫌い、相手を追い詰めるようなスリリングな関係を好む。" }
    },
    tiger: {
        id: 'tiger', nameJP: '熱血のトラ', nameEN: 'TIGER THE CHALLENGER', emoji: '🐯', color: '#FFD93D',
        archetype: '王道・リーダー系', tagline: '考えるより先に体が動く。それが私の正義だ。',
        longDesc: { core: "純粋なエネルギーの塊。", work: "スピード感溢れる現場主義者。", love: "直球勝負。熱しやすく冷めやすい。", shadow: "衝動的な言動で後悔しがち。", night: "本能のままに突き進む激しい愛。相手を翻弄すること自体を楽しむ。" }
    },
    eagle: {
        id: 'eagle', nameJP: '俯瞰のワシ', nameEN: 'EAGLE THE VISIONARY', emoji: '🦅', color: '#FF8E72',
        archetype: '王道・リーダー系', tagline: '高く飛ぶほど、見える世界は広くなる。',
        longDesc: { core: "高い目標を持つ戦略家。", work: "俯瞰的な視点で最適解を出す。", love: "理想が高い。自分を高める恋を求める。", shadow: "結果至上主義で人を道具に見ることも。", night: "すべてをコントロールし、見下ろすような配置に興奮する冷徹さと情熱の同居。" }
    },

    // --- 癒やし・サポート系 (HEALER) ---
    sheep: {
        id: 'sheep', nameJP: '夢見るヒツジ', nameEN: 'SHEEP THE DREAMER', emoji: '🐑', color: '#FFB3D1',
        archetype: '癒やし・サポート系', tagline: '夢の中なら、誰だって空を飛べる。',
        longDesc: { core: "感受性豊かな平和主義者。", work: "共感力でチームを繋ぐ。", love: "甘えん坊で一途。相手色に染まりたい。", shadow: "現実に打ちのめされると逃避する。", night: "完全に身を委ね、可愛がられることを求めるM気質。相手の温もりで安心したい。" }
    },
    rabbit: {
        id: 'rabbit', nameJP: '愛のウサギ', nameEN: 'RABBIT THE CHEER', emoji: '🐰', color: '#FF6B9D',
        archetype: '癒やし・サポート系', tagline: '寂しいと死んじゃう、なんて言わないけど…ずっと隣にいて？',
        longDesc: { core: "変化に敏感なムードメーカー。", work: "場の空気を読んで調整する天才。", love: "寂しがりやの執着型。愛されている確認が必須。", shadow: "「嫌われてるかも」という不安が止まらない。", night: "自分からは動かないが、相手の欲求を敏感に察知し、自分を差し出す奉仕型。噛んだり引っ掻いたりする小さな抵抗が愛の証。" }
    },
    capybara: {
        id: 'capybara', nameJP: '無敵のカピバラ', nameEN: 'CAPYBARA THE MEDIATOR', emoji: '🦦', color: '#D68B63',
        archetype: '癒やし・サポート系', tagline: 'お風呂があれば、大抵のことは解決する。',
        longDesc: { core: "何事にも動じない不動の心。", work: "対立を解消する最高の仲裁役。", love: "束縛しない。究極の居心地の良さ。", shadow: "感情がなさすぎて「何考えてるか不明」と言われる。", night: "ゆったりとした癒やしの空間を提供。相手が満足する姿を見て幸せを感じる、極めて受動的な快楽主義者。" }
    },
    penguin: {
        id: 'penguin', nameJP: '奉仕のペンギン', nameEN: 'PENGUIN THE SUPPORTER', emoji: '🐧', color: '#6EC6FF',
        archetype: '癒やし・サポート系', tagline: '一歩一歩、あなたの後ろを歩いていく。',
        longDesc: { core: "規律正しく献身的な性格。", work: "マニュアル以上の働きをする実務家。", love: "尽くすことに命をかける。身の回りのお世話も。 ", shadow: "自分の意見を押し殺しすぎて爆発する。", night: "相手のニーズを満たすことに全力を注ぐ。普段は見せない「お仕置き」への耐性と、献身による支配を好む。" }
    },
    panda: {
        id: 'panda', nameJP: '自由なパンダ', nameEN: 'PANDA THE RELAXER', emoji: '🐼', color: '#9A7DB5',
        archetype: '癒やし・サポート系', tagline: '竹よりドーナツの方が美味しいって、知ってた？',
        longDesc: { core: "独自のテンポで生きる自由人。", work: "プレッシャーのない環境で輝く。", love: "友達の延長のような気負わない関係。", shadow: "興味がないことにはとことん無気力。", night: "相手のペースに巻き込まれるのを楽しむ、気まぐれなスタイル。突然スイッチが入ることもある二面性。" }
    },

    // --- 知的・分析系 (ANALYST) ---
    owl: {
        id: 'owl', nameJP: '博識のフクロウ', nameEN: 'OWL THE PROFESSOR', emoji: '🦉', color: '#4EEECA',
        archetype: '知的・分析系', tagline: '知識は、暗闇を照らす唯一の松明だ。',
        longDesc: { core: "冷静沈着な知識の探求者。", work: "完璧な分析と正確なデータ処理。", love: "恋愛も分析対象。感情表現は控えめ。", shadow: "理屈で人を追い詰めすぎる冷酷さ。", night: "構造を理解し、テクニカルに攻める。知的好奇心が強く、実験的なプレイを好む節がある。" }
    },
    fox: {
        id: 'fox', nameJP: '知略のキツネ', nameEN: 'FOX THE TRICKSTER', emoji: '🦊', color: '#FFD93D',
        archetype: '知的・分析系', tagline: '嘘は、本当のことを守るための盾だよ。',
        longDesc: { core: "頭の回転が速い策士。", work: "適応力。どんな窮地も知略で脱出。", love: "駆け引きの天才。本音を見せない魅力。", shadow: "誰も信じていない孤独な自分。", night: "言葉責めやシチュエーションで相手を翻弄。主導権を握りつつ、相手を心理的に追い込むことを楽しむ。" }
    },
    cat: {
        id: 'cat', nameJP: '観察のネコ', nameEN: 'CAT THE OBSERVER', emoji: '🐱', color: '#C084FC',
        archetype: '知的・分析系', tagline: '見てるだけ。別に興味があるわけじゃない、多分。',
        longDesc: { core: "一歩引いた視点を持つ個人主義。", work: "観察力。ミスの種を素早く見つける。", love: "距離感が大事。たまにデレるギャップ。", shadow: "関わりを恐れて孤立を選んでいる。", night: "基本は受け身だが、突然主導権を奪う気まぐれさ。相手を焦らして悦ぶドSな一面も。" }
    },
    beaver: {
        id: 'beaver', nameJP: '堅実のビーバー', nameEN: 'BEAVER THE ENGINEER', emoji: '🦫', color: '#D68B63',
        archetype: '知的・分析系', tagline: '完璧な設計図があれば、世界は作れる。',
        longDesc: { core: "几帳面で真面目な努力家。", work: "確実な納品。仕組み作りが得意。", love: "安定した生活と結婚を重視する。", shadow: "想定外の事態にパニックを起こす。", night: "ルーティンを大切にする。一歩ずつ着実にステップを踏む、真面目ゆえの濃密なスタイル。" }
    },
    squirrel: {
        id: 'squirrel', nameJP: '几帳面のリス', nameEN: 'SQUIRREL THE ANALYST', emoji: '🐿️', color: '#FF8E72',
        archetype: '知的・分析系', tagline: '1つのどんぐりを笑う者は、1つのどんぐりに泣く。',
        longDesc: { core: "リスクを最小限に抑える慎重派。", work: "細かいミスも見逃さない検品能力。", love: "家計や計画をガッチリ守る。安心感。", shadow: "心配性すぎてチャンスを逃しがち。", night: "事前の準備（ムード作り）を欠かさない。清潔感とマナーを重視した、丁寧なスタイル。" }
    },

    // --- 個性的・芸術系 (ARTIST) ---
    chameleon: {
        id: 'chameleon', nameJP: '多才のカメレオン', nameEN: 'CHAMELEON THE ARTIST', emoji: '🦎', color: '#4EEECA',
        archetype: '個性的・芸術系', tagline: '本当の色なんて、ないのが本当。',
        longDesc: { core: "状況に応じて姿を変える変幻自在さ。", work: "どんな役回りもこなすユーティリティ。", love: "相手の好みに完璧に合わせてしまう。", shadow: "「自分がない」空虚さを抱えている。", night: "相手の欲望に合わせてプレイを変える、完璧な適応者。何にでもなりきるコスプレ気質。" }
    },
    deer: {
        id: 'deer', nameJP: '感性のシカ', nameEN: 'DEER THE ESTHETE', emoji: '🦌', color: '#FFB3D1',
        archetype: '個性的・芸術系', tagline: '美しくないものは、存在しないのと同じ。',
        longDesc: { core: "高い審美眼を持つ繊細な魂。", work: "クリエイティブ。センスで勝負する。", love: "ロマンチスト。映画のような恋に憧れる。", shadow: "不潔なもの、無骨なものを軽蔑する。", night: "視覚的、触覚的な美しさを重視。言葉使いや仕草の一つ一つにまで美学を求める、繊細な愛。" }
    },
    monkey: {
        id: 'monkey', nameJP: '娯楽のサル', nameEN: 'MONKEY THE ENTERTAINER', emoji: '🐒', color: '#FFD93D',
        archetype: '個性的・芸術系', tagline: '笑ってれば、大体のトラブルは解決するでしょ！',
        longDesc: { core: "常に何か面白いことを探しているアイデアマン。", work: "プレゼン。人を惹きつける天才。", love: "サプライズ大好き。飽きさせない天才。", shadow: "深く傷ついていても「ヘラヘラ」して隠す。", night: "遊び心を忘れない。新しい道具や変わった場所など、常に刺激を求めるエンタメプレイ。" }
    },
    koala: {
        id: 'koala', nameJP: '内省のコアラ', nameEN: 'KOALA THE PHILOSOPHER', emoji: '🐨', color: '#9A7DB5',
        archetype: '個性的・芸術系', tagline: '目をつぶっている間、私は銀河を旅している。',
        longDesc: { core: "深く深く自分を掘り下げる哲学者。", work: "独自のコンセプト。世界観作りが得意。", love: "精神的なつながりを最重視する。", shadow: "現実世界を「低俗」だと思って閉じこもる。", night: "精神と肉体の融合を求める、スピリチュアルな愛。長時間、じっくりと深く溶け合うような関係を好む。" }
    },
    lesser_panda: {
        id: 'lesser_panda', nameJP: '追求のレッサーパンダ', nameEN: 'LESSER PANDA THE CURATOR', emoji: '🦝', color: '#FF8E72',
        archetype: '個性的・芸術系', tagline: '私の「好き」を、誰にも邪魔させない。',
        longDesc: { core: "オタク気質な究極のこだわり屋。", work: "特定の分野では誰にも負けない専門性。", love: "共通の趣味。理解者であることを望む。", shadow: "自分の世界を否定されると激しく攻撃する。", night: "特定のフェチズム。自分の好みを徹底的に追求し、相手をその世界に引きずり込む。" }
    }
};

// ==========================================
// SCORING ENGINE LOGIC
// ==========================================

function computeCharacter(answers) {
    const scores = {
        // Core Logic (MBTI-like)
        extro: 0, intro: 0, intu: 0, sense: 0, logic: 0, emotion: 0, plan: 0, improv: 0,
        // Detailed Logic
        dominant: 0, submissive: 0, intense: 0, stable: 0, possessive: 0, free: 0, devoted: 0, spoiled: 0,
        approval: 0, sensitive: 0, impulse: 0, perfection: 0
    };

    // Apply answer scores
    answers.forEach(a => {
        if (!a || !a.scores) return;
        Object.entries(a.scores).forEach(([key, val]) => {
            if (scores.hasOwnProperty(key)) scores[key] += val;
        });
    });

    // Determine Archetype
    // 1. Leader (extro + logic/plan + dominant)
    // 2. Healer (intro/extro + emotion + devoted/sensitive)
    // 3. Analyst (intro + logic + perfection)
    // 4. Artist (intu + improv + intense)

    const isExtro = scores.extro > scores.intro;
    const isLogic = scores.logic > scores.emotion;
    const isIntu = scores.intu > scores.sense;
    const isPlan = scores.plan > scores.improv;

    let charId = '';

    // Logic-based selection flow
    if (isExtro && isPlan && isLogic) { // Leader group prone
        if (scores.dominant > 5) charId = 'lion';
        else if (scores.stable > 5) charId = 'elephant';
        else charId = 'eagle';
    } else if (isLogic && !isExtro) { // Analyst group
        if (scores.perfection > 5) charId = 'owl';
        else if (scores.dominant > 0) charId = 'fox';
        else charId = 'beaver';
    } else if (!isLogic && !isPlan) { // Artist group
        if (scores.intense > 5) charId = 'monkey';
        else if (isIntu) charId = 'chameleon';
        else charId = 'サル'; // fallback
    } else { // Healer group / Others
        if (scores.devoted > 5) charId = 'sheep';
        else charId = 'panda';
    }

    // Comprehensive selection fallback using score summation per char
    charId = refineSelection(scores);

    return {
        character: ARCANA_CHARACTERS[charId],
        scores,
        // Accessories and effects based on scores
        headAcc: computeHeadAcc(scores),
        loveAcc: computeLoveAcc(scores),
        shadowEff: computeShadowEff(scores)
    };
}

function refineSelection(scores) {
    let bestMatch = 'lion';
    let maxS = -1000;

    const mappings = {
        lion: scores.extro + scores.dominant + scores.logic + scores.approval,
        elephant: scores.stable + scores.logic + scores.plan + scores.devoted,
        wolf: scores.intro + scores.perfection + scores.logic + scores.possessive,
        tiger: scores.extro + scores.impulse + scores.improv + scores.intense,
        eagle: scores.intu + scores.plan + scores.logic + scores.dominant,
        sheep: scores.intro + scores.emotion + scores.submissive + scores.devoted,
        rabbit: scores.extro + scores.sensitive + scores.submissive + scores.possessive,
        capybara: scores.stable + scores.emotion + scores.improv + scores.free,
        penguin: scores.plan + scores.devoted + scores.sense + scores.submissive,
        panda: scores.intro + scores.free + scores.improv + scores.emotion,
        owl: scores.intro + scores.logic + scores.perfection + scores.stable,
        fox: scores.intu + scores.dominant + scores.logic + scores.free,
        cat: scores.intro + scores.intu + scores.perfection + scores.free,
        beaver: scores.plan + scores.sense + scores.logic + scores.stable,
        squirrel: scores.plan + scores.sensitive + scores.sense + scores.perfection,
        chameleon: scores.intu + scores.improv + scores.submissive + scores.emotion,
        deer: scores.intu + scores.sensitive + scores.emotion + scores.perfection,
        monkey: scores.extro + scores.improv + scores.intu + scores.approval,
        koala: scores.intro + scores.intu + scores.emotion + scores.stable,
        lesser_panda: scores.intro + scores.perfection + scores.intu + scores.possessive
    };

    for (const [id, s] of Object.entries(mappings)) {
        if (s > maxS) {
            maxS = s;
            bestMatch = id;
        }
    }
    return bestMatch;
}

function computeHeadAcc(s) {
    if (s.dominant > 8) return { emoji: '👑', name: '王冠' };
    if (s.perfection > 8) return { emoji: '🧐', name: 'モノクル' };
    if (s.logic > 8) return { emoji: '🎓', name: '博士帽' };
    if (s.approval > 8) return { emoji: '✨', name: 'ティアラ' };
    if (s.sensitive > 8) return { emoji: '🌸', name: '花かんむり' };
    return { emoji: '🎀', name: 'リボン' };
}

function computeLoveAcc(s) {
    if (s.possessive > 10) return { emoji: '⛓️', name: '鎖' };
    if (s.devoted > 10) return { emoji: '🕯️', name: 'キャンドル' };
    if (s.spoiled > 10) return { emoji: '🧸', name: 'ベア' };
    if (s.submissive > 10) return { emoji: '🔔', name: 'ベル' };
    if (s.intense > 8) return { emoji: '🗡️', name: '短剣' };
    return { emoji: '💌', name: '手紙' };
}

function computeShadowEff(s) {
    if (s.impulse > 8) return { color: 'rgba(255, 107, 157, 0.4)', emoji: '🔥' };
    if (s.sensitive > 8) return { color: 'rgba(192, 132, 252, 0.4)', emoji: '🌊' };
    if (s.approval > 10) return { color: 'rgba(255, 217, 61, 0.3)', emoji: '⭐' };
    return { color: 'rgba(78, 238, 202, 0.3)', emoji: '🌈' };
}

// Export for commonJS & Browser
if (typeof module !== 'undefined') {
    module.exports = { computeCharacter, ARCANA_CHARACTERS };
}
