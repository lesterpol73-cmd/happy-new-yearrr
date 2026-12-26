const letters = [
  {
    title: "a letter for my nadj",
    paragraphs: [
      `hello mahal ko, happy new year! I'm happy na naging part ako ng year mo, i know na marami kang napagdaan dahil late me dumating sa taon na ito, but this 2027? sasamahan kita hanggang matapos 'to, pipiliin kita sa araw araw and mag grow pa para satin😗`,
      `i want you to know na I'm really thankful kasi dumating ka sa buhay ko. you became one of the reasons why my days feel lighter and happier. hindi man naging perfect yung mga araw natin, and may times na nagkakaroon tayo ng misunderstandings, tampuhan or little arguments, i still wouldn't change any of it kasi ikaw naman yung gusto kong makasama through all of those things hehe`
    ]
  },
  {
    title: "a letter for my baby",
    paragraphs: [
      `this year, i want to make more memories with you, more laughs, more chikas, more late night talks, more random moments, and more reasons to smile. gusto kong maranasan natin yung mga bagay na hindi pa natin nagagawa, and i want to be there sa bawat little achievement mo, sa mga araw na masaya ka, pati na rin sa mga araw na hindi okay ang lahat`,
      `i hope this year will be kinder to you, mahal. i hope you'll achieve the things you've been praying for, and please don't forget na I'm always proud of you, kahit sa mga little things na ginagawa mo. you don't have to be strong all the time, okay? kapag napapagod ka, you can always rest, and I'll do my best to understand you and make you feel that you're not alone`
    ]
  },
  {
    title: "madambaby",
    paragraphs: [
      `i know na marami pa tayong matututunan sa isa't isa. there will be days na hindi natin agad maiintindihan yung feelings ng isa't isa, but i hope we never get tired of communicating, understanding, and choosing each other. i don't want us to be perfect, i just want us to keep trying and growing together`,
      `thank you for letting me be part of your life. thank you for every little thing you do, for your time, your effort, your love, and for simply being you. i hope i can give you the same happiness and comfort that you give me. I'll keep learning how to love you better, because you deserve a love that feels safe, genuine, and consistent`
    ]
  },
  {
    title: "asawa ko",
    paragraphs: [
      `new year, new memories, and more chapters with you. i don't know exactly what this year has prepared for us, but one thing i'm sure of is that i want to face it with you. sana marami pa tayong new years na sabay na sasalubungin, more birthdays to celebrate, and more moments na tayo lang ang nakakaalam😏`,
      `i love you so much, mahal ko. here's to another year of us, to growing together, and to choosing each other every single day. happy new year ulit, my love! always remember na I'm so lucky to have you. mwaaa!<3`
    ]
  }
];

const intro = document.getElementById('intro-screen');
const countdownScreen = document.getElementById('countdown-screen');
const lettersScreen = document.getElementById('letters-screen');
const countNumber = document.getElementById('count-number');
const modal = document.getElementById('letter-modal');
const heading = document.getElementById('letter-heading');
const letterCopy = document.getElementById('letter-copy');
const letterCount = document.getElementById('letter-count');
const previousButton = document.getElementById('previous-letter');
const nextButton = document.getElementById('next-letter');
const music = document.getElementById('bg-music');
const musicToggle = document.getElementById('music-toggle');
let currentLetter = 0;
let musicOn = false;

document.getElementById('start-button').addEventListener('click', async () => {
  intro.classList.add('hidden');
  countdownScreen.classList.remove('hidden');
  try {
    await music.play();
    musicOn = true;
    musicToggle.textContent = 'music: on';
  } catch (_) {
    musicToggle.textContent = 'play music';
  }
  let count = 10;
  countNumber.textContent = count;
  const timer = setInterval(() => {
    count -= 1;
    if (count <= 0) {
      clearInterval(timer);
      countdownScreen.classList.add('hidden');
      lettersScreen.classList.remove('hidden');
      fireworksBoost = true;
      burstMany();
    } else {
      countNumber.textContent = count;
    }
  }, 1000);
});

musicToggle.addEventListener('click', async () => {
  if (music.paused) {
    try { await music.play(); musicOn = true; } catch (_) {}
  } else {
    music.pause();
    musicOn = false;
  }
  musicToggle.textContent = musicOn ? 'music: on' : 'music: off';
});

