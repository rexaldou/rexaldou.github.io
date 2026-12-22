const tracks = [...document.querySelectorAll('.track')];
const status = document.getElementById('playerStatus');
let audioContext;
let activeTrack = null;
let scheduler = null;
let nextBeatAt = 0;
let beat = 0;

function kick(time) {
  const oscillator = audioContext.createOscillator();
  const gain = audioContext.createGain();
  oscillator.type = 'sine';
  oscillator.frequency.setValueAtTime(118, time);
  oscillator.frequency.exponentialRampToValueAtTime(43, time + 0.13);
  gain.gain.setValueAtTime(0.0001, time);
  gain.gain.exponentialRampToValueAtTime(0.28, time + 0.008);
  gain.gain.exponentialRampToValueAtTime(0.0001, time + 0.22);
  oscillator.connect(gain).connect(audioContext.destination);
  oscillator.start(time);
  oscillator.stop(time + 0.24);
}

function hat(time) {
  const buffer = audioContext.createBuffer(1, audioContext.sampleRate * 0.045, audioContext.sampleRate);
  const data = buffer.getChannelData(0);
  for (let index = 0; index < data.length; index++) data[index] = Math.random() * 2 - 1;
  const source = audioContext.createBufferSource();
  const filter = audioContext.createBiquadFilter();
  const gain = audioContext.createGain();
  source.buffer = buffer;
  filter.type = 'highpass';
  filter.frequency.value = 7200;
  gain.gain.setValueAtTime(0.0001, time);
  gain.gain.exponentialRampToValueAtTime(0.055, time + 0.003);
  gain.gain.exponentialRampToValueAtTime(0.0001, time + 0.042);
  source.connect(filter).connect(gain).connect(audioContext.destination);
  source.start(time);
  source.stop(time + 0.05);
}

function bass(time, frequency) {
  const oscillator = audioContext.createOscillator();
  const gain = audioContext.createGain();
  oscillator.type = 'triangle';
  oscillator.frequency.setValueAtTime(frequency, time);
  gain.gain.setValueAtTime(0.0001, time);
  gain.gain.exponentialRampToValueAtTime(0.075, time + 0.025);
  gain.gain.exponentialRampToValueAtTime(0.0001, time + 0.19);
  oscillator.connect(gain).connect(audioContext.destination);
  oscillator.start(time);
  oscillator.stop(time + 0.2);
}

function scheduleBeat() {
  if (!activeTrack) return;
  const secondsPerBeat = 60 / Number(activeTrack.dataset.bpm);
  while (nextBeatAt < audioContext.currentTime + 0.12) {
    if (beat % 4 === 0 || beat % 4 === 2) kick(nextBeatAt);
    if (beat % 2 === 1) hat(nextBeatAt);
    if (beat % 4 === 1 || beat % 4 === 3) bass(nextBeatAt, Number(activeTrack.dataset.tone) * (beat % 8 === 3 ? 1.5 : 1));
    beat++;
    nextBeatAt += secondsPerBeat / 2;
  }
}

function stopPlayback() {
  clearInterval(scheduler);
  scheduler = null;
  activeTrack = null;
  tracks.forEach(track => {
    track.classList.remove('active');
    const button = track.querySelector('.track-play');
    button.textContent = '▶';
    button.setAttribute('aria-pressed', 'false');
    button.setAttribute('aria-label', `Play ${track.querySelector('h3').textContent} browser rhythm sketch`);
  });
  status.textContent = 'PLAYER READY';
}

async function toggleTrack(track) {
  if (activeTrack === track) {
    stopPlayback();
    return;
  }
  stopPlayback();
  const AudioContextClass = window.AudioContext || window.webkitAudioContext;
  if (!AudioContextClass) {
    status.textContent = 'AUDIO IS NOT AVAILABLE IN THIS BROWSER';
    return;
  }
  audioContext ||= new AudioContextClass();
  await audioContext.resume();
  activeTrack = track;
  beat = 0;
  nextBeatAt = audioContext.currentTime + 0.06;
  track.classList.add('active');
  const button = track.querySelector('.track-play');
  button.textContent = 'Ⅱ';
  button.setAttribute('aria-pressed', 'true');
  button.setAttribute('aria-label', `Pause ${track.querySelector('h3').textContent} browser rhythm sketch`);
  status.textContent = `PLAYING CONCEPT SKETCH / ${track.dataset.bpm} BPM`;
  scheduler = setInterval(scheduleBeat, 25);
}

tracks.forEach(track => track.querySelector('.track-play').addEventListener('click', () => toggleTrack(track)));
document.getElementById('playIntro').addEventListener('click', event => {
  event.preventDefault();
  document.getElementById('music').scrollIntoView({ behavior: 'smooth' });
  toggleTrack(tracks[0]);
});

const navToggle = document.getElementById('navToggle');
const mainNav = document.getElementById('mainNav');
navToggle.addEventListener('click', () => {
  const open = mainNav.classList.toggle('open');
  navToggle.setAttribute('aria-expanded', String(open));
  navToggle.setAttribute('aria-label', open ? 'Close navigation' : 'Open navigation');
});
mainNav.querySelectorAll('a').forEach(link => link.addEventListener('click', () => {
  mainNav.classList.remove('open');
  navToggle.setAttribute('aria-expanded', 'false');
  navToggle.setAttribute('aria-label', 'Open navigation');
}));

document.getElementById('copyEmail').addEventListener('click', async () => {
  const email = document.getElementById('emailText').textContent;
  const feedback = document.getElementById('copyFeedback');
  try {
    await navigator.clipboard.writeText(email);
    feedback.textContent = 'Copied. Demo address only · not a monitored inbox';
  } catch {
    feedback.textContent = `Select and copy ${email} · demo address only`;
  }
});
