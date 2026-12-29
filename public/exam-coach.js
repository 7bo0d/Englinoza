// Strategy lessons, short skill drills and phrases for each task type, in our own words.
const coach=(()=>{
 // Drill rows: question|answer|wrong;wrong;wrong|note. A row that starts with > is a sentence to rebuild.
 const lab=(name,ask,text,extra={})=>({name,items:text.trim().split('\n').map(r=>{
  if(r[0]==='>'){const [a,note]=r.slice(1).split('|');return {kind:'order',ask:'رتّب الكلمات لتكوين جملة وصف',a,note}}
  const [q,a,w,note]=r.split('|')
  if(extra.type)return {kind:'type',ask,q,a,note:w}
  if(extra.speak)return {kind:'choice',ask,speak:q,a,opts:[a,...w.split(';')],note}
  const opts=extra.opts||[a,...w.split(';')]
  return {kind:'choice',ask,q:q.replaceAll('\\n','\n'),a,opts,fixed:!!extra.opts,note:extra.opts?w:note}
 })})
 const why=['الأسلوب لا يناسب الشخص','لا يجيب عن الكلام','يخالف الموقف','الضمير يعود لشخص آخر']
 const types={
  select:{graded:'صح أو خطأ. عدم الإجابة قبل انتهاء الوقت يُحسب خطأ، وتزداد الصعوبة كلما أصبت.',
   steps:[['ثانية ١','انطق الكلمة في ذهنك واسأل: هل رأيتها أو سمعتها من قبل؟'],['ثانية ٢','افحص البداية والنهاية: هل الجذر حقيقي؟ وهل تأتي هذه اللاحقة معه فعلاً؟'],['ثانية ٣','اختر «نعم» إذا تعرفها، و«لا» إذا شكلها فقط مألوف. ثم انتقل فوراً.']],
   traps:['كلمة مألوفة بحرف مبدّل أو زائد، مثل thurty بدل thirty.','جذر حقيقي مع لاحقة خاطئة، مثل comfortly بدل comfortably.','التهجئة الأمريكية والبريطانية كلتاهما حقيقية: color وcolour.'],
   lab:lab('محقّق الكلمات','كلمة واحدة فقط صحيحة. أيها؟',`غير صبور|impatient|unpatient;dispatient;impacient|قبل p نستخدم غالباً im-
غير قانوني|illegal|inlegal;unlegal;dislegal|قبل l نستخدم غالباً il-
غير منتظم|irregular|inregular;unregular;disregular|قبل r نستخدم غالباً ir-
يسيء الفهم|misunderstand|missunderstand;disunderstand;ununderstand|البادئة mis- بحرف s واحد
صداقة|friendship|friendment;friendity;friendance|اللاحقة -ship للعلاقات
حزن|sadness|sadity;sadment;sadship|الصفة القصيرة + -ness = اسم
إنجاز|achievement|achievation;acheivement;achieveness|الفعل achieve يأخذ -ment
موثوق|reliable|relyable;reliful;relious|حرف y يتحوّل إلى i
فضول|curiosity|curiousity;curiousment;curiosness|تسقط u من curious
يقوّي|strengthen|strenghten;strongen;enstrong|الاسم strength + en`)},
  blanks:{graded:'صح أو خطأ لكل جملة. تُقبل التهجئة الأمريكية والبريطانية.',
   steps:[['٥ ثوانٍ','اقرأ الجملة كاملة حتى النقطة، ولا تكتب شيئاً بعد.'],['٥ ثوانٍ','ابحث عن الدليل: كلمة مرادفة أو معاكسة، أو كلمة تلازمها دائماً مثل pay attention.'],['٥ ثوانٍ','حدّد نوع الكلمة: قبل الاسم صفة، وبعد الفعل ظرف، وبعد a أو the اسم.'],['٥ ثوانٍ','اكتب وعُدّ الخانات. راجع الجمع وزمن الفعل.']],
   traps:['كلمة معناها مناسب لكن عدد حروفها أكثر أو أقل من الخانات.','نسيان s للجمع أو ed للماضي.','تجاهل but وwhereas وin fact، وهي تكشف أن الكلمة معاكسة.'],
   lab:lab('صيد الدليل','أي كلمة في الجملة تكشف الجواب؟',`The room was dark, so she turned on the li___.|dark|room;she;so|الجواب light، والدليل عكسه dark
He is not lazy; in fact, he is extremely act___.|lazy|he;fact;extremely|الجواب active عكس lazy
Please pay atte_____ to the road signs.|pay|please;road;signs|تلازم ثابت: pay attention
Prices rose in May but fe__ again in June.|rose|May;again;June|الجواب fell عكس rose، والرابط but يؤكّد
The first bag was heavy, whereas the second was li___.|heavy|first;bag;second|الجواب light، والرابط whereas يعني المقارنة
The doctor advised him to gi__ up smoking.|up|doctor;advised;him|فعل مركّب: give up
They carried out an exp_______ in the laboratory.|laboratory|They;an;the|الجواب experiment
Yesterday we vis____ our grandparents.|Yesterday|we;our;grandparents|الماضي visited بسبب Yesterday
The children played qui____ in the garden.|played|children;garden;The|بعد الفعل يأتي ظرف: quietly
It was a small problem at first, but it became a hu__ one.|small|first;became;one|الجواب huge عكس small`)},
  cloze:{graded:'كل كلمة ناقصة تُحسب وحدها، فاملأ كل ما تقدر عليه حتى لو كنت غير متأكد.',
   steps:[['٣٠ ثانية','اقرأ العنوان والجملة الأولى والأخيرة، فهي كاملة وتعطيك الموضوع.'],['دقيقة','املأ الكلمات القصيرة أولاً: the, of, to, and, are, that, with.'],['دقيقة','املأ الكلمات الطويلة. إذا علقت، ابحث عن الكلمة نفسها في العنوان أو في جملة أخرى.'],['٣٠ ثانية','اقرأ النص كله مرة أخيرة. هل كل جملة سليمة؟']],
   traps:['البقاء دقيقة كاملة على كلمة واحدة.','نسيان مطابقة الفعل للفاعل: trees are وtree is.','ترك خانات فارغة. التخمين لا يخصم منك.'],
   lab:lab('الكلمات الصغيرة','أكمل الكلمة الناقصة واكتبها كاملة',`Many people move t_ the city every year.|to|حرف الجر بعد move
Trees protect us fr__ the sun.|from|protect … from
The museum, wh___ opened in 1990, is free.|which|ضمير وصل لغير العاقل بعد فاصلة
She stayed at home bec____ she was ill.|because|سبب
This is one o_ the oldest bridges in the country.|of|one of the + جمع
The water is heated un___ it turns into steam.|until|حتى
The results we__ published last year.|were|جمع في الماضي المبني للمجهول
Some animals sleep during the day, wh___ others hunt.|while|بينما
It is more difficult th__ it looks.|than|بعد المقارنة
The city h__ changed a great deal since then.|has|مضارع تام مع since`,{type:1})},
  dictation:{graded:'كلما اقترب نصّك من الأصل ارتفعت الدرجة. تُحسب الكلمات والإملاء وعلامات الترقيم، ونسيان كلمة أسوأ من خطأ إملائي فيها.',
   steps:[['الاستماع ١','افهم المعنى أولاً، ثم اكتب كل ما تتذكّره.'],['الاستماع ٢','أكمل الناقص، وانتبه للكلمات الخفيفة: a, of, to, have.'],['الاستماع ٣','تابع بعينك ما كتبته كلمةً كلمة.'],['آخر ١٠ ثوانٍ','حرف كبير في البداية، ونقطة أو علامة استفهام في النهاية.']],
   traps:['نسمع should of ونكتبها should have.','ضياع s وed لأنها تلتصق بالكلمة التالية.','ترك كلمة لم تفهمها. اكتب أقرب ما سمعت.'],
   lab:lab('أذن دقيقة','اسمع ثم اختر الجملة المكتوبة بشكل صحيح',`There are fifteen chairs.|There are fifteen chairs.|There are fifty chairs.;There were fifteen chairs.|النبرة في fifteen على المقطع الأخير
He should have called.|He should have called.|He should of called.;He should call.|نسمع of لكنها have
Their car is over there.|Their car is over there.|There car is over their.;They're car is over there.|Their للملكية وthere للمكان
Is it your book?|Is it your book?|It is your book.;Is it you book?|سؤال ينتهي بعلامة استفهام
It's losing its colour.|It's losing its colour.|Its losing it's colour.;It's loosing its colour.|It's = It is، وits للملكية
She works in two offices.|She works in two offices.|She worked in two offices.;She work in too offices.|two رقم وtoo تعني أيضاً
We're leaving on Thursday.|We're leaving on Thursday.|Were leaving on Thursday.;We're living on Tuesday.|leave حرف علّة طويل
I would have told you.|I would have told you.|I would of told you.;I will have told you.|would have + تصريف ثالث`,{speak:1})},
  reading:{graded:'لكل جواب نقطة. في تحديد الجواب تأخذ جزءاً من الدرجة كلما اقترب تحديدك من الجواب الصحيح.',
   steps:[['دقيقة ونصف','أكمل الجمل: املأ ما تعرفه أولاً، ثم استبعد الكلمة التي لا تناسب ما قبلها وما بعدها.'],['دقيقة','أكمل النص: جرّب كل جملة في الفراغ، وتأكد من الضمائر مثل he وthis وthey.'],['دقيقتان','حدّد الجواب: خذ من السؤال كلمة مفتاحية وابحث عن معناها لا عن شكلها، ثم حدّد أقصر جزء يكفي.'],['دقيقة ونصف','الفكرة ثم العنوان: يجب أن يغطّي الجواب النص كله، لا تفصيلاً صغيراً.']],
   traps:['تحديد فقرة كاملة في سؤال «حدّد الجواب».','عنوان صحيح المعلومة لكنه يخصّ فقرة واحدة.','صرف نصف الوقت على الفراغات.'],
   lab:lab('قنّاص الجواب','اختر الجواب الأدق',`Why was the match cancelled? Choose the best highlight.\\n“The match, planned for months, was cancelled because the field was under water.”|the field was under water|The match, planned for months;planned for months, was cancelled;for months|السبب فقط، من غير باقي الجملة
How did she learn the language? Choose the best highlight.\\n“Although she never took a course, she learned Italian by listening to the radio.”|by listening to the radio|she never took a course;she learned Italian;Although she never took a course, she learned Italian|How تطلب الطريقة
“Whales sing to find partners. They also use sound to avoid ships.”\\nWhat does “They” refer to?|whales|partners;ships;songs|الضمير يعود إلى فاعل الجملة السابقة
“The council rejected the plan. This surprised the residents.”\\nWhat surprised the residents?|the rejection of the plan|the plan itself;the council building;the residents’ opinion|This تعود إلى الحدث كله
“___ However, the second attempt was a success.”\\nWhich sentence fits before it?|The first test failed completely.|The team celebrated twice.;The second test was cheap.;Success is important.|However تطلب عكساً قبلها
A text says that chess improves memory, patience and planning.\\nWhich title covers all of it?|How chess trains the mind|Chess and memory;The history of chess;How to win a chess match|العنوان يغطّي كل النقاط
“Few people attended, yet the organisers were satisfied.”\\nWhat is true?|The organisers were happy although attendance was low.|Many people came.;The organisers were disappointed.;The event was cancelled.|yet تعني مع ذلك
Which highlight answers “When did the museum reopen?”\\n“After two years of repairs, the museum opened its doors again in April.”|in April|After two years of repairs;the museum opened its doors;two years|When تطلب الوقت`)},
  listening:{graded:'أكمل الموقف: لكل فكرة صحيحة جزء من الدرجة وتُقبل كلماتك الخاصة. الردود: صح أو خطأ. الملخص: يُصحَّح ككتابة ويؤثر أيضاً على درجة الكتابة.',
   steps:[['الموقف','اسمعه مرتين: من أنا؟ من الطرف الآخر؟ ماذا أريد؟ ثم أكمل الجمل بكلمات بسيطة.'],['قبل كل رد','المقطع يُسمع مرة واحدة. ركّز على آخر سؤال قيل.'],['اختيار الرد','استبعد ما يخالف الموقف، ثم ما أسلوبه غير مناسب، ثم ما ضميره خاطئ.'],['الوقت المتبقي','أعد قراءة المحادثة، فهي تختفي عند الملخص.'],['٧٥ ثانية','ثلاث جمل: من ولماذا، ثم أهم فكرة، ثم الاتفاق النهائي.']],
   traps:['رد يكرّر كلمات السؤال لكنه لا يجيب عنه.','كلام عامّي مع الأستاذ، أو رسمي جداً مع الزميل.','ملخص على شكل نقاط بدل جمل كاملة.'],
   lab:lab('لماذا الرد خطأ؟','ما مشكلة هذا الرد؟',`Professor: “When can you hand in the essay?”\\nYou: “Relax, you’ll get it when you get it.”|الأسلوب لا يناسب الشخص|مع الأستاذ قل: I can hand it in by Monday.
Friend: “Where did you leave your bike?”\\nYou: “My bike is blue and very fast.”|لا يجيب عن الكلام|السؤال عن المكان
Situation: You have never been to the museum.\\nFriend: “Have you seen the new gallery?”\\nYou: “Yes, I go there every weekend.”|يخالف الموقف|المعلومة تناقض الموقف
Friend: “Did your sister enjoy the trip?”\\nYou: “Yes, he loved every minute.”|الضمير يعود لشخص آخر|sister تحتاج she
Classmate: “Shall we meet at six?”\\nYou: “I would be most honoured to accept your invitation, sir.”|الأسلوب لا يناسب الشخص|مع الزميل: Six is fine for me.
Professor: “How is your research going?”\\nYou: “I am going to the library by bus.”|لا يجيب عن الكلام|التكرار الشكلي لكلمة going فخ معروف
Situation: Your exam is tomorrow.\\nFriend: “Are you free tonight?”\\nYou: “Sure, I have nothing important this week.”|يخالف الموقف|عندك امتحان غداً
Librarian: “Do you have your student card?”\\nYou: “Yes, she has it in her bag.”|الضمير يعود لشخص آخر|المقصود أنت: I have it here.`,{opts:why})},
  photo:{graded:'المحتوى، والترابط، والقواعد، والمفردات. الفقرات غير مطلوبة هنا.',
   steps:[['٥ ثوانٍ','حدّد: من؟ أين؟ ماذا يفعل؟'],['٤٠ ثانية','جملة عامة، ثم تفصيلان مع المكان، ثم استنتاج واحد بـ may أو seems.'],['١٥ ثانية','راجع الحرف الكبير والنقطة و is/are.']],
   traps:['تكرار There is في كل جملة.','مقدّمة طويلة لا تصف شيئاً.','ذكر أشياء غير موجودة في الصورة.'],
   lab:lab('ارسم بالكلمات','اختر الأنسب للوصف',`>A woman is reading a book on a wooden bench.|الفاعل + is + فعل ing + المكان
There are high mountains ___ the background.|in|on;at;by|in the background
The man ___ the red hat is selling fruit.|in|on;at;of|in + الملابس
She ___ an umbrella, so it may be raining.|is holding|is hold;are holding;holding|مضارع مستمر لوصف الصورة
>Two children are playing next to a tall tree.|next to تحدّد المكان
Which sentence gives the most detail?|A tall man in a grey suit is waiting beside the door.|There is a man.;I can see a man in the photo.;The man is a man.|صفة + ملابس + فعل + مكان
Which sentence makes a careful guess?|They seem to be colleagues, as they are wearing the same uniform.|They are colleagues named Tom and Ali.;Colleagues are people.;I know they work together.|seem to be + الدليل
Combine: “A boy is running. He is wearing a red shirt.”|A boy who is wearing a red shirt is running.|A boy is running he is wearing a red shirt.;A boy which wearing a red shirt running.;A boy is running, is wearing a red shirt.|who تربط الجملتين`)},
  writing:{graded:'المحتوى، والترابط، والقواعد، والمفردات. يُصحَّح الجزءان معاً، وسؤال المتابعة يأتي عن جانب لم تذكره.',
   steps:[['٣٠ ثانية تحضير','اختر رأياً واحداً، وسببين، ومثالاً. لا تبحث عن الرأي «الصحيح».'],['٤ دقائق','فقرة رأي، ثم فقرة لكل سبب مع مثال، ثم جملة ختام. الهدف نحو ١٢٠ كلمة.'],['دقيقة','راجع: s المفرد، وa/the، والنقاط، وتكرار الكلمات.'],['المتابعة ٣ دقائق','فكرة جديدة لم تذكرها، بنحو ٧٠ كلمة. لا تعد صياغة الجزء الأول.']],
   traps:['الكتابة العامة بلا مثال محدّد.','رابط في بداية كل جملة من غير حاجة.','اختصارات مثل gonna وwanna.'],
   lab:lab('مختبر الروابط','اختر الأنسب للكتابة الرسمية',`Online courses are cheap. ___, they can be taken from anywhere.|Moreover|However;Despite;Because|إضافة فكرة في الاتجاه نفسه
Some people enjoy city life, ___ others prefer the countryside.|whereas|therefore;despite;because|مقارنة
___ the rain, the event was a success.|Despite|Although;However;Because|بعد Despite اسم
___ it was raining, the event was a success.|Although|Despite;However;Because of|بعد Although جملة كاملة
Public transport is cheap. ___, many students rely on it.|As a result|On the other hand;For instance;Although|نتيجة
Many skills can be learned at home. ___, I taught myself to cook.|For example|As a result;However;Whereas|مثال
Which is the strongest opening?|In my view, schools should teach money management because it prevents debt later in life.|Money is money and it is important for all people.;I will write about money and schools.;Yes, I agree with this.|رأي واضح + سبب
Which is the best conclusion?|For these reasons, I believe that free museums would benefit the whole community.|That is all I have to say.;Thank you for reading my answer.;In conclusion, museums are museums.|تلخيص الموقف من غير تكرار
Which sentence adds a real example?|For instance, my cousin found her first job through a volunteer project.|Volunteering is good for many reasons.;There are many examples of this.;Examples are important.|شخص وحدث محدّدان`)},
  talkphoto:{graded:'المحتوى، والترابط، والقواعد، والمفردات، والطلاقة، والنطق. لديك محاولة واحدة.',
   steps:[['٢٠ ثانية تحضير','رتّب جولتك: من الأمام إلى الخلف، أو من اليسار إلى اليمين.'],['أول ١٥ ثانية','جملة عامة: This photo shows…'],['٦٠ ثانية','الأشخاص وما يفعلون، ثم الأشياء ومكانها، ثم الجو العام.'],['آخر ١٥ ثانية','استنتاج: They may be… because…']],
   traps:['التوقّف لأنك نسيت كلمة. صِفها بكلمات أخرى وأكمل.','تكرار I can see في كل جملة.','الصمت قبل انتهاء الوقت.'],
   lab:lab('نسيت الكلمة؟','نسيت الكلمة أثناء الكلام! اختر الوصف الأوضح',`umbrella|something you hold over your head when it rains|a thing that is very useful;you know, that thing;something made in a factory|الوظيفة + الموقف
ladder|a tool you climb to reach high places|a kind of wood;a long thing;something in the garage|الوظيفة أهم من الشكل
stove|the part of the kitchen where people cook food|a hot thing;a white box;something in a house|المكان + الوظيفة
scarf|a long piece of cloth you wear around your neck|a kind of clothes;a winter;something soft|المادة + المكان
suitcase|a large bag you use to carry clothes when you travel|a box for things;a bag;a travel|نوع أعم + استخدام
goalkeeper|the player who tries to stop the ball from going into the net|a football man;someone with gloves;a player|who + الدور
waiter|a person who brings food to customers in a restaurant|a restaurant man;a person with a tray;someone at work|who + المهنة
bridge|a structure that lets people cross a river|a big road;a stone;something near water|structure that + الوظيفة`)},
  speak:{graded:'المحتوى، والترابط، والقواعد، والمفردات، والطلاقة، والنطق. يبقى السؤال أمامك طوال الوقت.',
   steps:[['٢٠ ثانية تحضير','كلمة واحدة لكل نقطة في البطاقة. لا تكتب جملاً في ذهنك.'],['١٠ ثوانٍ','افتح بجواب مباشر عن الموضوع.'],['٧٠ ثانية','أجب عن النقاط بالترتيب، وأعطِ كل نقطة نحو ٢٠ ثانية ومثالاً.'],['١٠ ثوانٍ','جملة ختام تربط بالبداية.']],
   traps:['ترك نقطة من البطاقة بلا جواب.','الكلام بسرعة كبيرة بسبب التوتر.','استخدام المضارع في قصة حدثت في الماضي.'],
   lab:lab('هيكل التسعين ثانية','اختر الأفضل عند الكلام',`Talk about a time when you helped somebody.\\nBest first sentence?|I would like to talk about the day I helped an elderly neighbour.|Help is a very good thing.;Yes, I helped somebody.;I am helping somebody.|جواب مباشر بالماضي
“Describe a journey you will never forget.”\\nWhich tense do you need most?|past simple|present simple;future with will;present perfect only|قصة حدثت وانتهت
You need two seconds to think. What do you say?|That is an interesting question. Let me think.|Uh… uh… uh…;I do not know.;Silence is fine.|عبارة قصيرة بدل الصمت
You have just given a reason. What comes next?|a specific example|a new topic;the same reason again;the conclusion|سبب ثم مثال
Which phrase moves to the next point?|Another thing worth mentioning is the food.|And and and the food.;Food. Yes.;Next question is food.|انتقال واضح
You made a small grammar mistake. What now?|Correct it quickly and continue.|Start again from the beginning.;Apologize twice.;Stop talking.|التصحيح السريع لا يضرّ
Twenty seconds are left and you have finished. What now?|Add what the experience taught you.|Say “finished” and wait.;Repeat the first sentence.;Read the prompt aloud.|استغل الوقت بفكرة جديدة
Best final sentence?|All in all, that trip taught me to be more patient.|That is it.;Finish.;I have no more English.|ختام يربط بالموضوع`)},
  talk:{graded:'المحتوى، والترابط، والقواعد، والمفردات، والطلاقة، والنطق. السؤال التالي يتغيّر حسب جوابك.',
   steps:[['أثناء السؤال','التقط كلمة السؤال: What أو Why أو How أو Do.'],['فوراً','اضغط زر التسجيل. العدّ يبدأ مع نهاية السؤال، لا مع ضغطتك.'],['٣٠ ثانية','جواب مباشر، ثم سبب، ثم مثال من حياتك.'],['إذا لم تفهم','قل شيئاً عن الموضوع. الجواب القريب أفضل من الصمت.']],
   traps:['جواب من كلمة واحدة: Yes أو No.','انتظار الجملة المثالية حتى يضيع الوقت.','نسيان الضغط على زر التسجيل.'],
   lab:lab('جواب فوري','اختر أفضل بداية للجواب',`Do you prefer working alone or in a team?|I prefer working in a team, mainly because we can share ideas.|Yes, I do.;Teams have many people in them.;I am working alone this evening.|اختيار + سبب
How has your city changed?|It has become much busier, especially since the new university opened.|My city is a city.;It will be bigger.;I live there.|has + تصريف ثالث
What do you usually do at the weekend?|I usually meet my friends, and sometimes we cook together.|I met my friends yesterday.;The weekend is short.;I will do it.|عادة = مضارع بسيط
What would you change in your school?|I would start the day later, so students could sleep more.|I change the school.;I changed schools last year.;Yes, I would.|would في الافتراض
You did not catch the whole question, only “music”.|I am not sure I caught everything, but music plays a big role in my life.|What?;No.;Please repeat the question.|لا يمكن إعادة السؤال
Why do people travel?|I think most people travel to escape their routine and see something new.|Because yes.;People travel by plane.;I travelled to Turkey.|Why = سبب
Who has influenced you the most?|Definitely my grandmother. She taught me to be patient.|People influence people.;I influence my brother.;It is a hard word.|شخص محدّد + دليل
Is it better to have many friends or a few close ones?|For me, a few close friends matter more, because trust takes time.|Friends are better.;Yes, it is better.;I have many.|موقف + سبب`)},
  wsample:{graded:'تُحتسب في درجة الكتابة، وتُرسل كما هي إلى الجامعات مع نتيجتك.',
   steps:[['٣٠ ثانية تحضير','اقرأ السؤال مرتين. كم جزءاً فيه؟ خصّص فقرة لكل جزء.'],['٤ دقائق','١٢٠ كلمة أو أكثر في فقرات قصيرة، مع مثال شخصي واقعي.'],['دقيقة','اقرأ نصك كأنك موظف القبول: هل هو واضح ومهذّب وبلا أخطاء إملاء؟']],
   traps:['نص محفوظ لا يجيب عن السؤال. هذا يعرّض النتيجة للإلغاء.','كلمات صعبة في غير مكانها.','فقرة واحدة طويلة بلا تنظيم.'],
   lab:lab('ارفع المستوى','اختر الصياغة الأقوى للكتابة الرسمية',`Pollution is a very bad problem.|Pollution poses a serious threat to public health.|Pollution is a very very bad problem.;Pollution sucks.;Pollution is bad, bad thing.|فعل أقوى واسم أدق
A lot of people think that sport is good.|Many experts argue that regular exercise improves mental health.|Everybody knows sport is good.;Sport is good, I think so.;Lots of guys like sport.|من يقول؟ وماذا بالضبط؟
The government should do something.|The government should invest in reliable public transport.|The government must do things.;Somebody should do something.;They gotta fix it.|اقتراح محدّد
I was tired. I finished the race.|Although I was exhausted, I managed to finish the race.|I was tired but but I finished.;I was tired, I finished the race.;Tired, but race finished.|although + فعل أدق
Kids today use phones too much.|Children today spend an excessive amount of time on their phones.|Kids are always on phones, you know.;Children uses phones much.;Phones are too much.|تجنّب العامية
It made me happy.|It gave me a lasting sense of achievement.|It made me happy happy.;I was so so glad.;It was a nice thing.|تعبير أدق للشعور
This is good because it is good for people.|This would benefit families who cannot afford private lessons.|This is good for everyone in the world.;It is good, good for people.;This is the best thing ever.|من يستفيد تحديداً؟
He gave up his job because he wanted to study.|He resigned from his position in order to pursue his studies.|He gave up his job for study because study.;He quit, basically.;He left job for studying it.|مفردات أكاديمية من غير مبالغة`)},
  ssample:{graded:'تُحتسب في درجة المحادثة، ويُرسل التسجيل المصوّر إلى الجامعات مع نتيجتك.',
   steps:[['٣٠ ثانية تحضير','ثلاث محطات: رأيي أو قصتي، ثم التفصيل، ثم ما تعلّمته.'],['أول ٣٠ ثانية','مقدّمة هادئة وواضحة. انظر إلى الشاشة.'],['دقيقتان','محطتان أو ثلاث، لكل واحدة مثال. توقّف قليلاً بين الأفكار.'],['آخر ٢٠ ثانية','خلاصة وجملة أخيرة قوية.']],
   traps:['النظر بعيداً عن الشاشة أثناء التفكير.','التوقّف في منتصف العبارة بدل نهايتها.','صوت بنبرة واحدة من البداية للنهاية.'],
   lab:lab('وقفات ونبرة','اختر النطق الطبيعي',`Where are the natural pauses?\\nWhen I was a child I lived near the sea.|When I was a child / I lived near the sea.|When I / was a child I / lived near the sea.;When I was / a child I lived / near the sea.;When / I was a child I lived near / the sea.|توقّف بعد نهاية العبارة
Where are the natural pauses?\\nHowever some people disagree with this idea.|However / some people disagree / with this idea.|However some / people disagree with / this idea.;However some people / disagree with this / idea.;How / ever some people disagree with this idea.|وقفة بعد الرابط
Where are the natural pauses?\\nMy brother who lives in Basra is a doctor.|My brother / who lives in Basra / is a doctor.|My / brother who lives / in Basra is a doctor.;My brother who / lives in / Basra is a doctor.;My brother who lives / in Basra is / a doctor.|جملة الوصل بين وقفتين
photography|pho-TO-gra-phy|PHO-to-gra-phy;pho-to-GRA-phy;pho-to-gra-PHY|النبرة قبل -graphy بمقطع
economics|e-co-NO-mics|E-co-no-mics;e-CO-no-mics;e-co-no-MICS|قبل -ics مباشرة
education|e-du-CA-tion|E-du-ca-tion;e-DU-ca-tion;e-du-ca-TION|قبل -tion مباشرة
necessary|NE-ces-sa-ry|ne-CES-sa-ry;ne-ces-SA-ry;ne-ces-sa-RY|المقطع الأول
opportunity|op-por-TU-ni-ty|OP-por-tu-ni-ty;op-POR-tu-ni-ty;op-por-tu-NI-ty|قبل -ity بمقطع
Which word carries the main stress?\\n“I didn’t say he was late. I said he was SICK.”|sick|I;said;was|المعلومة الجديدة تأخذ النبرة`)}
 }
 const kit=[
  ['ابدأ وصف الصورة',[['This photo shows a family having lunch outdoors.','تُظهر الصورة…'],['The first thing that catches my eye is the red car.','أول ما يلفت النظر…'],['In the foreground, there are two students.','في المقدّمة…'],['In the background, you can see some hills.','في الخلفية…'],['On the left-hand side, a man is reading.','على الجهة اليسرى…']]],
  ['خمّن بذكاء',[['They might be waiting for a train.','ربما…'],['He seems to be tired.','يبدو أنه…'],['It looks as if it has just rained.','يبدو كأنه…'],['She is probably a doctor, since she is wearing a white coat.','على الأغلب، لأن…']]],
  ['أعطِ رأيك',[['In my view, the benefits outweigh the drawbacks.','في رأيي الفوائد أكثر من العيوب'],['I am convinced that practice matters more than talent.','أنا مقتنع بأن…'],['I tend to agree with this statement.','أميل إلى الموافقة'],['It depends on the situation.','يعتمد على الموقف']]],
  ['السبب والنتيجة',[['The main reason is that it saves time.','السبب الرئيسي…'],['This is mainly due to a lack of time.','يعود ذلك إلى…'],['As a result, fewer people drive to work.','نتيجةً لذلك…'],['This allows students to learn at their own pace.','يتيح ذلك…']]],
  ['المثال',[['A good example of this is my own school.','مثال جيّد على ذلك…'],['For instance, my uncle learned to code at fifty.','على سبيل المثال…'],['I experienced this myself last year.','جرّبت هذا بنفسي']]],
  ['الرأي الآخر',[['Admittedly, this solution is expensive.','صحيح أن…'],['On the other hand, some people argue the opposite.','من جهة أخرى…'],['Even so, I believe it is worth the effort.','ومع ذلك…'],['While this may be true, it is only part of the story.','مع أن هذا قد يكون صحيحاً…']]],
  ['اكسب وقتاً أثناء الكلام',[['That is an interesting question. Let me think.','سؤال مثير، دعني أفكّر'],['I have never thought about it before, but…','لم أفكّر فيه من قبل، لكن…'],['What I mean is that…','ما أقصده هو…'],['Let me put it another way.','دعني أقولها بطريقة أخرى']]],
  ['نسيت كلمة',[['It is a kind of tool that you use to open bottles.','نوع من الأدوات تستخدمه لـ…'],['I cannot remember the exact word, but it is used for cooking.','لا أتذكّر الكلمة لكنها تُستخدم لـ…'],['It is the opposite of crowded.','عكس…'],['It is similar to a jacket, but longer.','يشبه… لكنه…']]],
  ['لخّص محادثة',[['I spoke to my professor about the deadline.','تحدّثت مع أستاذي عن…'],['The student explained that she had been ill.','أوضحت الطالبة أنها…'],['The professor suggested starting with one course.','اقترح الأستاذ…'],['In the end, they agreed to meet on Friday.','في النهاية اتفقا على…']]],
  ['اختم',[['All things considered, I would choose the second option.','بعد أخذ كل شيء بالحسبان…'],['For these reasons, I strongly support this idea.','لهذه الأسباب…'],['Looking back, I am grateful for that experience.','عندما أنظر إلى الماضي…']]]]
 const yes='مسموح',no='ممنوع'
 const rules=lab('مسموح أم ممنوع؟','هل هذا مقبول أثناء الاختبار الرسمي؟',`النظر إلى لوحة المفاتيح أثناء الكتابة|${yes}|لكن أبقِ نظرك على الشاشة عندما تفكّر.
النظر من النافذة لتجمع أفكارك|${no}|إبعاد النظر عن الشاشة من أكثر المخالفات شيوعاً.
لبس سمّاعات الرأس حتى تسمع أوضح|${no}|الأذنان يجب أن تكونا ظاهرتين، والصوت من سمّاعة الحاسوب.
كتابة ملاحظات على ورقة|${no}|لا ورقة ولا قلم.
وضع الهاتف كاميرا ثانية تصوّر الشاشة ولوحة المفاتيح|${yes}|هذا جزء مطلوب من الإعداد، ولا تلمسه بعد البدء.
دخول أحد أفراد العائلة إلى الغرفة لثوانٍ|${no}|أخبرهم مسبقاً، وعلّق ورقة على الباب.
قراءة السؤال بصوت مسموع قبل بدء التسجيل|${no}|لا تتكلّم إلا عندما يُطلب منك.
تشغيل مدقّق إملائي في الخلفية|${no}|أغلق كل البرامج والإضافات.
حفظ عبارات ربط عامة واستخدامها|${yes}|العبارات مقبولة، أما النصوص الكاملة فلا.
كتابة موضوع حفظته كاملاً|${no}|قد تُلغى النتيجة.
تحريك مؤشر الفأرة خارج نافذة الاختبار|${no}|قد ينتهي الاختبار تلقائياً.
إبراز صورة للهوية بدل الأصل|${no}|تحتاج الوثيقة الأصلية بيدك.`,{opts:[yes,no]})
 const ready=['نمت جيداً، وأخذت استراحة ٢٠ إلى ٣٠ دقيقة قبل البدء','غرفة هادئة ومضاءة، والأبواب والشبابيك مغلقة','أنا وحدي في الغرفة لمدة ساعة ونصف','حاسوب موصول بالشاحن، بكاميرا أمامية وميكروفون وسمّاعة','إنترنت مستقر: ٢ ميغابت تنزيل و١ ميغابت رفع على الأقل','الهاتف مشحون ومثبّت على جانب الحاسوب، وعلى وضع عدم الإزعاج','الهوية الأصلية السارية بيدي','أغلقت كل البرامج والإضافات والمدقّق الإملائي','ذهبت إلى الحمّام، وكأس الماء قريب']
 // What a good answer looks like at each strength, per marking criterion.
 const advice={
  content:['المحتوى','أجب عن كل أجزاء السؤال، ثم أضف سبباً ومثالاً محدّداً.','الفكرة واضحة. طوّرها بتفاصيل: من؟ متى؟ وما النتيجة؟','محتوى كافٍ ومطوّر. حافظ على مثال واقعي واحد على الأقل.'],
  coherence:['الترابط','اربط الجمل: First, However, As a result. ورتّبها من العام إلى الخاص.','ترتيب مقبول. نوّع الروابط، ولا تبدأ كل جملة بها.','تسلسل جيّد. راجع أن كل فقرة تحمل فكرة واحدة.'],
  grammar:['القواعد','ابدأ بجمل قصيرة سليمة، ثم اربط اثنتين بـ because أو which.','أضف تراكيب متنوّعة: although وif والمبني للمجهول.','تنوّع جيّد في التراكيب. اقرأ النص مرة أخيرة بحثاً عن الأخطاء الصغيرة.'],
  lexis:['المفردات','استبدل good وbad وthing بكلمات أدق.','استخدم متلازمات مثل play a role وpose a risk.','مفردات متنوّعة. تأكد من أن كل كلمة في مكانها الطبيعي.'],
  fluency:['الطلاقة','تكلّم وقتاً أطول وبلا توقّف طويل. استخدم عبارات كسب الوقت.','سرعة مقبولة. اجعل الوقفات عند نهاية العبارات.','سرعة طبيعية. أضف تنويعاً في النبرة.']}
 return {types,kit,rules,ready,advice}
})()
