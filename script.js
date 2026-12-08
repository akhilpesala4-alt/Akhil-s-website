/**
 * ============================================================
 * AKHIL PESALA — PORTFOLIO SCRIPT (safe version)
 * - A missing element can no longer blank the whole page
 * - Any error is shown in a red bar at the top of the page
 * - Sections are always revealed, even if something fails
 * ============================================================
 */

/* ---------- Show errors on screen (helps debugging) ---------- */
window.addEventListener('error', e => {
    const bar = document.createElement('pre');
    bar.style.cssText = 'position:fixed;z-index:99999;top:0;left:0;right:0;margin:0;background:#4a0d0d;color:#fff;padding:10px 14px;font:13px/1.4 monospace;white-space:pre-wrap';
    bar.textContent = 'SCRIPT ERROR: ' + e.message + (e.lineno ? ' (line ' + e.lineno + ')' : '');
    (document.body || document.documentElement).appendChild(bar);
});

document.addEventListener('DOMContentLoaded', () => {

    const $ = id => document.getElementById(id);
    const safe = (name, fn) => { try { fn(); } catch (err) { console.error('[' + name + ']', err); } };

    /* ============================================================
       ✏️ EDIT HERE: your contact email + typing roles
       ============================================================ */
    const MY_EMAIL = 'your-email@example.com';   // <-- put your real email
    const ROLES = ['student & builder.', 'web developer.', 'problem solver.', 'lifelong learner.'];

    /* ============================================================
       ✏️ SENSOR PHOTOS FOLDER (Project 04)
       The script tries these folders in order and uses the first one
       where your photos load. Put your real folder FIRST if you know it.
       Each must end with "/" ('' means next to index.html).
       ============================================================ */
    const BASES = ['images/project4/', 'images/Project4/', 'images/project 4/', 'images/', 'Images/', 'image/', 'project4/', 'sensors/', ''];
    let baseIdx = 0;
    const src = file => BASES[baseIdx] + encodeURIComponent(file);
    const imSrc = im => im.file ? src(im.file) : im.url;
    // attributes that make an <img> fall back to the next folder when it fails to load
    const fAttr = im => im.file
        ? `data-f="${encodeURIComponent(im.file)}" data-i="${baseIdx}" onload="window.__ok(this)" onerror="window.__fb(this)"`
        : 'onerror="this.remove()"';
    window.__ok = el => { baseIdx = +el.dataset.i || 0; };
    window.__fb = el => {
        const f = el.dataset.f;
        if (!f) return;
        const i = (+el.dataset.i || 0) + 1;
        if (i >= BASES.length) { el.onerror = null; console.warn('Image not found in any folder:', decodeURIComponent(f)); return; }
        el.dataset.i = i;
        el.src = BASES[i] + f;
    };

    /* ============================================================
       ✏️ EDIT HERE: YOUR PROJECTS & HACKATHONS
       ============================================================ */
    const ITEMS = [
        {
            id: 'p1', type: 'project', label: 'Project 01', category: 'Web Development', icon: '🌐',
            cover: 'images/project1/final%20image.jpeg', tag: 'Web',
            title: 'Personal Portfolio Website',
            summary: 'An interactive 3D portfolio built with HTML, CSS and JavaScript.',
            badge: 'PROJECT 01 · WEB',
            tagline: 'The site you are looking at — designed and coded from scratch.',
            status: 'Live',
            images: [
                { url: 'images/project1/final%20image.jpeg', title: 'Final Result', caption: 'The finished project.' }
            ],
            objective: 'Create a personal website that feels alive: smooth animations, a 3D background and an easy way to showcase my work.',
            points: [
                { name: 'Design', text: 'A calm twilight palette with glass cards and gradient accents.' },
                { name: 'Interactivity', text: 'Tilt cards, scroll reveals, typing text and a project popup.' },
                { name: '3D Background', text: 'Three.js particles and floating shapes that follow the mouse.' }
            ],
            outcomes: ['Learned layout with CSS Grid and Flexbox.', 'Practised DOM scripting and animation.', 'Used Three.js for the first time.'],
            specs: [{ label: 'Stack', value: 'HTML · CSS · JS' }, { label: '3D', value: 'Three.js' }]
        },
        {
            id: 'p2', type: 'project', label: 'Project 02', category: 'Programming', icon: '🐍',
            cover: '', tag: 'Python',
            title: 'Python Mini Project',
            summary: 'Replace this with your own Python project description.',
            badge: 'PROJECT 02 · PYTHON',
            tagline: 'A short line about what this project does.',
            status: 'In progress',
            images: [],
            objective: 'Explain the problem you wanted to solve or the thing you wanted to learn.',
            points: [{ name: 'Step 1', text: 'Describe how it works.' }, { name: 'Step 2', text: 'Describe a tricky part you solved.' }],
            outcomes: ['Write what you learned here.', 'Add more points as you grow.'],
            specs: [{ label: 'Language', value: 'Python' }]
        },
        {
            id: 'p3', type: 'project', label: 'Project 03', category: 'Design', icon: '🎨',
            cover: '', tag: 'UI',
            title: 'UI Design Concept',
            summary: 'Replace this with a design or app idea you worked on.',
            badge: 'PROJECT 03 · DESIGN',
            tagline: 'A short line about the idea.',
            status: 'Concept',
            images: [],
            objective: 'What problem does this design solve, and for whom?',
            points: [{ name: 'Research', text: 'What you looked at before designing.' }],
            outcomes: ['Write what you learned here.'],
            specs: [{ label: 'Tools', value: 'Figma / Canva' }]
        },
        {
            id: 'p4', type: 'project', label: 'Project 04', category: 'Hardware', icon: '🔧',
            cover: '', coverFile: 'magnetuc hallineear.JPG.jpeg', tag: 'Hardware',
            title: 'Arduino Sensor Exploration',
            summary: 'Hands-on experiments with 11 sensors on an Arduino UNO R4 Minima: tilt, PIR, IR, laser, Hall, touch, temperature, soil moisture, ultrasonic and more.',
            badge: 'PROJECT 04 · HARDWARE',
            tagline: 'Wiring up sensors, reading their signals and triggering LEDs and a buzzer.',
            status: 'Documented',
            images: [
                { file: ('angle tilt.JPG.jpeg'),          title: 'Tilt (Angle) Sensor',          caption: 'A tilt switch module connected to the Arduino. When the sensor is tilted, its output changes and the red LED on the breadboard turns on.' },
                { file: ('angle tilt (2).JPG.jpeg'),      title: 'Tilt (Angle) Sensor',          caption: 'Close view of the tilt sensor wiring (VCC, GND and signal) on the Arduino UNO R4 Minima.' },
                { file: ('Infrared_sr501_1.jpeg'),        title: 'PIR Motion Sensor (SR501)',    caption: 'The SR501 PIR sensor detects infrared heat from a moving hand. On detection, the Arduino lights the blue LED.' },
                { file: ('Infrared_sr501_2.jpeg'),        title: 'PIR Motion Sensor (SR501)',    caption: 'Another angle of the PIR sensor, showing the dome lens and the two potentiometers for sensitivity and delay.' },
                { file: ('ir_1.jpeg'),                    title: 'IR Receiver Module',           caption: 'An infrared receiver reading signals from an AC remote control. The decoded values are shown on the Serial Monitor.' },
                { file: ('ir2.JPG.jpeg'),                 title: 'IR Obstacle Sensor',           caption: 'The IR sensor detects a nearby object (a power bank). Its green indicator and the yellow LED turn on when an obstacle is close.' },
                { file: ('Lazer_1.jpeg'),                 title: 'Laser Module',                 caption: 'A laser diode module switched on from an Arduino digital pin, projecting a red beam on the table.' },
                { file: ('Lazer_2.jpeg'),                 title: 'Laser Module',                 caption: 'The laser module from another angle, powered with 5V, GND and a signal wire from the board.' },
                { file: ('magnetuc hallineear.JPG.jpeg'), title: 'Linear Hall Sensor',           caption: 'A linear Hall-effect sensor detecting a magnet. The red LED on the module lights up as the magnet comes close.' },
                { file: ('Speed_1.jpeg'),                 title: 'Speed (Slot) Sensor',          caption: 'A slot-type IR speed sensor. Its green LED shows the beam is clear; blocking the slot gives a pulse used to count speed.' },
                { file: ('Speed_2.jpeg'),                 title: 'Speed (Slot) Sensor',          caption: 'The speed sensor tested with a finger placed in the slot, connected to the Arduino with signal, VCC and GND wires.' },
                { file: ('Temperature_1.jpeg'),           title: 'DHT11 Temperature & Humidity', caption: 'A DHT11 module connected through a breadboard. It measures air temperature and humidity.' },
                { file: ('Temperature_2.jpeg'),           title: 'DHT11 Temperature & Humidity', caption: 'Another view of the DHT11 wiring with the Arduino, sending readings over the USB cable.' },
                { file: ('Touch_1.jpeg'),                 title: 'Capacitive Touch Sensor',      caption: 'A touch sensor pad connected to the Arduino. In the idle state the LED stays off.' },
                { file: ('Touch_2.jpeg'),                 title: 'Capacitive Touch Sensor',      caption: 'Touching the circular pad with a finger switches the blue LED on.' },
                { file: ('Tracking_module_1.jpeg'),       title: 'Tracking (Line) Module',       caption: 'A tracking module with a potentiometer to set the detection threshold. The green LED shows its output state.' },
                { file: ('Tracking_modul_2e.jpeg'),       title: 'Tracking (Line) Module',       caption: 'When the sensor is triggered, the Arduino turns the blue LED on.' },
                { file: ('Tracking_module_3.jpeg'),       title: 'Tracking (Line) Module',       caption: 'Testing the module response again, with the LED circuit and resistor on the second Arduino.' },
                { file: ('soilmoisture.JPG.jpeg'),        title: 'Soil Moisture Sensor',         caption: 'A soil moisture probe wrapped in plastic during a wet/dry test. The yellow LED on the breadboard shows the reading.' },
                { file: ('ultrasonic.JPG.jpeg'),          title: 'Ultrasonic Sensor + Buzzer',   caption: 'An HC-SR04 ultrasonic distance sensor with a red LED and a buzzer that alert when an object comes close.' }
            ],
            objective: 'Understand how different sensors detect motion, light, magnetic fields, touch, temperature, moisture and distance by wiring each one to an Arduino and seeing the result.',
            points: [
                { name: 'Wiring', text: 'Connected power, ground and signal pins for each module on the Arduino UNO R4 Minima.' },
                { name: 'Output', text: 'Used LEDs, a buzzer and the Serial Monitor to show what each sensor detects.' },
                { name: 'Tuning', text: 'Adjusted the blue potentiometer on modules to set the detection threshold.' }
            ],
            outcomes: ['Learned how digital and analog sensors differ.', 'Practised wiring breadboards and debugging circuits.', 'Read sensor data with Arduino code.'],
            specs: [{ label: 'Board', value: 'Arduino UNO R4 Minima' }, { label: 'Sensors', value: '11 modules' }, { label: 'Language', value: 'Arduino C++' }]
        },
        {
            id: 'p5', type: 'project', label: 'Project 05', category: 'Analog Electronics', icon: '〰️',
            cover: '', coverFile: 'clippers-clampers-1.jpeg', tag: 'Circuits',
            title: 'Clippers and Clampers',
            summary: 'Diode wave-shaping circuits: clippers slice off signal peaks, clampers shift the DC level of a waveform.',
            badge: 'PROJECT 05 · ANALOG',
            tagline: 'How diodes, resistors and capacitors reshape AC signals, with circuit diagrams and waveforms.',
            status: 'Documented',
            images: [
                { file: ('clippers-clampers-1.jpeg'), title: 'Clipper (Positive Shunt) and Clamper (Positive Restorer)', caption: 'Top: a positive shunt clipper removes the positive half of the sine wave. Bottom: a positive clamper (capacitor, diode and load resistor) lifts the whole waveform so its lowest point rests on 0 V.' },
                { file: ('clippers-clampers-2.jpeg'), title: 'Negative Clamper Circuit', caption: 'The input sine wave (+Vm to -Vm) is shifted downward by the charged capacitor, so the output peaks at 0 V and swings down to -2Vm.' }
            ],
            objective: 'Clipper circuits prevent an AC signal from going beyond specified voltage limits by slicing off its peaks. They are also called voltage limiters because they limit the voltage in a circuit. Clamper circuits add a DC component to an AC input, moving the whole waveform up or down without changing its shape. They need a capacitor, a diode and a resistor, and are also called DC restorers because they store DC energy.',
            points: [
                { name: 'Clipper: working', text: 'When the input pushes the diode into forward conduction, it acts like a closed switch and clamps the output to that voltage. When reverse-biased, it acts as an open circuit and passes the input unchanged.' },
                { name: 'Clipper: types', text: '<b>Positive clipper:</b> slices off the positive peak.<br><b>Negative clipper:</b> slices off the negative peak.<br><b>Biased clipper:</b> a DC reference in series with the diode sets any threshold (e.g. clip everything above +3 V).<br><b>Two-way clipper:</b> two antiparallel diodes (or Zeners) clip both peaks.' },
                { name: 'Clipper: uses', text: '<b>Overvoltage protection:</b> stops spikes reaching sensitive ICs or microcontrollers.<br><b>FM receivers (limiters):</b> removes amplitude noise before demodulation.<br><b>Waveform generation:</b> heavy clipping turns a sine wave into an approximate square wave.' },
                { name: 'Clamper: working', text: 'In the first half-cycle that forward-biases the diode, the capacitor charges quickly to the peak input voltage (Vp). When the input swings back, the diode stops conducting and the charged capacitor acts like a battery in series with the input, shifting the baseline by +Vp or -Vp.' },
                { name: 'Clamper: types', text: '<b>Positive clamper:</b> shifts the waveform up so the negative peak rests on the zero line (or a set reference).<br><b>Negative clamper:</b> shifts it down so the positive peak rests on the zero line.<br><b>Biased clamper:</b> an external DC source clamps the peak to a non-zero level (e.g. negative peak at +5 V).' },
                { name: 'Clamper: uses', text: '<b>DC restoration in displays:</b> restores the DC baseline of analogue composite video (CRT TVs, monitor drivers).<br><b>Voltage doublers and multipliers:</b> with rectifier diodes, clamping stages form Cockcroft-Walton multipliers for high-voltage supplies.<br><b>Preamplifier and biasing circuits:</b> sets predictable DC operating points without destroying signal amplitude.' }
            ],
            outcomes: ['A clipper changes the shape of a signal by cutting its peaks; a clamper keeps the shape and only shifts its DC level.', 'A diode switches between conducting (forward-biased) and blocking (reverse-biased) to shape the waveform.', 'A capacitor charged to the peak voltage acts like a battery in series with the input in a clamper.', 'Biasing with a DC source lets you choose exactly where the clipping or clamping level sits.'],
            specs: [{ label: 'Clipper parts', value: 'Diode + resistor' }, { label: 'Clamper parts', value: 'Diode + capacitor + resistor' }, { label: 'Clipper effect', value: 'Limits voltage' }, { label: 'Clamper effect', value: 'Shifts DC level' }]
        },
        {
            id: 'h1', type: 'hackathon', label: 'Hackathon 01', category: 'Rapid Sprint', icon: '⚡',
            cover: '', tag: 'Hackathon',
            title: 'Hackathon Project One',
            summary: 'Replace with the name and result of your first hackathon.',
            badge: 'HACKATHON 01',
            tagline: 'Built an idea from zero to demo in a short time.',
            status: 'Completed',
            images: [],
            objective: 'Describe the challenge statement and your idea.',
            points: [{ name: 'Team', text: 'Who you worked with and your role.' }, { name: 'Build', text: 'What you built and how.' }],
            outcomes: ['Teamwork under time pressure.', 'Presenting an idea clearly.'],
            specs: [{ label: 'Event', value: 'Event name' }, { label: 'Duration', value: '24 hours' }]
        },
        {
            id: 'h2', type: 'hackathon', label: 'Hackathon 02', category: 'AI Challenge', icon: '🤖',
            cover: '', tag: 'Hackathon',
            title: 'AI Innovation Sprint',
            summary: 'Replace with your second hackathon story.',
            badge: 'HACKATHON 02 · AI',
            tagline: 'Applied AI to a real-world problem statement.',
            status: 'Completed',
            images: [],
            objective: 'Describe the problem and how AI helped.',
            points: [{ name: 'Approach', text: 'Which model or tool you used and why.' }],
            outcomes: ['What you learned about AI.', 'What you would improve next time.'],
            specs: [{ label: 'Focus', value: 'AI / ML' }]
        }
    ];

    /* ============================================================
       SAFETY NET: make sure sections are visible no matter what
       ============================================================ */
    setTimeout(() => {
        document.querySelectorAll('.reveal').forEach(el => el.classList.add('visible'));
    }, 2500);

    /* ============================================================
       BASIC UI
       ============================================================ */
    safe('year', () => { const y = $('year'); if (y) y.textContent = new Date().getFullYear(); });

    // Mobile menu
    const menuBtn = $('menu-btn');
    const navLinks = $('nav-links');
    safe('menu', () => {
        if (!menuBtn || !navLinks) return;
        menuBtn.addEventListener('click', () => navLinks.classList.toggle('open'));
        navLinks.querySelectorAll('a').forEach(a => a.addEventListener('click', () => navLinks.classList.remove('open')));
    });

    // Navbar shadow, progress bar, active link
    safe('scroll', () => {
        const nav = $('nav');
        const progress = $('progress');
        const sections = [...document.querySelectorAll('main section[id]')];
        const links = navLinks ? [...navLinks.querySelectorAll('a')] : [];
        function onScroll() {
            const y = window.scrollY;
            const max = document.documentElement.scrollHeight - window.innerHeight;
            if (progress) progress.style.width = (max > 0 ? (y / max) * 100 : 0) + '%';
            if (nav) nav.classList.toggle('scrolled', y > 20);
            if (!sections.length) return;
            let current = sections[0].id;
            sections.forEach(s => { if (y + 140 >= s.offsetTop) current = s.id; });
            links.forEach(l => l.classList.toggle('active', l.getAttribute('href') === '#' + current));
        }
        window.addEventListener('scroll', onScroll, { passive: true });
        onScroll();
    });

    // Cursor glow
    safe('glow', () => {
        const glow = $('cursor-glow');
        if (!glow) return;
        window.addEventListener('mousemove', e => { glow.style.left = e.clientX + 'px'; glow.style.top = e.clientY + 'px'; });
    });

    // Typing effect
    safe('typing', () => {
        const typed = $('typed');
        if (!typed) return;
        let r = 0, c = 0, deleting = false;
        (function type() {
            const word = ROLES[r];
            typed.textContent = word.slice(0, c);
            if (!deleting && c < word.length) { c++; setTimeout(type, 85); }
            else if (!deleting) { deleting = true; setTimeout(type, 1500); }
            else if (c > 0) { c--; setTimeout(type, 40); }
            else { deleting = false; r = (r + 1) % ROLES.length; setTimeout(type, 300); }
        })();
    });

    // Scroll reveal + counters + skill bars
    safe('reveal', () => {
        function countUp(el) {
            const target = +el.dataset.count; let n = 0;
            const t = setInterval(() => { n++; el.textContent = n; if (n >= target) clearInterval(t); }, 180);
        }
        if (typeof IntersectionObserver === 'undefined') {
            document.querySelectorAll('.reveal').forEach(el => el.classList.add('visible'));
            return;
        }
        const io = new IntersectionObserver(entries => {
            entries.forEach(en => {
                if (!en.isIntersecting) return;
                en.target.classList.add('visible');
                en.target.querySelectorAll('[data-count]').forEach(countUp);
                en.target.querySelectorAll('.bar i').forEach(b => b.style.width = b.dataset.level + '%');
                io.unobserve(en.target);
            });
        }, { threshold: 0.15 });
        document.querySelectorAll('.reveal').forEach(el => io.observe(el));
    });

    // 3D tilt (re-usable, also applied to generated cards)
    function applyTilt(el) {
        el.addEventListener('pointermove', e => {
            const b = el.getBoundingClientRect();
            const x = (e.clientX - b.left) / b.width - 0.5;
            const y = (e.clientY - b.top) / b.height - 0.5;
            el.style.transform = `perspective(900px) rotateX(${-y * 10}deg) rotateY(${x * 10}deg) translateY(-4px)`;
        });
        el.addEventListener('pointerleave', () => { el.style.transform = ''; });
    }
    safe('tilt', () => document.querySelectorAll('.tilt').forEach(applyTilt));

    // Contact form → opens the visitor's email app addressed to you
    safe('contact', () => {
        const form = $('contact-form');
        if (!form) return;
        form.addEventListener('submit', e => {
            e.preventDefault();
            const name = $('c-name').value;
            const email = $('c-email').value;
            const msg = $('c-msg').value;
            const subject = encodeURIComponent('Portfolio message from ' + name);
            const body = encodeURIComponent(msg + '\n\n— ' + name + ' (' + email + ')');
            window.location.href = `mailto:${MY_EMAIL}?subject=${subject}&body=${body}`;
            e.target.reset();
        });
    });

    /* ============================================================
       PROJECT GRID + FILTERS
       ============================================================ */
    const grid = $('grid');

    function renderGrid(filter) {
        if (!grid) return;
        grid.innerHTML = '';
        ITEMS.filter(i => filter === 'all' || i.type === filter).forEach((item, idx) => {
            const card = document.createElement('div');
            card.className = 'card glass tilt';
            card.style.animationDelay = (idx * 70) + 'ms';
            const first = item.images[0];
            const coverObj = item.coverFile ? { file: item.coverFile } : (first && first.file ? first : null);
            const cover = coverObj ? src(coverObj.file) : (item.cover || (first && first.url));
            const hues = ['139,123,255', '94,234,212', '255,158,203'];
            const thumbStyle = cover ? '' : `background: linear-gradient(135deg, rgba(${hues[idx % 3]},.28), rgba(13,11,31,.6));`;
            card.innerHTML = `
                <div class="card-thumb" style="${thumbStyle}">
                    ${cover ? `<img src="${cover}" alt="${item.title}" ${coverObj ? fAttr(coverObj) : 'onerror="this.remove()"'}>` : item.icon}
                    <span class="card-tag">${item.tag}</span>
                </div>
                <div class="card-meta">${item.label} · ${item.category}</div>
                <h3>${item.title}</h3>
                <p>${item.summary}</p>
                <div class="card-foot"><span>● ${item.status}</span><span>Open <i>↗</i></span></div>`;
            card.addEventListener('click', () => openModal(item.id));
            applyTilt(card);
            grid.appendChild(card);
        });
    }
    safe('grid', () => renderGrid('all'));

    safe('filters', () => {
        const filters = $('filters');
        if (!filters) return;
        filters.addEventListener('click', e => {
            const btn = e.target.closest('.chip');
            if (!btn) return;
            document.querySelectorAll('.chip').forEach(c => c.classList.remove('active'));
            btn.classList.add('active');
            renderGrid(btn.dataset.filter);
        });
    });

    /* ============================================================
       DETAIL MODAL + GALLERY
       ============================================================ */
    const modal = $('modal');
    const box = $('modal-box');
    const head = $('modal-head');
    const body = $('modal-body');

    function openModal(id) {
        if (!modal || !box || !head || !body) return;
        const it = ITEMS.find(i => i.id === id);
        if (!it) return;
        head.innerHTML = `<span class="badge">${it.badge}</span><h2>${it.title}</h2>`;

        const gallery = it.images.length ? `
            <div>
                <div class="m-title">Photo gallery (${it.images.length})</div>
                <div class="gallery-main">
                    <img id="g-img" src="${imSrc(it.images[0])}" alt="${it.images[0].title || ''}" ${fAttr(it.images[0])}>
                    <div class="gallery-cap"><h4 id="g-title">${it.images[0].title || ''}</h4><p id="g-cap">${it.images[0].caption || ''}</p></div>
                </div>
                <div class="thumbs">
                    ${it.images.map((im, k) => `<button class="thumb ${k === 0 ? 'active' : ''}" data-k="${k}"><img src="${imSrc(im)}" alt="" ${fAttr(im)}></button>`).join('')}
                </div>
            </div>` : '';

        const points = it.points && it.points.length ? `
            <div><div class="m-title">How it works</div>
            <div class="m-specs">${it.points.map(p => `<div class="m-box"><b style="color:var(--text)">${p.name}</b><br>${p.text}</div>`).join('')}</div></div>` : '';

        body.innerHTML = `
            <p class="m-tagline">${it.tagline}</p>
            ${gallery}
            <div><div class="m-title">Purpose</div><div class="m-box">${it.objective}</div></div>
            ${points}
            <div><div class="m-title">What I learned</div><ul class="m-list">${it.outcomes.map(o => `<li>${o}</li>`).join('')}</ul></div>
            <div><div class="m-title">Details</div><div class="m-specs">${it.specs.map(s => `<div class="m-spec"><span>${s.label}</span><b>${s.value}</b></div>`).join('')}</div></div>
            <div class="m-actions"><button class="btn" id="m-back">Back to portfolio</button></div>`;

        // gallery thumbnail clicks
        body.querySelectorAll('.thumb').forEach(t => t.addEventListener('click', () => {
            const im = it.images[+t.dataset.k];
            const main = $('g-img');
            main.style.opacity = .2;
            setTimeout(() => {
                if (im.file) { main.dataset.f = encodeURIComponent(im.file); main.dataset.i = baseIdx; main.setAttribute('onload', 'window.__ok(this)'); main.setAttribute('onerror', 'window.__fb(this)'); }
                main.src = imSrc(im); main.style.opacity = 1;
            }, 150);
            $('g-title').textContent = im.title || '';
            $('g-cap').textContent = im.caption || '';
            body.querySelectorAll('.thumb').forEach(x => x.classList.remove('active'));
            t.classList.add('active');
        }));
        $('m-back').addEventListener('click', closeModal);

        modal.classList.add('open');
        modal.setAttribute('aria-hidden', 'false');
        box.scrollTop = 0;
        document.body.style.overflow = 'hidden';
    }
    function closeModal() {
        if (!modal) return;
        modal.classList.remove('open');
        modal.setAttribute('aria-hidden', 'true');
        document.body.style.overflow = '';
    }
    safe('modal', () => {
        const closeBtn = $('modal-close');
        if (closeBtn) closeBtn.addEventListener('click', closeModal);
        if (modal) modal.addEventListener('click', e => { if (e.target === modal) closeModal(); });
        document.addEventListener('keydown', e => { if (e.key === 'Escape') closeModal(); });
    });

    /* ============================================================
       3D BACKGROUND — soft glowing particles + floating shapes
       (wrapped so a WebGL problem can never blank the page)
       ============================================================ */
    safe('3d-background', () => {
        const canvas = $('bg-canvas');
        if (!canvas || typeof THREE === 'undefined') return;

        const scene = new THREE.Scene();
        const camera = new THREE.PerspectiveCamera(60, innerWidth / innerHeight, 0.1, 200);
        camera.position.z = 22;
        const renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: true });
        renderer.setSize(innerWidth, innerHeight);
        renderer.setPixelRatio(Math.min(devicePixelRatio, 2));

        // Round glowing sprite texture for particles
        const spr = document.createElement('canvas'); spr.width = spr.height = 64;
        const sctx = spr.getContext('2d');
        const grad = sctx.createRadialGradient(32, 32, 0, 32, 32, 32);
        grad.addColorStop(0, 'rgba(255,255,255,1)'); grad.addColorStop(0.4, 'rgba(255,255,255,.4)'); grad.addColorStop(1, 'rgba(255,255,255,0)');
        sctx.fillStyle = grad; sctx.fillRect(0, 0, 64, 64);
        const sprite = new THREE.CanvasTexture(spr);

        // Particles in three soft colours
        const COUNT = 320;
        const pos = new Float32Array(COUNT * 3), col = new Float32Array(COUNT * 3), vel = [];
        const palette = [new THREE.Color('#8b7bff'), new THREE.Color('#5eead4'), new THREE.Color('#ff9ecb')];
        for (let i = 0; i < COUNT; i++) {
            pos[i * 3] = (Math.random() - .5) * 60;
            pos[i * 3 + 1] = (Math.random() - .5) * 40;
            pos[i * 3 + 2] = (Math.random() - .5) * 30;
            const cl = palette[i % 3]; col.set([cl.r, cl.g, cl.b], i * 3);
            vel.push({ x: (Math.random() - .5) * .012, y: Math.random() * .014 + .004 });
        }
        const pGeo = new THREE.BufferGeometry();
        pGeo.setAttribute('position', new THREE.BufferAttribute(pos, 3));
        pGeo.setAttribute('color', new THREE.BufferAttribute(col, 3));
        const particles = new THREE.Points(pGeo, new THREE.PointsMaterial({
            size: 0.55, map: sprite, vertexColors: true, transparent: true, opacity: .75,
            depthWrite: false, blending: THREE.AdditiveBlending
        }));
        scene.add(particles);

        // Floating translucent shapes
        const shapes = [];
        const geos = [new THREE.IcosahedronGeometry(1.6, 0), new THREE.TorusGeometry(1.3, .35, 12, 40), new THREE.OctahedronGeometry(1.5, 0)];
        const colors = ['#8b7bff', '#5eead4', '#ff9ecb'];
        for (let i = 0; i < 7; i++) {
            const m = new THREE.Mesh(geos[i % 3], new THREE.MeshBasicMaterial({ color: colors[i % 3], wireframe: true, transparent: true, opacity: .22 }));
            m.position.set((Math.random() - .5) * 38, (Math.random() - .5) * 24, (Math.random() - .5) * 14 - 4);
            m.userData = { rx: (Math.random() - .5) * .006, ry: (Math.random() - .5) * .008, ph: Math.random() * 6, base: m.position.y };
            scene.add(m); shapes.push(m);
        }

        let mx = 0, my = 0;
        window.addEventListener('mousemove', e => { mx = (e.clientX / innerWidth - .5) * 2; my = (e.clientY / innerHeight - .5) * 2; });
        let scrollY = 0;
        window.addEventListener('scroll', () => { scrollY = window.scrollY; }, { passive: true });

        const clock = new THREE.Clock();
        (function loop() {
            requestAnimationFrame(loop);
            const t = clock.getElapsedTime();

            const arr = pGeo.attributes.position.array;
            for (let i = 0; i < COUNT; i++) {
                arr[i * 3] += vel[i].x;
                arr[i * 3 + 1] += vel[i].y;
                if (arr[i * 3 + 1] > 20) arr[i * 3 + 1] = -20;     // loop upward drift
                if (Math.abs(arr[i * 3]) > 30) vel[i].x *= -1;
            }
            pGeo.attributes.position.needsUpdate = true;

            shapes.forEach(s => {
                s.rotation.x += s.userData.rx; s.rotation.y += s.userData.ry;
                s.position.y = s.userData.base + Math.sin(t * .5 + s.userData.ph) * .8;
            });

            // gentle parallax with mouse + scroll
            camera.position.x += (mx * 2.2 - camera.position.x) * .04;
            camera.position.y += (-my * 1.6 - scrollY * .004 - camera.position.y) * .04;
            camera.lookAt(0, camera.position.y * .3, 0);

            renderer.render(scene, camera);
        })();

        window.addEventListener('resize', () => {
            camera.aspect = innerWidth / innerHeight;
            camera.updateProjectionMatrix();
            renderer.setSize(innerWidth, innerHeight);
        });
    });
});
