const nameInput=document.getElementById('studentName'),nimInput=document.getElementById('studentNim');
function loadProfile(){const n=localStorage.getItem('dsl_name')||'',i=localStorage.getItem('dsl_nim')||'';if(nameInput){nameInput.value=n;nimInput.value=i;updateAvatar(n)}}
function updateAvatar(n){const a=document.getElementById('avatar');if(a)a.textContent=(n.trim()[0]||'M').toUpperCase()}
function saveProfile(){const n=nameInput.value.trim(),i=nimInput.value.trim();localStorage.setItem('dsl_name',n);localStorage.setItem('dsl_nim',i);updateAvatar(n);document.getElementById('profileStatus').textContent='Identitas berhasil disimpan pada browser ini.'}
if(nameInput){loadProfile();nameInput.addEventListener('input',e=>updateAvatar(e.target.value))}
