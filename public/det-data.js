// Practice material for the exam section. All texts were written for Englinoza.
// Words and sentences that other pages also use (games and the mistakes list). The rest of the exam
// material is in exam-data.js, which only /det/ loads.
const detData={
 // Checked against a 275,000-word English list: none of these exist.
 fake:`flanter grobish thorpen plinter mestable cradish vornal stelper quendle trellick marnish dolver prosten harbent cloidal feskin tornable skerrow nubbert planteous drevity sloathe crispion gravent bliskory hestrel ampent corvish delluge spondent wrackle flimber yorten pastule grinsome lurbid tressary mungle bristow caltern fervish joustle lamment morrish nettage oblity pernish quillate rostle sarvent tibbage umbrent vastage wendle yarrish abstrive benchant convolish disperve eldrant fornable gentrish helvent kelvant mendate notrify overtand prefence quistic recondent subvance tranquive unvoyed verbish wistern`.split(' '),
 // Other fake words: easier to reject, and harder because they are built from real parts.
 easyFake:'wantle fleeb thurty bramp plunty glorb snaff tebble mirble drimp wobe clett frosk bletter shoffer grimpy'.split(' '),
 hardFake:'disattentive unforgetness overachance contributal informance persuadent inventful analytive economous preservement suspicionate hospitalic attractment believance perceptment harmonate rejectful curiosive complainment resistful necessious adventurement comfortly translatement ambitional prosperance'.split(' '),
 // sentence with {word} | level 1-4 | arabic meaning | s = a synonym or opposite gives the answer, c = a fixed word pair
 blanks:`The city plans to {reduce} traffic in the centre.|1|يقلّل
She gave a {clear} answer to every question.|1|واضح
We need to {protect} wild animals from hunters.|1|نحمي
The museum is {closed} on Mondays.|1|مغلق
He made an important {decision} last night.|1|قرار
Please {remember} to bring your passport.|1|تذكّر
The train was {delayed} because of the snow.|1|تأخّر
Fresh fruit is good for your {health}.|1|صحّة
The team worked hard to {achieve} its goal.|1|يحقّق
They live in a small {village} near the sea.|1|قرية
Online courses offer more {flexible} schedules.|1|مرنة
The {weather} changed suddenly in the afternoon.|1|الطقس
The company hired an {expert} to solve the problem.|1|خبير
Regular exercise can {improve} your memory.|1|يحسّن
The scientist repeated the {experiment} three times.|2|تجربة
Many species are in danger of {extinction}.|2|انقراض
The new law had an {immediate} effect on prices.|2|فوري
Her research focuses on childhood {behavior}.|2|سلوك
The bridge was built to {withstand} strong winds.|2|يتحمّل
The report provides {evidence} of climate change.|2|دليل
Farmers depend on {reliable} sources of water.|2|موثوقة
He was {reluctant} to share his personal details.|2|متردّد
The two studies reached {similar} conclusions.|2|متشابهة
The museum has a large {collection} of old coins.|2|مجموعة
Tourism is the main {source} of income on the island.|2|مصدر
She {gradually} became more confident in public.|2|تدريجياً
The committee will {announce} its choice tomorrow.|2|تعلن
Small changes can have serious {consequences}.|2|عواقب
The medicine may cause mild side {effects}.|2|آثار
The author {describes} life in a remote village.|2|يصف
A balanced diet should {include} enough protein.|2|يشمل
The findings {contradict} earlier theories.|3|تناقض
The manager tried to {resolve} the dispute quietly.|3|يحلّ
The river has {eroded} the rock over centuries.|3|نحت
The policy was {widely} criticized by economists.|3|على نطاق واسع
Critics question the {validity} of the results.|3|صحّة
The artist drew {inspiration} from ordinary streets.|3|إلهام
Sleep is {essential} for memory formation.|3|أساسي
The drought led to a severe food {shortage}.|3|نقص
The discovery {transformed} our view of the universe.|3|غيّر جذرياً
Volunteers {distributed} blankets to the families.|3|وزّعوا
The speech was brief but {remarkably} persuasive.|3|بشكل لافت
Investors remain {cautious} about the new market.|3|حذرون
The program aims to {alleviate} poverty in rural areas.|3|يخفّف
The witness gave a {coherent} account of the events.|3|مترابطة
Solar panels {convert} sunlight into electricity.|3|تحوّل
It is not cheap; in fact, it is one of the most {expensive} hotels in town.|1|غالية|s
The box looked heavy, but it was surprisingly {light}.|1|خفيف|s
Please make a {list} of everything we need.|1|قائمة|c
She takes good {care} of her younger brother.|1|عناية|c
Some students arrived early, while others came {late}.|1|متأخّرين|s
He was so hungry that he had two plates of {soup}.|1|حساء|
The first film was boring, but the second one was really {exciting}.|2|مثير|s
We should pay {attention} to the safety instructions.|2|انتباه|c
The old road was narrow, so the city built a {wider} one.|2|أوسع|s
Heavy {traffic} makes the journey to work very slow.|2|زحام المرور|c
The company will make a {profit} for the first time this year.|2|ربح|c
At first she refused the offer, but later she {accepted} it.|2|قبلت|s
The instructions were confusing, so the teacher made them {simpler}.|2|أبسط|s
They reached an {agreement} after six hours of talks.|2|اتفاق|c
The plan is still {temporary}; a permanent solution will come later.|3|مؤقّت|s
Far from being generous, the old man was known to be extremely {selfish}.|3|أناني|s
The new evidence casts {doubt} on the official story.|3|شكّاً|c
Drivers who break the law face heavy {fines}.|3|غرامات|c
The two sides are close, but several {obstacles} remain in the way.|3|عقبات|
What began as a minor problem soon became a {major} crisis.|3|كبيرة|s
The research will shed {light} on the causes of the disease.|3|ضوءاً|c
Her first book was praised, whereas the second was harshly {criticized}.|3|انتُقد|s
The minister's vague answer did little to {clarify} the situation.|4|يوضّح|s
Rather than speeding up the process, the new rules only {hindered} it.|4|أعاق|s
The two theories are not contradictory; on the contrary, they are {compatible}.|4|متوافقتان|s
He drew a sharp {distinction} between opinion and fact.|4|تمييز|c
The region is prone to {drought}, so water is stored all year.|4|الجفاف|c
A handful of wealthy families exerted enormous {influence} over the city.|4|نفوذ|c
Her account was so {plausible} that nobody questioned it.|4|معقولة|
The once abundant fish have become increasingly {scarce}.|4|نادرة|s
The findings are {preliminary} and must be confirmed by larger studies.|4|أوّلية|
Prices rose sharply in spring and then {plummeted} in the autumn.|4|انهارت|s`.split('\n').map(r=>r.split('|'))
}
