(()=>{
 const KEYS={posts:'moodDeckCommunityPosts',friends:'moodDeckCommunityFriends',requests:'moodDeckCommunityRequests'};
 const $=id=>document.getElementById(id);
 const read=(k,f)=>{try{return JSON.parse(localStorage.getItem(k)??JSON.stringify(f))}catch{return f}};
 const write=(k,v)=>localStorage.setItem(k,JSON.stringify(v));
 const profile=()=>{try{return JSON.parse(localStorage.getItem('moodDeckV2Profile')||'null')||{}}catch{return {}}};
 let posts=read(KEYS.posts,[]),friends=read(KEYS.friends,[]),requests=read(KEYS.requests,[]);
 let editingPostId=null;
 const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
 const own=()=>profile(), handle=()=>own().username||localStorage.getItem('moodDeckCommunityHandle')||'';
 const name=()=>own().name||'Mood Deck member', initials=s=>String(s||'?').trim().charAt(0).toUpperCase();
 const avatar=(person)=>person.photo?`<img src="${person.photo}" alt="">`:esc(initials(person.name));
 function card(person,action,caption=''){
  return `<article class="person-card"><div class="person-card-top"><span class="person-avatar">${avatar(person)}</span><span class="person-meta"><strong>${esc(person.name)}</strong><small>@${esc(person.handle)}</small></span></div><p class="person-bio">${esc(person.bio||'Here to grow and connect.')}</p><div class="interest-tags">${(person.interests||[]).slice(0,3).map(x=>`<span>${esc(x)}</span>`).join('')}</div><div class="person-card-bottom"><small>${esc(caption||person.location||'Mood Deck member')}</small>${action}</div></article>`;
 }
 function postCard(p){
  const owner=true; // Every item in this local-only feed is stored on this device.
  if(owner&&editingPostId===String(p.id)){
   return `<article class="community-post editing-post"><form data-edit-post="${esc(p.id)}"><label class="eyebrow" for="edit-post-${esc(p.id)}">EDIT YOUR PRIVATE NOTE</label><textarea id="edit-post-${esc(p.id)}" name="text" maxlength="600" required>${esc(p.text)}</textarea><div class="post-actions"><button type="submit">Save changes</button><button type="button" data-cancel-edit>Cancel</button></div></form></article>`;
  }
  return `<article class="community-post"><div class="post-author"><span class="post-avatar">${esc(initials(p.name))}</span><div><strong>${esc(p.name)}</strong><small>Private note · ${new Date(p.createdAt).toLocaleString()}</small></div></div><p class="post-copy">${esc(p.text)}</p><div class="post-actions">${owner?`<button type="button" data-edit="${esc(p.id)}">Edit</button><button type="button" data-delete="${esc(p.id)}">Delete</button>`:''}</div><p class="local-post-note">Saved only in this browser. It has not been published to other members.</p></article>`;
 }

 function render(){
  $('postTotal').textContent=posts.length+' '+(posts.length===1?'note':'notes');
  $('communityFeed').innerHTML=posts.length?posts.slice().sort((a,b)=>b.createdAt-a.createdAt).map(postCard).join(''):'<div class="empty-state"><strong>No private notes yet.</strong><br>Write something above when you feel ready. It will stay on this device.</div>';
  $('discoverPeople').innerHTML='<div class="empty-state community-unavailable"><strong>Member discovery is not connected yet.</strong><br>Real profiles and friend requests require Mood Deck accounts and a secure community service. No sample accounts are shown here.</div>';
  $('requestsList').innerHTML=requests.length?requests.map(r=>card(r,`<span class="request-actions"><button class="btn light" data-decline="${esc(r.handle)}">Decline</button><button class="btn" data-accept="${esc(r.handle)}">Accept</button></span>`,'Wants to connect')).join('') :'<div class="empty-state">No locally saved requests. Incoming requests will be available when secure community accounts are connected.</div>';
  $('friendsList').innerHTML=friends.length?friends.map(f=>card(f,`<button class="btn light" data-remove="${esc(f.handle)}">Remove</button>`,'In your circle')) :'<div class="empty-state">No connected members yet. Real connections will appear here after community accounts are enabled.</div>';
  $('requestCount').textContent=requests.length;$('friendCount').textContent=friends.length;
 }
 document.querySelectorAll('[data-tab]').forEach(b=>b.addEventListener('click',()=>{document.querySelectorAll('[data-tab]').forEach(x=>x.classList.toggle('active',x===b));document.querySelectorAll('.community-panel').forEach(x=>x.classList.toggle('active',x.id==='tab-'+b.dataset.tab))}));
 $('postText').addEventListener('input',()=>$('postCount').textContent=$('postText').value.length+' / 600');
 $('postForm').addEventListener('submit',e=>{e.preventDefault();const text=$('postText').value.trim();if(!text)return;posts.push({id:crypto.randomUUID?crypto.randomUUID():String(Date.now()),handle:handle()||'private-local',name:name(),text,createdAt:Date.now()});write(KEYS.posts,posts);$('postText').value='';$('postCount').textContent='0 / 600';$('postStatus').textContent='Saved privately on this device. It has not been published.';render()});
 document.addEventListener('click',e=>{
  const edit=e.target.closest('[data-edit]'),cancelEdit=e.target.closest('[data-cancel-edit]'),accept=e.target.closest('[data-accept]'),decline=e.target.closest('[data-decline]'),remove=e.target.closest('[data-remove]'),del=e.target.closest('[data-delete]');
  if(edit){editingPostId=String(edit.dataset.edit);render();}
  if(cancelEdit){editingPostId=null;render();}
  if(accept){const person=requests.find(r=>r.handle===accept.dataset.accept);if(person){friends.push(person);requests=requests.filter(r=>r.handle!==person.handle);write(KEYS.friends,friends);write(KEYS.requests,requests);render()}}
  if(decline){requests=requests.filter(r=>r.handle!==decline.dataset.decline);write(KEYS.requests,requests);render()}
  if(remove){friends=friends.filter(r=>r.handle!==remove.dataset.remove);write(KEYS.friends,friends);render()}
  if(del&&confirm('Delete this post from this browser?')){posts=posts.filter(x=>x.id!==del.dataset.delete);write(KEYS.posts,posts);render()}
 });
 document.addEventListener('submit',e=>{
  const form=e.target.closest('[data-edit-post]');if(!form)return;e.preventDefault();
  const post=posts.find(x=>String(x.id)===String(form.dataset.editPost));const text=form.elements.text.value.trim();if(!post||!text)return;
  post.text=text;post.updatedAt=Date.now();write(KEYS.posts,posts);editingPostId=null;render();
 });
 render();
})();