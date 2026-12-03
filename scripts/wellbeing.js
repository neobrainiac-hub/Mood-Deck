/* Mood Deck: wellbeing, accessible preferences and honest daily encouragement.
   All records remain local to this browser until a secure backend is deliberately added. */
(()=>{
  const $=s=>document.querySelector(s);
  const KEY='moodDeckWellbeingV1', PREF='moodDeckPreferencesV1', SAVED='moodDeckWordsNeededV1';
  const read=(k,d)=>{try{const v=JSON.parse(localStorage.getItem(k));return v??d}catch{return d}};
  const write=(k,v)=>localStorage.setItem(k,JSON.stringify(v));
  const escapeHTML=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  // Complete KJV verses, transcribed as individual verses (not paraphrases).
  const dailyVerses=[
    {text:'The LORD is my shepherd; I shall not want.',ref:'Psalm 23:1',reflection:'You are allowed to be guided and cared for, one step at a time.'},
    {text:'Fear thou not; for I am with thee: be not dismayed; for I am thy God: I will strengthen thee; yea, I will help thee; yea, I will uphold thee with the right hand of my righteousness.',ref:'Isaiah 41:10',reflection:'Courage does not mean you have to carry everything by yourself.'},
    {text:'The LORD is nigh unto them that are of a broken heart; and saveth such as be of a contrite spirit.',ref:'Psalm 34:18',reflection:'A hurting heart is not a heart outside the reach of care.'},
    {text:'Come unto me, all ye that labour and are heavy laden, and I will give you rest.',ref:'Matthew 11:28',reflection:'Rest is not a reward you must earn. You can come as you are.'},
    {text:'Casting all your care upon him; for he careth for you.',ref:'1 Peter 5:7',reflection:'You do not have to pretend that the things weighing on you are small.'},
    {text:'What time I am afraid, I will trust in thee.',ref:'Psalm 56:3',reflection:'Fear can be present without having the final word.'},
    {text:'This is the day which the LORD hath made; we will rejoice and be glad in it.',ref:'Psalm 118:24',reflection:'There may be one small thing in today worth receiving.'},
    {text:'In every thing give thanks: for this is the will of God in Christ Jesus concerning you.',ref:'1 Thessalonians 5:18',reflection:'Gratitude can make room for goodness without denying what is difficult.'},
    {text:'Now the God of hope fill you with all joy and peace in believing, that ye may abound in hope, through the power of the Holy Ghost.',ref:'Romans 15:13',reflection:'Hope can begin quietly, even before circumstances change.'},
    {text:'Trust in the LORD with all thine heart; and lean not unto thine own understanding. In all thy ways acknowledge him, and he shall direct thy paths.',ref:'Proverbs 3:5–6',reflection:'You do not need to see the whole road to take a faithful next step.'},
    {text:'Have not I commanded thee? Be strong and of a good courage; be not afraid, neither be thou dismayed: for the LORD thy God is with thee whithersoever thou goest.',ref:'Joshua 1:9',reflection:'You can meet the next moment with courage, not because it is easy, but because you are not alone.'},
    {text:'God is our refuge and strength, a very present help in trouble.',ref:'Psalm 46:1',reflection:'A place of refuge is not weakness. It is somewhere to gather strength.'},
    {text:'To every thing there is a season, and a time to every purpose under the heaven:',ref:'Ecclesiastes 3:1',reflection:'Not every season asks the same things of you. Give this one room to be what it is.'},
    {text:'Rest in the LORD, and wait patiently for him: fret not thyself because of him who prospereth in his way, because of the man who bringeth wicked devices to pass.',ref:'Psalm 37:7',reflection:'You are allowed to move at a human pace.'}
  ];
  const moodWords={
    anxiety:{label:'Anxiety',text:'You do not have to solve every possible tomorrow today. Pause, notice what is certain in this moment, and take one manageable step.',verse:'Be careful for nothing; but in every thing by prayer and supplication with thanksgiving let your requests be made known unto God.',ref:'Philippians 4:6'},
    fear:{label:'Fear',text:'Being afraid does not make you faithless. You can name the fear honestly and still choose the next small step.',verse:'What time I am afraid, I will trust in thee.',ref:'Psalm 56:3'},
    sadness:{label:'Sadness',text:'You do not have to rush your grief or turn it into a lesson. Your sadness deserves tenderness and time.',verse:'The LORD is nigh unto them that are of a broken heart; and saveth such as be of a contrite spirit.',ref:'Psalm 34:18'},
    loneliness:{label:'Loneliness',text:'Feeling alone is real, but it is not proof that you are unworthy of connection. Consider one safe person you could reach toward.',verse:'I will not leave you comfortless: I will come to you.',ref:'John 14:18'},
    frustration:{label:'Frustration',text:'Something may need attention, a boundary, or a different approach. Give yourself a moment before deciding what to do next.',verse:'Let every man be swift to hear, slow to speak, slow to wrath:',ref:'James 1:19'},
    anger:{label:'Anger',text:'Your anger may be pointing to something that matters. You can listen to it without letting it decide your next action.',verse:'Be ye angry, and sin not: let not the sun go down upon your wrath:',ref:'Ephesians 4:26'},
    exhaustion:{label:'Exhaustion',text:'You are a person, not a machine. If you can, let one thing wait and give your body or mind a little room to recover.',verse:'Come unto me, all ye that labour and are heavy laden, and I will give you rest.',ref:'Matthew 11:28'},
    confusion:{label:'Confusion',text:'It is okay not to have the answer yet. Separate what you know from what you are still trying to understand.',verse:'If any of you lack wisdom, let him ask of God, that giveth to all men liberally, and upbraideth not; and it shall be given him.',ref:'James 1:5'},
    uncertainty:{label:'Uncertainty',text:'You do not need a complete map. Focus on the next honest, wise step that is available to you.',verse:'Trust in the LORD with all thine heart; and lean not unto thine own understanding.',ref:'Proverbs 3:5'},
    discouragement:{label:'Discouragement',text:'A slow season does not erase your effort. You can rest, begin again, or ask for help without calling yourself a failure.',verse:'And let us not be weary in well doing: for in due season we shall reap, if we faint not.',ref:'Galatians 6:9'},
    peace:{label:'Peace',text:'Let this moment be enough for a little while. You do not have to rush past calm to prove that you are productive.',verse:'Peace I leave with you, my peace I give unto you: not as the world giveth, give I unto you.',ref:'John 14:27'},
    hope:{label:'Hope',text:'Hope does not require certainty. Sometimes it is simply the willingness to believe that this moment is not the whole story.',verse:'Now the God of hope fill you with all joy and peace in believing, that ye may abound in hope, through the power of the Holy Ghost.',ref:'Romans 15:13'},
    gratitude:{label:'Gratitude',text:'Let yourself notice what is good without pretending everything is easy. Both truths can exist together.',verse:'In every thing give thanks: for this is the will of God in Christ Jesus concerning you.',ref:'1 Thessalonians 5:18'},
    happiness:{label:'Happiness',text:'You are allowed to enjoy what is good. Be present with it, and let joy be something you receive rather than rush through.',verse:'This is the day which the LORD hath made; we will rejoice and be glad in it.',ref:'Psalm 118:24'}
  };
  const quotes=[
    'You are allowed to grow at a pace that lets you remain yourself.',
    'A difficult day is not a failed life.',
    'You do not have to earn the right to rest.',
    'Small steps still count as movement.',
    'You can be honest about what hurts and still leave room for hope.',
    'Not every pause is a setback. Some pauses are how you listen.',
    'You are more than what you managed to finish today.',
    'A boundary can be an act of care, not an act of distance.'
  ];
  let prefs=read(PREF,{size:'medium',spacing:'normal',font:'default',contrast:'standard',motion:false,theme:'light'});
  let wellbeing=read(KEY,[]), saved=read(SAVED,[]);
  if(!Array.isArray(wellbeing))wellbeing=[];
  if(!Array.isArray(saved))saved=[];
  const todayUTC=new Date().toISOString().slice(0,10);
  const dayNumber=Math.floor(Date.parse(todayUTC+'T00:00:00Z')/86400000);
  const daily=dailyVerses[((dayNumber%dailyVerses.length)+dailyVerses.length)%dailyVerses.length];
  const dailyQuote=quotes[((dayNumber%quotes.length)+quotes.length)%quotes.length];
  function applyPrefs(){
    if(window.moodDeckApplyPreferences)window.moodDeckApplyPreferences(prefs);
    else{const root=document.documentElement;root.dataset.theme=prefs.theme==='system'?(matchMedia('(prefers-color-scheme: dark)').matches?'dark':'light'):prefs.theme;root.dataset.textSize=prefs.size;root.dataset.lineSpacing=prefs.spacing;root.dataset.readingFont=prefs.font;root.dataset.contrast=prefs.contrast;root.dataset.reduceMotion=prefs.motion?'true':'false';}
  }
  function initPrefs(){
    const map={comfortSize:'size',comfortSpacing:'spacing',comfortFont:'font',comfortContrast:'contrast'};
    Object.entries(map).forEach(([id,k])=>{const el=$('#'+id);if(!el)return;el.value=prefs[k]||({size:'medium',spacing:'normal',font:'default',contrast:'standard'}[k]);el.addEventListener('change',()=>{prefs[k]=el.value;write(PREF,prefs);applyPrefs()});});
    document.querySelectorAll('input[name=themeChoice]').forEach(r=>{r.checked=r.value===(prefs.theme||'light');r.addEventListener('change',()=>{if(r.checked){prefs.theme=r.value;write(PREF,prefs);applyPrefs();}})});
    const motion=$('#comfortMotion');if(motion){motion.checked=!!prefs.motion;motion.addEventListener('change',()=>{prefs.motion=motion.checked;write(PREF,prefs);applyPrefs();});}
    const preview=$('#comfortPreview');
    const updatePreview=()=>{if(!preview)return;preview.dataset.previewSize=prefs.size||'medium';preview.dataset.previewSpacing=prefs.spacing||'normal';preview.dataset.previewFont=prefs.font||'default';preview.dataset.previewContrast=prefs.contrast||'standard';preview.dataset.previewTheme=prefs.theme||'light';};
    Object.values(map).forEach(k=>{const id=Object.keys(map).find(x=>map[x]===k),el=$('#'+id);el?.addEventListener('change',updatePreview);});
    document.querySelectorAll('input[name=themeChoice]').forEach(r=>r.addEventListener('change',updatePreview));
    motion?.addEventListener('change',updatePreview);
    applyPrefs();updatePreview();
  }
  function notify(message){const t=$('#toast');if(t){t.textContent=message;t.classList.add('show');clearTimeout(notify.timer);notify.timer=setTimeout(()=>t.classList.remove('show'),2600);}}
  function currentMoodKey(value){
    const m=String(value||'').toLowerCase();
    if(/anx|overwhelm|stress|worr/.test(m))return 'anxiety';
    if(/fear|afraid|scared/.test(m))return 'fear';
    if(/sad|grief|hurt|numb/.test(m))return 'sadness';
    if(/lonel|isolat|disconnected/.test(m))return 'loneliness';
    if(/frustrat/.test(m))return 'frustration';
    if(/ang|irritat/.test(m))return 'anger';
    if(/tired|exhaust|drain|burnout/.test(m))return 'exhaustion';
    if(/confus/.test(m))return 'confusion';
    if(/uncertain|unsure/.test(m))return 'uncertainty';
    if(/discourag|hopeless/.test(m))return 'discouragement';
    if(/peace|calm|content/.test(m))return 'peace';
    if(/hope|optimis/.test(m))return 'hope';
    if(/grateful|gratitude|thankful/.test(m))return 'gratitude';
    if(/happy|joy|excited|proud|love/.test(m))return 'happiness';
    return 'hope';
  }
  function saveWord(text,source,type,reference='',verseText=''){
    if(saved.some(x=>x.text===text&&x.source===source&&x.type===type)){notify('Already in Words I Needed.');return;}
    saved.unshift({type,text,source,reference,verseText,date:new Date().toISOString().slice(0,10)});
    write(SAVED,saved);renderSaved();notify('Saved to Words I Needed.');
  }
  function renderDaily(){
    const verse=$('#verseOfDay'),ref=$('#verseReference'),reflection=$('#dailyVerseReflection'),quote=$('#dailyQuote');
    if(verse)verse.textContent='“'+daily.text+'”';
    if(ref)ref.textContent=daily.ref+' · KJV';
    if(reflection)reflection.textContent=daily.reflection;
    if(quote)quote.textContent=dailyQuote;
    const save=$('#saveDailyWord');if(save)save.onclick=()=>saveWord(daily.text,daily.ref,'verse',daily.ref);
    const saveQuote=$('#saveDailyQuote');if(saveQuote)saveQuote.onclick=()=>saveWord(dailyQuote,'Mood Deck original','quote');
    const shareQuote=$('#shareDailyQuote');if(shareQuote)shareQuote.onclick=()=>copyOrShare('“'+dailyQuote+'” — Mood Deck original.');
    const open=$('#openBibleVerse');if(open)open.onclick=()=>openInBible(daily.ref);
    const select=$('#encouragementMood');
    const latest=read('moodDeckV2Entries',[])[0];
    if(select&&latest)select.value=currentMoodKey(latest.mood);
    if(select){select.addEventListener('change',renderMoodEncouragement);renderMoodEncouragement();}
    const show=$('#showMoodWord');if(show)show.onclick=()=>{document.querySelector('[data-open-checkin]')?.click();};
    const saveMood=$('#saveMoodWord');if(saveMood)saveMood.onclick=()=>{const key=select?.value||'hope',item=moodWords[key];saveWord(item.text,'Words for '+item.label.toLowerCase(),'encouragement',item.ref,item.verse);};
    const openMood=$('#openMoodBible');if(openMood)openMood.onclick=()=>openInBible(moodWords[select?.value||'hope'].ref);
  }
  function openInBible(reference){const parts=String(reference||'').match(/^(.+?)\s+(\d+)/);if(parts){const book=parts[1]==='Psalm'?'Psalms':parts[1];location.href='pages/bible.html?book='+encodeURIComponent(book)+'&chapter='+parts[2];}}
  function renderMoodEncouragement(){
    const key=$('#encouragementMood')?.value||'hope',item=moodWords[key];if(!item)return;
    const text=$('#moodWord'),verse=$('#moodVerse'),ref=$('#moodVerseReference');
    if(text)text.textContent=item.text;
    if(verse)verse.textContent='“'+item.verse+'”';
    if(ref)ref.textContent=item.ref+' · KJV';
  }
  async function copyOrShare(text){
    try{if(navigator.share){await navigator.share({title:'A word from Mood Deck',text});notify('Ready to share.');return;}
      if(navigator.clipboard?.writeText){await navigator.clipboard.writeText(text);notify('Copied to clipboard.');return;}
      const area=document.createElement('textarea');area.value=text;document.body.append(area);area.select();const ok=document.execCommand('copy');area.remove();notify(ok?'Copied to clipboard.':'Sharing is not available in this browser.');
    }catch(e){if(e.name!=='AbortError')notify('Could not share this item right now.');}
  }
  function renderSaved(){
    const box=$('#savedWords');if(!box)return;
    const filter=$('#savedWordsFilter')?.value||'all';
    const visible=saved.map((x,i)=>({...x,_index:i})).filter(x=>filter==='all'||x.type===filter);
    box.innerHTML=visible.length?visible.map(x=>`<article class="saved-word" id="saved-word-${x._index}"><p>“${escapeHTML(x.text)}”</p><small>${escapeHTML(x.source||'Mood Deck')}${x.reference?' · '+escapeHTML(x.reference):''} · ${escapeHTML(x.date||'')}</small><details class="saved-word-full"><summary>Revisit this word</summary><p>“${escapeHTML(x.text)}”</p>${x.reference?`<small>${escapeHTML(x.reference)} · KJV</small>`:''}${x.verseText?`<p class="saved-word-scripture">“${escapeHTML(x.verseText)}”</p>`:''}</details><div class="saved-word-actions"><button type="button" data-revisit-word="${x._index}" aria-expanded="false">Read again</button><button type="button" data-share-word="${x._index}">Share</button><button type="button" data-remove-word="${x._index}" aria-label="Remove saved word">Remove</button></div></article>`).join(''):'<p class="tiny">'+(saved.length?'No saved items in this category yet.':'Verses, encouragement and thoughts you save will appear here.')+'</p>';
    box.querySelectorAll('[data-remove-word]').forEach(b=>b.onclick=()=>{saved.splice(+b.dataset.removeWord,1);write(SAVED,saved);renderSaved();});
    box.querySelectorAll('[data-share-word]').forEach(b=>b.onclick=()=>{const x=saved[+b.dataset.shareWord];if(x)copyOrShare('“'+x.text+'”'+(x.verseText?'\\n“'+x.verseText+'”':'')+(x.reference?' — '+x.reference:'')+'\\nSaved from Mood Deck.');});
    box.querySelectorAll('[data-revisit-word]').forEach(b=>b.onclick=()=>{const details=b.closest('.saved-word')?.querySelector('details');if(!details)return;details.open=!details.open;b.setAttribute('aria-expanded',String(details.open));b.textContent=details.open?'Close reading':'Read again';if(details.open)details.scrollIntoView({behavior:(prefs.motion||document.documentElement.dataset.reduceMotion==='true')?'auto':'smooth',block:'nearest'});});
  }
  $('#savedWordsFilter')?.addEventListener('change',renderSaved);

  function renderWellbeingPatterns(){
    const box=$('#wellbeingPatternContent');if(!box)return;
    const moods=read('moodDeckV2Entries',[]);if(!Array.isArray(moods)){box.innerHTML='<p class="empty">No matching records are available yet.</p>';return;}
    const dateKey=value=>{const d=new Date(value);return Number.isNaN(d.getTime())?String(value||''):d.toLocaleDateString();};
    const byDate=new Map();moods.forEach(m=>{const key=dateKey(m.date);if(!byDate.has(key))byDate.set(key,[]);byDate.get(key).push(m);});
    const paired=wellbeing.flatMap(w=>(byDate.get(dateKey(w.date))||[]).map(m=>({wellbeing:w,mood:m})));
    if(paired.length<3){box.innerHTML=`<p class="empty">You have ${paired.length} same-day record${paired.length===1?'':'s'} so far. Add a few more mood check-ins and wellbeing notes on the same dates to see a useful comparison.</p><p class="tiny">These are observations about what you recorded, not explanations or diagnoses.</p>`;return;}
    const high=paired.filter(x=>Number(x.wellbeing.stress)>=4),low=paired.filter(x=>Number(x.wellbeing.stress)>0&&Number(x.wellbeing.stress)<=2);
    const summary=(arr)=>{const counts={};arr.forEach(x=>{const label=x.mood.mood||'Unlabelled';counts[label]=(counts[label]||0)+1;});return Object.entries(counts).sort((a,b)=>b[1]-a[1]).slice(0,3);};
    const renderGroup=(label,arr)=>`<div class="wellbeing-pattern-group"><strong>${label}</strong><span>${arr.length?summary(arr).map(([m,n])=>`${escapeHTML(m)} (${n})`).join(' · '):'No entries in this range yet'}</span><small>${arr.length} same-day record${arr.length===1?'':'s'}</small></div>`;
    box.innerHTML=`<p class="tiny">Across ${paired.length} dates where you recorded both, your notes included:</p><div class="wellbeing-pattern-grid">${renderGroup('Higher stress · 4–5',high)}${renderGroup('Lower stress · 1–2',low)}</div><p class="tiny">This only describes entries made on the same date. It does not show that one thing caused another.</p>`;
  }
  function renderWellbeing(){
    const box=$('#wellbeingSummary'),hist=$('#wellbeingHistory');if(!box||!hist)return;
    if(!wellbeing.length){box.innerHTML='<p class="empty">Your wellbeing notes will appear here as you add them.</p>';hist.innerHTML='';return;}
    const last=wellbeing[0];
    const habits=Array.isArray(last.habits)?last.habits:[];
    box.innerHTML=`<div class="wellbeing-metrics"><div><strong>${last.sleep??'—'}<small> hrs</small></strong><span>Sleep</span></div><div><strong>${last.water??'—'}</strong><span>Glasses of water</span></div><div><strong>${escapeHTML(last.energy||'—')}</strong><span>Energy</span></div></div><div class="habit-summary"><strong>${habits.length} of 6 small habits</strong><span>${habits.length?habits.map(escapeHTML).join(' · '):'No habits recorded in this entry.'}</span></div><p class="tiny">Latest note · ${escapeHTML(last.date)}. These are personal observations, not health conclusions.</p>`;
    hist.innerHTML=wellbeing.slice(0,7).map(x=>`<article><strong>${escapeHTML(x.date)}</strong><span>${x.sleep!==null&&x.sleep!==undefined?escapeHTML(x.sleep)+'h sleep':''}${x.water!==null&&x.water!==undefined?' · '+escapeHTML(x.water)+' glasses':''}${x.movement?' · '+escapeHTML(x.movement):''}${Array.isArray(x.habits)&&x.habits.length?' · '+x.habits.length+' habits':''}</span></article>`).join('');
  }
  function initWellbeing(){
    const form=$('#wellbeingForm');if(!form)return;
    form.addEventListener('submit',e=>{e.preventDefault();const sleep=$('#wbSleep').value,water=$('#wbWater').value;
      if((sleep!==''&&(Number(sleep)<0||Number(sleep)>24))||(water!==''&&(Number(water)<0||Number(water)>30))){alert('Please check the values and try again.');return;}
      const habits=[...form.querySelectorAll('[data-wellbeing-habit]:checked')].map(el=>el.value),movement=$('#wbMovement').value,stress=$('#wbStress').value,energy=$('#wbEnergy').value,note=$('#wbNote').value.trim();
      if(sleep===''&&water===''&&!movement&&!stress&&!energy&&!note&&!habits.length){notify('Choose one small thing you would like to record.');return;}
      wellbeing.unshift({date:new Date().toLocaleDateString(),sleep:sleep===''?null:Number(sleep),water:water===''?null:Number(water),movement,stress,energy,habits,note});
      write(KEY,wellbeing);form.reset();form.querySelectorAll('[data-wellbeing-habit]').forEach(el=>el.checked=habits.includes(el.value));renderWellbeing();renderWellbeingPatterns();if(window.moodDeckToast)window.moodDeckToast('Your wellbeing note is saved privately on this device.');
    });
    const today=new Date().toLocaleDateString(),todayEntry=wellbeing.find(x=>x.date===today);
    if(todayEntry&&Array.isArray(todayEntry.habits))form.querySelectorAll('[data-wellbeing-habit]').forEach(el=>el.checked=todayEntry.habits.includes(el.value));
    renderWellbeing();renderWellbeingPatterns();
  }
  window.addEventListener('mooddeck:records-cleared',()=>{wellbeing=[];saved=[];$('#wellbeingForm')?.reset();const select=$('#encouragementMood');if(select)select.value='hope';renderMoodEncouragement();renderSaved();renderWellbeing();renderWellbeingPatterns();});
  document.addEventListener('click',e=>{if(e.target.closest('[data-page="insights"]'))renderWellbeingPatterns();});
  initPrefs();renderDaily();renderSaved();initWellbeing();renderWellbeingPatterns();
})();
