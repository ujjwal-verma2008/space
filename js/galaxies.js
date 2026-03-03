// Simple popup logic for galaxies.html
function openGalaxy(title, desc){
  const popup = document.getElementById('popup');
  const gTitle = document.getElementById('gTitle');
  const gDesc = document.getElementById('gDesc');
  if(!popup || !gTitle || !gDesc) return;

  gTitle.textContent = title;
  gDesc.textContent = desc;
  popup.style.display = 'flex';
  popup.setAttribute('aria-hidden','false');

  // focus the popup for accessibility
  const content = popup.querySelector('.popup-content');
  if(content) content.focus();
}

function closeGalaxy(){
  const popup = document.getElementById('popup');
  if(!popup) return;
  popup.style.display = 'none';
  popup.setAttribute('aria-hidden','true');
}

// Close on ESC
document.addEventListener('keydown', (e)=>{
  if(e.key === 'Escape') closeGalaxy();
});

// Close when clicking outside the content
document.addEventListener('click', (e)=>{
  const popup = document.getElementById('popup');
  if(!popup) return;
  if(e.target === popup) closeGalaxy();
});
