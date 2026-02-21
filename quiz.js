// ==========================================
// ARCANA TYPE — 2.0 Quiz Engine (56 Questions)
// ==========================================

const QUESTIONS = [
    // 🌱 PHASE 1: CORE (Q1-Q11) — 素の気質
    {
        id: 1, phase: 'core', phaseLabel: 'CORE — 内面・気質',
        text: '予期せぬ休日。最高の1日を過ごすなら？',
        options: [
            { label: 'A', text: '誰にも邪魔されず、家でどっぷり趣味に浸る', scores: { intro: 2, stable: 1 } },
            { label: 'B', text: '話題のお店やスポットへ、友達を誘って出かける', scores: { extro: 2, intuition: 1 } },
            { label: 'C', text: 'ノープランで外に出て、その時の気分で決める', scores: { improv: 2, extro: 1 } },
            { label: 'D', text: '溜まっていた家事やタスクを片付けてスッキリする', scores: { plan: 2, sense: 1 } }
        ]
    },
    {
        id: 2, phase: 'core', phaseLabel: 'CORE — 内面・気質',
        text: 'あなたの「やる気スイッチ」が入るのはどんな時？',
        options: [
            { label: 'A', text: '誰かに「すごい！」と認められた時', scores: { approval: 2, extro: 1 } },
            { label: 'B', text: '自分で決めた目標に近づいている実感がある時', scores: { plan: 2, perfection: 1 } },
            { label: 'C', text: '誰かの役に立っている、必要とされていると感じる時', scores: { devoted: 2, emotion: 1 } },
            { label: 'D', text: '締切ギリギリで、追い込まれて燃える時', scores: { impulse: 2, improv: 2 } }
        ]
    },
    {
        id: 3, phase: 'core', phaseLabel: 'CORE — 内面・気質',
        text: 'SNSで友達の幸せそうな投稿を見たとき、正直どう思う？',
        options: [
            { label: 'A', text: '「よかったね！」と素直にハッピーな気持ちになる', scores: { emotion: 2, stable: 1 } },
            { label: 'B', text: '一瞬「いいな」と羨ましくなり、自分と比較してしまう', scores: { sensitive: 2, approval: 1 } },
            { label: 'C', text: '特に何も感じない。人は人、自分は自分', scores: { logic: 2, intro: 1 } },
            { label: 'D', text: '「よし、自分も負けてられない！」と刺激を受ける', scores: { dominant: 2, extro: 1 } }
        ]
    },
    {
        id: 4, phase: 'core',
        text: '新しい環境に飛び込むとき、あなたはどんなタイプ？',
        options: [
            { label: 'A', text: '自分から積極的に話しかけ、輪を広げる', scores: { extro: 3, dominant: 1 } },
            { label: 'B', text: 'しばらく様子を伺い、安全そうな場所を探す', scores: { intro: 2, sense: 1 } },
            { label: 'C', text: '独特のオーラを醸し出し、誰かが来るのを待つ', scores: { intuition: 2, intro: 1 } },
            { label: 'D', text: '状況を冷静に分析し、誰がキーマンか見極める', scores: { logic: 2, perfection: 1 } }
        ]
    },
    {
        id: 5, phase: 'core',
        text: '褒められたとき、一番嬉しい言葉は？',
        options: [
            { label: 'A', text: '「センスがいいね！個性的！」', scores: { intuition: 3, impulse: 1 } },
            { label: 'B', text: '「いつも正確で頼りになるよ」', scores: { logic: 3, perfection: 1 } },
            { label: 'C', text: '「あなたと一緒にいると落ち着く」', scores: { emotion: 3, stable: 1 } },
            { label: 'D', text: '「仕事が早くて結果がすごい！」', scores: { dominant: 2, plan: 2 } }
        ]
    },
    {
        id: 6, phase: 'core',
        text: '人生で大切にしているモットーに近いのは？',
        options: [
            { label: 'A', text: '「継続は力なり」着実に積み上げる', scores: { plan: 3, stable: 2 } },
            { label: 'B', text: '「明日は明日の風が吹く」柔軟に生きる', scores: { improv: 3, free: 2 } },
            { label: 'C', text: '「ナンバーワンよりオンリーワン」個性を磨く', scores: { intuition: 3, approval: 1 } },
            { label: 'D', text: '「勝てば官軍」結果がすべて', scores: { dominant: 3, logic: 1 } }
        ]
    },
    {
        id: 7, phase: 'core',
        text: '落ち込んだとき、どうやって立ち直る？',
        options: [
            { label: 'A', text: 'ひたすら寝る、あるいは美味しいものを食べる', scores: { sense: 3, stable: 1 } },
            { label: 'B', text: '友達に話を聞いてもらって発散する', scores: { extro: 2, emotion: 2 } },
            { label: 'C', text: 'なぜ失敗したか原因をノートに書き出す', scores: { logic: 3, perfection: 2 } },
            { label: 'D', text: 'もっと忙しくして、考える隙を与えない', scores: { dominant: 2, impulse: 2 } }
        ]
    },
    {
        id: 8, phase: 'core',
        text: 'あなたの部屋の様子は？',
        options: [
            { label: 'A', text: 'こだわりが詰まった、お気に入りの空間', scores: { intuition: 2, possessive: 1 } },
            { label: 'B', text: 'ミニマリスト。必要なものしかない', scores: { logic: 2, perfection: 2 } },
            { label: 'C', text: '生活感溢れる、安心できるごちゃつき', scores: { emotion: 2, stable: 2 } },
            { label: 'D', text: '散らかっているが、どこに何があるかはわかる', scores: { improv: 2, intuition: 1 } }
        ]
    },
    {
        id: 9, phase: 'core',
        text: '初対面の人に持たれやすい第一印象は？',
        options: [
            { label: 'A', text: '明るくて話しやすそう', scores: { extro: 3, emotion: 1 } },
            { label: 'B', text: 'クールで仕事ができそう', scores: { logic: 3, dominant: 1 } },
            { label: 'C', text: 'ミステリアスで何を考えてるか不明', scores: { intro: 2, intuition: 2 } },
            { label: 'D', text: '優しくておっとりしてそう', scores: { emotion: 2, submissive: 2 } }
        ]
    },
    {
        id: 10, phase: 'core',
        text: '占い、信じる？',
        options: [
            { label: 'A', text: '良いことだけ信じてテンション上げる', scores: { extra: 1, intuition: 2 } },
            { label: 'B', text: '統計学的な根拠がありそうなら参考にする', scores: { logic: 3, perfection: 1 } },
            { label: 'C', text: '全く信じない。自分の人生は自分で決める', scores: { dominant: 3, stable: 1 } },
            { label: 'D', text: '結構信じるし、お守りとかも持っちゃう', scores: { emotion: 2, submissive: 1 } }
        ]
    },
    {
        id: 11, phase: 'core',
        text: '今の自分を動物に例えるなら？（深く考えずに！）',
        options: [
            { label: 'A', text: '好奇心旺盛な子犬', scores: { extro: 2, pulse: 2 } },
            { label: 'B', text: '木の上で観察するフクロウ', scores: { intro: 2, intuition: 2 } },
            { label: 'C', text: 'マイペースに歩く大きなゾウ', scores: { stable: 3, dominant: 1 } },
            { label: 'D', text: 'すばしっこく逃げるリス', scores: { sensitive: 2, quick: 2 } }
        ]
    },

    // 💼 PHASE 2: WORK (Q12-Q22)
    {
        id: 12, phase: 'work', phaseLabel: 'WORK — 仕事・行動',
        text: 'プロジェクトのリーダーに選ばれた！あなたの反応は？',
        options: [
            { label: 'A', text: '「任せろ！」と気合が入り、自分のやり方で引っ張る', scores: { dominant: 3, extro: 1 } },
            { label: 'B', text: 'まずは綿密な計画を立案し、リスクを洗い出す', scores: { plan: 3, logic: 1 } },
            { label: 'C', text: 'メンバーの得意・不得意をヒアリングし、和を重視する', scores: { emotion: 3, devoted: 1 } },
            { label: 'D', text: '荷が重いと感じつつ、やるべきことを淡々とこなす', scores: { intro: 2, sense: 2 } }
        ]
    },
    {
        id: 13, phase: 'work',
        text: '仕事で一番ストレスを感じるのはどんな時？',
        options: [
            { label: 'A', text: '誰からも指示されず、放置されるとき', scores: { submissive: 2, approval: 2 } },
            { label: 'B', text: '理不尽なルールや、非効率なやり方を強要されるとき', scores: { logic: 3, dominant: 2 } },
            { label: 'C', text: 'チーム内の人間関係がギスギスしているとき', scores: { emotion: 3, sensitive: 2 } },
            { label: 'D', text: '急な予定変更が重なり、計画が崩れるとき', scores: { plan: 3, stable: 1 } }
        ]
    },
    {
        id: 14, phase: 'work',
        text: '会議でのあなたの発言スタイルは？',
        options: [
            { label: 'A', text: '一番に口火を切り、議論をリードする', scores: { dominant: 3, extro: 2 } },
            { label: 'B', text: '他人の意見を全て聞いた上で、最後に整理・補足する', scores: { logic: 3, intuition: 1 } },
            { label: 'C', text: '同意や頷きを絶やさず、場の雰囲気を良くする', scores: { emotion: 2, submissive: 2 } },
            { label: 'D', text: '基本は黙っているが、確信がある時だけ鋭い発言をする', scores: { intro: 2, intuition: 3 } }
        ]
    },
    {
        id: 15, phase: 'work',
        text: '残業必須の大変なタスク。どう向き合う？',
        options: [
            { label: 'A', text: '「これも経験！」とポジティブに捉えて駆け抜ける', scores: { impulse: 2, extro: 2 } },
            { label: 'B', text: 'いかに効率よく終わらせるか手順を最適化する', scores: { logic: 3, perfection: 2 } },
            { label: 'C', text: '仲間と愚痴を言い合いながら、連帯感で乗り切る', scores: { emotion: 2, devoted: 2 } },
            { label: 'D', text: '自分の担当分を完璧に、黙々と仕上げる', scores: { intro: 2, perfection: 3 } }
        ]
    },
    {
        id: 16, phase: 'work',
        text: 'あなたのデスク（職場）の状態は？',
        options: [
            { label: 'A', text: '整理整頓され、定規で測ったような美しさ', scores: { perfection: 3, plan: 2 } },
            { label: 'B', text: '必要なものがすぐ手に取れる機能的レイアウト', scores: { sense: 2, logic: 2 } },
            { label: 'C', text: '趣味の小物や癒やしグッズがたくさんある', scores: { intuition: 2, emotion: 2 } },
            { label: 'D', text: '書類の山。でも本人にはどこにあるか大体わかる', scores: { improv: 3, intuition: 1 } }
        ]
    },
    {
        id: 17, phase: 'work',
        text: '上司から理不尽な叱責を受けた。どうする？',
        options: [
            { label: 'A', text: '納得がいかなければ論理的に反論する', scores: { logic: 3, dominant: 2 } },
            { label: 'B', text: 'その場は謝るが、内心「こいつ無能だな」と見下す', scores: { intro: 2, perfection: 2 } },
            { label: 'C', text: 'ショックでしばらく立ち直れない', scores: { sensitive: 3, emotion: 1 } },
            { label: 'D', text: '「そういうこともある」と割り切って忘れる', scores: { stable: 3, free: 1 } }
        ]
    },
    {
        id: 18, phase: 'work',
        text: '新しいスキルを学ぶとき、選ぶ方法は？',
        options: [
            { label: 'A', text: '本や資料をじっくり読み込んで、理論から固める', scores: { logic: 3, intro: 1 } },
            { label: 'B', text: 'まずは実際に手を動かして、失敗から学ぶ', scores: { improv: 3, intuition: 1 } },
            { label: 'C', text: 'セミナーなどで詳しい人に直接教えてもらう', scores: { extro: 2, submissive: 2 } },
            { label: 'D', text: '自分がやりたい目標を定めて、逆算して学ぶ', scores: { plan: 3, dominant: 1 } }
        ]
    },
    {
        id: 19, phase: 'work',
        text: '仕事において、一番誇りに思うことは？',
        options: [
            { label: 'A', text: '成果を出し、評価されること', scores: { approval: 3, dominant: 1 } },
            { label: 'B', text: '誰にも真似できないクオリティを実現すること', scores: { perfection: 3, intuition: 1 } },
            { label: 'C', text: '円滑な人間関係を築き、チームを支えること', scores: { devoted: 3, emotion: 1 } },
            { label: 'D', text: 'どんな状況でも動じず、完遂すること', scores: { stable: 3, sense: 1 } }
        ]
    },
    {
        id: 20, phase: 'work',
        text: 'もし明日から1ヶ月休みなら、何を追求する？',
        options: [
            { label: 'A', text: '以前から興味のあった分野の本格的な研究', scores: { logic: 3, perfection: 1 } },
            { label: 'B', text: '世界中を旅して、未知の体験を積みまくる', scores: { intuition: 3, free: 2 } },
            { label: 'C', text: '何もしない贅沢。徹底的に自分を癒やす', scores: { stable: 3, emotion: 1 } },
            { label: 'D', text: '自分のビジネスを立ち上げる準備', scores: { dominant: 3, plan: 2 } }
        ]
    },
    {
        id: 21, phase: 'work',
        text: 'プレゼン前、あなたの心境は？',
        options: [
            { label: 'A', text: '注目されることにワクワクする', scores: { extro: 3, approval: 2 } },
            { label: 'B', text: '念入りにリハーサルしたので自信がある', scores: { plan: 3, perfection: 2 } },
            { label: 'C', text: '緊張で胃が痛い。早く終わってほしい', scores: { sensitive: 3, intro: 1 } },
            { label: 'D', text: '「よし、自分のペースに巻き込んでやる」と策を練る', scores: { dominant: 3, intuition: 2 } }
        ]
    },
    {
        id: 22, phase: 'work',
        text: '理想のリーダー像は？',
        options: [
            { label: 'A', text: '圧倒的な実力で、進むべき道を示すカリスマ', scores: { dominant: 3, extro: 1 } },
            { label: 'B', text: '一人一人の意見を尊重し、調和させる調整役', scores: { emotion: 3, submissive: 1 } },
            { label: 'C', text: '理知的で、常に正しい判断を下す参謀', scores: { logic: 3, intuition: 2 } },
            { label: 'D', text: '現場を誰よりも理解し、背中で語る苦労人', scores: { sense: 3, stable: 1 } }
        ]
    },

    // 💘 PHASE 3: LOVE (Q23-Q34)
    {
        id: 23, phase: 'love', phaseLabel: 'LOVE — 恋愛・対人',
        text: '好きな人から返信が1日来ない。どうする？',
        options: [
            { label: 'A', text: '「嫌われたかな？」と不安になり、何度もスマホを見る', scores: { sensitive: 3, possessive: 1 } },
            { label: 'B', text: '忙しいんだろうと気にせず、自分の時間を楽しむ', scores: { free: 3, stable: 1 } },
            { label: 'C', text: '追加で追いLINEを送って様子を探る', scores: { possessive: 3, dominant: 1 } },
            { label: 'D', text: '次に会う時のプランを考えながら、気長に待つ', scores: { plan: 2, emotion: 1 } }
        ]
    },
    {
        id: 24, phase: 'love',
        text: 'あなたが「この人好きかも！」と感じる瞬間は？',
        options: [
            { label: 'A', text: '尊敬できる一面を見つけたとき', scores: { logic: 1, intuition: 2 } },
            { label: 'B', text: '自分を肯定し、甘やかしてくれたとき', scores: { spoiled: 3, approval: 1 } },
            { label: 'C', text: '価値観や趣味が奇跡的に一致したとき', scores: { emotion: 2, intuition: 2 } },
            { label: 'D', text: '強引にリードされ、心を持っていかれたとき', scores: { submissive: 3, intense: 1 } }
        ]
    },
    {
        id: 25, phase: 'love',
        text: '付き合ったら、どんなカップルになりたい？',
        options: [
            { label: 'A', text: '常に一緒にいて、全てを共有し合う', scores: { possessive: 3, devoted: 1 } },
            { label: 'B', text: 'お互いの自由を尊重し、自立した関係', scores: { free: 3, autonomous: 1 } },
            { label: 'C', text: '刺激的で、いつも新しい発見がある関係', scores: { impulse: 2, intuition: 2 } },
            { label: 'D', text: '穏やかで、ただ隣にいるだけで安心できる関係', scores: { stable: 3, emotion: 1 } }
        ]
    },
    {
        id: 26, phase: 'love',
        text: '恋人へのサプライズ。あなたならどうする？',
        options: [
            { label: 'A', text: '豪華なレストランや演出で、全力でお祝いする', scores: { extro: 2, approval: 2 } },
            { label: 'B', text: '相手が欲しがっていたものを密かに調べてプレゼント', scores: { sense: 2, devoted: 2 } },
            { label: 'C', text: '日常の中でさらっと、手紙や言葉で気持ちを伝える', scores: { intro: 2, intuition: 2 } },
            { label: 'D', text: 'あえて何もしないふりをして、最後に驚かせる', scores: { improv: 2, dominant: 1 } }
        ]
    },
    {
        id: 27, phase: 'love',
        text: '浮気の定義、どこからだと思う？',
        options: [
            { label: 'A', text: '隠れて異性と二人で会ったらアウト', scores: { logic: 2, sensitive: 1 } },
            { label: 'B', text: '手を繋ぐなどの身体接触があったら', scores: { sense: 2, possessive: 1 } },
            { label: 'C', text: '心が相手に向いたら、何もしてなくても', scores: { intuition: 2, emotion: 1 } },
            { label: 'D', text: '自分以外に一番のリソースを使ったら', scores: { dominant: 1, perfection: 1 } }
        ]
    },
    {
        id: 28, phase: 'love',
        text: '喧嘩をした後、どう仲直りする？',
        options: [
            { label: 'A', text: '自分から冷静に、話し合いの場を設ける', scores: { logic: 2, plan: 1 } },
            { label: 'B', text: 'プライドが高いので、相手が謝ってくるのを待つ', scores: { dominant: 3, intro: 1 } },
            { label: 'C', text: 'とにかく謝って、早く元の雰囲気に戻したい', scores: { submissive: 2, emotion: 2 } },
            { label: 'D', text: 'ほとぼりが冷めるまで放置し、何事もなかったように接する', scores: { stable: 2, free: 2 } }
        ]
    },
    {
        id: 29, phase: 'love',
        text: '理想のデートプランは？',
        options: [
            { label: 'A', text: '遊園地やフェスで、思い切りはしゃぐ', scores: { extro: 3, impulse: 1 } },
            { label: 'B', text: '美術館や映画館で、静かに感性を共有する', scores: { intro: 2, intuition: 2 } },
            { label: 'C', text: '特に決めず、気の向くままに街をぶらつく', scores: { improv: 3, free: 1 } },
            { label: 'D', text: '家でゆっくり料理を作って、二人きりで過ごす', scores: { stable: 3, sense: 1 } }
        ]
    },
    {
        id: 30, phase: 'love',
        text: '恋人の前でのあなたはどっち？',
        options: [
            { label: 'A', text: 'しっかり者に見られたい、尽くしたい', scores: { devoted: 3, dominant: 1 } },
            { label: 'B', text: '思い切り甘えたい、わがままを聞いてほしい', scores: { spoiled: 3, submissive: 1 } },
            { label: 'C', text: '外の顔と全く変わらない、友達のよう', scores: { stable: 2, free: 2 } },
            { label: 'D', text: '相手によって全く違うキャラを演じてしまう', scores: { intuition: 3, sensitive: 1 } }
        ]
    },
    {
        id: 31, phase: 'love',
        text: '嫉妬、する？',
        options: [
            { label: 'A', text: '猛烈にするし、態度に出てしまう', scores: { possessive: 3, intense: 1 } },
            { label: 'B', text: '内心モヤモヤするが、必死で平静を装う', scores: { sensitive: 3, intro: 2 } },
            { label: 'C', text: '信頼しているので、ほとんどしない', scores: { stable: 3, logic: 1 } },
            { label: 'D', text: '「自分の方が優れている」とマウントを取って安心する', scores: { dominant: 2, perfection: 2 } }
        ]
    },
    {
        id: 32, phase: 'love',
        text: '失恋したとき、どう乗り越える？',
        options: [
            { label: 'A', text: '新しい恋を探して、上書き保存する', scores: { impulse: 3, extro: 1 } },
            { label: 'B', text: 'ひたすら泣いて、思い出を整理する', scores: { emotion: 3, intro: 1 } },
            { label: 'C', text: '趣味や仕事に没頭して、忘れる', scores: { logic: 2, stable: 2 } },
            { label: 'D', text: '「なぜダメだったか」を論理的に反省する', scores: { logic: 3, perfection: 2 } }
        ]
    },
    {
        id: 33, phase: 'love',
        text: 'あなたの愛を、何に例える？',
        options: [
            { label: 'A', text: 'すべてを燃やし尽くす炎', scores: { intense: 4, impulse: 1 } },
            { label: 'B', text: '静かに包み込む大海', scores: { stable: 4, devoted: 1 } },
            { label: 'C', text: '形を変えながら寄り添う風', scores: { free: 4, intuition: 1 } },
            { label: 'D', text: '着実に根を張る大地', scores: { plan: 3, sense: 2 } }
        ]
    },
    {
        id: 34, phase: 'love',
        text: '恋人に求める一番の条件は？',
        options: [
            { label: 'A', text: '見た目が良くて、自慢できること', scores: { approval: 3, sense: 1 } },
            { label: 'B', text: '金銭感覚やライフスタイルが合うこと', scores: { logic: 2, plan: 2 } },
            { label: 'C', text: '自分の弱さをすべて受け入れてくれること', scores: { spoiled: 3, sensitive: 2 } },
            { label: 'D', text: '一緒にいて、互いに成長できること', scores: { dominant: 2, intuition: 2 } }
        ]
    },

    // 🌑 PHASE 4: SHADOW (Q35-Q45)
    {
        id: 35, phase: 'shadow', phaseLabel: 'SHADOW — 隠れた本音',
        text: '人には言えない、あなたの「黒い感情」があるとしたら？',
        options: [
            { label: 'A', text: '自分より優れた人を見ると、つい欠点を探してしまう', scores: { sensitive: 3, dominant: 1 } },
            { label: 'B', text: '誰にも理解されない、深い孤独を感じることがある', scores: { intro: 3, intuition: 1 } },
            { label: 'C', text: '「自分だけが特別でありたい」という強烈な選民意識', scores: { approval: 3, perfection: 1 } },
            { label: 'D', text: 'すべてを投げ出し、消えてしまいたい衝動', scores: { impulse: 3, sensitive: 2 } }
        ]
    },
    {
        id: 36, phase: 'shadow',
        text: '「正直、世の中のほとんどの人は◯◯だ」と思う？',
        options: [
            { label: 'A', text: '考えが浅く、愚かである', scores: { logic: 3, dominant: 1 } },
            { label: 'B', text: '冷酷で、自分を守ることしか考えていない', scores: { sensitive: 3, intro: 1 } },
            { label: 'C', text: '単純で、コントロールしやすい', scores: { intuition: 2, dominant: 2 } },
            { label: 'D', text: '自分より幸せそうで、憎らしい', scores: { sensitive: 2, approval: 2 } }
        ]
    },
    {
        id: 37, phase: 'shadow',
        text: 'あなたの「裏の顔」を一言で言うと？',
        options: [
            { label: 'A', text: '冷徹なリアリスト', scores: { logic: 4, stable: 1 } },
            { label: 'B', text: 'ドロドロの嫉妬深さ', scores: { intense: 3, possessive: 2 } },
            { label: 'C', text: '救いようのない甘えん坊', scores: { spoiled: 4, sensitive: 1 } },
            { label: 'D', text: '何もかも壊したいという破壊願望', scores: { impulse: 4, intense: 1 } }
        ]
    },
    {
        id: 38, phase: 'shadow',
        text: '人から嫌われないために、あえてやっていることは？',
        options: [
            { label: 'A', text: '常に笑顔で、自分を低く見せる', scores: { submissive: 3, emotion: 1 } },
            { label: 'B', text: '有能さをアピールして、必要不可欠な存在になる', scores: { approval: 3, perfection: 2 } },
            { label: 'C', text: '本音をひた隠し、聞き役に徹する', scores: { intro: 3, devoted: 1 } },
            { label: 'D', text: 'あえて弱さを見せて、守ってあげたいと思わせる', scores: { spoiled: 3, intuition: 2 } }
        ]
    },
    {
        id: 39, phase: 'shadow',
        text: '幸せそうな人を見たとき、ふと思うことは？',
        options: [
            { label: 'A', text: '「いつか足元を救われればいいのに」', scores: { sensitive: 3, impulse: 1 } },
            { label: 'B', text: '「どうせ見せかけだけの幸せだろう」', scores: { logic: 2, intuition: 2 } },
            { label: 'C', text: '「自分があの場所にいないのがおかしい」', scores: { dominant: 2, approval: 2 } },
            { label: 'D', text: '「羨ましい」を通り越して、虚無感を感じる', scores: { intro: 3, sensitive: 2 } }
        ]
    },
    {
        id: 40, phase: 'shadow',
        text: 'あなたの一番の欲望はどっち？',
        options: [
            { label: 'A', text: '誰からも絶賛され、神のように崇められたい', scores: { approval: 4, dominant: 2 } },
            { label: 'B', text: '誰かに完全に支配され、何も考えたくない', scores: { submissive: 4, emotion: 2 } },
            { label: 'C', text: '無限の知識と力を得て、世界を俯瞰したい', scores: { logic: 4, intuition: 2 } },
            { label: 'D', text: '誰にも見つからない、自分だけの深い闇に沈みたい', scores: { intro: 4, intense: 2 } }
        ]
    },
    {
        id: 41, phase: 'shadow',
        text: 'もし法に触れないなら、やってみたい復讐はある？',
        options: [
            { label: 'A', text: '自分の存在を知らしめ、相手を精神的に屈服させる', scores: { dominant: 4, approval: 1 } },
            { label: 'B', text: '社会的に抹殺し、二度と立ち上がれなくする', scores: { logic: 3, perfection: 2 } },
            { label: 'C', text: '誰よりも自分が幸せになって、見せつけたい', scores: { approval: 3, extro: 1 } },
            { label: 'D', text: '特にない。関わることすら無価値', scores: { stable: 3, free: 2 } }
        ]
    },
    {
        id: 42, phase: 'shadow',
        text: '鏡に映る自分。正直どう見えている？',
        options: [
            { label: 'A', text: '虚勢を張った、空っぽの中身', scores: { sensitive: 3, intro: 2 } },
            { label: 'B', text: 'いつか世界を変える、秘められた天才', scores: { intuition: 3, dominant: 1 } },
            { label: 'C', text: '愛されたくて必死に足掻いている子供', scores: { spoiled: 4, emotion: 1 } },
            { label: 'D', text: 'ただの肉塊。そこに意味なんてない', scores: { logic: 3, stable: 1 } }
        ]
    },
    {
        id: 43, phase: 'shadow',
        text: 'あなたが一番「怖い」と思っているのは？',
        options: [
            { label: 'A', text: '誰からも必要とされない、孤独', scores: { sensitive: 3, approval: 2 } },
            { label: 'B', text: '自分の無能さが露呈すること', scores: { perfection: 4, logic: 1 } },
            { label: 'C', text: '自由を奪われ、誰かの色に染められること', scores: { free: 4, dominant: 1 } },
            { label: 'D', text: '自分の中の「魔物」が暴れ出すこと', scores: { impulse: 4, intense: 2 } }
        ]
    },
    {
        id: 44, phase: 'shadow',
        text: '誰かを深く傷つけてしまったとき、思うことは？',
        options: [
            { label: 'A', text: '「相手が悪かったんだ」と自分を正当化する', scores: { dominant: 3, logic: 1 } },
            { label: 'B', text: '罪悪感に押しつぶされそうになり、逃げ出す', scores: { sensitive: 4, intro: 1 } },
            { label: 'C', text: '傷ついた相手の反応を、どこか冷静に観察してしまう', scores: { intuition: 3, logic: 2 } },
            { label: 'D', text: '「これで私を忘れないだろう」と少し安心する', scores: { possessive: 4, intense: 1 } }
        ]
    },
    {
        id: 45, phase: 'shadow',
        text: 'この世が明日終わるとしたら、あなたの最後は？',
        options: [
            { label: 'A', text: '好きな人を道連れにして、一緒に消える', scores: { possessive: 4, impulse: 2 } },
            { label: 'B', text: '最後まで自分らしく、優雅に過ごす', scores: { intuition: 3, perfection: 2 } },
            { label: 'C', text: '極限の混沌の中で、心の底から笑う', scores: { intense: 4, impulse: 2 } },
            { label: 'D', text: '静かに目を閉じ、ようやく訪れた安らぎを味わう', scores: { stable: 4, intro: 2 } }
        ]
    },

    // 🌙 PHASE 5: NIGHT (Q46-Q56) — 夜の診断
    {
        id: 46, phase: 'night', phaseLabel: 'NIGHT — 深淵の素顔',
        text: '親密な関係において、あなたが心地よいと感じる「立ち位置」は？',
        options: [
            { label: 'A', text: '自分がリードし、相手をコントロールしたい', scores: { dominant: 4, intense: 1 } },
            { label: 'B', text: '相手に身を委ね、リードされることに悦びを感じる', scores: { submissive: 4, devoted: 1 } },
            { label: 'C', text: 'お互いに対等で、自由な距離感を保ちたい', scores: { free: 4, stable: 1 } },
            { label: 'D', text: '相手への独占欲を露わにし、深く溺れたい', scores: { possessive: 4, intense: 2 } }
        ]
    },
    {
        id: 47, phase: 'night',
        text: 'あなたが「愛」を感じる瞬間はどっちに近い？',
        options: [
            { label: 'A', text: '穏やかで安定した、日常の延長線上にある愛', scores: { stable: 3, sense: 2 } },
            { label: 'B', text: '激しく、時には苦痛すら伴うほどの深い衝動', scores: { intense: 4, impulse: 2 } },
            { label: 'C', text: '言葉はなくても通じ合える、精神的な融合', scores: { intuition: 3, emotion: 2 } },
            { label: 'D', text: '相手のために自分を犠牲にするような、献身的な愛', scores: { devoted: 4, submissive: 1 } }
        ]
    },
    {
        id: 48, phase: 'night',
        text: '自分の欲望に、あなたはどのくらい正直？',
        options: [
            { label: 'A', text: 'オープンに伝え、一緒に実現したい', scores: { extro: 2, free: 2 } },
            { label: 'B', text: '恥ずかしさが勝ってしまい、うまく言えない', scores: { intro: 3, submissive: 1 } },
            { label: 'C', text: '相手に察してほしい、導いてほしい', scores: { submissive: 3, sensitive: 1 } },
            { label: 'D', text: '人には話さない、自分だけのマニアックなこだわりがある', scores: { intro: 2, intense: 3 } }
        ]
    },
    {
        id: 49, phase: 'night',
        text: '情熱的な時間の後、あなたが求めるものは？',
        options: [
            { label: 'A', text: 'ずっと抱き合っていたい、温もりを感じたい', scores: { dependent: 3, emotion: 2 } },
            { label: 'B', text: '達成感に浸り、一人の時間を楽しみたい', scores: { dominant: 2, intro: 2 } },
            { label: 'C', text: '「どうだった？」と確認し、改善点（？）を話したい', scores: { logic: 2, perfection: 3 } },
            { label: 'D', text: 'そのまま深く、深い眠りに落ちたい', scores: { stable: 4, sense: 1 } }
        ]
    },
    {
        id: 50, phase: 'night',
        text: 'もし「秘密の遊び」に誘われたら、どういう反応をする？',
        options: [
            { label: 'A', text: '「面白そう！」と二つ返事で乗っかる', scores: { impulse: 4, intuition: 2 } },
            { label: 'B', text: 'ドン引きするが、どこか好奇心が抑えられない', scores: { sensitive: 2, intuition: 3 } },
            { label: 'C', text: '「相手が喜ぶなら…」と受け入れる', scores: { devoted: 4, submissive: 2 } },
            { label: 'D', text: '自分が主導して、更地にする勢いで改造する', scores: { dominant: 4, intense: 2 } }
        ]
    },
    {
        id: 51, phase: 'night',
        text: '「相手を壊してしまいたい」と思ったことはある？',
        options: [
            { label: 'A', text: 'ある。愛しすぎて、いっそ無くしてしまいたい', scores: { intense: 5, possessive: 3 } },
            { label: 'B', text: 'ない。そんな感情、怖すぎる', scores: { stable: 4, sensitive: 2 } },
            { label: 'C', text: '壊すより、自分が壊れる方が心地よい', scores: { submissive: 5, intense: 2 } },
            { label: 'D', text: '理論的にはわかるが、共感はできない', scores: { logic: 4, intro: 1 } }
        ]
    },
    {
        id: 52, phase: 'night',
        text: '夜のあなたを支配しているのはどっち？',
        options: [
            { label: 'A', text: '冷徹で計算高い、ハンターのような理性', scores: { logic: 4, dominant: 2 } },
            { label: 'B', text: 'ドロドロに溶けた、獣のような本能', scores: { intense: 4, sense: 2 } },
            { label: 'C', text: '相手への深い憐憫と、救済のような慈愛', scores: { devoted: 4, emotion: 2 } },
            { label: 'D', text: 'すべてを拒絶したいという、孤独なプライド', scores: { intro: 4, dominant: 1 } }
        ]
    },
    {
        id: 53, phase: 'night',
        text: 'あなたの性的な好み、かなり「マニアック」だと思う？',
        options: [
            { label: 'A', text: '世間一般とはかなりズレている自覚がある', scores: { intuition: 4, impulse: 2 } },
            { label: 'B', text: '普通だと思うし、王道が一番だ', scores: { sense: 4, stable: 2 } },
            { label: 'C', text: '誰にも言えないが、特定のこだわりが一つだけある', scores: { perfection: 4, intro: 2 } },
            { label: 'D', text: '相手の好みに合わせられるので、こだわりはない', scores: { submissive: 3, devoted: 3 } }
        ]
    },
    {
        id: 54, phase: 'night',
        text: '愛の重み、どのくらいが心地いい？',
        options: [
            { label: 'A', text: '鎖で繋がれているような、重圧のある愛', scores: { possessive: 5, intense: 2 } },
            { label: 'B', text: '綿毛のように軽く、どこかへ行ってしまいそうな愛', scores: { free: 5, intuition: 2 } },
            { label: 'C', text: '適度な緊張感と、確かな相互理解', scores: { logic: 3, plan: 2 } },
            { label: 'D', text: '自分を完全に消し去ってくれる、巨大な愛', scores: { submissive: 5, devoted: 2 } }
        ]
    },
    {
        id: 55, phase: 'night',
        text: '最後の瞬間に口にするなら、どっち？',
        options: [
            { label: 'A', text: '「愛してる」', scores: { emotion: 4, devoted: 2 } },
            { label: 'B', text: '「ごめんなさい」', scores: { submissive: 4, sensitive: 2 } },
            { label: 'C', text: '「満足したわ」', scores: { dominant: 4, sense: 2 } },
            { label: 'D', text: '何も言わず、ただ見つめる', scores: { intro: 4, intuition: 2 } }
        ]
    },
    {
        id: 56, phase: 'night',
        text: 'この診断結果を、誰かに知られたい？',
        options: [
            { label: 'A', text: '世界中に発信して、自分を理解させたい', scores: { extro: 4, approval: 4 } },
            { label: 'B', text: '最愛のパートナーにだけ、こっそり見せたい', scores: { devoted: 4, possessive: 2 } },
            { label: 'C', text: '絶対に秘密。自分だけの墓場まで持っていく', scores: { intro: 5, perfection: 3 } },
            { label: 'D', text: 'ネタとして笑い飛ばせるなら誰でもいい', scores: { free: 4, impulse: 3 } }
        ]
    }
];

