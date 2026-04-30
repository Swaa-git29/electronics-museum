// --- Artifact Data ---
const artifacts = [
    {
        title: "Ritual Connection Device",
        origin: "Circa 2010 CE | Early Silicon Era",
        desc: "Believed to be a sacred tether used in angular alignment rituals. Often required precisely three attempts to interface with the divine hub. Its religious significance is widely debated among scholars.",
        note: '"The physical resistance encountered during insertion was likely a test of faith." — Dr. Aris-T-7, 4032 CE',
        visual: "USB-A CABLE",
        color: "#B87333"
    },
    {
        title: "Personal Oracle Device",
        origin: "Circa 2018 CE | The Glass Age",
        desc: "Citizens consulted this obsidian-like tablet constantly. Its glass face was considered sacred—any crack required immediate pilgrimage to a 'Genius Grove' for ritual healing.",
        note: '"A window to a world that no longer exists." — Curator X-Zol',
        visual: "MOBILE DEVICE",
        color: "#1a1a1a"
    },
    {
        title: "The Invisible Priest",
        origin: "Circa 2022 CE | Connectivity Era",
        desc: "Every home contained one. It was always placed in a prominent position and periodically worshipped by 'rebooting'. When its lights turned red, entire households fell into crisis.",
        note: '"The source of the unseen wind that carried all knowledge." — Scholar P-9',
        visual: "ROUTER",
        color: "#333"
    },
    {
        title: "Haptic Navigation Rodent",
        origin: "Circa 2005 CE | Mechanical Dawn",
        desc: "Users would stroke this object for hours, guiding their vision across glowing surfaces. The 'click' sound was believed to have therapeutic effects on the user's focus.",
        note: '"An extension of the hand, or the hand an extension of the machine?" — Philosopher Bio-4',
        visual: "MOUSE",
        color: "#666"
    },
    {
        title: "White Ear Jewels",
        origin: "Circa 2020 CE | Isolation Period",
        desc: "Worn during social avoidance rituals. The act of inserting them signaled 'Do Not Speak To Me' in their complex social code. They often went missing, causing great distress.",
        note: '"Silence was the ultimate luxury of the digital ancients." — Historian M-1',
        visual: "EARBUDS",
        color: "#f0f0f0"
    }
];

let currentIndex = 0;

const titleEl = document.getElementById('artifact-title');
const originEl = document.querySelector('.origin');
const descEl = document.getElementById('artifact-desc');
const noteEl = document.querySelector('.scholarly-note');
const visualEl = document.getElementById('artifact-visual');
const counterEl = document.getElementById('current-index');

function updateArtifact(index) {
    const a = artifacts[index];
    titleEl.innerText = a.title;
    originEl.innerText = a.origin;
    descEl.innerText = a.desc;
    noteEl.innerText = a.note;
    visualEl.innerText = a.visual;
    visualEl.style.backgroundColor = a.color;
    visualEl.style.color = index === 4 ? '#000' : '#fff';
    counterEl.innerText = `${String(index + 1).padStart(2, '0')} / ${String(artifacts.length).padStart(2, '0')}`;
}

document.getElementById('next-item').addEventListener('click', () => {
    currentIndex = (currentIndex + 1) % artifacts.length;
    updateArtifact(currentIndex);
});

document.getElementById('prev-item').addEventListener('click', () => {
    currentIndex = (currentIndex - 1 + artifacts.length) % artifacts.length;
    updateArtifact(currentIndex);
});

// --- Signal Visualizer ---
const canvas = document.getElementById('signal-canvas');
const ctx = canvas.getContext('2d');
const powerBtn = document.getElementById('power-toggle');
const strengthEl = document.getElementById('signal-strength');

let powerOn = true;
let signalStrength = 100;
let offset = 0;

function drawSignal() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    ctx.strokeStyle = powerOn ? '#00BFFF' : '#FF0000';
    ctx.lineWidth = 2;
    
    ctx.beginPath();
    for (let x = 0; x < canvas.width; x++) {
        const freq = 0.05;
        const amp = (powerOn ? 50 : 10) * (signalStrength / 100);
        const noise = (Math.random() - 0.5) * (100 - signalStrength);
        const y = canvas.height / 2 + Math.sin(x * freq + offset) * amp + noise;
        
        if (x === 0) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
    }
    ctx.stroke();
    
    if (powerOn) {
        offset += 0.2;
        if (signalStrength < 100) signalStrength += 0.5;
    } else {
        offset += 0.05;
        if (signalStrength > 5) signalStrength -= 1;
    }
    
    strengthEl.innerText = `${Math.floor(signalStrength)}%`;
    requestAnimationFrame(drawSignal);
}

powerBtn.addEventListener('click', () => {
    powerOn = !powerOn;
    powerBtn.innerText = powerOn ? 'CUT POWER' : 'RESTORE POWER';
    powerBtn.style.backgroundColor = powerOn ? '#FF0000' : '#008000';
});

function resizeCanvas() {
    canvas.width = canvas.parentElement.clientWidth;
    canvas.height = canvas.parentElement.clientHeight;
}
window.addEventListener('resize', resizeCanvas);
resizeCanvas();
drawSignal();

// --- Data Archaeology ---
const logOutput = document.getElementById('log-output');
const playBtns = document.querySelectorAll('.play-data');

function terminalLog(msg) {
    const div = document.createElement('div');
    div.innerText = `> ${msg}`;
    logOutput.appendChild(div);
    logOutput.scrollTop = logOutput.scrollHeight;
}

playBtns.forEach(btn => {
    btn.addEventListener('click', () => {
        const format = btn.parentElement.getAttribute('data-format');
        terminalLog(`Initializing retrieval of ${format.toUpperCase()} media...`);
        
        let progress = 0;
        const interval = setInterval(() => {
            progress += 10;
            terminalLog(`Reading sector ${progress * 128}... [OK]`);
            if (progress >= 100) {
                clearInterval(interval);
                terminalLog(`DECODING COMPLETE.`);
                if (format === 'floppy') {
                    terminalLog(`FILE: DIARY_FINAL.TXT - "The router lights are red. We are alone."`);
                } else {
                    terminalLog(`FILE: PARTY_PHOTO_2012.JPG - [IMAGE CORRUPTED]`);
                }
            }
        }, 300);
    });
});

updateArtifact(0);


// --- Procedural Ambient Audio Engine ---
const AmbientAudio = (() => {
    let ctx = null;
    let initialized = false;

    const init = () => {
        if (initialized) return;
        ctx = new (window.AudioContext || window.webkitAudioContext)();
        
        // Create a deep drone
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        const lfo = ctx.createOscillator();
        const lfoGain = ctx.createGain();

        osc.type = 'sine';
        osc.frequency.setValueAtTime(55, ctx.currentTime); // A1 note

        lfo.frequency.setValueAtTime(0.5, ctx.currentTime);
        lfoGain.gain.setValueAtTime(10, ctx.currentTime);
        
        lfo.connect(lfoGain);
        lfoGain.connect(osc.frequency);

        gain.gain.setValueAtTime(0, ctx.currentTime);
        gain.gain.linearRampToValueAtTime(0.05, ctx.currentTime + 2);

        osc.connect(gain);
        gain.connect(ctx.destination);

        osc.start();
        lfo.start();
        initialized = true;
    };

    return {
        start: () => {
            if (ctx && ctx.state === 'suspended') ctx.resume();
            init();
        }
    };
})();

// Trigger on first interaction
['click', 'scroll', 'keydown'].forEach(evt => {
    window.addEventListener(evt, () => AmbientAudio.start(), { once: true });
});
