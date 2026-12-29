// Practice material for the exam section. All texts were written for WordHop.
const detData={
 // Checked against a 275,000-word English list: none of these exist.
 fake:`flanter grobish thorpen plinter mestable cradish vornal stelper quendle trellick marnish dolver prosten harbent cloidal feskin tornable skerrow nubbert planteous drevity sloathe crispion gravent bliskory hestrel ampent corvish delluge spondent wrackle flimber yorten pastule grinsome lurbid tressary mungle bristow caltern fervish joustle lamment morrish nettage oblity pernish quillate rostle sarvent tibbage umbrent vastage wendle yarrish abstrive benchant convolish disperve eldrant fornable gentrish helvent kelvant mendate notrify overtand prefence quistic recondent subvance tranquive unvoyed verbish wistern`.split(' '),
 // sentence with {word} | level 1-3 | arabic meaning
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
Solar panels {convert} sunlight into electricity.|3|تحوّل`.split('\n').map(r=>r.split('|')),
 dictation:`The library opens at nine every morning.|1
My brother is looking for a new apartment.|1
We usually have dinner together on Fridays.|1
Could you tell me where the nearest station is?|1
She bought two tickets for the evening show.|1
The children are playing in the garden.|1
I forgot to turn off the lights last night.|1
There were not enough chairs for everyone.|1
He has been working here for three years.|1
Please leave your shoes near the door.|1
The professor postponed the lecture until next week.|2
Most students prefer to study in small groups.|2
The restaurant was so crowded that we left.|2
If the weather improves, we will go hiking.|2
Her latest novel has been translated into ten languages.|2
You should have told me about the meeting.|2
The hotel offers free breakfast to all guests.|2
Scientists have discovered a new kind of frog.|2
The road was closed because of heavy rain.|2
They are planning to expand the business next year.|2
Learning a language requires patience and regular practice.|2
The government intends to invest in public transport.|3
Despite the warning, several hikers continued to the summit.|3
The results were not what the researchers had expected.|3
Not everyone agrees that technology improves education.|3
The ancient manuscript was preserved in excellent condition.|3
Her argument was convincing, although it lacked evidence.|3
Rising temperatures threaten the survival of coral reefs.|3
The committee unanimously approved the revised proposal.|3
Had we left earlier, we would have avoided the traffic.|3
The museum displays objects that date back centuries.|3
Economic growth does not necessarily reduce inequality.|3
The company apologized for the inconvenience it had caused.|3
Volunteers played a crucial role in the recovery effort.|3
What surprised me most was how quickly she adapted.|3`.split('\n').map(r=>r.split('|')),
 cloze:[
  ['Urban trees','Trees do more for a city than make it look attractive. They provide shade during hot summers and help to keep buildings cool. As a result, families often spend less money on electricity. Trees also remove dust from the air and absorb some of the noise from busy roads. Birds and insects depend on them for food and shelter. For these reasons, many city councils now plant thousands of trees every year.'],
  ['The history of paper','Paper was invented in China almost two thousand years ago. Before that time, people wrote on bamboo, silk or animal skin, which were heavy or expensive. The new material was light and cheap to produce, so ideas could travel further than before. The knowledge slowly spread to the Middle East, where Baghdad became an important centre of paper production. Later it reached Europe through Spain. Today most paper is made from wood, and a growing share of it is recycled.'],
  ['Sleep and learning','Sleep plays an important part in how we learn. While we rest, the brain organizes the information that it collected during the day. Students who sleep well usually remember more than those who study all night. Short naps can also help people to solve problems and stay calm. However, long naps in the late afternoon may make it difficult to fall asleep at night. Experts therefore advise a regular routine with the same bedtime every day.'],
  ['Desert plants','Plants that grow in the desert have developed clever ways to survive. Some store water in thick stems, while others send their roots deep into the ground. Many desert flowers remain hidden as seeds for years until enough rain falls. Their leaves are often small or covered with wax, which prevents water from escaping. A few species open their flowers only at night, when the air is cooler. These features allow life to continue in places that seem almost empty.'],
  ['Working from home','Working from home has changed the way many companies operate. Employees save time because they no longer travel to the office every morning. Some say that they concentrate better in a quiet room, while others miss the company of their colleagues. Managers have had to find new methods of measuring progress and building trust. Video meetings are useful, but too many of them can be exhausting. Most experts believe that a mixture of home and office work will become normal.'],
  ['Coral reefs','Coral reefs cover a tiny part of the ocean floor, yet they support a quarter of all marine species. They also protect coastlines from powerful waves and attract millions of tourists. Unfortunately, rising sea temperatures cause corals to lose the algae that give them food and colour. If the water stays warm for too long, the coral eventually dies. Researchers are testing stronger types of coral that may tolerate higher temperatures. Their success could determine the future of many coastal communities.'],
  ['Why we forget','Forgetting is often regarded as a weakness, but it serves a useful purpose. The brain receives an enormous amount of information, and most of it has no lasting value. By removing unnecessary details, memory becomes faster and more flexible. Psychologists have found that recalling a fact strengthens it, whereas simply reading it again has little effect. This explains why testing yourself is more efficient than reviewing notes. In other words, a certain amount of forgetting makes learning possible.'],
  ['Measuring time','For most of history, people measured time by watching the sun. Sundials worked well on clear days but were useless at night or in cloudy weather. Water clocks offered a partial solution, although their accuracy depended on constant pressure. The invention of the pendulum in the seventeenth century reduced errors from minutes to seconds. Modern atomic clocks are so precise that they lose less than a second in millions of years. Satellite navigation would be impossible without them.']
 ],
 // parts: complete = gap sentences, missing = best sentence, find = select a sentence, idea and title
 reading:[
  {title:'The return of the night train',
   text:['Twenty years ago, night trains seemed to be {0}. Cheap flights had taken most of their passengers, and many railway companies {1} their sleeper services. Recently, however, the situation has {2}. Travellers who worry about the environment are {3} choosing trains, which produce far less carbon than planes.',
    'Several European countries have reopened old routes. New carriages offer private cabins, clean showers and reliable internet. {gap} Even so, demand is so high that summer tickets often sell out months in advance.',
    'Night trains still face serious obstacles. Tracks are repaired mainly at night, which causes long delays. Railway lines in different countries use different technical systems, so engines must sometimes be changed at the border. Finally, train companies pay fees for every kilometre they travel, while airlines pay no tax on fuel.'],
   gaps:[['disappearing','improving','arriving','expanding'],['cancelled','celebrated','repeated','translated'],['changed','finished','disappeared','slept'],['increasingly','accidentally','rarely','silently']],
   missing:['These improvements have made the trips more expensive than they used to be.','The carriages were built more than fifty years ago.','Most passengers prefer to travel by car.','Airports have also become larger and busier.'],
   find:[['Why might a train have to stop for a new engine?','Railway lines in different countries use different technical systems, so engines must sometimes be changed at the border.'],['What financial advantage do airlines have?','Finally, train companies pay fees for every kilometre they travel, while airlines pay no tax on fuel.']],
   idea:['Night trains are popular again, but practical and financial problems limit their growth.','Night trains will soon replace all short flights in Europe.','Passengers dislike the new carriages because they are too modern.','Governments have decided to close the remaining night routes.'],
   titles:['A second life for sleeper trains','How to repair railway tracks','The cheapest flights in Europe','Why people dislike travelling']},
  {title:'Cities that listen',
   text:['For decades, city planners measured noise only by its volume. A new group of researchers argues that this approach is too {0}. The sound of a fountain and the sound of a motorway may be equally {1}, but people react to them very differently. What matters is not only how loud a sound is, but also what it {2} to those who hear it. Planners should therefore {3} residents before trying to make a street quieter.',
    'In one project, volunteers walked through a neighbourhood and marked every sound on a map. {gap} The city used this information to design a small park with moving water and dense bushes, which cover the noise of the nearby road.',
    'The results were encouraging. Measurements showed that the park was only slightly quieter than before. Nevertheless, visitors described it as calm and stayed there almost twice as long. Critics point out that the study lasted only one summer and involved a single district. They would like to see similar experiments in larger cities.'],
   gaps:[['simple','expensive','recent','colourful'],['loud','silent','late','useful'],['means','costs','speaks','builds'],['consult','avoid','replace','warn']],
   missing:['They also noted whether each sound made them feel relaxed or stressed.','The volunteers were not allowed to talk about the project.','Most of the houses there were built in the last century.','The map was later sold to tourists.'],
   find:[['Which sentence shows that the actual change in volume was small?','Measurements showed that the park was only slightly quieter than before.'],['What weakness of the study is mentioned?','Critics point out that the study lasted only one summer and involved a single district.']],
   idea:['The way people experience a sound can matter more than how loud it is.','Parks should be built as far as possible from roads.','Volunteers measure noise more accurately than machines.','Water is the loudest natural sound in a city.'],
   titles:['Designing better sounds, not just less noise','A history of the motorway','Volunteers who clean the park','The quietest city in the world']},
  {title:'The value of boredom',
   text:['Most of us try to {0} boredom at any cost. At the first empty moment, we reach for our phones. Yet psychologists have begun to {1} whether constant entertainment is good for us. In several experiments, people who completed a dull task {2} performed better on creative problems than those who had done something interesting. Boredom, it seems, {3} the mind to wander and to form unexpected connections.',
    'This does not mean that every kind of boredom is helpful. {gap} Students who feel bored in class all year, for instance, tend to receive lower grades and may leave school early. The difference lies in whether a person has the freedom to respond.',
    'Some parents have drawn a practical lesson from this research. Instead of filling every afternoon with lessons and sport, they leave a few hours without any plan. At first, children complain. After a while, they usually invent a game, draw something or explore the garden. Learning to deal with an empty hour may be a skill that lasts a lifetime.'],
   gaps:[['avoid','create','enjoy','measure'],['question','forget','promise','celebrate'],['subsequently','never','formerly','hardly'],['encourages','forbids','forces','prevents']],
   missing:['When it continues for months and cannot be escaped, it can be harmful.','Children are never bored when they are at home.','Phones have become cheaper in recent years.','The experiments were carried out by artists.'],
   find:[['What do children do once they stop complaining?','After a while, they usually invent a game, draw something or explore the garden.'],['According to the text, what decides whether boredom is harmful?','The difference lies in whether a person has the freedom to respond.']],
   idea:['Short periods of boredom can support creativity if people are free to act on them.','Bored students should be given more homework.','Phones are the main cause of low grades.','Parents should plan every hour of the day.'],
   titles:['Why an empty hour can be useful','How to choose a sport for children','The end of the smartphone','Boring lessons and how to teach them']}
 ],
 // scene, then partner line | best reply | two weaker replies
 listening:[
  {scene:'أنت طالب تتحدث مع أستاذك لأنك تريد تمديد موعد تسليم البحث.',turns:[
   ['Hello, come in. You said in your message that you wanted to talk about the research paper.','Yes, thank you for seeing me. I was hoping to ask for a little more time.','Yes, I received your message yesterday evening.','No, the paper is on the desk over there.'],
   ['I see. The deadline is on Friday. What has caused the delay?','Two people I planned to interview were ill, so I am still missing some data.','I usually finish my work on Fridays.','The delay was about twenty minutes long.'],
   ['That is unfortunate. How much of the paper have you completed so far?','I have written the introduction and the method, and I have a draft of the results.','I will complete it when it is finished.','It is about how people use public parks.'],
   ['Good, that is most of the work. Would an extra five days be enough?','That would be perfect. I have rescheduled both interviews for Monday.','Five days is a short holiday.','No, I did not count the days.'],
   ['Fine. Please send me an email so that we both have a record of this.','Of course. I will write to you this afternoon. Thank you for understanding.','I do not collect records anymore.','You can find my email in the library.']],
   summary:'The student asked the professor for more time to finish a research paper because two people were ill and could not be interviewed. Most of the paper was already written. The professor agreed to an extra five days and asked for an email to confirm the new deadline.',keys:['extension|more time|extra|extend','interview','ill|sick','five days','email','professor|teacher']},
  {scene:'أنت تتحدث مع زميلتك في السكن عن مشاركة أعمال البيت.',turns:[
   ['Do you have a minute? I think we need to talk about the kitchen.','Sure. Is something wrong?','The kitchen is next to the bathroom.','I have had a minute since this morning.'],
   ['Well, the dishes have been in the sink for three days, and I washed them last time.','You are right, I am sorry. I have been very busy with my exams.','I bought those dishes three days ago.','The sink is made of steel, I believe.'],
   ['I understand, but it happens almost every week. Could we find a better system?','What if we take turns and write the days on a calendar?','The bus system is better in the city centre.','It happens once a week, usually on Sunday.'],
   ['That could work. I would rather not cook and clean on the same day, though.','Then whoever cooks can relax, and the other person washes up.','Cooking is my favourite subject.','I would rather travel by train as well.'],
   ['I like that. When should we start?','Let us start today. I will do the dishes now.','It started at half past seven.','We should have started the car.']],
   summary:'Two roommates discussed the dirty dishes in the kitchen. One of them had been busy with exams and apologized. They agreed to use a calendar and take turns, so the person who cooks does not have to wash the dishes, and they decided to start the same day.',keys:['dishes|kitchen','exam','turns|calendar','cook','roommate|flatmate|two','start|today']},
  {scene:'أنت تتصل بمكتبة الجامعة لأن كتاباً تحتاجه غير متوفر.',turns:[
   ['University library, good morning. How can I help you?','Good morning. I am trying to find a book, but the website says it is not available.','I am fine, thank you. How are you?','Yes, the library is a large building.'],
   ['Let me check. Could you give me the title or the author?','It is called Modern Economics, by Helen Carter.','I think the title is very interesting.','No, I have not met the author.'],
   ['Yes, we own two copies, but both are on loan until the end of the month.','That is too late for me. Is there any other way to get it?','I am glad that both copies are so cheap.','Then I will return mine at the end of the month.'],
   ['We can request it from another library. It usually takes three or four days.','That would be great. Is there a charge for the service?','Three or four people have asked me that.','I have already read four books this week.'],
   ['It is free for students. I just need your student number and an email address.','Certainly. I will send them to you right away.','My phone number has nine digits.','Students are free after two in the afternoon.']],
   summary:'A student called the university library to look for an economics book. Both copies were on loan until the end of the month, so the librarian offered to request it from another library. The service takes three or four days and is free, and the student only had to provide a student number and an email address.',keys:['book','loan|not available|borrowed','another library|other library','three|four|days','free','number|email']},
  {scene:'أنت في مقابلة للتطوع في متحف المدينة.',turns:[
   ['Thanks for coming. What made you interested in volunteering at the museum?','I study history, and I enjoy explaining it to other people.','The museum is open from nine to five.','I came by bus because it was raining.'],
   ['That is exactly what we need. Have you ever worked with children?','Yes, I helped at a summer camp for two years.','My parents have three children.','Children under six do not pay.'],
   ['Excellent. Our school tours are on Tuesday and Thursday mornings. Would that suit you?','Tuesdays are fine, but I have a class on Thursday morning.','I wore a suit to my last interview.','The schools are closed in the summer.'],
   ['No problem, we have another volunteer for Thursdays. We also offer a short training course.','That sounds useful. How long does the course last?','I took the train to get here.','I am afraid I cannot offer you a course.'],
   ['Just one afternoon. The next one is this Saturday at two.','Perfect. I will be there. Should I bring anything?','I had lunch at two o\'clock.','Last Saturday was much warmer.']],
   summary:'The speaker had an interview for a volunteer position at a museum. They study history and have experience with children from a summer camp. They can lead school tours on Tuesdays but not on Thursdays, and they will attend a short training course on Saturday afternoon.',keys:['volunteer','museum','history','children|camp|school','tuesday','training|course','saturday']}
 ],
 photos:[
  {scene:'park',keys:['park','tree|trees','bench','woman|girl|person|lady','book|reading','sun|sunny','bird|birds'],model:'A woman is sitting on a wooden bench in a park and reading a book. Behind her there are two tall green trees, and a few birds are flying in the clear sky. It seems to be a warm, sunny day, and she looks relaxed.'},
  {scene:'kitchen',keys:['kitchen','man|person|chef','cook|cooking|preparing','pot|pan','stove|oven|cooker','window','vegetable|vegetables|carrot|tomato'],model:'A man in an apron is cooking in a bright kitchen. He is standing next to the stove, where steam is rising from a large pot. There are fresh vegetables on the counter, so he is probably preparing a healthy soup for his family.'},
  {scene:'class',keys:['classroom|class','teacher','student|students|pupils','board|whiteboard','pointing|explaining|teaching','desk|desks','hand|raising'],model:'A teacher is standing in front of the board and explaining a lesson to three students. The students are sitting at their desks, and one of them is raising a hand to ask a question. The atmosphere looks friendly and focused.'},
  {scene:'station',keys:['station|platform','train','suitcase|luggage|bag','man|person|passenger|traveller|traveler','waiting|wait','clock','woman|people|two'],model:'Two passengers are waiting on a platform next to a blue train. The man is holding a suitcase, while the woman beside him is checking the time on the large station clock. They may be about to start a long journey.'},
  {scene:'market',keys:['market|stall|shop','fruit|fruits|vegetables','seller|vendor|man','woman|customer|lady','buy|buying|selling|choosing','orange|oranges|apples|apple','basket|bag'],model:'A customer is buying fruit at an outdoor market. The seller is standing behind a stall with a striped roof, and there are boxes full of oranges and apples in front of him. The woman is carrying a basket, so she probably intends to buy several things.'},
  {scene:'office',keys:['office|meeting|room','laptop|computer','table|desk','people|colleagues|coworkers|three','chart|graph','talking|discussing|presenting','window|city'],model:'Three colleagues are having a meeting around a table in a modern office. One of them is pointing at a chart that shows rising numbers, and the others are listening carefully with a laptop open in front of them. They appear to be discussing the results of their project.'}
 ],
 writing:[
  ['Some people prefer to work in a team, while others prefer to work alone. Which do you prefer, and why?','Describe a situation in which the other way of working would be better.'],
  ['Should schools teach students how to manage money? Explain your opinion with examples.','What might be difficult about teaching this subject?'],
  ['Describe a skill that you learned outside school. How did you learn it?','How could this skill be useful in your future career?'],
  ['Many people spend several hours a day on social media. Do the advantages outweigh the disadvantages?','What advice would you give a friend who wants to use it less?'],
  ['Some people believe that public transport should be free. Do you agree or disagree?','How could a city pay for free public transport?'],
  ['Describe a person who has influenced your decisions. What did you learn from them?','How would you like to influence other people yourself?'],
  ['Is it better to live in a big city or in a small town? Support your answer with specific reasons.','How might your opinion change when you are older?'],
  ['Technology has changed the way we communicate. Has it brought people closer together?','Give an example of a conversation that should always happen face to face.'],
  ['Should universities require students to do volunteer work before they graduate?','What kind of volunteer work would you choose, and why?'],
  ['Describe a problem in your community and explain how it could be solved.','Who should be responsible for solving it?']
 ],
 essay:'In my view, public transport should be free, at least for students and people with low incomes. The most obvious benefit is environmental. If buses and trains cost nothing, many drivers would leave their cars at home, and as a result, streets would become cleaner and quieter. Moreover, free transport would give everyone equal access to jobs and education. A student from a poor family, for example, could attend a better school on the other side of the city. Critics argue that such a system would be too expensive. However, cities already spend large amounts on roads, parking and health problems caused by pollution. Part of that money could be used for transport instead. For these reasons, I believe that free public transport is a realistic and valuable investment.',
 speaking:['Describe your favourite place in your city. Where is it, what does it look like, and why do you like it?','Talk about a goal you want to achieve in the next five years. Why is it important, and how will you reach it?','Describe a book, film or series that you enjoyed. What is it about, and what did you learn from it?','Talk about a difficult decision you made. What were your options, and are you happy with your choice?','Describe a tradition in your country. When does it happen, and what do people do?','Do you think children should have their own phone? Explain your opinion and give examples.','Talk about a teacher you remember well. What made this person special?','Describe something you would like to change about your daily routine. Why, and how could you do it?'],
 talk:[
  ['Hi! Let us talk about free time. What do you usually do at the weekend?','That sounds nice. Do you prefer to spend your free time alone or with other people?','How has the way you spend your free time changed since you were a child?','Some people say that we have less free time today than our parents had. Do you agree?','What new hobby would you like to try, and why?','Finally, how can a busy person find more time to relax?'],
  ['Hello! Today I would like to talk about food. What did you eat yesterday?','Who usually cooks in your home?','Describe a dish from your country that visitors should try.','Do you think people eat healthier food now than in the past?','Should schools teach children how to cook? Why or why not?','Finally, how might our food change in the next fifty years?'],
  ['Hi there! Let us talk about learning. What are you studying at the moment?','What do you find most difficult about it?','Do you learn better from books, videos or other people?','Is it possible to learn a language well without living abroad?','How should schools use artificial intelligence?','Finally, what is the best advice a teacher has ever given you?']
 ]
}