function showLetter(index) {
  currentLetter = (index + letters.length) % letters.length;
  const letter = letters[currentLetter];
  heading.textContent = letter.title;
  letterCopy.innerHTML = '';
  letter.paragraphs.forEach((paragraph, i) => {
    const p = document.createElement('p');
    p.textContent = paragraph;
    p.style.animationDelay = `${i * 0.16}s`;
    letterCopy.appendChild(p);
  });
  letterCount.textContent = `${String(currentLetter + 1).padStart(2, '0')} / 04`;
  previousButton.disabled = currentLetter === 0;
  nextButton.disabled = currentLetter === letters.length - 1;
  modal.classList.remove('hidden');
}
document.querySelectorAll('.envelope-card').forEach(card => {
  card.addEventListener('click', () => showLetter(Number(card.dataset.letter)));
});
document.getElementById('close-letter').addEventListener('click', () => modal.classList.add('hidden'));
modal.addEventListener('click', e => { if (e.target === modal) modal.classList.add('hidden'); });
previousButton.addEventListener('click', () => showLetter(currentLetter - 1));
nextButton.addEventListener('click', () => showLetter(currentLetter + 1));
document.addEventListener('keydown', e => { if (e.key === 'Escape') modal.classList.add('hidden'); });

/* Colorful fireworks with occasional heart-shaped bursts. */
const canvas = document.getElementById('fireworks');
const ctx = canvas.getContext('2d');
let width, height, particles = [], fireworksBoost = false;
const colors = ['#ff5c8a', '#ffd166', '#6ee7ff', '#9b7bff', '#7dffb3', '#ff9f5a', '#ffffff', '#ff72d2'];

function resize() {
  width = canvas.width = window.innerWidth * devicePixelRatio;
  height = canvas.height = window.innerHeight * devicePixelRatio;
  canvas.style.width = `${window.innerWidth}px`;
  canvas.style.height = `${window.innerHeight}px`;
  ctx.setTransform(devicePixelRatio, 0, 0, devicePixelRatio, 0, 0);
}
window.addEventListener('resize', resize);
resize();

function addBurst(x, y, heart = false, amount = 65) {
  const color = colors[Math.floor(Math.random() * colors.length)];
  if (heart) {
    for (let i = 0; i < amount; i++) {
      const t = (Math.PI * 2 * i) / amount;
      const hx = 16 * Math.pow(Math.sin(t), 3);
      const hy = -(13 * Math.cos(t) - 5 * Math.cos(2*t) - 2 * Math.cos(3*t) - Math.cos(4*t));
      const scale = 0.19 + Math.random() * 0.06;
      particles.push({ x, y, vx: hx * scale, vy: hy * scale, life: 95 + Math.random()*25, max: 120, color, size: 1.8 + Math.random()*1.8, gravity: .012 });
    }
  } else {
    for (let i = 0; i < amount; i++) {
      const angle = Math.random() * Math.PI * 2;
      const speed = 1.2 + Math.random() * 4.3;
      particles.push({ x, y, vx: Math.cos(angle)*speed, vy: Math.sin(angle)*speed, life: 55 + Math.random()*45, max: 100, color: colors[Math.floor(Math.random()*colors.length)], size: 1.2 + Math.random()*2.1, gravity: .035 });
    }
  }
}
function burstMany() {
  for (let i = 0; i < 12; i++) {
    setTimeout(() => addBurst(Math.random()*window.innerWidth, Math.random()*window.innerHeight*.72, i % 3 === 0, 85), i*115);
  }
}
function animate() {
  ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);
  if (Math.random() < (fireworksBoost ? .095 : .035)) {
    addBurst(40 + Math.random()*(window.innerWidth-80), 40 + Math.random()*(window.innerHeight*.62), Math.random() < .25, fireworksBoost ? 75 : 48);
  }
  particles = particles.filter(p => p.life > 0);
  particles.forEach(p => {
    p.x += p.vx; p.y += p.vy; p.vy += p.gravity; p.vx *= .992; p.life -= 1;
    ctx.globalAlpha = Math.max(0, p.life / p.max);
    ctx.fillStyle = p.color;
    ctx.shadowBlur = 12; ctx.shadowColor = p.color;
    ctx.beginPath(); ctx.arc(p.x, p.y, p.size, 0, Math.PI*2); ctx.fill();
  });
  ctx.globalAlpha = 1; ctx.shadowBlur = 0;
  requestAnimationFrame(animate);
}
animate();
