/* Shared Mood Deck preferences. Loaded by the main app and standalone experiences. */
(()=>{
  let prefs={};
  try{prefs=JSON.parse(localStorage.getItem('moodDeckPreferencesV1')||'{}')||{}}catch{}
  const root=document.documentElement;
  const media=window.matchMedia?window.matchMedia('(prefers-color-scheme: dark)'):null;
  const motionMedia=window.matchMedia?window.matchMedia('(prefers-reduced-motion: reduce)'):null;
  function apply(){
    const theme=prefs.theme||'light';
    root.dataset.theme=theme==='system'?(media&&media.matches?'dark':'light'):theme;
    root.dataset.textSize=prefs.size||'medium';
    root.dataset.lineSpacing=prefs.spacing||'normal';
    root.dataset.readingFont=prefs.font||'default';
    root.dataset.contrast=prefs.contrast||'standard';
    root.dataset.reduceMotion=(prefs.motion||!!motionMedia?.matches)?'true':'false';
    root.style.colorScheme=root.dataset.theme;
  }
  apply();
  if(media){
    const onChange=()=>{if((prefs.theme||'light')==='system')apply()};
    if(media.addEventListener)media.addEventListener('change',onChange);else if(media.addListener)media.addListener(onChange);
  }
  if(motionMedia){
    const onMotionChange=()=>{if(!prefs.motion)apply()};
    if(motionMedia.addEventListener)motionMedia.addEventListener('change',onMotionChange);else if(motionMedia.addListener)motionMedia.addListener(onMotionChange);
  }
  window.moodDeckPreferenceState=()=>({...prefs});
  window.moodDeckApplyPreferences=next=>{prefs={...prefs,...next};localStorage.setItem('moodDeckPreferencesV1',JSON.stringify(prefs));apply()};
})();
