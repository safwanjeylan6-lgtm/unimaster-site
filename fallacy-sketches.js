/* UniMaster: MASTER FALLACIES THROUGH SKETCH NOTES & EXAMPLES
   Separate file loaded by index.html. It only ADDS a section at the end of "Learn & Understand" in the Logic fallacy chapter.
   It does not change any existing note. Fallacies used: only the 12 lessons already in the notes.
   review:true shows a small "added by Claude" tag on new text. Set review:false after you have checked everything. */
(function(){
var K='#2B3A55',B='#3B6FB6',R='#D64545',G='#2E9E6B',O='#E8912D',P='#7A68CF',Y='#FFE27A',SK='#FFE0BD',n=0;
function sw(c,w){return ' stroke="'+(c||K)+'" stroke-width="'+(w||2)+'" stroke-linecap="round" stroke-linejoin="round"';}
function tx(x,y,t,o){o=o||{};return '<text x="'+x+'" y="'+y+'" font-size="'+(o.s||11.5)+'" fill="'+(o.c||K)+'" font-weight="'+(o.w||600)+'" text-anchor="'+(o.a||'middle')+'"'+(o.r?' transform="rotate('+o.r+' '+x+' '+y+')"':'')+'>'+t+'</text>';}
function hl(x,y,w,h,c){return '<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" rx="3" fill="'+(c||Y)+'" opacity=".8"/>';}
function box(x,y,w,h,c,f,r){return '<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" rx="'+(r==null?6:r)+'" fill="'+(f||'#fff')+'"'+sw(c,2.2)+'/>';}
function person(x,y,shirt,mood,arm){
  var mouth=mood==='angry'?'M-5 8Q0 3 5 8':mood==='sad'?'M-5 8Q0 4 5 8':mood==='shock'?'M-2 6a2 2 0 1 0 4 0a2 2 0 1 0-4 0':'M-5 4Q0 9 5 4';
  var brows=mood==='angry'?'<path d="M-8 -8L-2 -5M8 -8L2 -5"'+sw(K,1.8)+' fill="none"/>':'';
  var a=arm==='R'?'<path d="M12 24L38 16"'+sw()+' fill="none"/>':arm==='L'?'<path d="M-12 24L-38 16"'+sw()+' fill="none"/>':'<path d="M-12 24L-18 42M12 24L18 42"'+sw()+' fill="none"/>';
  return '<g transform="translate('+x+','+y+')"><path d="M-13 20Q0 14 13 20L11 50L-11 50Z" fill="'+shirt+'"'+sw()+'/>'+a+'<path d="M-6 50L-8 66M6 50L8 66"'+sw()+' fill="none"/><circle r="14" fill="'+SK+'"'+sw()+'/><circle cx="-5" cy="-3" r="1.8" fill="'+K+'"/><circle cx="5" cy="-3" r="1.8" fill="'+K+'"/><path d="'+mouth+'"'+sw()+' fill="none"/>'+brows+'</g>';}
function bub(x,y,w,lines,tx_,col,fs){fs=fs||11.5;var h=12+lines.length*(fs+3.5),t='';
  t+='<path d="M'+(tx_-6)+' '+(y+h-1)+'L'+tx_+' '+(y+h+13)+'L'+(tx_+7)+' '+(y+h-1)+'Z" fill="#fff"'+sw(col,2)+'/>';
  t+='<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" rx="10" fill="#fff"'+sw(col,2)+'/>';
  t+='<line x1="'+(tx_-5)+'" y1="'+(y+h)+'" x2="'+(tx_+6)+'" y2="'+(y+h)+'" stroke="#fff" stroke-width="3"/>';
  lines.forEach(function(l,i){t+=tx(x+w/2,y+15+i*(fs+3.5),l,{s:fs});});return t;}
function arr(x1,y1,x2,y2,c,dash,curve){var col=c||K,id='m'+n+(col===R?'r':col===G?'g':'k');
  var d=curve?'M'+x1+' '+y1+'Q'+curve+' '+x2+' '+y2:'M'+x1+' '+y1+'L'+x2+' '+y2;
  return '<path d="'+d+'" fill="none"'+sw(col,2.6)+(dash?' stroke-dasharray="6 5"':'')+' marker-end="url(#'+id+')"/>';}
function svg(fn){n++;var inner=fn();var m=function(s,c){return '<marker id="m'+n+s+'" markerWidth="9" markerHeight="9" refX="7" refY="4.5" orient="auto"><path d="M0 0L9 4.5L0 9z" fill="'+c+'"/></marker>';};
  var rules='';for(var y=40;y<230;y+=30)rules+='<line x1="0" y1="'+y+'" x2="360" y2="'+y+'" stroke="#D9E4F2" stroke-width="1"/>';
  return '<svg viewBox="0 0 360 230" xmlns="http://www.w3.org/2000/svg" role="img"><defs><filter id="w'+n+'" x="-5%" y="-5%" width="110%" height="110%"><feTurbulence type="fractalNoise" baseFrequency="0.035" numOctaves="2" seed="'+(n+2)+'"/><feDisplacementMap in="SourceGraphic" scale="1.8"/></filter>'+m('k',K)+m('r',R)+m('g',G)+'</defs><rect width="360" height="230" fill="#FFFDF4"/>'+rules+'<line x1="22" y1="0" x2="22" y2="230" stroke="#F2B8B8" stroke-width="1.5"/><g filter="url(#w'+n+')">'+inner+'</g></svg>';}
function d1(){return svg(function(){var s='';
 s+=box(22,40,88,58,G)+'<rect x="36" y="70" width="12" height="20" fill="'+B+'"/><rect x="56" y="58" width="12" height="32" fill="'+B+'"/><rect x="76" y="48" width="12" height="42" fill="'+B+'"/>'+tx(66,32,'DATA',{s:12,c:G,w:800});
 s+=person(66,130,B,'happy','L')+tx(66,212,'Hana',{s:11});
 s+=person(294,130,O,'angry','L')+tx(294,212,'Dawit',{s:11});
 s+=bub(138,10,206,['Don’t listen to Hana!','She failed physics!'],290,O);
 s+=arr(250,142,92,134,R);
 s+=hl(112,150,130,18)+tx(177,163,'aimed at the PERSON',{c:R,w:700,s:12});
 s+=tx(170,200,'✓ answer the DATA instead',{c:G,w:700,s:12});
 return s;});}
function d2(){return svg(function(){var s='';
 s+=person(52,128,G,'happy')+tx(52,212,'Meron',{s:11});
 s+=bub(24,14,118,['“a little more on','digital journals”'],56,G,11);
 // scarecrow
 s+='<path d="M196 90V196M150 112H242"'+sw('#8A5A2B',4)+' fill="none"/><circle cx="196" cy="86" r="14" fill="#EAD7A0"'+sw()+'/><path d="M188 80l5 5m0-5l-5 5M199 80l5 5m0-5l-5 5M190 94q6 4 12 0"'+sw(K,1.6)+' fill="none"/><path d="M180 74h32l-6-14h-20z" fill="'+P+'"'+sw()+'/>';
 s+='<path d="M170 118h52l-6 46h-40z" fill="#E7C66A"'+sw()+'/><path d="M148 112l-8 8M148 112l-9-2M244 112l8 8M244 112l9-2"'+sw('#C9A24D',2.5)+' fill="none"/>';
 s+=box(168,130,56,28,R,'#fff',4)+tx(196,142,'BURN ALL',{s:9.5,c:R,w:800})+tx(196,153,'THE BOOKS',{s:9.5,c:R,w:800});
 s+=person(318,128,R,'angry','L')+tx(318,212,'Samuel',{s:11});
 s+=bub(176,6,168,['Meron wants to burn','ALL the books!'],318,R,11);
 s+=tx(196,208,'FAKE version',{c:R,w:700,s:11});
 return s;});}
function d3(){return svg(function(){var s='';
 s+=person(52,120,B,'neutral')+tx(52,204,'Journalist',{s:10.5});
 s+=bub(14,10,128,['Why is the road','8 months late?'],50,B,11.5);
 s+=person(312,120,O,'happy')+tx(312,204,'Official',{s:10.5});
 s+=bub(188,10,160,['Our workers are','so dedicated!'],310,O,11.5);
 s+='<path d="M100 168H258"'+sw('#9AA7B8',16)+' fill="none"/><path d="M100 168H258"'+sw('#fff',2)+' stroke-dasharray="10 8" fill="none"/>';
 s+=arr(250,168,276,168,G)+tx(176,148,'THE QUESTION: why late?',{s:11,c:G,w:700});
 s+='<path d="M170 176Q184 200 214 206"'+sw('#9AA7B8',12)+' fill="none"/>';
 s+='<g transform="translate(232,206)"><ellipse rx="22" ry="11" fill="'+R+'"'+sw()+'/><path d="M20 0l14-10v20z" fill="'+R+'"'+sw()+'/><circle cx="-12" cy="-2" r="2.2" fill="#fff"/></g>';
 s+=hl(150,214,160,14)+tx(230,225,'red herring: wrong trail',{s:10.5,c:R,w:700});
 return s;});}
function d4(){return svg(function(){var s='';
 s+=person(60,124,B,'neutral')+tx(60,208,'Abel',{s:11});
 s+='<circle cx="108" cy="56" r="4" fill="#fff"'+sw(B,1.8)+'/><circle cx="122" cy="40" r="6" fill="#fff"'+sw(B,1.8)+'/>';
 s+=box(126,6,214,62,B,'#fff',14)+tx(233,24,'No one has proved aliens',{s:11.5})+tx(233,40,'do not exist … so they',{s:11.5})+tx(233,56,'DO exist!',{s:13,c:R,w:800});
 // empty balance
 s+='<path d="M240 190V108M226 192h28"'+sw(K,3)+' fill="none"/><path d="M180 116l120-8"'+sw(K,3)+' fill="none"/><circle cx="240" cy="112" r="5" fill="'+K+'"/>';
 s+='<path d="M180 116l-18 34h36zM300 108l-18 34h36z"'+sw(K,1.8)+' fill="none" stroke-dasharray="4 4"/><path d="M158 150h44M278 142h44"'+sw(K,3)+' fill="none"/>';
 s+=tx(180,138,'?',{s:20,c:O,w:800})+tx(300,130,'?',{s:20,c:O,w:800});
 s+=hl(112,198,236,18)+tx(230,211,'nothing on the scale = no answer',{s:11.5,c:R,w:700});
 return s;});}
function d5(){return svg(function(){var s='';
 s+=person(46,120,B,'angry')+tx(46,204,'Tourist',{s:10.5});
 s+=bub(8,8,142,['“2 rude taxi drivers…','so EVERYONE is rude!”'],50,R,11);
 s+=box(108,82,244,118,K,'#F4F7FB',14)+tx(230,222,'ALL of Addis Ababa',{s:11.5,w:700});
 var xs=[130,152,174,196,218,240,262,284,306,328],ys=[104,126,148,170,190],k=0;
 ys.forEach(function(y){xs.forEach(function(x){k++;var red=(k===13||k===27);s+='<circle cx="'+x+'" cy="'+y+'" r="'+(red?7:5)+'" fill="'+(red?R:'#B5C0CE')+'"'+(red?sw(K,1.6):'')+'/>';});});
 s+=arr(100,150,160,150,R,1);
 s+=tx(268,76,'red = the only 2 cases seen',{s:10.5,c:R,w:700});
 return s;});}
function d6(){return svg(function(){var s='';
 s+='<path d="M52 44l14-10h24l14 10-12 10-6-4v38H70V50l-6 4z" fill="#3DBE7A"'+sw()+'/>'+tx(80,112,'green shirt',{s:11});
 s+=arr(120,72,224,72,K)+tx(172,62,'then (time)',{s:11,c:K,w:700});
 s+='<rect x="234" y="36" width="70" height="66" rx="4" fill="#fff"'+sw(G,2.2)+'/>'+tx(269,76,'98%',{s:22,c:G,w:800})+tx(269,116,'test score',{s:11});
 s+='<path d="M86 126Q180 172 270 126"'+sw(R,3)+' fill="none" stroke-dasharray="6 5"/>'+hl(104,152,150,18)+tx(179,165,'“the shirt CAUSED it”?',{s:12,c:R,w:700});
 s+='<path d="M166 134l26 26m0-26l-26 26"'+sw(R,4)+' fill="none"/>';
 s+=person(50,146,P,'happy')+tx(50,226,'Bekele',{s:10.5});
 s+=tx(262,206,'“before” ≠ “because”',{s:12,c:O,w:800});
 return s;});}
function d7(){return svg(function(){var s='';
 s+=box(14,28,138,62,B,'#EAF1FA',10)+tx(83,52,'Capital punishment',{s:11.5})+tx(83,68,'is justified',{s:11.5,w:800})+tx(83,22,'CONCLUSION',{s:9.5,c:B,w:800});
 s+=box(208,28,140,74,O,'#FCF0E4',10)+tx(278,52,'…because the state',{s:11})+tx(278,67,'has the moral right to',{s:11})+tx(278,82,'execute murderers',{s:11})+tx(278,22,'REASON',{s:9.5,c:O,w:800});
 s+=arr(206,48,156,48,G,0,'180 24')+tx(180,24,'supports',{s:10,c:G,w:700});
 s+=arr(152,86,210,96,R,1,'180 132')+tx(180,150,'but the reason needs the conclusion',{s:10.5,c:R,w:700});
 // snake ring
 s+='<circle cx="180" cy="196" r="22" fill="none"'+sw(G,7)+'/><path d="M162 184l-8-8 14-2z" fill="'+G+'"'+sw(G,1.5)+'/><circle cx="166" cy="180" r="1.8" fill="#fff"/><path d="M158 178q-6 -2 -9 3"'+sw(R,1.6)+' fill="none"/>';
 s+=hl(212,190,128,18)+tx(276,203,'a snake eating its tail',{s:11,c:G,w:700});
 return s;});}
function d8(){return svg(function(){var s='';
 s+=person(48,126,B,'angry','R')+tx(48,210,'Senior',{s:11});
 s+=bub(16,8,170,['“Either 14 hours a day,','or you will fail!”'],50,R,11.5);
 s+=box(124,86,78,110,R,'#FBE8E6',6)+tx(163,130,'STUDY',{s:11.5,c:R,w:800})+tx(163,146,'14 hours',{s:11.5,c:R,w:700})+tx(163,162,'a day',{s:11.5,c:R,w:700})+'<circle cx="190" cy="148" r="3" fill="'+R+'"/>';
 s+='<rect x="214" y="96" width="62" height="100" rx="6" fill="none"'+sw(G,2.4)+' stroke-dasharray="6 5"/>'+hl(218,118,54,34,'#D7F2E3')+tx(245,132,'4–5 hours',{s:10.5,c:G,w:800})+tx(245,146,'focused',{s:10.5,c:G,w:800})+tx(245,90,'hidden middle',{s:10.5,c:G,w:800});
 s+=box(286,86,66,110,R,'#FBE8E6',6)+tx(319,148,'FAIL',{s:14,c:R,w:800});
 return s;});}
function d9(){return svg(function(){var s='';
 s+=box(14,44,138,100,B,'#EAF1FA',10)+tx(83,66,'LAW (1)',{s:14,c:B,w:800})+tx(83,86,'a rule made by',{s:11.5})+tx(83,101,'parliament',{s:11.5})+tx(83,128,'⚖️',{s:20});
 s+=box(208,44,138,100,G,'#E5F5EC',10)+tx(277,66,'LAW (2)',{s:14,c:G,w:800})+tx(277,86,'how nature works',{s:11.5})+tx(277,101,'(gravity)',{s:11.5})+tx(277,128,'🍎',{s:20});
 s+=tx(180,98,'≠',{s:34,c:R,w:800});
 // chameleon
 s+='<g transform="translate(120,184)"><ellipse rx="34" ry="14" fill="'+G+'"'+sw()+'/><path d="M-30 -4q-14 -2 -12 10q2 8 12 2" fill="none"'+sw(G,6)+'/><path d="M26 -6q14 -6 22 2l-2 8q-12 4-22 0z" fill="'+B+'"'+sw()+'/><circle cx="36" cy="-2" r="4" fill="#fff"'+sw(K,1.6)+'/><circle cx="37" cy="-2" r="1.6" fill="'+K+'"/><path d="M-10 14v8M10 14v8"'+sw()+' fill="none"/><circle cx="-8" cy="-2" r="3.4" fill="'+B+'"/><circle cx="6" cy="2" r="3" fill="'+O+'"/></g>';
 s+=tx(262,178,'same word,',{s:12,c:R,w:700})+tx(262,194,'two meanings',{s:12,c:R,w:700});
 s+=tx(262,214,'(a chameleon word)',{s:10.5,w:600});
 return s;});}
function d10(){return svg(function(){var s='';
 s+=box(14,10,332,64,B,'#EAF1FA',8)+tx(180,30,'“Standing in Meskel Square,',{s:12.5})+tx(180,48,'the National Palace could clearly be seen.”',{s:12.5})+'<path d="M52 36q6 -5 12 0t12 0t12 0t12 0t12 0t12 0t12 0t12 0t12 0t12 0t12 0"'+sw(R,2)+' fill="none"/>'+tx(180,66,'Who is standing? The sentence does not say.',{s:10.5,c:R,w:700});
 s+=box(14,98,152,112,G,'#fff',10)+tx(90,114,'Meant',{s:11,c:G,w:800})+person(50,124,B,'happy','R')+'<path d="M104 186v-30l12-8l12 8v30zM128 186v-24h18v24z" fill="#EAD7A0"'+sw()+'/>'+tx(90,204,'the viewer stood there',{s:10.5});
 s+=box(194,98,152,112,R,'#fff',10)+tx(270,114,'Misread',{s:11,c:R,w:800})+'<path d="M222 190v-40l14-10 14 10v40zM250 190v-32h22v32z" fill="#EAD7A0"'+sw()+'/><path d="M214 192h120"'+sw(O,3)+' fill="none"/>'+tx(270,204,'the Palace stands there',{s:10.5})+'<path d="M300 130l14 14m0-14l-14 14"'+sw(R,3.4)+' fill="none"/>';
 return s;});}
function d11(){return svg(function(){var s='';
 [48,96,144].forEach(function(x){s+='<path d="M'+x+' 66l5 12 13 1-10 9 3 13-11-7-11 7 3-13-10-9 13-1z" fill="'+Y+'"'+sw(O,2)+'/>';});
 s+=tx(96,118,'each player',{s:11.5})+tx(96,134,'is outstanding ✓',{s:11.5,c:G,w:700});
 s+='<path d="M24 52q0-10 10-10h132q10 0 10 10"'+sw(K,2)+' fill="none"/>'+tx(96,36,'PARTS',{s:10.5,c:B,w:800});
 s+=arr(176,94,222,94,K)+tx(199,84,'so',{s:12,w:700});
 s+='<path d="M236 50h96v44q0 38-48 52q-48-14-48-52z" fill="#EAF1FA"'+sw(B,2.6)+'/>'+tx(284,76,'TEAM',{s:14,c:B,w:800})+tx(284,96,'unbeatable?',{s:11.5,c:R,w:700})+'<path d="M300 58l-10 22l12 8l-10 20"'+sw(R,2.4)+' fill="none"/>'+tx(284,36,'WHOLE',{s:10.5,c:B,w:800});
 s+=hl(40,170,280,34)+tx(180,185,'skill of each part ≠ strength of the whole',{s:11.5,c:R,w:700})+tx(180,200,'teamwork also matters',{s:11,c:K,w:600});
 return s;});}
function d12(){return svg(function(){var s='';
 s+='<path d="M24 188V92l60-34l60 34v96z" fill="#EAF1FA"'+sw(B,2.6)+'/><path d="M44 188v-44h22v44zM96 188v-44h22v44z" fill="#fff"'+sw(B,2)+'/><path d="M84 58V38"'+sw(B,2.4)+' fill="none"/><path d="M84 38h16l-4 6 4 6H84z" fill="'+O+'"'+sw()+'/>';
 s+=tx(84,208,'Addis Ababa University',{s:10.5,w:700})+hl(36,104,96,18)+tx(84,117,'over 70 years old',{s:11,c:B,w:800});
 s+=arr(150,120,228,120,R,1)+tx(190,108,'whole → member',{s:10.5,c:R,w:700});
 s+=person(284,110,P,'shock')+tx(284,196,'Selam',{s:11.5,w:700});
 s+=bub(240,6,108,['“over 70','years old?”'],286,R,11.5)+'<path d="M255 18l86 40M341 18l-86 40"'+sw(R,3)+' fill="none"/>';
 s+=tx(284,214,'(a student, not the building)',{s:10,c:K,w:600});
 return s;});}
var FAM=['A. Fallacies of Relevance','B. Fallacies of Weak Induction','C. Fallacies of Presumption','D. Fallacies of Ambiguity','E. Fallacies of Grammatical Analogy'];
var D=[
{f:0,name:'Ad Hominem (against the person)',art:d1,
 explain:'Dawit aims his attack at Hana, not at her data. The chart stays untouched while the red arrow hits the person.',
 ex:[['Tigist','Our group should split the work by chapters. Here is my plan.'],['Yonas','Ignore her plan. She is always late to class.']],
 mistake:'Dawit never talks about the data. He only talks about Hana. A fact is true or false because of the evidence, not because of who says it.',
 tip:'Look at the PERSON, not the point.'},
{f:0,name:'Straw Man',art:d2,
 explain:'Meron asked for “a little more” for digital journals. Samuel builds a fake, extreme version of her idea, knocks it down, and Meron’s real argument is still standing.',
 ex:[['Lidya','We should start our exam revision a week earlier.'],['Henok','So Lidya wants us to stop going to all our other classes!']],
 mistake:'Samuel changed “a little more on digital journals” into “burn all the books”. Beating a fake version proves nothing about what Meron really said.',
 tip:'A dummy that falls over easily.'},
{f:0,name:'Red Herring (topic shift)',art:d3,
 explain:'The journalist’s question is about the delay. The official leads everyone down a different trail (worker dedication), so the question is never answered.',
 ex:[['Teacher','Why was your assignment not submitted?'],['Student','But the cafeteria food is so expensive these days!']],
 mistake:'The answer is about worker dedication, not about the delay. Showing that workers are dedicated does not explain or excuse the delay.',
 tip:'A smelly fish: follow the wrong trail.'},
{f:1,name:'Appeal to Ignorance',art:d4,
 explain:'The scale is empty: no proof for, no proof against. Abel still announces that it tips to “aliens exist”.',
 ex:[['Rahel','No one has proved that the new campus bus will not be late.'],['Rahel','So it will definitely be late.']],
 mistake:'The conclusion depends only on missing proof. Absence of proof is not proof of presence or absence.',
 tip:'“I don’t know” is not “it is false”.'},
{f:1,name:'Hasty Generalization',art:d5,
 explain:'The tourist met only two rude drivers (the two red dots) in a whole city, then spoke about everyone in it.',
 ex:[['Student','Two students from that department came to the lab unprepared.'],['Student','So the whole department is lazy.']],
 mistake:'Two cases became “everyone”. A tiny or odd sample cannot represent a whole group.',
 tip:'Two cases, “everyone”.'},
{f:1,name:'False Cause (Post Hoc)',art:d6,
 explain:'The shirt came first and the 98% came after. Bekele draws a cause arrow between them, but time order is the only link.',
 ex:[['Selam','After the new student club opened, library fines went up.'],['Selam','So the club caused the fines.']],
 mistake:'Time order was treated as cause. Order in time or a match in numbers never proves that one thing caused the other.',
 tip:'“Before” is not “because”.'},
{f:2,name:'Begging the Question',art:d7,
 explain:'The reason (“the state has the moral right”) only repeats the conclusion in other words. The two ideas chase each other in a circle.',
 ex:[['Student','This textbook is reliable.'],['Friend','How do you know?'],['Student','Because it says it never makes mistakes.']],
 mistake:'The reason is just the conclusion in new words. The premise depends on the conclusion for its truth, so it gives no independent support.',
 tip:'A snake eating its tail.'},
{f:2,name:'False Dichotomy (either-or)',art:d8,
 explain:'The senior shows only two doors: study 14 hours or fail. The realistic middle door is hidden from view.',
 ex:[['Senior','Either you join the football club or you will have no friends at university.']],
 mistake:'The red sentence hides the middle options. It ignores realistic choices such as studying 4 to 5 focused hours a day.',
 tip:'Either/or with no middle.'},
{f:3,name:'Equivocation',art:d9,
 explain:'The word “law” changes meaning halfway: first a rule made by parliament, then a law of nature. The conclusion only works because the word quietly changes.',
 ex:[['Student','Nothing is better than a good exam score. A cold coffee is better than nothing.'],['Student','So a cold coffee is better than a good exam score.']],
 mistake:'“Law” means a human rule in the first sentence and a law of nature in the second. The conclusion only works because the meaning of “law” quietly changes.',
 tip:'A chameleon word changes color.'},
{f:3,name:'Amphiboly (structural ambiguity)',art:d10,
 explain:'The sentence does not say who was standing in the square. The listener picks the wrong reading and decides the Palace is in the square.',
 ex:[['Librarian','Please return the book to the shelf with the torn cover.'],['Friend','So the shelf has a torn cover.']],
 mistake:'The sentence does not say who was standing in the square. The conclusion rests on a misreading of unclear grammar.',
 tip:'Crooked grammar.'},
{f:4,name:'Composition (parts to whole)',art:d11,
 explain:'Each player is a star, so the fan decides the whole team must be unbeatable. What is true of the parts is wrongly passed up to the whole.',
 ex:[['Builder','Each brick in this wall is light.'],['Builder','So the whole wall is light.']],
 mistake:'Skill of each player was treated as the strength of the team. Teamwork and chemistry are not the same as individual skill.',
 tip:'Collect parts into a whole.'},
{f:4,name:'Division (whole to parts)',art:d12,
 explain:'The university (the whole) has an age. Selam is just one member of it, so she does not get that age.',
 ex:[['Trader','The city market earns millions of birr every week.'],['Trader','So every shop owner in it earns millions every week.']],
 mistake:'The age of the university was given to a student. An attribute of the group does not belong to each member.',
 tip:'Divide a whole into parts.'}
];
var CSS='.fsk{margin-top:36px;padding-top:6px}.fsk .fsk-h{font-family:\'DM Serif Display\',Georgia,serif;font-weight:400;font-size:1.25rem;line-height:1.3;color:#1B2F4E;letter-spacing:.02em;margin:0 0 6px;padding:0;border:0}.fsk .fsk-lead{color:#5F6B7A;font-size:.95rem;margin:0 0 12px}.fsk .fsk-fam{font:700 .72rem \'DM Sans\',sans-serif;letter-spacing:.09em;text-transform:uppercase;color:#4C7DB8;margin:22px 0 4px}.fsk details{border-top:1px solid #E1E6EC}.fsk summary{display:flex;align-items:center;gap:10px;padding:14px 0;cursor:pointer;list-style:none;font-family:\'DM Serif Display\',Georgia,serif;font-size:1.12rem;color:#1B2F4E}.fsk summary::-webkit-details-marker{display:none}.fsk summary b{flex:0 0 26px;height:26px;border-radius:50%;background:#1B2F4E;color:#fff;font:700 .78rem \'DM Sans\',sans-serif;display:grid;place-items:center}.fsk summary:after{content:"+";margin-left:auto;font:400 1.4rem \'DM Sans\',sans-serif;color:#4C7DB8}.fsk details[open] summary:after{content:"\\2212"}.fsk .fsk-art{border:1px solid #D7DEE7;border-radius:12px;overflow:hidden;margin:2px 0 12px;background:#FFFDF4}.fsk .fsk-art svg{display:block;width:100%;height:auto}.fsk h4{font:700 .72rem \'DM Sans\',sans-serif;letter-spacing:.09em;text-transform:uppercase;color:#4C7DB8;margin:14px 0 4px}.fsk p{margin:.4em 0}.fsk .fsk-ex{background:#fff;border:1px solid #E1E6EC;border-radius:10px;padding:8px 14px}.fsk .fsk-ex p{margin:.5em 0}.fsk .fsk-mis{background:#FCF0E4;border-left:3px solid #D98A3D;border-radius:0 8px 8px 0;padding:10px 14px;margin:14px 0 0}.fsk .fsk-mis h4{color:#B5651D;margin-top:0}.fsk .fsk-tip{background:#F3F0FC;border-left:3px solid #7A68CF;border-radius:0 8px 8px 0;padding:10px 14px;margin:10px 0 16px}.fsk .fsk-tip h4{color:#6554C0;margin-top:0}.fsk .fsk-tip p{font-weight:600}.fsk .fsk-new{display:inline-block;font:700 .62rem \'DM Sans\',sans-serif;background:#FFF3C4;color:#7A5B00;border-radius:999px;padding:1px 8px;margin-left:6px;vertical-align:middle;letter-spacing:.03em;text-transform:none}';
window.fsRender=function(){
  if(!document.getElementById('fsk-css')){var st=document.createElement('style');st.id='fsk-css';st.textContent=CSS;document.head.appendChild(st);}
  var rv=window.FALLACY_SKETCHES.review,tag=rv?'<span class="fsk-new">added by Claude: please check</span>':'';
  var h='<h3 class="fsk-h">'+window.FALLACY_SKETCHES.title+'</h3><p class="fsk-lead">'+window.FALLACY_SKETCHES.lead+'</p>',last=-1;
  D.forEach(function(d,i){
    if(d.f!==last){h+='<div class="fsk-fam">'+FAM[d.f]+'</div>';last=d.f;}
    h+='<details><summary><b>'+(i+1)+'</b>'+d.name+'</summary><div class="fsk-art">'+d.art()+'</div>'
     +'<h4>What is happening'+tag+'</h4><p>'+d.explain+'</p>'
     +'<h4>Everyday example'+tag+'</h4><div class="fsk-ex">'+d.ex.map(function(l){return '<p><b>'+l[0]+':</b> '+l[1]+'</p>';}).join('')+'</div>'
     +'<div class="fsk-mis"><h4>Key mistake</h4><p>'+d.mistake+'</p></div>'
     +'<div class="fsk-tip"><h4>Memory tip</h4><p>'+d.tip+'</p></div></details>';
  });
  h+='<div class="fsk-tip" style="margin-top:18px"><h4>Remember the five families</h4><p>R-W-P-A-G: Reasoners Watch Premises And Grammar = Relevance, Weak induction, Presumption, Ambiguity, Grammatical analogy.</p></div>';
  var el=document.createElement('section');el.className='fsk';el.id='fsk';el.innerHTML=h;return el;
};
window.FALLACY_SKETCHES={title:'MASTER FALLACIES THROUGH SKETCH NOTES & EXAMPLES',lead:'Tap a fallacy to open its sketch. Look at the picture first, then read the example and the key mistake.',review:true};
})();
