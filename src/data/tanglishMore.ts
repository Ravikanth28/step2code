/**
 * More for the Tamil slide lessons (see tanglish.ts): the "how it works" slide, what memory, the
 * condition check and the output look like after each code step, and a one-question test.
 * `state[i]` belongs to `steps[i]` in tanglish.ts.
 */
export interface StepState {
  /** every variable and its value after this step (name, value) */
  mem?: [string, string][];
  /** a condition checked at this step, and its answer */
  check?: [string, boolean];
  /** everything printed so far */
  out?: string;
}
export interface TamilMore {
  /** "how it works": 3 short steps, shown as a timeline */
  how: string[];
  howTa: string;
  state: StepState[];
  quiz: { q: string; qTa: string; options: string[]; answer: number; why: string };
}

export const TAMIL_MORE: Record<string, TamilMore> = {
  // ---------------- Module 1
  'what-is-a-program': {
    how: ['Neenga C language la code ezhudhureenga.', 'Compiler adha computer ku puriyura machine code (0, 1) ah maathum.', 'Computer mela irundhu keela ovvoru line ah run panni output kudukkum.'],
    howTa: 'முதல்ல நீங்க சி லாங்குவேஜ்ல கோட் எழுதுறீங்க. அப்புறம் கம்பைலர் அதை கம்ப்யூட்டருக்கு புரியற மெஷின் கோடா மாத்தும். கடைசில கம்ப்யூட்டர் மேல இருந்து கீழ ஒவ்வொரு லைனா ரன் பண்ணி அவுட்புட் கொடுக்கும்.',
    state: [{ out: 'Step 1: Paal edu' }, { out: 'Step 1: Paal edu\nStep 2: Tea thool podu' }, { out: 'Step 1: Paal edu\nStep 2: Tea thool podu\nStep 3: Kothikka vidu' }, { out: 'Step 1: Paal edu\nStep 2: Tea thool podu\nStep 3: Kothikka vidu' }],
    quiz: { q: 'Program la steps oda order maarinaa enna aagum?', qTa: 'ப்ரோக்ராம்ல ஸ்டெப்ஸோட ஆர்டர் மாறினா என்ன ஆகும்?', options: ['Computer thaane correct pannidum', 'Output um maarum, thappa varum', 'Onnum aagaadhu'], answer: 1, why: 'Computer naama ezhudhuna order la dhaan run pannum: order maarinaa output um maarum.' },
  },
  'how-a-computer-works': {
    how: ['Keyboard la type pannura input RAM ku pogum.', 'CPU RAM la irundhu values eduthu kanakku podum.', 'Result RAM la store aagi, screen ku output aa varum.'],
    howTa: 'கீபோர்டுல டைப் பண்ற இன்புட் ரேமுக்கு போகும். சிபியு ரேம்ல இருந்து வேல்யூஸ் எடுத்து கணக்கு போடும். ரிசல்ட் ரேம்ல ஸ்டோர் ஆகி, ஸ்கிரீனுக்கு அவுட்புட்டா வரும்.',
    state: [{ mem: [['a', '5'], ['b', '3']] }, { mem: [['a', '5'], ['b', '3'], ['sum', '8']] }, { mem: [['a', '5'], ['b', '3'], ['sum', '8']], out: '8' }],
    quiz: { q: 'Program run aagumbodhu values enga store aagum?', qTa: 'ப்ரோக்ராம் ரன் ஆகும்போது வேல்யூஸ் எங்க ஸ்டோர் ஆகும்?', options: ['Monitor la', 'RAM (memory) la', 'Keyboard la'], answer: 1, why: 'Run aagumbodhu values RAM la irukkum. Program mudinjaa adhu poidum.' },
  },
  'structure-of-c': {
    how: ['Preprocessor first `#include` line ah paarthu `stdio.h` ah serkkum.', 'Compiler `main()` la irundhu code ah translate pannum.', 'Run pannumbodhu `main()` kulla irukkura lines order la nadakkum, `return 0` la mudiyum.'],
    howTa: 'முதல்ல ப்ரீப்ராசசர் இன்க்ளூட் லைன பாத்து ஸ்டூடியோ டாட் ஹெச் ஃபைல சேர்க்கும். அப்புறம் கம்பைலர் கோட மெஷின் கோடா மாத்தும். ரன் பண்ணும்போது மெயின்க்குள்ள இருக்கற லைன்ஸ் ஆர்டர்ல நடக்கும், ரிட்டர்ன் சீரோல முடியும்.',
    state: [{}, {}, { out: 'Hello, World!' }, { out: 'Hello, World!' }, { out: 'Hello, World!' }],
    quiz: { q: 'C program enga irundhu run aaga start aagum?', qTa: 'சி ப்ரோக்ராம் எங்க இருந்து ரன் ஆக ஸ்டார்ட் ஆகும்?', options: ['#include line la', 'main() function la', 'Kadaisi line la'], answer: 1, why: 'Ovvoru C program um main() la dhaan start aagum.' },
  },
  'data-types': {
    how: ['Ovvoru type kum memory la oru size: `char` 1 byte, `int` 4, `float` 4, `double` 8 bytes.', 'Type paathu dhaan computer box la enna maadhiri value vaikkalaam nu mudivu pannum.', 'Sariyaana type choose pannaa value correct ah irukkum, memory um waste aagaadhu.'],
    howTa: 'ஒவ்வொரு டைப்புக்கும் மெமரில ஒரு சைஸ் இருக்கு. கேர் ஒரு பைட், இன்ட் நாலு பைட், ஃப்ளோட் நாலு பைட், டபுள் எட்டு பைட். டைப்ப பாத்துதான் பாக்ஸ்ல என்ன மாதிரி வேல்யூ வைக்கலாம்னு கம்ப்யூட்டர் முடிவு பண்ணும்.',
    state: [{ mem: [['age', '19']] }, { mem: [['age', '19'], ['price', '49.5']] }, { mem: [['age', '19'], ['price', '49.5'], ['pi', '3.14159265']] }, { mem: [['age', '19'], ['price', '49.5'], ['pi', '3.14159265'], ['grade', "'A'"]] }, { mem: [['age', '19'], ['price', '49.5'], ['pi', '3.14159265'], ['grade', "'A'"]], out: '19 49.5 3.141593 A' }],
    quiz: { q: 'Price 49.50 store panna endha type best?', qTa: 'விலை நாப்பத்தொம்பது ஐம்பது ஸ்டோர் பண்ண எந்த டைப் சரி?', options: ['int', 'char', 'float'], answer: 2, why: 'Decimal number ku float (or double). int la .50 poidum.' },
  },
  variables: {
    how: ['`int marks;` sonna RAM la "marks" nu oru box create aagum.', '`marks = 85;` box kulla 85 podum.', 'Peyar sonna podhum: computer adhoda box ah kandupidichu value edukkum.'],
    howTa: 'இன்ட் மார்க்ஸ்னு சொன்னா, ரேம்ல மார்க்ஸ்னு ஒரு பாக்ஸ் உருவாகும். மார்க்ஸ் ஈக்வல் எண்பத்தஞ்சுன்னா, பாக்ஸுக்குள்ள எண்பத்தஞ்சு போகும். பேர் சொன்னா போதும், கம்ப்யூட்டர் அந்த பாக்ஸ கண்டுபிடிச்சு வேல்யூ எடுக்கும்.',
    state: [{ mem: [['marks', '?']] }, { mem: [['marks', '85']] }, { mem: [['marks', '85']], out: '85' }, { mem: [['marks', '92']], out: '85' }, { mem: [['marks', '92']], out: '85\n92' }],
    quiz: { q: 'x = 5; apram x = 9; ippo x oda value enna?', qTa: 'எக்ஸ் ஈக்வல் அஞ்சு, அப்புறம் எக்ஸ் ஈக்வல் ஒம்பது. இப்போ எக்ஸோட வேல்யூ என்ன?', options: ['5', '9', '14'], answer: 1, why: 'Pudhu value pottaa pazhaya value poidum. Adhanaala 9.' },
  },
  'format-specifiers': {
    how: ['`printf` string ah left la irundhu right ah padikkum.', '`%` varumbodhu, comma ku apram irukkura adutha value ah eduthu andha format la maathum.', '`%.2f` maadhiri precision kudutha decimal azhaga 2 digit la varum.'],
    howTa: 'பிரிண்ட்எஃப் ஸ்ட்ரிங்க லெஃப்ட்ல இருந்து ரைட்டா படிக்கும். பர்சன்ட் வரும்போது, கமாவுக்கு அப்புறம் இருக்கற அடுத்த வேல்யூவ எடுத்து அந்த ஃபார்மட்ல மாத்தும். பர்சன்ட் பாயின்ட் டூ எஃப்னா ரெண்டு டெசிமல் டிஜிட்ஸ்ல வரும்.',
    state: [{ mem: [['qty', '3'], ['rate', '12.5'], ['size', "'M'"], ['name', '"Ravi"']] }, { mem: [['qty', '3'], ['rate', '12.5'], ['size', "'M'"], ['name', '"Ravi"']], out: 'Ravi: 3 x 12.50 (M)' }, { mem: [['qty', '3'], ['rate', '12.5'], ['size', "'M'"], ['name', '"Ravi"']], out: 'Ravi: 3 x 12.50 (M)' }],
    quiz: { q: 'char value print panna endha specifier?', qTa: 'கேர் வேல்யூ பிரிண்ட் பண்ண எந்த ஸ்பெசிஃபையர்?', options: ['%d', '%c', '%f'], answer: 1, why: '%c = character. %d int ku, %f float ku.' },
  },
  printf: {
    how: ['`printf` quotes kulla irukkura text ah screen ku anuppum.', '`%d` paatha udane, variable value ah andha idathula podum.', '`\\n` varumbodhu cursor adutha line ku pogum.'],
    howTa: 'பிரிண்ட்எஃப் கோட்ஸுக்குள்ள இருக்கற டெக்ஸ்ட்ட ஸ்கிரீனுக்கு அனுப்பும். பர்சன்ட் டி பாத்ததும், வேரியபிள் வேல்யூவ அந்த இடத்துல போடும். பேக்ஸ்லாஷ் என் வரும்போது கர்சர் அடுத்த லைனுக்கு போகும்.',
    state: [{ mem: [['total', '250']], out: 'Welcome to Step2Code' }, { mem: [['total', '250']], out: 'Welcome to Step2Code\nTotal: Rs 250' }, { mem: [['total', '250']], out: 'Welcome to Step2Code\nTotal: Rs 250\nThank you!' }],
    quiz: { q: 'printf("Hi"); printf("Bye"); output enna?', qTa: 'ஹாய், பை ரெண்டையும் பேக்ஸ்லாஷ் என் இல்லாம பிரிண்ட் பண்ணா அவுட்புட் என்ன?', options: ['Hi, Bye thani lines la', 'HiBye', 'Bye Hi'], answer: 1, why: '\\n illaadhadhaala rendum ore line la ottikittu varum: HiBye.' },
  },
  scanf: {
    how: ['`scanf` program ah pause panni, user Enter press pannura varai wait pannum.', 'Type panna text ah `%d` paathu number aa maathum.', '`&people` address ku poi andha number ah box la vaikkum.'],
    howTa: 'ஸ்கேன்எஃப் ப்ரோக்ராம நிறுத்தி, யூசர் என்டர் அழுத்தற வரைக்கும் காத்திருக்கும். டைப் பண்ண டெக்ஸ்ட்ட நம்பரா மாத்தும். அப்புறம் பீப்பிள் அட்ரஸுக்கு போய் அந்த நம்பர பாக்ஸ்ல வைக்கும்.',
    state: [{ mem: [['people', '?']] }, { mem: [['people', '?']], out: 'Evlo per? ' }, { mem: [['people', '3']], out: 'Evlo per? 3' }, { mem: [['people', '3']], out: 'Evlo per? 3\nTicket: 360' }],
    quiz: { q: 'scanf("%d", &n); la & enna pannum?', qTa: 'ஸ்கேன்எஃப்ல ஆம்பர்சன்ட் என்ன செய்யும்?', options: ['Number ah double pannum', 'n oda address ah kudukkum', 'Screen la print pannum'], answer: 1, why: '& = address. scanf ku value ah enga vaikkanum nu adhu sollum.' },
  },

  // ---------------- Module 2
  'what-is-an-operator': {
    how: ['Operator onnu or rendu operands ah eduthukum.', 'Andha operator oda velaiya pannum: kootu, compare, assign…', 'Kidaikkura result ah store pannalaam or print pannalaam.'],
    howTa: 'ஆபரேட்டர் ஒண்ணு இல்லன்னா ரெண்டு ஆபரண்ட்ஸ எடுத்துக்கும். அந்த ஆபரேட்டரோட வேலைய செய்யும். கூட்டுறது, கம்பேர் பண்றது, வேல்யூ வைக்கிறது. கிடைக்கற ரிசல்ட்ட ஸ்டோர் பண்ணலாம், இல்லன்னா பிரிண்ட் பண்ணலாம்.',
    state: [{ mem: [['a', '5'], ['b', '3']] }, { mem: [['a', '5'], ['b', '3'], ['sum', '8']] }, { mem: [['a', '5'], ['b', '3'], ['sum', '8'], ['big', '1']], check: ['a > b', true] }],
    quiz: { q: 'a + b la operands edhu?', qTa: 'ஏ ப்ளஸ் பி ல ஆபரண்ட்ஸ் எது?', options: ['+', 'a and b', '='], answer: 1, why: 'a, b values dhaan operands. + dhaan operator.' },
  },
  'arithmetic-operators': {
    how: ['Rendu `int` ah divide pannaa CPU decimal part ah vettidum.', '`%` operator bhaagam ah vittuttu meedhi mattum kudukkum.', 'Oru operand decimal aa irundhaa result um decimal aa varum.'],
    howTa: 'ரெண்டு இன்ட்ட டிவைட் பண்ணா, சிபியு டெசிமல் பார்ட்ட வெட்டிடும். பர்சன்ட் ஆபரேட்டர் மீதிய மட்டும் கொடுக்கும். ஒரு நம்பர் டெசிமலா இருந்தா ரிசல்ட்டும் டெசிமலா வரும்.',
    state: [{ mem: [['choc', '17'], ['friends', '5']], out: '3' }, { mem: [['choc', '17'], ['friends', '5']], out: '3\n2' }, { mem: [['choc', '17'], ['friends', '5']], out: '3\n2\n3.5' }],
    quiz: { q: '10 % 3 = ?', qTa: 'பத்து மாட் மூணு என்ன?', options: ['3', '1', '3.33'], answer: 1, why: '10 ah 3 la divide pannaa 3 bhaagam, meedhi 1. % meedhi ah kudukkum.' },
  },
  'relational-logical': {
    how: ['Relational operator compare panni 1 (true) or 0 (false) tharum.', '`&&` la first condition false aa irundhaa second ah check kooda pannaadhu.', '`||` la first true aa irundhaa podhum, second ah paakkaadhu.'],
    howTa: 'ரிலேஷனல் ஆபரேட்டர் கம்பேர் பண்ணி ஒண்ணு இல்லன்னா சீரோ தரும். அண்ட்ல முதல் கண்டிஷன் ஃபால்ஸா இருந்தா, ரெண்டாவத செக் கூட பண்ணாது. ஆர்ல முதல் கண்டிஷன் ட்ரூவா இருந்தா போதும்.',
    state: [{ mem: [['age', '20'], ['ticket', '1']], check: ['age >= 18', true], out: '1' }, { mem: [['age', '20'], ['ticket', '1']], check: ['age >= 18 && ticket', true], out: '1\n1' }, { mem: [['age', '20'], ['ticket', '1']], check: ['!ticket', false], out: '1\n1\n0' }],
    quiz: { q: '(5 > 3) && (2 > 4) = ?', qTa: 'அஞ்சு மூணை விட பெரிசு, அண்ட், ரெண்டு நாலை விட பெரிசு. ரிசல்ட் என்ன?', options: ['1 (true)', '0 (false)'], answer: 1, why: '2 > 4 false. && ku rendum true aaganum, adhanaala 0.' },
  },
  'assignment-operators': {
    how: ['`=` right side ah first calculate pannum.', 'Apram result ah left side box la podum: pazhaya value poidum.', '`+=` maadhiri shortcut pazhaya value eduthu, kanakku pottu, adhe box la thirumbi vaikkum.'],
    howTa: 'ஈக்வல், ரைட் சைட முதல்ல கணக்கு போடும். அப்புறம் ரிசல்ட்ட லெஃப்ட் சைடு பாக்ஸ்ல போடும். ப்ளஸ் ஈக்வல் மாதிரி ஷார்ட்கட், பழைய வேல்யூவ எடுத்து கணக்கு போட்டு அதே பாக்ஸ்ல திரும்ப வைக்கும்.',
    state: [{ mem: [['money', '120']] }, { mem: [['money', '70']] }, { mem: [['money', '140']] }],
    quiz: { q: 'x = 10; x -= 4; ippo x = ?', qTa: 'எக்ஸ் பத்து, அப்புறம் எக்ஸ் மைனஸ் ஈக்வல் நாலு. இப்போ எக்ஸ் என்ன?', options: ['4', '6', '14'], answer: 1, why: 'x -= 4 na x = x - 4 = 10 - 4 = 6.' },
  },
  'increment-decrement': {
    how: ['`x++`: expression ku pazhaya value ah kuduthutu, apram x ah 1 koottum.', '`++x`: first x ah 1 koottitu, pudhu value ah kudukkum.', '`x--` / `--x` um adhe maadhiri, aana 1 kuraikkum.'],
    howTa: 'எக்ஸ் ப்ளஸ் ப்ளஸ், பழைய வேல்யூவ கொடுத்துட்டு அப்புறம் ஒண்ணு கூட்டும். ப்ளஸ் ப்ளஸ் எக்ஸ், முதல்ல ஒண்ணு கூட்டிட்டு புது வேல்யூவ கொடுக்கும். மைனஸ் மைனஸும் அதே மாதிரி, ஆனா ஒண்ணு குறைக்கும்.',
    state: [{ mem: [['token', '6'], ['now', '5']] }, { mem: [['token', '7'], ['now', '5'], ['next', '7']] }, { mem: [['token', '7'], ['now', '5'], ['next', '7']], out: '5 7 7' }],
    quiz: { q: 'x = 3; y = x++; ippo y = ?', qTa: 'எக்ஸ் மூணு. ஒய் ஈக்வல் எக்ஸ் ப்ளஸ் ப்ளஸ். ஒய் என்ன?', options: ['3', '4'], answer: 0, why: 'x++ pazhaya value 3 ah kudukkum, apram dhaan x 4 aagum.' },
  },
  'operator-precedence': {
    how: ['Compiler expression ah precedence paathu group pannum.', 'Brackets first, apram `* / %`, apram `+ -`.', 'Same priority operators left la irundhu right ah calculate aagum.'],
    howTa: 'கம்பைலர் எக்ஸ்பிரஷன ப்ரெசிடென்ஸ் பாத்து குரூப் பண்ணும். பிராக்கெட் முதல்ல, அப்புறம் பெருக்கல் வகுத்தல், அப்புறம் கூட்டல் கழித்தல். ஒரே லெவல்னா லெஃப்ட்ல இருந்து ரைட்.',
    state: [{ mem: [['r1', '14']] }, { mem: [['r1', '14'], ['r2', '20']] }, { mem: [['r1', '14'], ['r2', '20'], ['avg', '85']] }],
    quiz: { q: '10 - 2 * 3 = ?', qTa: 'பத்து மைனஸ் ரெண்டு இன்டு மூணு, என்ன வரும்?', options: ['24', '4', '16'], answer: 1, why: '* first: 2 * 3 = 6, apram 10 - 6 = 4.' },
  },

  // ---------------- Module 3
  'what-is-a-condition': {
    how: ['Program condition ah check pannum: answer 1 (true) or 0 (false).', 'True na andha block kulla pogum.', 'False na block ah skip panni adutha line ku pogum.'],
    howTa: 'ப்ரோக்ராம் கண்டிஷன செக் பண்ணும். பதில் ட்ரூ இல்லன்னா ஃபால்ஸ். ட்ரூன்னா அந்த பிளாக்குக்குள்ள போகும். ஃபால்ஸ்னா பிளாக்க ஸ்கிப் பண்ணிட்டு அடுத்த லைனுக்கு போகும்.',
    state: [{ mem: [['rain', '1']] }, { mem: [['rain', '1']], check: ['rain == 1', true] }, { mem: [['rain', '1']], check: ['rain == 1', true], out: 'Kudai edu' }, { mem: [['rain', '1']], out: 'Kudai edu\nSchool ku po' }],
    quiz: { q: 'Oru condition oda answer enna enna aagalaam?', qTa: 'ஒரு கண்டிஷனோட பதில் என்னென்ன ஆகலாம்?', options: ['True or false mattum', 'Endha number venaalum', 'Oru text'], answer: 0, why: 'Condition answer true (1) or false (0) mattum dhaan.' },
  },
  'writing-conditions': {
    how: ['Range ku: lower limit check `&&` upper limit check.', 'Choices ku: ovvonnaa `==` vachu check panni `||` la join.', 'Opposite venum na `!` use pannu, illa operator ah maathu (`>` → `<=`).'],
    howTa: 'ரேஞ்சுக்கு, கீழ் லிமிட் செக்கும் மேல் லிமிட் செக்கும் அண்ட் வச்சு சேர்க்கணும். சாய்ஸஸுக்கு, ஒவ்வொண்ணா ஈக்வல் ஈக்வல் வச்சு செக் பண்ணி ஆர் வச்சு சேர்க்கணும். எதிர் வேணும்னா நாட் யூஸ் பண்ணுங்க.',
    state: [{ mem: [['marks', '72'], ['day', '7']], check: ['marks >= 40 && marks <= 100', true], out: '1' }, { mem: [['marks', '72'], ['day', '7']], check: ['day == 6 || day == 7', true], out: '1\n1' }, { mem: [['marks', '72'], ['day', '7']], check: ['!(marks > 90)', true], out: '1\n1\n1' }],
    quiz: { q: 'Age 13 la irundhu 19 varai (teen) nu check panna?', qTa: 'வயசு பதிமூணுல இருந்து பத்தொம்பது வரைக்கும்னு செக் பண்ண எது சரி?', options: ['age >= 13 || age <= 19', 'age >= 13 && age <= 19', '13 <= age <= 19'], answer: 1, why: 'Range ku rendu condition um true aaganum: && dhaan.' },
  },
  'if-else': {
    how: ['`if` condition ah check pannum.', 'True na `if` block, false na `else` block: rendula onnu mattum.', 'Block mudinjadhum program adutha line la continue aagum.'],
    howTa: 'இஃப் கண்டிஷன செக் பண்ணும். ட்ரூன்னா இஃப் பிளாக், ஃபால்ஸ்னா எல்ஸ் பிளாக். ரெண்டுல ஒண்ணு மட்டும். பிளாக் முடிஞ்சதும் ப்ரோக்ராம் அடுத்த லைன்ல தொடரும்.',
    state: [{ mem: [['balance', '500'], ['amount', '800']], check: ['balance >= amount', false] }, { mem: [['balance', '500'], ['amount', '800']], check: ['balance >= amount', false] }, { mem: [['balance', '500'], ['amount', '800']], out: 'Insufficient balance' }],
    quiz: { q: 'x = 3; if (x > 5) "A" else "B": output?', qTa: 'எக்ஸ் மூணு. எக்ஸ் அஞ்சை விட பெரிசுன்னா ஏ, இல்லன்னா பி. அவுட்புட் என்ன?', options: ['A', 'B', 'A B'], answer: 1, why: '3 > 5 false, adhanaala else block: B.' },
  },
  'else-if-nested': {
    how: ['Mela irundhu first condition check aagum.', 'False na adutha `else if` ku pogum; true na adhoda block run aagi chain mudiyum.', 'Edhuvum true illa na kadaisi `else` run aagum.'],
    howTa: 'மேல இருந்து முதல் கண்டிஷன் செக் ஆகும். ஃபால்ஸ்னா அடுத்த எல்ஸ் இஃப்க்கு போகும். ட்ரூன்னா அதோட பிளாக் ரன் ஆகி செயின் முடியும். எதுவும் ட்ரூ இல்லன்னா கடைசி எல்ஸ் ரன் ஆகும்.',
    state: [{ mem: [['m', '82']], check: ['m >= 90', false] }, { mem: [['m', '82']], check: ['m >= 75', true], out: 'B' }, { mem: [['m', '82']], out: 'B' }],
    quiz: { q: 'm = 60 na grade enna? (A ≥ 90, B ≥ 75, C ≥ 50)', qTa: 'மார்க் அறுபதுன்னா கிரேடு என்ன?', options: ['B', 'C', 'Fail'], answer: 1, why: '60 >= 90 illa, 60 >= 75 illa, 60 >= 50 aamaa: C.' },
  },
  'switch-case': {
    how: ['`switch` value ah eduthu ovvoru `case` value kooda compare pannum.', 'Match aana case la irundhu run aagum; `break` la switch ah vittu veliya varum.', 'Edhuvum match aagalana `default` run aagum.'],
    howTa: 'ஸ்விட்ச் வேல்யூவ எடுத்து ஒவ்வொரு கேஸ் வேல்யூ கூடவும் கம்பேர் பண்ணும். மேட்ச் ஆன கேஸ்ல இருந்து ரன் ஆகும். பிரேக்ல ஸ்விட்ச விட்டு வெளிய வரும். எதுவும் மேட்ச் ஆகலன்னா டிஃபால்ட் ரன் ஆகும்.',
    state: [{ mem: [['choice', '2']], check: ['choice == 1', false] }, { mem: [['choice', '2']], check: ['choice == 2', true], out: 'Coffee' }, { mem: [['choice', '2']], out: 'Coffee' }, { mem: [['choice', '2'], ['max', '5']], check: ['5 > 3', true], out: 'Coffee' }],
    quiz: { q: 'switch la break marandhaa enna aagum?', qTa: 'ஸ்விட்ச்ல பிரேக் மறந்தா என்ன ஆகும்?', options: ['Error varum', 'Keela irukkura cases um run aagum', 'Program stop aagum'], answer: 1, why: 'break illa na adutha cases um run aagum (fall through).' },
  },
};
