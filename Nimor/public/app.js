const chat = document.getElementById('chat');
const msg = document.getElementById('msg');
let history = JSON.parse(localStorage.getItem('chat') || '[]');
history.forEach(m => add('user', m.u) && add('ai', m.a));

function add(role, text){
  const d = document.createElement('div');
  d.className = role + ' card';
  d.textContent = text;
  chat.appendChild(d);
  chat.scrollTop = chat.scrollHeight;
  return true;
}

async function send(){
  if(!msg.value) return;
  add('user', msg.value);
  const r = await fetch('/api/chat', {
    method:'POST',
    headers:{'Content-Type':'application/json'},
    body:JSON.stringify({message: msg.value, history: history})
  });
  const d = await r.json();
  add('ai', d.reply);
  history.push({u: msg.value, a: d.reply});
  localStorage.setItem('chat', JSON.stringify(history));
  msg.value='';
}

function clearChat(){
  localStorage.removeItem('chat');
  location.reload();
}

function voice(){
  const rec = new webkitSpeechRecognition();
  rec.lang = 'ja-JP';
  rec.onresult = e => msg.value = e.results[0][0].transcript;
  rec.start();
}

msg.addEventListener('keydown', e => { if(e.key === 'Enter') send(); });

let theme = localStorage.getItem('theme') || 'light';
document.body.className = theme;
function toggleTheme(){
  theme = theme === 'light' ? 'dark' : 'light';
  document.body.className = theme;
  localStorage.setItem('theme', theme);
  document.querySelector('#header button').textContent = theme === 'dark' ? '☀️' : '🌙';
}
