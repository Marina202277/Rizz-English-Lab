"use strict";
// Rizz English Lab: add new lessons to LESSONS. No accounts, storage or analytics.
const SKILLS = [
 ["Reading","▤","Read & understand","#e5edff"],
 ["Grammar","✎","Make it correct","#e9f4d8"],
 ["Vocabulary","Aa","Build your word power","#ffebd6"],
 ["Listening","♫","Train your ears","#eee6fb"],
 ["Speaking","❝","Find your voice","#fce4e9"],
 ["Writing","✍","Express your ideas","#e0f1f3"],
 ["Picture Dictionary","▧","Connect words & pictures","#f9efce"],
 ["Tests","✓","Check your knowledge","#e4e8f6"]
];
const LEVELS = [["All levels",""],["A1","Beginner"],["A2","Elementary"],["B1","Intermediate"],["B2","Upper-intermediate"]];
const mc=(prompt,options,answer,why="")=>({prompt,options,answer,why});
const gap=(prompt,answer,why="")=>({prompt,answer:Array.isArray(answer)?answer:[answer],why});
const LESSONS=[
 {id:"a1-my-pets",level:"A1",skill:"Reading",title:"My pets",desc:"Meet Tasya the cat and Tim the dog.",minutes:5,
 passage:"I have got two pets. My cat's name is Tasya. She is grey and very funny. She likes sleeping on the sofa. My dog is called Tim. He is small and brown. He likes playing in the garden and drinking water. Every morning I feed my pets before school.",
 questions:[mc("What colour is Tasya?",["Brown","Grey","Black"],1),mc("Where does Tasya like sleeping?",["On the sofa","In the garden","Under the table"],0),mc("What does Tim like doing?",["Swimming","Sleeping on the sofa","Playing in the garden"],2),mc("When does the writer feed the pets?",["After school","Before school","At night"],1)]},
 {id:"a2-weekend-surprise",level:"A2",skill:"Reading",title:"A weekend surprise",desc:"A short story and comprehension questions.",minutes:7,
 passage:"Last Saturday, Mia and her brother Jack wanted to watch a film at home. Their mum suggested going to the park instead. They packed sandwiches, apples and a bottle of water. On the way, they saw a little dog sitting alone near a bus stop. It had a blue collar with a phone number. Mia called the number, and ten minutes later the owner arrived. She was very happy to see her dog again. In the end, the family had their picnic in the park. Mia said it was the best Saturday ever.",
 questions:[mc("What did Mia and Jack originally plan to do?",["Have a picnic","Watch a film","Visit a friend"],1),mc("Where did they find the dog?",["Near a bus stop","At home","In a supermarket"],0),mc("How did Mia contact the owner?",["She asked a police officer","She sent an email","She called the number on its collar"],2),mc("True, false or not stated: The family never went to the park.",["True","False","Not stated"],1),mc("True, false or not stated: The dog was two years old.",["True","False","Not stated"],2)]},
 {id:"a1-present-simple",level:"A1",skill:"Grammar",title:"Present simple",desc:"Daily routines, questions and negatives.",minutes:5,
 questions:[mc("My sister ___ to school every day.",["go","goes","going"],1,"Use the -s form with he, she and it."),mc("I ___ coffee in the morning.",["drink","drinks","drinking"],0),mc("___ you like music?",["Does","Do","Are"],1),gap("He ___ (not play) tennis.",["does not play","doesn't play"],"After does not, use the base verb."),gap("They ___ (live) in London.","live")]},
 {id:"a2-place",level:"A2",skill:"Grammar",title:"Prepositions of place",desc:"Describe what is where in a room.",minutes:5,
 passage:"The desk is next to the window. A lamp is on the desk. A box is under the desk. The sofa is between two chairs. A mirror hangs above the sofa.",
 questions:[gap("The lamp is ___ the desk.","on"),gap("The box is ___ the desk.","under"),gap("The sofa is ___ two chairs.","between"),gap("The mirror is ___ the sofa.","above"),gap("The desk is ___ the window.","next to")]},
 {id:"b1-past-or-perfect",level:"B1",skill:"Grammar",title:"Past or present perfect?",desc:"Choose the right tense for experience and time.",minutes:6,
 questions:[mc("I ___ this film last night.",["have seen","saw","see"],1,"Last night is a finished time."),mc("She ___ three books this month, and the month isn't over.",["has read","reads","was reading"],0),gap("We ___ (not finish) our project yet.",["haven't finished","have not finished"]),mc("When ___ you visit Paris?",["have","did","do"],1),gap("He ___ (live) here since 2020 and still lives here.",["has lived","has been living"])]},
 {id:"a2-food",level:"A2",skill:"Vocabulary",title:"Food & drinks",desc:"Practise useful words for meals and shopping.",minutes:4,
 questions:[mc("Which of these is a vegetable?",["A pear","A carrot","A strawberry"],1),mc("You can drink a glass of ___.",["juice","rice","bread"],0),mc("What is the British English word for fries?",["crisps","chips","biscuits"],1,"In British English, chips are thick or thin pieces of fried potato; crisps are a snack."),gap("A yellow fruit that monkeys often eat: b___.","banana"),mc("Which food is usually served in a bowl?",["Soup","Toast","A sandwich"],0)]},
 {id:"a1-picture-food",level:"A1",skill:"Picture Dictionary",title:"Food in pictures",desc:"Learn six words with picture symbols, then test yourself.",minutes:4,
 pictures:[["🍎","apple"],["🍐","pear"],["🥕","carrot"],["🍕","pizza"],["🍟","fries"],["🥛","milk"]],
 questions:[mc("🍐 What is it?",["An apple","A pear","A banana"],1),gap("🥕 Type the word.","carrot"),mc("🍟 What are they?",["Fries","Beans","Grapes"],0),gap("🥛 Type the word.","milk")]},
 {id:"a2-listening-plan",level:"A2",skill:"Listening",title:"Let's meet after school",desc:"Listen to a short conversation and choose the answers.",minutes:6,
 audio:"Hi, Alex! It's Sophie. Are you free after school on Friday? Let's meet at the library at half past three. I need to return a book. After that we can go to the café near the station. Don't forget to bring your English notebook. See you on Friday!",
 questions:[mc("Who is speaking?",["Alex","Sophie","A teacher"],1),mc("What day will they meet?",["Thursday","Saturday","Friday"],2),mc("What time will they meet?",["3:30","4:30","3:00"],0),mc("Where will they go first?",["The café","The library","The station"],1),mc("What should Alex bring?",["A laptop","An English notebook","A library card"],1)]},
 {id:"a2-speaking-room",level:"A2",skill:"Speaking",title:"Describe your room",desc:"Practise useful phrases, then speak for one minute.",minutes:6,
 questions:[mc("Which phrase correctly introduces two objects?",["There is two chairs.","There are two chairs.","There have two chairs."],1),mc("Choose a natural description.",["My bed is next to the window.","My bed next the window.","My bed is on the window."],0),mc("How can you add a reason?",["I like my room because it is cosy.","I like my room or it is cosy.","I like my room which is because."],0)],
 free:{title:"Your turn: speak for one minute",prompt:"Describe your room. Mention at least three objects, two prepositions of place and one thing you like. Say your answer aloud.",model:"My room is small but cosy. There is a bed next to the window. There are two posters above my desk. My books are on a shelf. I like my room because it is quiet."}},
 {id:"b1-writing-email",level:"B1",skill:"Writing",title:"Write an informal email",desc:"Choose useful phrases and write to a friend.",minutes:8,
 questions:[mc("Choose the best greeting for a friend.",["Dear Sir or Madam,","Hi Sam,","To whom it may concern,"],1),mc("Which sentence makes an invitation?",["Would you like to come to my party?","You came to my party yesterday.","I am going to a party."],0),mc("Choose a suitable ending.",["See you soon!","Yours faithfully,","Attention required."],0)],
 free:{title:"Your turn: write an email",prompt:"Invite a friend to a weekend activity. Say what, when and where, and ask for a reply. Write 50–80 words.",model:"Hi Sam,\nWould you like to go ice skating with me this Saturday? We could meet at the sports centre at two o'clock. There is a nice café nearby, so we could have a hot chocolate afterwards. Let me know if you can come!\nSee you soon,\nJamie"}},
 {id:"b2-reading-screen",level:"B2",skill:"Reading",title:"A week without notifications",desc:"Explore arguments, attitudes and implied meaning.",minutes:8,
 passage:"When our school invited students to switch off non-essential phone notifications for a week, I assumed that the challenge would be pointless. I wasn't planning to stop using my phone; I simply wanted to see whether fewer interruptions could make a difference. At first I kept checking my screen out of habit, even when it hadn't lit up. By the third day, however, I had started to concentrate for longer stretches. I also realised that it was easier to choose when to reply to messages, rather than feeling obliged to respond immediately. Not everyone had the same experience. Some students worried that they might miss important updates, while others said that the experiment had made no noticeable difference. The challenge wasn't intended to prove that technology is bad. Instead, it encouraged us to question which digital habits we had consciously chosen and which we had simply acquired.",
 questions:[mc("What was the writer's initial attitude?",["Enthusiastic","Sceptical","Frightened"],1),mc("What surprised the writer?",["They became more focused.","Their phone stopped working.","They lost contact with friends."],0),mc("What does 'out of habit' mean here?",["By following a rule","By doing something automatically","By making a deliberate plan"],1),mc("Why are other students' responses included?",["To prove they were wrong","To show that experiences differed","To suggest that no one benefited"],1),mc("What is the central message?",["Everyone should stop using phones.","Notifications are never useful.","People should reflect on their digital habits."],2)]},
 {id:"b2-vocab-opinions",level:"B2",skill:"Vocabulary",title:"Expressing an opinion",desc:"Use linking expressions accurately and naturally.",minutes:5,
 questions:[mc("___ the film was long, I enjoyed every minute.",["Despite","Although","However"],1),mc("The plan has risks. ___, it is worth considering.",["However","Because","Despite"],0),mc("___ the heavy rain, the festival continued.",["Although","Despite","Therefore"],1),mc("The evidence is limited; ___, we should avoid drawing firm conclusions.",["nevertheless","therefore","whereas"],1)]},
 {id:"a1-quick-test",level:"A1",skill:"Tests",title:"A1 quick check",desc:"Review everyday grammar and vocabulary.",minutes:6,
 questions:[mc("She ___ from Spain.",["am","is","are"],1),mc("I have two ___.",["child","children","childs"],1),gap("A cat is ___ animal.","an"),mc("___ is your name?",["What","Where","When"],0),gap("The day after Monday is ___.","Tuesday"),mc("He ___ like fish.",["don't","isn't","doesn't"],2)]},
 {id:"b1-quick-test",level:"B1",skill:"Tests",title:"B1 quick check",desc:"Try a mix of grammar and useful expressions.",minutes:7,
 questions:[mc("If it rains tomorrow, we ___ at home.",["stay","will stay","stayed"],1),gap("I am interested ___ learning languages.","in"),mc("This book is ___ than the last one.",["more interesting","most interesting","interesting"],0),mc("The letter ___ yesterday.",["sent","was sent","is sending"],1),gap("She said she ___ (be) tired.","was"),mc("You ___ smoke here. It's forbidden.",["don't have to","mustn't","might not"],1)]}
];
const $=id=>document.getElementById(id);
const esc=value=>String(value).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const norm=value=>String(value).trim().toLowerCase().replace(/[’‘]/g,"'").replace(/\s+/g," ").replace(/[.!?]+$/,"");
let level="All levels",skill="",activeLesson=null;
function filters(){
 $("levels").innerHTML=LEVELS.map(([l,desc])=>`<button type="button" class="level" data-level="${l}" aria-pressed="${level===l}">${l}${desc?`<small>${desc}</small>`:""}</button>`).join("");
 $("categories").innerHTML=SKILLS.map(([name,icon,desc,color])=>`<button class="category" type="button" data-skill="${name}" style="--card:${color}" aria-pressed="${skill===name}"><span class="cat-icon" aria-hidden="true">${icon}</span><span class="arrow" aria-hidden="true">↗</span><b>${name}</b><small>${desc}</small></button>`).join("");
}
function catalog(){
 const q=$("search").value.toLowerCase().trim();
 const found=LESSONS.filter(x=>(level==="All levels"||x.level===level)&&(!skill||x.skill===skill)&&(!q||[x.title,x.skill,x.desc,x.level].join(" ").toLowerCase().includes(q)));
 $("activity-heading").textContent=skill||"All activities";
 $("activity-count").textContent=`${found.length} ${found.length===1?"activity":"activities"}${level==="All levels"?"":" · "+level}`;
 $("activities").innerHTML=found.length?found.map(x=>`<a class="activity" href="#lesson=${encodeURIComponent(x.id)}"><div class="meta"><span class="pill">${x.level}</span><span>${x.skill}</span><span>· ${x.minutes} min</span></div><h3>${esc(x.title)}</h3><p>${esc(x.desc)}</p><div class="activity-foot"><span>${x.questions.length} questions</span><span>Start →</span></div></a>`).join(""):`<div class="empty"><p>No activities match yet. Try another level or skill.</p><button class="btn secondary" id="clear-filters">Show all activities</button></div>`;
}
function returnHome(){
 activeLesson=null;
 if("speechSynthesis" in window) window.speechSynthesis.cancel();
 $("home").hidden=false;$("lesson").hidden=true;document.title="Rizz English Lab";
}
function route(){
 const hash=location.hash;
 if(hash.startsWith("#lesson=")){
   const id=hash.slice(8); const lesson=LESSONS.find(x=>encodeURIComponent(x.id)===id);
   if(lesson){showLesson(lesson);return;}
 }
 returnHome();
 if(hash==="#catalog")requestAnimationFrame(()=>$("catalog").scrollIntoView());
 else if(hash==="#activity-list")requestAnimationFrame(()=>$("activity-list").scrollIntoView());
 else if(!hash||hash==="#")window.scrollTo(0,0);
}
function questionHtml(q,i){
 const options=q.options?q.options.map((opt,j)=>`<label class="option"><input type="radio" name="q${i}" value="${j}"><span>${esc(opt)}</span></label>`).join(""):`<input class="answer-field" type="text" name="q${i}" aria-label="Answer ${i+1}" placeholder="Type your answer" autocomplete="off" spellcheck="false">`;
 return `<fieldset class="question" data-question="${i}"><legend><span class="prompt">${i+1}. ${esc(q.prompt)}</span></legend>${options}<p class="feedback" aria-live="polite" hidden></p></fieldset>`;
}
function showLesson(x){
 if("speechSynthesis" in window) window.speechSynthesis.cancel();
 activeLesson=x;
 $("home").hidden=true;$("lesson").hidden=false;document.title=x.title+" | Rizz English Lab";
 const text=x.passage?`<article class="panel"><h2>Read the text</h2><p class="passage">${esc(x.passage)}</p></article>`:"";
 const audio=x.audio?`<section class="panel"><h2>Listen to the message</h2><div class="audio-actions"><button class="btn dark" id="play-audio">▶ Play</button><button class="btn secondary" id="stop-audio">Stop</button></div><p class="audio-status" id="audio-status" aria-live="polite">Uses a local English voice when available on your device.</p><details><summary>Read transcript (if audio is unavailable)</summary><p>${esc(x.audio)}</p></details></section>`:"";
 const pictures=x.pictures?`<section class="panel"><h2>Learn the words</h2><div class="picture-grid">${x.pictures.map(([p,w])=>`<div class="picture"><span role="img" aria-label="${esc(w)}">${p}</span><b>${esc(w)}</b></div>`).join("")}</div></section>`:"";
 const free=x.free?`<section class="panel"><h2>${esc(x.free.title)}</h2><p>${esc(x.free.prompt)}</p>${x.skill==="Writing"?'<textarea class="free-text" id="free-answer" aria-label="Your email" placeholder="Write here…" rows="5"></textarea><p id="word-count" class="note">0 words</p>':""}<details class="sample"><summary>Show a model answer</summary><p class="passage">${esc(x.free.model)}</p></details><p class="note">This open task is for self-check or teacher feedback. The automatic score covers the questions above only.</p></section>`:"";
 $("lesson").innerHTML=`<div class="lesson-tools"><a class="back" href="#activity-list">← Back to activities</a><div><button class="btn secondary" id="copy-link">Copy exercise link</button> <span id="share-status" class="share-status" aria-live="polite"></span></div></div><header class="lesson-head"><div class="meta"><span class="pill">${x.level}</span><span>${x.skill} · ${x.minutes} min</span></div><h1>${esc(x.title)}</h1><p>${esc(x.desc)}</p></header>${text}${audio}${pictures}<form id="quiz"><div class="heading"><h2>Questions</h2><p>Choose or type your answers.</p></div>${x.questions.map(questionHtml).join("")}<p id="quiz-error" class="error" role="alert" hidden></p><div class="lesson-buttons"><button type="submit" class="btn primary">Check answers</button><button type="reset" class="btn secondary">Try again</button></div><section id="result" class="result" aria-live="polite" hidden></section></form>${free}`;
 $("quiz").addEventListener("submit",e=>{e.preventDefault();grade(x);});
 $("quiz").addEventListener("reset",()=>{clearFeedback();});
 $("quiz").addEventListener("input",()=>{clearFeedback();});
 $("copy-link").addEventListener("click",async()=>{try{await navigator.clipboard.writeText(location.href);$("share-status").textContent="Link copied!";}catch{$("share-status").textContent="Copy the address from your browser.";}});
 if(x.audio){
  $("play-audio").addEventListener("click",()=>play(x.audio));
  $("stop-audio").addEventListener("click",()=>{if("speechSynthesis" in window)window.speechSynthesis.cancel();$("audio-status").textContent="Stopped.";});
 }
 if($("free-answer"))$("free-answer").addEventListener("input",()=>{$("word-count").textContent=(($("free-answer").value.trim().match(/\S+/g)||[]).length)+" words";});
 window.scrollTo(0,0);
 $("lesson").querySelector("h1").setAttribute("tabindex","-1"); $("lesson").querySelector("h1").focus({preventScroll:true});
}
function clearFeedback(){
 $("result").hidden=true;$("quiz-error").hidden=true;
 $("quiz").querySelectorAll(".correct,.incorrect").forEach(n=>n.classList.remove("correct","incorrect"));
 $("quiz").querySelectorAll(".feedback").forEach(n=>{n.hidden=true;n.textContent="";n.className="feedback";});
}
function grade(x){
 clearFeedback();
 const fields=[...$("quiz").querySelectorAll(".question")];
 const values=x.questions.map((q,i)=>q.options?fields[i].querySelector("input:checked")?.value:fields[i].querySelector("input").value);
 const missing=values.findIndex(v=>v===undefined||!String(v).trim());
 if(missing!==-1){$("quiz-error").textContent="Please answer question "+(missing+1)+" before checking."; $("quiz-error").hidden=false;fields[missing].querySelector("input").focus();return;}
 let score=0;
 x.questions.forEach((q,i)=>{
  const f=fields[i],v=values[i],correct=q.options?Number(v)===q.answer:q.answer.some(a=>norm(v)===norm(a));
  const right=q.options?q.options[q.answer]:q.answer[0];if(correct)score++;
  f.classList.add(correct?"correct":"incorrect");
  if(q.options)f.querySelectorAll("label").forEach((label,j)=>{if(j===q.answer)label.classList.add("correct");else if(j===Number(v))label.classList.add("incorrect");});
  const feedback=f.querySelector(".feedback");feedback.classList.add(correct?"good":"bad");feedback.textContent=(correct?"✓ Correct!":"✗ Correct answer: "+right+".")+(q.why?" "+q.why:"");feedback.hidden=false;
 });
 const percent=Math.round(score/x.questions.length*100);
 $("result").innerHTML=`<h2>Your result: ${score}/${x.questions.length} · ${percent}%</h2><div class="progress" role="progressbar" aria-label="Score" aria-valuenow="${percent}" aria-valuemin="0" aria-valuemax="100"><span style="width:${percent}%"></span></div><p>${percent===100?"Excellent work!":percent>=60?"Good effort! Review the highlighted answers.":"Keep practising! Review the correct answers and try again."}</p>`;
 $("result").hidden=false;$("result").scrollIntoView({block:"center",behavior:"smooth"});
}
function play(text){
 const status=$("audio-status");
 if(!("speechSynthesis" in window)||!("SpeechSynthesisUtterance" in window)){status.textContent="Audio is not supported. Use the transcript.";return;}
 const synth=window.speechSynthesis;
 const voice=synth.getVoices().find(v=>v.localService&&/^en[-_]/i.test(v.lang));
 if(!voice){status.textContent="No local English voice found. Use the transcript or install an English voice on your device.";return;}
 synth.cancel();const utterance=new SpeechSynthesisUtterance(text);utterance.voice=voice;utterance.lang=voice.lang;utterance.rate=.85;
 utterance.onstart=()=>{if(activeLesson?.audio===text)status.textContent="Playing…";};
 utterance.onend=()=>{if(activeLesson?.audio===text)status.textContent="Finished. You can play it again.";};
 utterance.onerror=()=>{if(activeLesson?.audio===text)status.textContent="Could not play audio. Use the transcript.";};
 status.textContent="Starting audio…";synth.speak(utterance);
}
$("levels").addEventListener("click",e=>{const b=e.target.closest("[data-level]");if(!b)return;level=b.dataset.level;filters();catalog();$("levels").querySelector('[aria-pressed=true]').focus();});
$("categories").addEventListener("click",e=>{const b=e.target.closest("[data-skill]");if(!b)return;const name=b.dataset.skill;skill=skill===name?"":name;filters();catalog();[...$("categories").children].find(el=>el.dataset.skill===name)?.focus();$("activity-list").scrollIntoView({block:"start"});});
$("search").addEventListener("input",catalog);
$("activities").addEventListener("click",e=>{if(e.target.id==="clear-filters"){level="All levels";skill="";$("search").value="";filters();catalog();$("activity-heading").setAttribute("tabindex","-1");$("activity-heading").focus();}});
window.addEventListener("hashchange",route);
filters();catalog();route();
