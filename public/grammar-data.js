// # id|level|arabic title|english tag|rule lines…
// Several accepted answers are separated by /.
// e example = translation · c choice (first option is right) · t type · o order the words · x find the wrong word
// Exercise positions are saved in the mistakes list: append new lines at the end of a topic only.
const grammarText=`
# be|A1|عرّف واسأل بالفعل be|am · is · are|الفعل be يصف الاسم والعمر والمكان والحالة، ولا نحذفه مثل العربية.|مع I نستخدم am، ومع he وshe وit نستخدم is، ومع you وwe وthey نستخدم are.|للنفي أضف not بعده، وللسؤال قدّمه على الفاعل.
e|They are at home.|هم في البيت.
e|Is she ready?|هل هي مستعدة؟
c|My parents ___ at work today.|are|is|am|be|الوالدان جمع، والجمع يأخذ are.
c|___ your brother a student?|Is|Are|Am|Do|الفاعل your brother مفرد، فنبدأ السؤال بـ Is.
c|I ___ not tired.|am|is|are|be|مع I نستخدم am دائماً.
t|The weather ___ nice today.|is|الطقس مفرد، فنستخدم is.
t|Where ___ my keys?|are|كلمة keys جمع، فنستخدم are.
t|You ___ late again.|are|مع you نستخدم are للمفرد والجمع.
o|نحن لسنا جائعين.|We are not hungry.|نضع not بعد are مباشرة.
o|هل هذه حقيبتك؟|Is this your bag?|في السؤال نقدّم is على الفاعل.
x|My friends is from Basra.|is|are|كلمة friends جمع وتحتاج are.
x|She are a good teacher.|are|is|مع she نستخدم is.

# articles|A1|متى نستخدم a وan وthe|a · an · the|نستخدم a قبل صوت ساكن وan قبل صوت علّة، والعبرة بالنطق لا بالحرف.|نستخدم the عندما يعرف السامع أي شيء نقصد.|لا نستخدم a أو an مع الجمع أو مع ما لا يُعدّ مثل water.
e|I have an apple and a banana.|عندي تفاحة وموزة.
e|The door is open.|الباب مفتوح.
c|She waited for ___ hour.|an|a|the an|some|حرف h في hour صامت، فتبدأ الكلمة بصوت علّة.
c|He studies at ___ university.|a|an|some|two|تبدأ university بصوت y الساكن، فنستخدم a.
c|Please close ___ window. It is cold in here.|the|a|an|some|السامع يعرف أي نافذة نقصد.
t|My uncle is ___ engineer.|an|تبدأ engineer بصوت علّة.
t|I bought a shirt. ___ shirt is blue.|The|ذُكر القميص قبل قليل فصار معروفاً.
t|There is ___ cat on the roof.|a|نذكر القطة لأول مرة وتبدأ بصوت ساكن.
o|أريد كوباً من الشاي.|I want a cup of tea.|المعدود هو الكوب cup وليس الشاي.
o|القمر جميل الليلة.|The moon is beautiful tonight./Tonight the moon is beautiful.|يوجد قمر واحد معروف للجميع، فنستخدم the.
x|I need a advice.|a|some|كلمة advice لا تُعدّ، فنقول some advice.
x|He is a honest man.|a|an|حرف h في honest صامت، فنستخدم an.

# present|A1|احكِ عن يومك|Present simple|نستخدم المضارع البسيط للعادات والحقائق الثابتة.|مع he وshe وit نضيف s أو es للفعل.|للنفي والسؤال نستخدم do أو does ويرجع الفعل إلى أصله.
e|He works at night.|هو يعمل ليلاً.
e|Do you like coffee?|هل تحب القهوة؟
c|My sister ___ to school by bus.|goes|go|going|is go|الفاعل my sister يساوي she، فنضيف es.
c|We ___ eat meat.|don't|doesn't|aren't|isn't|مع we ننفي بـ don't.
c|What time ___ the shop open?|does|do|is|are|المحل مفرد، فنستخدم does.
t|He ___ (watch) TV every evening.|watches|الأفعال المنتهية بـ ch تأخذ es.
t|The sun ___ (rise) in the east.|rises|حقيقة ثابتة والفاعل مفرد.
t|They ___ (live) in a small village.|live|مع they يبقى الفعل على أصله.
o|هو لا يشرب القهوة.|He does not drink coffee.|بعد does not يرجع الفعل إلى أصله.
o|أين تعمل أختك؟|Where does your sister work?|أداة السؤال ثم does ثم الفاعل ثم الفعل.
x|She doesn't likes fish.|likes|like|بعد doesn't نستخدم الفعل بدون s.
x|My father drive a taxi.|drive|drives|الفاعل my father مفرد غائب، فنضيف s.

# place|A1|صِف مكان الأشياء|There is · in · on · at|نستخدم there is للمفرد وthere are للجمع لنقول إن شيئاً موجود.|in للداخل، on للسطح، at لنقطة محددة.|في الوقت نقول in July، وon Monday، وat seven.
e|There are two books on the desk.|يوجد كتابان على المكتب.
e|The class starts at nine.|يبدأ الصف عند التاسعة.
c|There ___ three chairs in the room.|are|is|be|has|ثلاثة كراسي جمع، فنستخدم are.
c|The keys are ___ the table.|on|in|at|to|المفاتيح على سطح الطاولة.
c|My birthday is ___ May.|in|on|at|to|مع الأشهر نستخدم in.
t|We meet ___ Friday.|on|مع أيام الأسبوع نستخدم on.
t|The train leaves ___ six o'clock.|at|مع الساعة نستخدم at.
t|There ___ a bank near my house.|is|البنك مفرد، فنستخدم is.
o|هل توجد صيدلية هنا؟|Is there a pharmacy here?|في السؤال نقدّم is على there.
o|القطة تحت السرير.|The cat is under the bed.|حرف المكان under يأتي قبل السرير.
x|There is many people in the park.|is|are|كلمة people جمع، فنستخدم are.
x|I was born on 2005.|on|in|مع السنوات نستخدم in.

# past|A2|احكِ ما حدث أمس|Past simple|نستخدم الماضي البسيط لحدث انتهى في وقت محدد.|نضيف ed للفعل المنتظم، ونحفظ صيغة الفعل الشاذ مثل go وwent.|بعد did في النفي والسؤال يرجع الفعل إلى أصله.
e|We visited Erbil last summer.|زرنا أربيل الصيف الماضي.
e|Did you see the film?|هل شاهدت الفيلم؟
c|She ___ a letter last night.|wrote|writes|written|write|ماضي write هو wrote.
c|Did they ___ on time?|arrive|arrived|arriving|arrives|بعد did نستخدم أصل الفعل.
c|I ___ at home yesterday evening.|was|were|am|did|مع I في الماضي نستخدم was.
t|He ___ (buy) a new phone last week.|bought|ماضي buy هو bought.
t|We ___ (stop) at a small café.|stopped|نضاعف حرف p قبل ed.
t|They ___ (not be) ready at eight.|were not/weren't|نفي be في الماضي مع they هو were not.
o|لم أنم جيداً الليلة الماضية.|I did not sleep well last night./Last night I did not sleep well.|بعد did not نستخدم أصل الفعل.
o|ماذا أكلت على الفطور؟|What did you eat for breakfast?|بعد did يأتي الفاعل ثم أصل الفعل.
x|She didn't went to the party.|went|go|كلمة did تحمل الماضي، فيرجع الفعل إلى go.
x|I seen him two days ago.|seen|saw|الماضي البسيط من see هو saw.

# now|A2|الآن أم عادةً؟|Present continuous|نستخدم am أو is أو are مع فعل ينتهي بـ ing لما يحدث الآن أو لخطة قريبة.|المضارع البسيط للعادات، وتساعدك كلمات مثل usually وevery day.|أفعال الحالة مثل know وwant وlike لا تأخذ ing غالباً.
e|I am cooking dinner now.|أنا أطبخ العشاء الآن.
e|She usually walks, but today she is driving.|عادةً تمشي لكنها اليوم تقود.
c|Be quiet! The baby ___.|is sleeping|sleeps|sleep|are sleeping|الطلب الآن يدل على حدث مستمر.
c|He ___ the bus every morning.|takes|is taking|take|taking|كلمة every morning تدل على عادة.
c|I ___ what you mean.|understand|am understanding|understanding|understands|الفعل understand يصف حالة ولا يأخذ ing.
t|Look! It ___ (rain).|is raining/it's raining|كلمة Look تدل على ما يحدث الآن.
t|They ___ (play) football at the moment.|are playing|عبارة at the moment تعني الآن.
t|We ___ (meet) them tomorrow at noon.|are meeting|خطة مرتّبة في المستقبل القريب.
o|ماذا تفعل الآن؟|What are you doing now?|نقدّم are على الفاعل في السؤال.
o|هي لا تعمل اليوم.|She is not working today./Today she is not working.|نضع not بين is والفعل.
x|I am knowing the answer.|knowing|know|نقول I know، فالفعل know لا يأتي مستمراً.
x|He is study in his room.|study|studying|بعد is في المضارع المستمر نضيف ing.

# compare|A2|قارن بين شيئين|Comparatives|للصفة القصيرة نضيف er للمقارنة وest للتفضيل.|للصفة الطويلة نستخدم more وthe most.|صيغ شاذة تُحفظ: good ثم better ثم the best، وbad ثم worse ثم the worst.
e|This road is longer than that one.|هذا الطريق أطول من ذاك.
e|It is the most expensive hotel here.|إنه أغلى فندق هنا.
c|Today is ___ than yesterday.|hotter|more hot|hottest|hot|صفة قصيرة، نضاعف t ونضيف er.
c|This is the ___ film I have ever seen.|best|better|good|most good|التفضيل من good هو best.
c|Her idea is ___ than mine.|more interesting|interestinger|most interesting|interesting|صفة طويلة تحتاج more.
t|My room is ___ (small) than yours.|smaller|نضيف er لأنها صفة قصيرة.
t|This is the ___ (bad) day of the week.|worst|التفضيل من bad هو worst.
t|He is as tall ___ his father.|as|التساوي يأتي بصيغة as … as.
o|هذا التمرين أسهل من الأول.|This exercise is easier than the first one.|تتحوّل y إلى i قبل er.
o|هي أسرع لاعبة في الفريق.|She is the fastest player in the team.|قبل صيغة التفضيل نضع the.
x|Baghdad is more bigger than Najaf.|more|much|لا نجمع more مع er، ونقول much bigger للتأكيد.
x|He is the taller boy in our class.|taller|tallest|نقارن واحداً بالصف كله، فنستخدم التفضيل.

# future|A2|خطط وتوقّعات|Going to · will|نستخدم going to لخطة قرّرناها من قبل أو لدليل نراه الآن.|نستخدم will لقرار لحظي أو وعد أو توقّع.|بعد will وto نستخدم أصل الفعل.
e|I am going to visit my aunt on Friday.|سأزور خالتي يوم الجمعة، وهذا مخطّط له.
e|Wait, I will help you.|انتظر، سأساعدك.
c|Look at those clouds! It ___ rain.|is going to|will be|goes to|is|الغيوم دليل نراه الآن.
c|The phone is ringing. I ___ answer it.|will|am going|going to|am|قرار اتُّخذ في هذه اللحظة.
c|They are going to ___ a new house.|build|building|built|builds|بعد to نستخدم أصل الفعل.
t|I promise I ___ call you tonight.|will|الوعد يأتي مع will.
t|She is ___ to study medicine next year.|going|خطة سابقة بصيغة going to.
t|We ___ (not) be late. Don't worry.|will not/won't|نفي will هو will not أو won't.
o|لن أنسى هذا اليوم.|I will not forget this day.|بعد will not نستخدم أصل الفعل.
o|ماذا ستفعل غداً؟|What are you going to do tomorrow?|نقدّم are على you في السؤال.
x|He will goes to the dentist tomorrow.|goes|go|بعد will لا نضيف s.
x|I am going visit my friend tonight.|visit|to visit|تنقص to بعد going.

# perfect|B1|من الماضي حتى الآن|Present perfect|نستخدم have أو has مع التصريف الثالث لتجربة أو حدث أثره موجود الآن.|for مع المدة وsince مع نقطة البداية.|إذا ذكرنا وقتاً منتهياً مثل yesterday نرجع إلى الماضي البسيط.
e|I have lived here since 2019.|أسكن هنا منذ عام 2019.
e|She has already finished.|لقد انتهت بالفعل.
c|We have known each other ___ ten years.|for|since|from|during|عشر سنوات مدة، فنستخدم for.
c|I ___ him yesterday.|saw|have seen|seen|have saw|كلمة yesterday وقت منتهٍ، فنستخدم الماضي البسيط.
c|Have you ever ___ sushi?|eaten|ate|eat|eating|بعد have نستخدم التصريف الثالث.
t|She has worked here ___ March.|since|آذار نقطة بداية.
t|They have just ___ (leave).|left|التصريف الثالث من leave هو left.
t|He ___ (lose) his keys, so he can't get in.|has lost/'s lost|أثر الفقدان موجود الآن.
o|لم أزر باريس أبداً.|I have never visited Paris.|تأتي never بين have والفعل.
o|كم مضى عليك وأنت تتعلم الإنجليزية؟|How long have you been learning English?|نسأل عن المدة بـ How long ثم have.
x|I have saw this film before.|saw|seen|التصريف الثالث من see هو seen.
x|She has went to the market.|went|gone|بعد has نستخدم التصريف الثالث gone.

# conditions|B1|ماذا لو؟|First and second conditional|شرط ممكن: if مع المضارع، والنتيجة مع will.|شرط خيالي الآن: if مع الماضي، والنتيجة مع would.|لا نضع will أو would بعد if مباشرة في هذه الجمل.
e|If you study, you will pass.|إذا درست ستنجح.
e|If I had a car, I would drive to work.|لو كانت عندي سيارة لذهبت بها إلى العمل.
c|If it ___ tomorrow, we will cancel the trip.|rains|will rain|rained|raining|بعد if في الشرط الأول نستخدم المضارع.
c|If I ___ rich, I would travel the world.|were|am|will be|have been|شرط خيالي، ونستخدم were مع كل الضمائر في الأسلوب الرسمي.
c|You won't succeed ___ you try.|unless|if|when|because|كلمة unless تعني إلا إذا.
t|If she knew the answer, she ___ tell us.|would|شرط خيالي، ونتيجته مع would.
t|If we leave now, we ___ catch the train.|will/can|شرط ممكن، ونتيجته مع will.
t|What would you do if you ___ (win) the prize?|won|الشرط الثاني يحتاج الماضي بعد if.
o|إذا احتجت مساعدة فسأتصل بك.|If I need help, I will call you./I will call you if I need help.|بعد if مضارع، وفي النتيجة will.
o|لو كنت مكانك لاعتذرت.|If I were you, I would apologize./I would apologize if I were you.|تعبير ثابت لتقديم النصيحة.
x|Unless you will hurry, we are going to be late.|will|(بدون will)|بعد unless نستخدم المضارع بدون will.
x|If I had time, I will help you.|will|would|الشرط بالماضي، فتأتي النتيجة مع would.

# passive|B1|ركّز على الحدث|Passive voice|نبني المجهول من be مع التصريف الثالث.|نستخدمه عندما لا نعرف الفاعل أو لا يهمّنا.|يتغيّر زمن be فقط: is made، was made، will be made.
e|This bridge was built in 1950.|بُني هذا الجسر عام 1950.
e|English is spoken here.|يُتحدّث بالإنجليزية هنا.
c|The letters ___ every morning.|are delivered|deliver|are delivering|delivered are|الرسائل لا توصل نفسها، والعادة في المضارع.
c|The window was ___ by the storm.|broken|broke|break|breaking|بعد was نستخدم التصريف الثالث.
c|The results will ___ next week.|be announced|announce|been announced|announced|بعد will نستخدم be ثم التصريف الثالث.
t|This phone was ___ (make) in Korea.|made|التصريف الثالث من make هو made.
t|The room ___ (clean) every day.|is cleaned|مجهول في المضارع البسيط.
t|The thief was caught ___ the police.|by|نذكر الفاعل بعد by.
o|سُرقت سيارتي أمس.|My car was stolen yesterday./Yesterday my car was stolen.|الماضي المجهول يبدأ بـ was.
o|كيف تُصنع الجبنة؟|How is cheese made?|نقدّم is على cheese في السؤال.
x|The book was wrote by a young author.|wrote|written|التصريف الثالث من write هو written.
x|The meeting has cancelled.|cancelled|been cancelled|المجهول مع has يحتاج been.

# modals|B1|واجب ونصيحة وإذن|Must · should · have to|must وhave to للإلزام، وshould للنصيحة.|mustn't تعني ممنوع، أما don't have to فتعني ليس ضرورياً.|بعد must وshould وcan نستخدم أصل الفعل بلا to.
e|You should see a doctor.|ينبغي أن تراجع طبيباً.
e|You don't have to pay. It's free.|لست مضطراً للدفع، فهو مجاني.
c|You ___ smoke in the hospital. It is forbidden.|mustn't|don't have to|should|can|ممنوع تعني mustn't.
c|Tomorrow is a holiday, so I ___ get up early.|don't have to|mustn't|must|shouldn't to|لا توجد ضرورة، لكنه ليس ممنوعاً.
c|She ___ work late last night.|had to|must|has to|must to|ماضي must للإلزام هو had to.
t|You look tired. You ___ rest.|should/must|نصيحة مناسبة للحالة.
t|Students ___ to wear a uniform here.|have|كلمة to بعد الفراغ تدل على have to.
t|___ I open the window, please?|May/Can/Could|نطلب الإذن بـ May أو Can أو Could.
o|ينبغي ألا تقلق كثيراً.|You should not worry so much.|بعد should not نستخدم أصل الفعل.
o|هل عليّ أن أدفع الآن؟|Do I have to pay now?|نكوّن سؤال have to بـ do.
x|You must to finish it today.|to|(بدون to)|لا نضع to بعد must.
x|He should studies harder.|studies|study|بعد should نستخدم أصل الفعل.

# relative|B2|اربط الجمل بالوصف|Relative clauses|who للأشخاص، وwhich للأشياء، وthat لكليهما في الوصف الضروري.|whose للملكية، وwhere للمكان.|المعلومة الإضافية توضع بين فاصلتين ولا نستخدم معها that.
e|The woman who lives next door is a judge.|المرأة التي تسكن بجوارنا قاضية.
e|My car, which is ten years old, still runs well.|سيارتي، وعمرها عشر سنوات، ما زالت تعمل جيداً.
c|The writer ___ book you borrowed is here.|whose|who|which|whom|الكتاب ملك للكاتب، فنستخدم whose.
c|That is the café ___ we first met.|where|which|who|when|نصف مكاناً حدث فيه شيء.
c|Her brother, ___ lives in Canada, is visiting us.|who|that|which|whom|معلومة إضافية عن شخص بين فاصلتين، فلا نستخدم that.
t|The laptop ___ I bought last month is already broken.|that/which|نصف شيئاً، فنستخدم that أو which.
t|I still remember the day ___ we moved here.|when/that|نصف يوماً، فنستخدم when.
t|He failed the exam, ___ surprised everyone.|which|كلمة which هنا تعود على الجملة كلها.
o|الرجل الذي اتصل بك هو مديري.|The man who called you is my manager.|جملة الوصف تأتي بعد الاسم مباشرة.
o|هذه هي المدينة التي وُلدت فيها.|This is the city where I was born.|نستخدم where لوصف المكان.
x|The people which work here are friendly.|which|who|كلمة people للأشخاص، فنستخدم who.
x|This is the film that I told you about it.|it|(بدون it)|كلمة that تحلّ محل المفعول، فلا نكرّره.

# reported|B2|انقل كلام غيرك|Reported speech|عند نقل كلام قيل في الماضي نرجع بالزمن خطوة: am تصبح was، وwill تصبح would.|تتغيّر الضمائر وكلمات الوقت: tomorrow تصبح the next day.|السؤال المنقول يأخذ ترتيب الجملة العادية ولا يحتاج do.
e|She said that she was busy.|قالت إنها مشغولة.
e|He asked where I lived.|سألني أين أسكن.
c|She said she ___ call me later.|would|will|can|is|كلمة will تصبح would بعد said.
c|He asked me ___ I had finished.|whether|that|did|what if|سؤال جوابه نعم أو لا يُنقل بـ if أو whether.
c|They told ___ that the shop was closed.|us|to us|we|for us|بعد told يأتي المفعول مباشرة بلا to.
t|"I am tired." He said he ___ tired.|was|كلمة am تصبح was.
t|"Where is the station?" She asked where the station ___.|was|ترتيب جملة عادية والفعل في الماضي.
t|The teacher told us ___ (not talk) during the exam.|not to talk|ننقل النهي بـ not to ثم أصل الفعل.
o|سألتني لماذا تأخرت.|She asked me why I was late.|في السؤال المنقول يأتي الفاعل قبل الفعل.
o|قال إنه رأى الفيلم من قبل.|He said he had seen the film before.|نرجع بالماضي خطوة إلى had seen.
x|He asked me what did I want.|did|(بدون did)|نقول what I wanted بلا فعل مساعد.
x|She said me that she was leaving.|said|told|كلمة said لا تأخذ شخصاً مباشرة، فنستخدم told.

# deduction|B2|استنتج من الدليل|Must have · might have|must have مع التصريف الثالث لاستنتاج شبه مؤكد عن الماضي.|might have أو could have لاحتمال غير مؤكد.|can't have لاستبعاد أمر، وshould have لندم أو لوم.
e|The ground is wet. It must have rained.|الأرض مبللة، فلا بد أنها أمطرت.
e|You should have told me.|كان عليك أن تخبرني.
c|He isn't answering. He ___ have fallen asleep.|might|must to|can|should to|احتمال وليس يقيناً.
c|She ___ have taken the car. The keys are still here.|can't|must|should|will|المفاتيح هنا، فالأمر مستبعد.
c|I failed. I should have ___ more.|studied|study|studying|studies|بعد should have نستخدم التصريف الثالث.
t|They must ___ left early. The office is empty.|have|بعد must نستخدم have ثم التصريف الثالث.
t|You ___ have warned me! Now it's too late.|should/could/might|لوم على شيء لم يحدث في الماضي.
t|He can't have ___ (see) us. It was too dark.|seen|التصريف الثالث من see هو seen.
o|لا بد أنهم نسوا الموعد.|They must have forgotten the appointment.|استنتاج قوي عن حدث ماضٍ.
o|ربما أخذت القطار الخطأ.|She might have taken the wrong train.|احتمال عن الماضي.
x|He must has missed the bus.|has|have|بعد must نستخدم have مع كل الضمائر.
x|You should had listened to her.|had|have|بعد should نستخدم have.

# verbing|B2|بعد الفعل: to أم ing؟|Gerund · infinitive|بعد enjoy وavoid وsuggest وfinish نستخدم ing.|بعد decide وhope وagree وrefuse نستخدم to مع أصل الفعل.|بعد حرف الجر نستخدم ing دائماً، ومنه look forward to.
e|She avoided answering the question.|تجنّبت الإجابة عن السؤال.
e|They agreed to help.|وافقوا على المساعدة.
c|He suggested ___ a taxi.|taking|to take|take|took|بعد suggest نستخدم ing.
c|We decided ___ the meeting.|to postpone|postponing|postpone|postponed|بعد decide نستخدم to.
c|I look forward to ___ you.|meeting|meet|met|be meeting|كلمة to هنا حرف جر، فنستخدم ing.
t|She is good at ___ (solve) problems.|solving|بعد حرف الجر at نستخدم ing.
t|He refused ___ (sign) the contract.|to sign|بعد refuse نستخدم to.
t|Would you mind ___ (wait) outside?|waiting|بعد mind نستخدم ing.
o|توقف عن التدخين قبل عام.|He stopped smoking a year ago./A year ago he stopped smoking.|كلمة stop مع ing تعني الإقلاع عن الشيء.
o|تذكّر أن تغلق الباب.|Remember to lock the door.|كلمة remember مع to لأمر لم يحدث بعد.
x|I enjoy read at night.|read|reading|بعد enjoy نستخدم ing.
x|She left without say goodbye.|say|saying|بعد without نستخدم ing.

# unreal|C1|ماضٍ لم يحدث|Third and mixed conditionals|شرط ماضٍ لم يتحقق: if مع had والتصريف الثالث، والنتيجة would have.|شرط مختلط: سبب في الماضي ونتيجته الآن، فنستخدم would مع أصل الفعل.|يمكن حذف if وتقديم had في الأسلوب الرسمي.
e|If we had left earlier, we would have caught the flight.|لو غادرنا أبكر للحقنا بالرحلة.
e|If I had studied medicine, I would be a doctor now.|لو درست الطب لكنت طبيباً الآن.
c|If she had known, she ___ differently.|would have acted|would act|will have acted|had acted|سبب ونتيجة كلاهما في الماضي.
c|If I had slept well, I ___ so tired now.|wouldn't be|wouldn't have been|won't be|am not|كلمة now تجعل النتيجة في الحاضر.
c|___ I known about the delay, I would have stayed home.|Had|If|Have|Should|حذفنا if وقدّمنا had.
t|If you ___ (ask) me, I would have helped.|had asked/'d asked|بعد if نستخدم had مع التصريف الثالث.
t|We would ___ arrived sooner if the road had been clear.|have|بعد would نستخدم have في نتيجة الماضي.
t|I wish I ___ (listen) to your advice last year.|had listened/'d listened|الندم على الماضي يأتي بـ wish مع had.
o|لو أخبرتني لساعدتك.|If you had told me, I would have helped you./I would have helped you if you had told me.|شرط ماضٍ لم يتحقق.
o|ليتني لم أقل ذلك.|I wish I had not said that.|بعد wish نستخدم had not للندم على الماضي.
x|If he would called, I would have answered.|would|had|بعد if نستخدم had مع التصريف الثالث.
x|Had they knew the risks, they would have stopped.|knew|known|بعد had نستخدم التصريف الثالث.

# inversion|C1|قلب الترتيب للتأكيد|Negative inversion|إذا بدأت الجملة بتعبير نفي مثل never أو rarely أو hardly نقدّم الفعل المساعد على الفاعل.|إذا لم يوجد مساعد نضيف do أو does أو did.|مع only when وnot until يقع القلب في الجملة الرئيسية.
e|Never have I felt so proud.|لم أشعر بمثل هذا الفخر قط.
e|Not until midnight did they stop.|لم يتوقفوا حتى منتصف الليل.
c|Rarely ___ such dedication.|do we see|we see|we do see|see we|بعد rarely نقدّم do على الفاعل.
c|Not only ___ late, but he also forgot the report.|was he|he was|he is|did he be|بعد not only نقدّم was.
c|Hardly had we sat down ___ the alarm rang.|when|than|then|that|التعبير هو hardly … when.
t|Under no circumstances ___ you open this door.|should/must/may/can|نقدّم الفعل المساعد على you.
t|Seldom ___ she complain about anything.|does/did|نضيف does لأن الجملة بلا فعل مساعد.
t|No sooner had he left ___ it began to rain.|than|التعبير هو no sooner … than.
o|لم أسمع بمثل هذا قط.|Never have I heard such a thing.|نقدّم have بعد never.
o|عندها فقط أدركت خطئي.|Only then did I realize my mistake.|بعد only then نضيف did.
x|Rarely do he visit his parents.|do|does|مع he نستخدم does في القلب.
x|Not only did she called, but she also wrote.|called|call|بعد did نستخدم أصل الفعل.

# participle|C1|اختصر الجمل بأسلوب أكاديمي|Participle clauses|نستخدم ing لاختصار جملة فاعلها فعل الحدث، والتصريف الثالث إذا وقع عليه الحدث.|having مع التصريف الثالث لحدث انتهى قبل الآخر.|يجب أن يكون فاعل الجملتين واحداً.
e|Feeling tired, she went to bed.|لأنها شعرت بالتعب ذهبت إلى النوم.
e|Built in 1890, the station is still in use.|المحطة التي بُنيت عام 1890 ما زالت مستخدمة.
c|___ the report, he sent it to his manager.|Having finished|Finish|Finished having|Being finish|أنهى التقرير أولاً ثم أرسله.
c|___ by the results, the team celebrated.|Encouraged|Encouraging|Encourage|Having encourage|النتائج هي التي شجّعت الفريق، فنستخدم التصريف الثالث.
c|Not ___ what to say, I stayed silent.|knowing|known|know|knew|تأتي not قبل صيغة ing.
t|___ (walk) home, I met an old friend.|Walking|الفاعل I هو من يمشي.
t|___ (write) in simple English, the book is easy to follow.|Written|الكتاب مكتوب، فنستخدم التصريف الثالث.
t|Having ___ (read) the instructions, she started the machine.|read|التصريف الثالث من read يُكتب read.
o|لأنه لم يفهم السؤال طلب المساعدة.|Not understanding the question, he asked for help./He asked for help not understanding the question.|تأتي not في أول الجملة المختصرة.
o|بعد أن خسروا المباراة غادروا بصمت.|Having lost the match, they left in silence./They left in silence having lost the match.|الخسارة سبقت المغادرة.
x|Surrounding by mountains, the village is hard to reach.|Surrounding|Surrounded|الجبال تحيط بالقرية، فنستخدم التصريف الثالث.
x|Having ate lunch, we continued our work.|ate|eaten|بعد having نستخدم التصريف الثالث.

# linking|C1|اربط أفكارك في المقال|Linking · hedging|although تتبعها جملة، وdespite يتبعها اسم أو ing.|however تفصل بين جملتين كاملتين بنقطة أو فاصلة منقوطة.|لتجنّب المبالغة نستخدم may وtend to وit appears that.
e|Despite the rain, the match continued.|استمرت المباراة رغم المطر.
e|The data suggest that sleep may improve memory.|تشير البيانات إلى أن النوم قد يحسّن الذاكرة.
c|___ the high cost, many people support the plan.|Despite|Although|However|Even|بعد الفراغ اسم وليس جملة.
c|The method is cheap. ___, it is not very accurate.|However|Although|Despite|Whereas|نربط بين جملتين كاملتين.
c|Prices rose, ___ demand fell sharply.|and as a result|because of|despite|in spite|انخفاض الطلب نتيجة لارتفاع الأسعار.
t|___ she was ill, she finished the project.|Although/Though/While|بعد الفراغ جملة كاملة فيها تناقض.
t|Teenagers tend ___ sleep later than adults.|to|التعبير هو tend to.
t|Cities are noisy, ___ villages are usually quiet.|whereas/while/but|نقارن بين حالتين متقابلتين.
o|يبدو أن الدواء فعّال.|It appears that the drug is effective.|صيغة حذرة مناسبة للكتابة الأكاديمية.
o|رغم تعبه استمر في العمل.|Despite being tired, he kept working./He kept working despite being tired.|بعد despite نستخدم ing.
x|Despite he was late, he passed the exam.|Despite|Although|بعد الكلمة جملة كاملة، فنستخدم although.
x|The study proves that music may helps learning.|helps|help|بعد may نستخدم أصل الفعل.

# cleft|C2|سلّط الضوء على ما يهم|Cleft sentences|نستخدم It is … that أو It was … who لإبراز جزء واحد من الجملة.|نبدأ بـ What … is لإبراز الفعل أو الحاجة.|يبقى زمن الجملة الأصلية كما هو.
e|It was the noise that woke me.|الضوضاء هي التي أيقظتني.
e|What we need is more time.|ما نحتاجه هو المزيد من الوقت.
c|It was in 1969 ___ humans first walked on the moon.|that|which|what|where|نستخدم that بعد الجزء المُبرَز.
c|___ surprised me most was her calmness.|What|That|It|Which|كلمة What تعني الشيء الذي.
c|It is the teachers who ___ the real credit.|deserve|deserves|deserving|is deserving|الفعل يتبع teachers وهو جمع.
t|___ was my brother who broke the vase.|It|نبدأ بـ It لإبراز الفاعل.
t|All I want ___ a quiet room.|is|بعد all I want نستخدم is.
t|What he did ___ to apologize in public.|was|الجملة في الماضي، فنستخدم was.
o|ما يقلقني هو التكلفة.|What worries me is the cost.|نبدأ بـ What لإبراز السبب.
o|لم أفهم إلا حين قرأت الرسالة.|It was only when I read the letter that I understood.|نُبرز وقت الفهم بـ It was only when.
x|What I need are a good dictionary.|are|is|المقصود شيء واحد، فنستخدم is.
x|It was Sara which found the solution.|which|who|كلمة Sara لشخص، فنستخدم who أو that.

# subjunctive|C2|اقتراح ومطالبة رسمية|Subjunctive|بعد suggest وinsist وrecommend وit is vital that نستخدم أصل الفعل مع كل الضمائر.|للنفي نضع not قبل الفعل بلا do.|تعبيرات مثل it's time وwould rather تأخذ الماضي عن الحاضر.
e|They insisted that he pay immediately.|أصرّوا على أن يدفع فوراً.
e|It is time we left.|حان وقت مغادرتنا.
c|The doctor recommended that she ___ more.|rest|rests|rested|resting|بعد recommend that نستخدم أصل الفعل بلا s.
c|It is essential that every form ___ signed.|be|is|was|been|بعد it is essential that نستخدم be.
c|I'd rather you ___ tell anyone.|didn't|don't|won't|not|بعد would rather مع فاعل آخر نستخدم الماضي.
t|She demanded that he ___ (apologize).|apologize/apologise|أصل الفعل مع he بلا s.
t|It's high time you ___ (start) looking for a job.|started|بعد it's high time نستخدم الماضي.
t|He suggested that the meeting ___ postponed.|be/should be|مجهول بصيغة be مع التصريف الثالث.
o|من الضروري ألا يتأخر.|It is vital that he not be late.|نضع not قبل be مباشرة.
o|اقترحت أن نسلك طريقاً آخر.|She suggested that we take another road.|بعد suggested that نستخدم أصل الفعل.
x|They requested that he leaves the room.|leaves|leave|بعد requested that لا نضيف s.
x|If need is, we can work all night.|is|be|التعبير الثابت هو if need be.

# ellipsis|C2|احذف ما يُفهم|Ellipsis · substitution|نستخدم so وnor وneither مع قلب الترتيب لتجنّب التكرار.|do so تحلّ محل فعل سبق ذكره في الأسلوب الرسمي.|that وthose وone تحلّ محل اسم سبق ذكره.
e|She speaks French, and so does her son.|هي تتحدث الفرنسية وكذلك ابنها.
e|The climate here is like that of Spain.|المناخ هنا يشبه مناخ إسبانيا.
c|I don't agree, and ___ does my colleague.|neither|so|either|also|الجملة منفية، فنستخدم neither أو nor.
c|Their results are better than ___ of last year.|those|that|them|ones|كلمة those تحلّ محل results وهي جمع.
c|He was asked to resign, but he refused to ___.|do so|do it so|so do|doing so|تعبير do so يغني عن تكرار resign.
t|"Will it rain?" "I hope ___."|not/so|نقول I hope so أو I hope not.
t|She can swim and so ___ I.|can|نكرّر الفعل المساعد نفسه.
t|The blue car is faster than the red ___.|one|كلمة one تحلّ محل car.
o|لم يعتذر ولا اعتذرت أخته.|He did not apologize, nor did his sister.|بعد nor نقدّم did.
o|اتصل بي إن أمكن.|Call me if possible./If possible call me.|حذفنا it is بعد if.
x|I like tea, and so is my sister.|is|does|الفعل like في المضارع، فالمساعد هو does.
x|The population of Iraq is larger than those of Jordan.|those|that|كلمة population مفرد، فنستخدم that.

# precise|C2|دقّة التعبير والتلازم|Collocations|بعض الكلمات تتلازم: reach a conclusion، وraise a question.|حروف الجر بعد الصفات والأسماء تُحفظ مع الكلمة.|في الاختبارات ترفع المتلازمات الصحيحة درجة الكتابة أكثر من الكلمات النادرة.
e|The two sides reached an agreement.|توصّل الطرفان إلى اتفاق.
e|The law had an impact on small firms.|كان للقانون أثر على الشركات الصغيرة.
c|The article ___ an important question.|raises|rises|lifts|arises|المتلازمة هي raise a question.
c|Her theory is consistent ___ the evidence.|with|to|for|of|الصفة consistent تأخذ with.
c|The storm ___ serious damage to the crops.|caused|did|made|gave|المتلازمة هي cause damage.
t|We need to ___ a decision before Monday.|make/reach/take|المتلازمة هي make a decision.
t|The number is prone ___ error.|to|الصفة prone تأخذ to.
t|There has been a sharp rise ___ prices.|in|الاسم rise يأخذ in.
o|لعبت التقنية دوراً محورياً.|Technology played a pivotal role.|المتلازمة هي play a role.
o|لا يمكن الاستهانة بأهمية النوم.|The importance of sleep cannot be overstated.|تعبير رسمي للتأكيد على الأهمية.
x|He did a serious mistake in the report.|did|made|المتلازمة هي make a mistake.
x|The plan resulted to a huge loss.|to|in|الفعل result يأخذ in للنتيجة.
`