const PHASE_INFO = {
    core: { label: 'CORE', icon: '🌱', title: 'CORE', sub: 'あなたの素の気質・内面を分析します', color: 'var(--mint)', navLabel: 'CORE — 内面診断' },
    work: { label: 'WORK', icon: '💼', title: 'WORK', sub: 'あなたの仕事スタイル・行動パターンを分析します', color: 'var(--blue-pop)', navLabel: 'WORK — 仕事診断' },
    love: { label: 'LOVE', icon: '💘', title: 'LOVE', sub: 'あなたの恋愛パターン・対人スタイルを分析します', color: 'var(--pink)', navLabel: 'LOVE — 恋愛診断' },
    shadow: { label: 'SHADOW', icon: '🌑', title: 'SHADOW', sub: '隠れた本音・影の自分を暴きます', color: 'var(--lavender)', navLabel: 'SHADOW — 本音診断' },
    night: { label: 'NIGHT', icon: '🌙', title: 'NIGHT', sub: '普段は話さない「夜の顔」を分析します', color: '#e0b0ff', navLabel: 'NIGHT — 深淵診断' }
};

// --- State ---
let currentQ = 0;
let answers = new Array(QUESTIONS.length).fill(null);

// --- DOM Refs ---
const quizMain = document.getElementById('quiz-main');
const progressFill = document.getElementById('progress-fill');
const qNumEl = document.getElementById('q-num');
const progressPhaseEl = document.getElementById('progress-phase');
const navPhaseLabel = document.getElementById('nav-phase-label');
const phaseSplash = document.getElementById('phase-splash');
const resultLoading = document.getElementById('result-loading');
const loadingText = document.getElementById('loading-text');

