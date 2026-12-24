export type Lang = "ko" | "en";
export type Pair = [string, string];
export type Level = "Beginner" | "Intermediate" | "Advanced";
export const tr = (lang: Lang, p: Pair) => p[lang === "ko" ? 0 : 1];
export interface Program {
  id: string;
  title: string;
  name: Pair;
  intro: Pair;
  category: Pair;
  level: Level;
  min: number;
  max: number;
  minutes: number;
  people: string;
  goal: Pair;
  expressions: string[];
  missions: Pair[];
  image: number;
}
export const programs: Program[] = [
  {
    id: "airport",
    title: "Airport Mission",
    name: ["공항 미션", "Airport Mission"],
    intro: [
      "여권을 들고 공항으로! 체크인부터 입국심사까지 여행 영어를 완성해요.",
      "Grab your passport and master check-in and immigration.",
    ],
    category: ["여행", "Travel"],
    level: "Beginner",
    min: 8,
    max: 99,
    minutes: 40,
    people: "4–12",
    goal: [
      "공항에서 필요한 질문과 응답을 자신 있게 말하기",
      "Confidently ask and answer common airport questions",
    ],
    expressions: [
      "May I see your passport?",
      "I am here on vacation.",
      "Where is my gate?",
    ],
    missions: [
      ["탑승권 발급", "Get your boarding pass"],
      ["입국심사 대답하기", "Answer immigration questions"],
      ["탑승구 찾기", "Find your gate"],
    ],
    image: 0,
  },
  {
    id: "detective",
    title: "Sherlock Mystery",
    name: ["셜록 미스터리", "Sherlock Mystery"],
    intro: [
      "비밀 단서와 증언을 영어로 읽고 사라진 보물을 찾아보세요.",
      "Read clues and interview witnesses to find the missing treasure.",
    ],
    category: ["추리", "Mystery"],
    level: "Intermediate",
    min: 10,
    max: 99,
    minutes: 55,
    people: "4–10",
    goal: [
      "과거 시제와 의문문을 활용해 정보를 추론하기",
      "Infer information using questions and past tense",
    ],
    expressions: [
      "Where were you yesterday?",
      "What did you see?",
      "I found a clue.",
    ],
    missions: [
      ["단서 읽기", "Read the clues"],
      ["증인 인터뷰", "Interview witnesses"],
      ["추리 발표", "Present your theory"],
    ],
    image: 1,
  },
  {
    id: "cafe",
    title: "English Café",
    name: ["잉글리시 카페", "English Café"],
    intro: [
      "향긋한 카페에서 주문하고, 직접 바리스타가 되어 손님을 맞아요.",
      "Order a drink and welcome guests as a barista.",
    ],
    category: ["생활", "Everyday"],
    level: "Beginner",
    min: 7,
    max: 99,
    minutes: 35,
    people: "3–10",
    goal: [
      "정중한 주문과 가격·수량 표현 익히기",
      "Practice polite ordering, prices and quantities",
    ],
    expressions: [
      "I would like a latte.",
      "For here or to go?",
      "How much is it?",
    ],
    missions: [
      ["메뉴 읽기", "Read the menu"],
      ["영어로 주문", "Place an order"],
      ["바리스타 역할", "Role-play a barista"],
    ],
    image: 2,
  },
  {
    id: "space",
    title: "Space Rescue",
    name: ["우주 구조 미션", "Space Rescue"],
    intro: [
      "우주 관제센터의 대원이 되어 영어로 교신하고 구조 미션을 수행해요.",
      "Communicate with mission control and complete a space rescue.",
    ],
    category: ["과학", "Science"],
    level: "Intermediate",
    min: 10,
    max: 99,
    minutes: 50,
    people: "4–12",
    goal: [
      "방향과 절차를 설명하고 협업하기",
      "Explain directions and procedures as a team",
    ],
    expressions: [
      "Mission control, do you copy?",
      "We need oxygen.",
      "Turn left at the module.",
    ],
    missions: [
      ["관제 메시지 해독", "Decode the control message"],
      ["구조 경로 안내", "Guide the rescue route"],
      ["임무 보고", "Report the mission results"],
    ],
    image: 3,
  },
  {
    id: "news",
    title: "Global News Studio",
    name: ["글로벌 뉴스 스튜디오", "Global News Studio"],
    intro: [
      "기자와 앵커가 되어 직접 영어 뉴스를 제작하고 발표해요.",
      "Write, report and present your own English news.",
    ],
    category: ["미디어", "Media"],
    level: "Advanced",
    min: 13,
    max: 99,
    minutes: 60,
    people: "4–12",
    goal: [
      "핵심 사실을 요약하고 논리적으로 발표하기",
      "Summarize facts and present them clearly",
    ],
    expressions: [
      "Here is our top story.",
      "According to the report…",
      "Back to you.",
    ],
    missions: [
      ["뉴스 소재 선택", "Choose a story"],
      ["기사 작성", "Draft a report"],
      ["뉴스 발표", "Present the broadcast"],
    ],
    image: 4,
  },
  {
    id: "magic",
    title: "Magic English Academy",
    name: ["마법 영어 아카데미", "Magic English Academy"],
    intro: [
      "영어 주문을 해독하고 문장을 조합해 마법학교의 비밀을 풀어요.",
      "Decode enchanted instructions and combine words to solve puzzles.",
    ],
    category: ["창의", "Creative"],
    level: "Beginner",
    min: 7,
    max: 14,
    minutes: 45,
    people: "4–10",
    goal: [
      "어휘와 간단한 명령문 익히기",
      "Learn vocabulary and simple imperatives",
    ],
    expressions: [
      "Open the secret book.",
      "Mix the blue and red liquids.",
      "What happens next?",
    ],
    missions: [
      ["마법 단어 해독", "Decode spell words"],
      ["문장 조합", "Assemble a sentence"],
      ["마법 시연", "Demonstrate your spell"],
    ],
    image: 5,
  },
  {
    id: "market",
    title: "Market Challenge",
    name: ["마켓 챌린지", "Market Challenge"],
    intro: [
      "가상 화폐를 들고 시장을 탐험하며 예산에 맞게 물건을 구매해요.",
      "Explore the market and shop within a virtual budget.",
    ],
    category: ["생활", "Everyday"],
    level: "Beginner",
    min: 8,
    max: 99,
    minutes: 40,
    people: "4–12",
    goal: [
      "수량·가격 표현과 협상 회화 익히기",
      "Practice quantities, prices and negotiation",
    ],
    expressions: [
      "Can I have two apples?",
      "Is there a discount?",
      "Here is your change.",
    ],
    missions: [
      ["장보기 목록 읽기", "Read a shopping list"],
      ["가상 화폐 계산", "Count virtual money"],
      ["영수증 확인", "Check your receipt"],
    ],
    image: 6,
  },
  {
    id: "jurassic",
    title: "Jurassic Explorer",
    name: ["쥐라기 탐험대", "Jurassic Explorer"],
    intro: [
      "고생물학자가 되어 화석을 발견하고 영어로 연구 결과를 설명해요.",
      "Discover fossils and present your findings as a paleontologist.",
    ],
    category: ["과학", "Science"],
    level: "Intermediate",
    min: 9,
    max: 16,
    minutes: 50,
    people: "4–12",
    goal: [
      "관찰과 비교 표현을 영어로 발표하기",
      "Describe observations and comparisons in English",
    ],
    expressions: [
      "This fossil is larger.",
      "It lived millions of years ago.",
      "We discovered a bone.",
    ],
    missions: [
      ["화석 발굴", "Excavate fossils"],
      ["특징 비교", "Compare features"],
      ["연구 발표", "Present findings"],
    ],
    image: 7,
  },
];
export interface Place {
  id: string;
  title: string;
  desc: Pair;
  x: number;
  y: number;
  program?: string;
  icon: string;
}
export const places: Place[] = [
  {
    id: "airport",
    title: "International Airport",
    desc: [
      "모험의 출발점, 여행 영어를 체험하는 공항.",
      "Start your adventure with travel English.",
    ],
    x: 15,
    y: 74,
    program: "airport",
    icon: "✈",
  },
  {
    id: "london",
    title: "London Street",
    desc: [
      "빨간 전화부스와 영국풍 건축이 있는 거리.",
      "A British-inspired street with classic landmarks.",
    ],
    x: 25,
    y: 32,
    program: "market",
    icon: "🏘",
  },
  {
    id: "square",
    title: "Global Town Square",
    desc: [
      "마을의 시계탑과 중앙광장.",
      "The village clock tower and central plaza.",
    ],
    x: 50,
    y: 48,
    icon: "⏰",
  },
  {
    id: "cafe",
    title: "English Café",
    desc: [
      "한 잔의 커피와 함께 시작하는 영어회화.",
      "Practice English over café conversation.",
    ],
    x: 35,
    y: 66,
    program: "cafe",
    icon: "☕",
  },
  {
    id: "detective",
    title: "Detective Agency",
    desc: [
      "비밀스러운 탐정 사무소에서 단서를 찾아요.",
      "Look for clues in a secret detective office.",
    ],
    x: 41,
    y: 20,
    program: "detective",
    icon: "🔎",
  },
  {
    id: "space",
    title: "Space Center",
    desc: ["미래형 우주 관제센터.", "A futuristic mission control center."],
    x: 78,
    y: 18,
    program: "space",
    icon: "🚀",
  },
  {
    id: "news",
    title: "News Studio",
    desc: [
      "직접 앵커가 되어 뉴스를 만들어보세요.",
      "Take the anchor desk and make a news report.",
    ],
    x: 68,
    y: 36,
    program: "news",
    icon: "🎙",
  },
  {
    id: "magic",
    title: "Magic Academy",
    desc: [
      "낯선 문장과 단어로 푸는 마법의 세계.",
      "A world of magical language puzzles.",
    ],
    x: 14,
    y: 14,
    program: "magic",
    icon: "✨",
  },
  {
    id: "jurassic",
    title: "Jurassic Museum",
    desc: [
      "거대한 화석과 고생물학 탐험.",
      "Explore fossils and prehistoric life.",
    ],
    x: 85,
    y: 60,
    program: "jurassic",
    icon: "🦕",
  },
  {
    id: "forest",
    title: "Adventure Forest",
    desc: [
      "영어 안내를 따라 탐험하는 숲길.",
      "Follow English clues through a forest trail.",
    ],
    x: 57,
    y: 82,
    icon: "🌲",
  },
  {
    id: "garden",
    title: "World Landmark Garden",
    desc: [
      "세계 건축을 테마로 꾸민 휴식 정원.",
      "Relax among world-inspired landmarks.",
    ],
    x: 84,
    y: 84,
    icon: "🌷",
  },
  {
    id: "moonlight",
    title: "Moonlight Village",
    desc: [
      "반짝이는 조명으로 꾸며지는 상상의 야경.",
      "An imagined village lit up under the stars.",
    ],
    x: 7,
    y: 48,
    icon: "🌙",
  },
];
export const faqs: { q: Pair; a: Pair }[] = [
  {
    q: ["실제로 방문하거나 예약할 수 있나요?", "Can I actually visit or book?"],
    a: [
      "아니요. 이 웹사이트는 가상의 영어마을을 위한 데모입니다. 예약은 시뮬레이션이며 실제 결제나 방문으로 이어지지 않습니다.",
      "No. This is a fictional village demo. Reservations are simulations only.",
    ],
  },
  {
    q: ["영어를 처음 시작해도 체험할 수 있나요?", "Can beginners participate?"],
    a: [
      "Beginner 프로그램부터 선택해 보세요. 각 프로그램에는 난이도와 핵심 영어 표현이 표시됩니다.",
      "Choose Beginner programs. Every program lists its level and useful expressions.",
    ],
  },
  {
    q: [
      "디지털 여권은 어떻게 이용하나요?",
      "How does the digital passport work?",
    ],
    a: [
      "닉네임을 등록하고 미션 완료 스탬프를 모으세요. 기록은 사용 중인 브라우저에 저장됩니다.",
      "Enter a nickname and collect mission stamps. Progress stays in your browser.",
    ],
  },
  {
    q: ["개인정보가 수집되나요?", "Is personal information collected?"],
    a: [
      "이 데모는 회원가입이나 서버 전송을 하지 않습니다. 진행 기록과 닉네임은 브라우저에만 저장됩니다.",
      "No sign-up or server submission occurs. Nicknames and progress are stored locally.",
    ],
  },
  {
    q: ["예약을 취소할 수 있나요?", "Can I cancel a reservation?"],
    a: [
      "예약은 실제로 접수되지 않습니다. 완료 화면에서 새 예약 시뮬레이션을 시작할 수 있습니다.",
      "No real reservation is created. You can start a new simulation at any time.",
    ],
  },
];
export interface Question {
  level: Level;
  kind: Pair;
  prompt: Pair;
  answers: string[];
  correct: number;
  explanation: Pair;
}
const q = (
  level: Level,
  kind: Pair,
  prompt: Pair,
  answers: string[],
  correct: number,
  explanation: Pair,
): Question => ({ level, kind, prompt, answers, correct, explanation });
export const questions: Question[] = [
  q(
    "Beginner",
    ["상황별 회화", "Conversation"],
    ["카페에서 정중하게 차를 주문하려면?", "How do you politely order tea?"],
    ["Give me tea.", "I would like a tea, please.", "I am tea.", "Where tea?"],
    1,
    [
      "I would like는 정중한 요청 표현이에요.",
      "I would like is a polite request.",
    ],
  ),
  q(
    "Beginner",
    ["단어", "Vocabulary"],
    ["탑승권을 영어로?", "What is a boarding document called?"],
    ["Receipt", "Boarding pass", "Menu", "Ticket office"],
    1,
    ["Boarding pass는 탑승권입니다.", "A boarding pass lets you board."],
  ),
  q(
    "Beginner",
    ["빈칸 채우기", "Fill in the blank"],
    ["How ___ is it?", "How ___ is it?"],
    ["many", "much", "long", "far"],
    1,
    ["가격을 물을 때 How much를 씁니다.", "Use how much to ask about price."],
  ),
  q(
    "Beginner",
    ["문장 순서", "Sentence order"],
    [
      "올바른 문장 배열을 선택하세요: like / I / coffee",
      "Choose the correct order: like / I / coffee",
    ],
    ["Coffee I like.", "Like coffee I.", "I like coffee.", "I coffee like."],
    2,
    [
      "기본 어순은 주어 + 동사 + 목적어입니다.",
      "Basic order: subject + verb + object.",
    ],
  ),
  q(
    "Beginner",
    ["객관식", "Multiple choice"],
    ["Where is the gate?의 의미는?", "What does “Where is the gate?” ask?"],
    ["가격 / price", "장소 / location", "시간 / time", "이름 / name"],
    1,
    ["Where는 장소를 묻는 의문사입니다.", "Where asks about location."],
  ),
  q(
    "Intermediate",
    ["상황별 회화", "Conversation"],
    [
      "탐정이 어제 어디에 있었는지 물으려면?",
      "How would a detective ask about yesterday?",
    ],
    [
      "Where are you yesterday?",
      "Where were you yesterday?",
      "Where did you yesterday?",
      "Where you was?",
    ],
    1,
    ["과거의 상태에는 were를 사용합니다.", "Use were for a past state."],
  ),
  q(
    "Intermediate",
    ["단어", "Vocabulary"],
    ["clue의 의미는?", "What does clue mean?"],
    [
      "증거가 되는 단서 / hint",
      "계산서 / bill",
      "신분증 / ID",
      "선택 / choice",
    ],
    0,
    ["clue는 추리의 단서입니다.", "A clue is a hint or piece of evidence."],
  ),
  q(
    "Intermediate",
    ["빈칸", "Fill in"],
    [
      "If we hurry, we ___ catch the train.",
      "If we hurry, we ___ catch the train.",
    ],
    ["can", "was", "did", "has"],
    0,
    ["can은 가능성을 표현합니다.", "Can expresses possibility."],
  ),
  q(
    "Intermediate",
    ["문장 순서", "Sentence order"],
    [
      "올바른 문장: you / what / see / did",
      "Correct order: you / what / see / did",
    ],
    [
      "What you did see?",
      "What did you see?",
      "Did what see you?",
      "You what did see?",
    ],
    1,
    [
      "의문사 + did + 주어 + 동사원형입니다.",
      "Question word + did + subject + base verb.",
    ],
  ),
  q(
    "Intermediate",
    ["객관식", "Multiple choice"],
    [
      "This fossil is larger than that one.은 무엇을 표현하나요?",
      "What does this fossil is larger than that one express?",
    ],
    [
      "요청 / request",
      "비교 / comparison",
      "가정 / hypothesis",
      "명령 / command",
    ],
    1,
    ["비교급 larger than을 사용합니다.", "Larger than makes a comparison."],
  ),
  q(
    "Advanced",
    ["상황별 회화", "Conversation"],
    [
      "뉴스에서 보도 출처를 밝히는 가장 자연스러운 표현은?",
      "Which phrase attributes a news source?",
    ],
    [
      "According to the report…",
      "In the report to…",
      "The report is according…",
      "For reporting…",
    ],
    0,
    ["According to는 출처를 나타냅니다.", "According to attributes a source."],
  ),
  q(
    "Advanced",
    ["단어", "Vocabulary"],
    [
      "substantial의 가장 가까운 뜻은?",
      "Choose the closest meaning of substantial.",
    ],
    ["minor", "considerable", "temporary", "uncertain"],
    1,
    [
      "상당한, 실질적인이라는 뜻입니다.",
      "Substantial means considerable or significant.",
    ],
  ),
  q(
    "Advanced",
    ["빈칸", "Fill in"],
    [
      "Had we known earlier, we ___ have acted differently.",
      "Had we known earlier, we ___ have acted differently.",
    ],
    ["will", "would", "had", "can"],
    1,
    [
      "과거 사실의 반대 가정에는 would have를 사용합니다.",
      "Use would have for a past counterfactual.",
    ],
  ),
  q(
    "Advanced",
    ["문장 순서", "Sentence order"],
    ["올바른 도치 문장을 선택하세요.", "Choose the correct inverted sentence."],
    [
      "Never I have seen this.",
      "Never have I seen this.",
      "Have never I seen this.",
      "I never seen have this.",
    ],
    1,
    [
      "부정어가 문두에 오면 조동사와 주어가 도치됩니다.",
      "A fronted negative triggers subject–auxiliary inversion.",
    ],
  ),
  q(
    "Advanced",
    ["객관식", "Multiple choice"],
    [
      "“The findings remain inconclusive.”의 뜻은?",
      "What does “The findings remain inconclusive” mean?",
    ],
    [
      "결과가 확정적임 / definitive",
      "결과가 아직 불확실함 / not definitive",
      "결과가 조작됨 / fabricated",
      "결과가 삭제됨 / deleted",
    ],
    1,
    [
      "inconclusive는 결정적이지 않다는 뜻입니다.",
      "Inconclusive means not leading to a definite conclusion.",
    ],
  ),
];
