/* ============================================================
   UniMaster English content file
   ------------------------------------------------------------
   This file holds ONLY English learning content.
   If it is missing or empty, the English page still opens and
   shows "Content coming soon" cards. Nothing else on the site
   depends on it.
   ------------------------------------------------------------
   GRAMMAR guide (5 slots). Each guide:
     { title:'', intro:'short simple definition', icon:'book',
       blocks:[ ...see block types below... ] }
   icon options: book, bulb, pencil, chat, blocks
   Block types:
     {t:'h', text:'Topic heading'}
     {t:'def', label:'Definition', text:'...'}
     {t:'text', label:'Explanation', text:'paragraph or [array of paragraphs]'}
     {t:'structure', label:'Structure', items:['Part','Part','Part'], note:'...'}
     {t:'examples', label:'Examples', items:['sentence', {s:'sentence', n:'note'}]}
     {t:'list', label:'', items:['point','point']}
     {t:'table', head:['A','B'], rows:[['x','y']]}
     {t:'note', label:'Note', text:'...'}
   PHRASAL VERBS: [ {v:'phrasal verb', m:'meaning', e:['example'], n:'note'} ]
   READING (5 slots): { title:'', text:['paragraph',...],
       questions:['question'  or  {q:'', options:['','']}],
       vocab:[ {w:'word', m:'meaning'} ] }
   ============================================================ */
window.ENG_CONTENT = {
  grammar: [ {title:'',intro:'',blocks:[]}, {title:'',intro:'',blocks:[]}, {title:'',intro:'',blocks:[]}, {title:'',intro:'',blocks:[]}, {title:'',intro:'',blocks:[]} ],
  phrasal: [],
  reading: [ {title:'',text:'',questions:[],vocab:[]}, {title:'',text:'',questions:[],vocab:[]}, {title:'',text:'',questions:[],vocab:[]}, {title:'',text:'',questions:[],vocab:[]}, {title:'',text:'',questions:[],vocab:[]} ]
};