function buildQuestions() {
    QUESTIONS.forEach((q, idx) => {
        const div = document.createElement('div');
        div.className = 'question-container' + (idx === 0 ? ' active' : '');
        div.id = `q-${idx}`;

        const phase = PHASE_INFO[q.phase];

        div.innerHTML = `
      <div class="phase-badge ${q.phase}">
        ${phase.icon} ${phase.label}
      </div>
      <div class="question-number">Question ${q.id.toString().padStart(2, '0')}</div>
      <h2 class="question-text">${q.text}</h2>
      ${q.sub ? `<p class="question-subtext">${q.sub}</p>` : ''}
      <div class="options-container ${q.options.length > 2 ? 'option-grid' : ''}">
        ${q.options.map((opt, oi) => `
          <button class="option-btn" id="opt-${idx}-${oi}" data-qi="${idx}" data-oi="${oi}" onclick="selectOption(${idx}, ${oi})">
            <span class="option-label">${opt.label}</span>${opt.text}
          </button>
        `).join('')}
      </div>
      <div class="quiz-nav">
        <button class="btn-prev" onclick="prevQuestion()" ${idx === 0 ? 'disabled' : ''}>前へ</button>
        <button class="btn-next" id="next-${idx}" onclick="nextQuestion()">
          ${idx === QUESTIONS.length - 1 ? '結果を召喚する ✨' : '次へ ➔'}
        </button>
      </div>
    `;
        quizMain.appendChild(div);
    });
}

