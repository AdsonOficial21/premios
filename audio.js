const audioContext = new (window.AudioContext || window.webkitAudioContext)();

async function loadSound(url) {
  const response = await fetch(url);
  const arrayBuffer = await response.arrayBuffer();
  return await audioContext.decodeAudioData(arrayBuffer);
}

const sounds = {};

// Load all sounds
Promise.all([
  loadSound('click.mp3').then(buffer => sounds.click = buffer),
  loadSound('correct.mp3').then(buffer => sounds.correct = buffer),
  loadSound('wrong.mp3').then(buffer => sounds.wrong = buffer),
  loadSound('win.mp3').then(buffer => sounds.win = buffer),
  loadSound('scratch.mp3').then(buffer => sounds.scratch = buffer),
  loadSound('prize.mp3').then(buffer => sounds.prize = buffer)
]).then(() => {
  console.log('All sounds loaded!');
}).catch(error => {
  console.error('Error loading sounds:', error);
});

export function playSound(name) {
  const soundBuffer = sounds[name];
  if (soundBuffer) {
    const source = audioContext.createBufferSource();
    source.buffer = soundBuffer;
    source.connect(audioContext.destination);
    source.start(0);
  } else {
    console.warn(`Sound '${name}' not loaded or not found.`);
  }
}

