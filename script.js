// EDIT THESE DETAILS TO PERSONALISE YOUR INVITATION.
const proposal = {
  recipient: 'Onka',
  sender: '',
  activity: 'Bowling',
  date: 'Friday, 4 December 2026',
  time: '1:00 PM',
  venue: 'Menlyn',
  // Enter YOUR WhatsApp number in international format, digits only.
  // South African example format: 27XXXXXXXXX (omit the initial 0).
  // Leave blank to let Onka choose your chat herself.
  whatsappNumber: '27671600080'
};
const $ = id => document.getElementById(id);
const screens = ['envelope-screen','question-screen','yes-screen','no-screen'];
const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
document.title = `A little love letter for ${proposal.recipient} ♡`;
document.querySelectorAll('[data-recipient]').forEach(el => el.textContent = proposal.recipient);
for (const field of ['activity','date','time','venue']) $(field).textContent = proposal[field];
if (proposal.sender) $('signature').textContent = `With love, ${proposal.sender} ♡`;
function show(screen) {
  screens.forEach(id => $(id).hidden = id !== screen);
  $(screen).querySelector('h1').focus({preventScroll:true});
  window.scrollTo(0,0);
}
function hearts(count) {
  if (reducedMotion.matches) return;
  for (let i=0;i<count;i++) {
    const el = document.createElement('span');
    el.className = 'falling-heart';
    el.textContent = ['♥','♡','💕'][i%3];
    el.style.left = `${Math.random()*100}%`;
    el.style.fontSize = `${14+Math.random()*20}px`;
    el.style.setProperty('--drift',`${Math.random()*180-90}px`);
    el.style.setProperty('--duration',`${2.2+Math.random()*2.4}s`);
    el.style.animationDelay = `${Math.random()*0.9}s`;
    $('heart-rain').append(el);
    el.addEventListener('animationend',()=>el.remove(),{once:true});
    setTimeout(()=>el.remove(),6000);
  }
}
$('open-letter').addEventListener('click',()=>{
  const button = $('open-letter');
  if (button.disabled) return;
  button.disabled = true;
  button.classList.add('opening');
  setTimeout(()=>{show('question-screen');hearts(18);button.classList.remove('opening');button.disabled=false;},reducedMotion.matches?0:1050);
});
$('yes').addEventListener('click',()=>{show('yes-screen');hearts(45);});
$('no').addEventListener('click',()=>show('no-screen'));
document.querySelectorAll('.back').forEach(button=>button.addEventListener('click',()=>show('question-screen')));
const number = proposal.whatsappNumber.replace(/\D/g,'');
function whatsapp(message) {return `https://wa.me/${number}?text=${encodeURIComponent(message)}`;}
$('yes-reply').href = whatsapp(`Yes! ♡ I'd love to go bowling with you at ${proposal.venue} on ${proposal.date} at ${proposal.time}. Can't wait! 🎳💕`);
$('no-reply').href = whatsapp('Thank you for the sweet invitation ♡ I won\'t be able to make it.');
if(number) document.querySelectorAll('.reply-note').forEach(el=>el.textContent='WhatsApp will open with your reply ready to send.');