function selectOption(qi, oi) {
    const q = QUESTIONS[qi];
    document.querySelectorAll(`[id^="opt-${qi}-"]`).forEach(b => b.classList.remove('selected'));
    document.getElementById(`opt-${qi}-${oi}`).classList.add('selected');
    answers[qi] = { scores: q.options[oi].scores, optionIndex: oi };
    document.getElementById(`next-${qi}`).classList.add('enabled');

    // Auto-next for better flow (optional, but keep manual for now as per design)
}

function updateUI() {
    const current = QUESTIONS[currentQ];
    const phase = PHASE_INFO[current.phase];
    const total = QUESTIONS.length;
    const percent = ((currentQ) / total) * 100;

    progressFill.style.width = percent + '%';
    qNumEl.textContent = currentQ + 1;
    progressPhaseEl.textContent = `PHASE ${getPhaseNum(current.phase)} — ${phase.label}`;
    navPhaseLabel.textContent = phase.navLabel;

    // Dots
    ['core', 'work', 'love', 'shadow', 'night'].forEach((p, i) => {
        const dot = document.getElementById(`dot-${i}`);
        if (!dot) return;
        dot.classList.remove('active', 'done');
        const pNum = getPhaseNum(p);
        const curNum = getPhaseNum(current.phase);
        if (pNum === curNum) dot.classList.add('active');
        else if (pNum < curNum) dot.classList.add('done');
    });
}

function getPhaseNum(p) {
    return { core: 1, work: 2, love: 3, shadow: 4, night: 5 }[p];
}

function showPhaseSplash(phase, callback) {
    const info = PHASE_INFO[phase];
    document.getElementById('splash-icon').textContent = info.icon;
    document.getElementById('splash-title').textContent = info.title;
    document.getElementById('splash-sub').textContent = info.sub;
    phaseSplash.classList.add('visible');
    if (phase === 'night') phaseSplash.classList.add('night-splash');
    else phaseSplash.classList.remove('night-splash');

    setTimeout(() => {
        phaseSplash.classList.remove('visible');
        setTimeout(callback, 400);
    }, 1800);
}

function nextQuestion() {
    if (!answers[currentQ]) return;
    const nextIdx = currentQ + 1;

    if (nextIdx >= QUESTIONS.length) {
        showResultLoading();
        return;
    }

    const currentPhase = QUESTIONS[currentQ].phase;
    const nextPhase = QUESTIONS[nextIdx].phase;

    document.getElementById(`q-${currentQ}`).classList.remove('active');

    if (currentPhase !== nextPhase) {
        showPhaseSplash(nextPhase, () => {
            currentQ = nextIdx;
            document.getElementById(`q-${currentQ}`).classList.add('active');
            updateUI();
            window.scrollTo({ top: 0, behavior: 'smooth' });
        });
    } else {
        currentQ = nextIdx;
        document.getElementById(`q-${currentQ}`).classList.add('active');
        updateUI();
        window.scrollTo({ top: 0, behavior: 'smooth' });
    }
}

function prevQuestion() {
    if (currentQ <= 0) return;
    document.getElementById(`q-${currentQ}`).classList.remove('active');
    currentQ--;
    document.getElementById(`q-${currentQ}`).classList.add('active');
    updateUI();
    window.scrollTo({ top: 0, behavior: 'smooth' });
}

function showResultLoading() {
    resultLoading.classList.add('visible');
    const msgs = [
        '魂の深淵を覗いています...',
        'アルカナの断片を繋ぎ合わせています...',
        'あなたの「影」と対話中...',
        '夜の顔をキャラクターに定着させています...',
        'まもなく召喚されます...'
    ];
    let i = 0;
    const tid = setInterval(() => {
        loadingText.textContent = msgs[i % msgs.length];
        i++;
    }, 1200);

    setTimeout(() => {
        clearInterval(tid);
        const result = computeCharacter(answers);
        sessionStorage.setItem('arcana_result', JSON.stringify(result));
        window.location.href = 'result.html';
    }, 6000);
}

// Init
buildQuestions();
updateUI();
