/* ap50-awakening */
(function() {

  const root = document.getElementById(
    'ap50-awakening'
  );

  if (!root || root.dataset.ready) return;

  root.dataset.ready = 'true';

  const video = root.querySelector('video');
  const progress = root.querySelector(
    '.ap-progress span'
  );

  const reducedMotion = window.matchMedia(
    '(prefers-reduced-motion: reduce)'
  ).matches;

  video.muted = true;
  video.defaultMuted = true;
  video.playsInline = true;

  if (reducedMotion) {
    video.removeAttribute('autoplay');
    video.pause();
  } else {
    video.play().catch(function(){});
  }

  video.addEventListener('timeupdate', function() {
    if (video.duration && isFinite(video.duration)) {
      progress.style.width =
        (video.currentTime / video.duration * 100) + '%';
    }
  });

  if (!reducedMotion &&
      window.matchMedia('(pointer: fine)').matches) {

    root.addEventListener('pointermove', function(e) {

      const rect = root.getBoundingClientRect();

      const x =
        ((e.clientX - rect.left) / rect.width - .5) * 16;

      const y =
        ((e.clientY - rect.top) / rect.height - .5) * 12;

      root.style.setProperty('--mx', x + 'px');
      root.style.setProperty('--my', y + 'px');

    });

    root.addEventListener('pointerleave', function() {
      root.style.setProperty('--mx', '0px');
      root.style.setProperty('--my', '0px');
    });

  }

  root.querySelector('.ap-journey')
    .addEventListener('click', function(e) {

      const next = document.getElementById(
        'ap50-sacred-roots'
      );

      if (next) {
        e.preventDefault();
        next.scrollIntoView({
          behavior: reducedMotion ? 'auto' : 'smooth'
        });
      }

    });

})();

/* ap50-sacred-roots */
(function(){

  const root = document.getElementById(
    'ap50-sacred-roots'
  );

  if (!root || root.dataset.ready) return;

  root.dataset.ready = 'true';

  const video = root.querySelector('video');

  const panels = Array.from(
    root.querySelectorAll('.roots-panel')
  );

  const buttons = Array.from(
    root.querySelectorAll('.roots-nav-button')
  );

  const reducedMotion = window.matchMedia(
    '(prefers-reduced-motion: reduce)'
  ).matches;

  video.muted = true;
  video.defaultMuted = true;
  video.playsInline = true;

  if (reducedMotion) {
    video.removeAttribute('autoplay');
    video.pause();
  }

  function activate(name) {

    panels.forEach(function(panel){

      panel.classList.toggle(
        'is-active',
        panel.dataset.chapter === name
      );

    });

    buttons.forEach(function(button){

      const active =
        button.dataset.target === name;

      button.classList.toggle(
        'is-active',
        active
      );

      button.setAttribute(
        'aria-pressed',
        String(active)
      );

    });

  }

  let ticking = false;

  function update(){

    const mobile = window.innerWidth < 750;

    const focusPoint = window.innerHeight *
      (mobile ? .76 : .5);

    let closest = panels[0];
    let distance = Infinity;

    panels.forEach(function(panel){

      const rect = panel.getBoundingClientRect();

      const center = rect.top + rect.height / 2;

      const currentDistance =
        Math.abs(center - focusPoint);

      if (currentDistance < distance) {
        distance = currentDistance;
        closest = panel;
      }

    });

    activate(closest.dataset.chapter);

    ticking = false;

  }

  window.addEventListener('scroll', function(){

    if (!ticking) {
      requestAnimationFrame(update);
      ticking = true;
    }

  }, {passive:true});

  buttons.forEach(function(button){

    button.addEventListener('click', function(){

      const target = panels.find(function(panel){

        return panel.dataset.chapter ===
          button.dataset.target;

      });

      if (!target) return;

      const mobile = window.innerWidth < 750;

      const offset = mobile
        ? root.querySelector('.roots-sticky').offsetHeight
        : window.innerHeight * .05;

      window.scrollTo({
        top: window.scrollY +
          target.getBoundingClientRect().top -
          offset,
        behavior: reducedMotion ? 'auto' : 'smooth'
      });

      activate(button.dataset.target);

    });

  });

  if ('IntersectionObserver' in window &&
      !reducedMotion) {

    const observer = new IntersectionObserver(
      function(entries){

        entries.forEach(function(entry){

          if (entry.isIntersecting) {
            video.play().catch(function(){});
          } else {
            video.pause();
          }

        });

      },
      {threshold: .15}
    );

    observer.observe(
      root.querySelector('.roots-film')
    );

  } else if (!reducedMotion) {

    video.play().catch(function(){});

  }

  update();

})();

/* ap50-power */
(function(){

  const root = document.getElementById(
    'ap50-power'
  );

  if (!root || root.dataset.ready) return;

  root.dataset.ready = 'true';

  const ns = 'http://www.w3.org/2000/svg';

  const ticks = root.querySelector(
    '.power-ticks'
  );

  const particles = root.querySelector(
    '.power-particles'
  );

  const count = root.querySelector(
    '.power-count'
  );

  const arc = root.querySelector(
    '.power-arc'
  );

  const visual = root.querySelector(
    '.power-visual'
  );

  const circumference = 2 * Math.PI * 175;

  const reduced = window.matchMedia(
    '(prefers-reduced-motion: reduce)'
  ).matches;

  for (let i = 0; i < 100; i++) {

    const angle =
      i * Math.PI * 2 / 100 - Math.PI / 2;

    const outer = 235;

    const inner = i % 5 === 0
      ? 222 : 230;

    const line = document.createElementNS(
      ns, 'line'
    );

    line.setAttribute(
      'x1', 250 + Math.cos(angle) * inner
    );

    line.setAttribute(
      'y1', 250 + Math.sin(angle) * inner
    );

    line.setAttribute(
      'x2', 250 + Math.cos(angle) * outer
    );

    line.setAttribute(
      'y2', 250 + Math.sin(angle) * outer
    );

    line.setAttribute(
      'stroke', i < 50 ? '#C6A15B' : '#62694B'
    );

    line.setAttribute(
      'stroke-width', i % 5 === 0 ? 1.8 : .7
    );

    ticks.appendChild(line);

  }

  for (let i = 0; i < 70; i++) {

    const angle = i * 2.39996;

    const radius = 120 + (i * 17) % 100;

    const dot = document.createElementNS(
      ns, 'circle'
    );

    dot.setAttribute(
      'cx', 250 + Math.cos(angle) * radius
    );

    dot.setAttribute(
      'cy', 250 + Math.sin(angle) * radius
    );

    dot.setAttribute(
      'r', i % 4 === 0 ? 2 : .9
    );

    dot.setAttribute(
      'class', 'power-particle'
    );

    dot.style.animationDelay =
      (i % 9) * -.35 + 's';

    particles.appendChild(dot);

  }

  arc.style.strokeDasharray = circumference;

  function render(value) {

    count.textContent = Math.round(value);

    arc.style.strokeDashoffset =
      circumference * (1 - value / 100);

  }

  render(reduced ? 50 : 0);

  let started = false;

  function animate(){

    if (started) return;

    started = true;

    if (reduced) {
      render(50);
      return;
    }

    const start = performance.now();

    function frame(now){

      const progress = Math.min(
        (now - start) / 2400, 1
      );

      const eased =
        1 - Math.pow(1 - progress, 3);

      render(eased * 50);

      if (progress < 1) {
        requestAnimationFrame(frame);
      }

    }

    requestAnimationFrame(frame);

  }

  if ('IntersectionObserver' in window) {

    const observer = new IntersectionObserver(
      function(entries){

        entries.forEach(function(entry){

          if (entry.isIntersecting) {
            animate();
            observer.disconnect();
          }

        });

      },
      {threshold: .3}
    );

    observer.observe(visual);

  } else {

    animate();

  }

  if (!reduced) {

    visual.addEventListener(
      'pointermove',
      function(e){

        const rect =
          visual.getBoundingClientRect();

        const x =
          (e.clientX - rect.left) /
          rect.width - .5;

        const y =
          (e.clientY - rect.top) /
          rect.height - .5;

        particles.setAttribute(
          'transform',
          'translate(' +
          x * 22 + ' ' +
          y * 22 + ')'
        );

      }
    );

    visual.addEventListener(
      'pointerleave',
      function(){

        particles.removeAttribute('transform');

      }
    );

    visual.addEventListener(
      'pointerup',
      function(){

        particles.removeAttribute('transform');

      }
    );

  }

  root.querySelector('.power-explore')
    .addEventListener('click', function(e){

      const next = document.getElementById(
        'ap50-olfactory'
      );

      if (next) {

        e.preventDefault();

        next.scrollIntoView({
          behavior: reduced ? 'auto' : 'smooth'
        });

      }

    });

})();

/* ap50-olfactory */
(function(){

  const root = document.getElementById(
    'ap50-olfactory'
  );

  if (!root || root.dataset.ready) return;

  root.dataset.ready = 'true';

  const archive = {

    top: {
      title: 'The first impression.',
      notes: [

        {
          name: 'Bergamot',
          character: 'Luminous citrus',
          color: '#B7A44D',
          art: 'citrus',
          description:
            'A radiant citrus impression, bringing freshness and a refined brightness to the opening.'
        },

        {
          name: 'Pink Pepper',
          character: 'Radiant spice',
          color: '#B87578',
          art: 'berries',
          description:
            'A sparkling, gently rosy spice that introduces warmth and an expressive aromatic contrast.'
        },

        {
          name: 'Frankincense',
          character: 'Sacred resin',
          color: '#C6A15B',
          art: 'resin',
          description:
            'A luminous resinous character with mineral, balsamic and incense-like facets.'
        },

        {
          name: 'Pimento Berry',
          character: 'Warm spice',
          color: '#A27650',
          art: 'berries',
          description:
            'A rich aromatic spice reminiscent of clove, cinnamon and warm pepper.'
        }

      ]
    },

    heart: {
      title: 'The soul of the fragrance.',
      notes: [

        {
          name: 'Rose',
          character: 'Velvet petals',
          color: '#B87585',
          art: 'flower',
          description:
            'A refined floral softness that offers a delicate contrast to the earthy and woody composition.'
        },

        {
          name: 'Sand Vetiver',
          character: 'Earthy roots',
          color: '#A7A17A',
          art: 'roots',
          description:
            'A dry, earthy and mineral character, evoking sun-warmed soil and aromatic roots.'
        },

        {
          name: 'Sandalwood',
          character: 'Creamy woods',
          color: '#C2A17A',
          art: 'wood',
          description:
            'A smooth, creamy woody impression that gives the composition softness, richness and depth.'
        },

        {
          name: 'Papyrus',
          character: 'Dry green woods',
          color: '#9BA675',
          art: 'papyrus',
          description:
            'A dry, green and subtly woody character that complements the mineral atmosphere.'
        }

      ]
    },

    base: {
      title: 'The lasting memory.',
      notes: [

        {
          name: 'Saffron',
          character: 'Golden spice',
          color: '#D2A14D',
          art: 'saffron',
          description:
            'An elegant warm spice with dry, leathery nuances and a distinctive golden richness.'
        },

        {
          name: 'Suede',
          character: 'Soft leather',
          color: '#B59A7C',
          art: 'suede',
          description:
            'A supple leather accord, suggesting softness, warmth and an intimate tactile quality.'
        },

        {
          name: 'Mystikal',
          character: 'Incense accord',
          color: '#B2B0A0',
          art: 'smoke',
          description:
            'An incense-like aromatic impression, evoking airy smoke and mysterious resinous depth.'
        },

        {
          name: 'Akigalawood',
          character: 'Spiced woods',
          color: '#969D75',
          art: 'wood',
          description:
            'A modern woody note with spicy and patchouli-like facets, adding texture and character.'
        },

        {
          name: 'Vanilla',
          character: 'Warm sweetness',
          color: '#D8C39A',
          art: 'vanilla',
          description:
            'A warm and comforting sweetness that softens the woody base and enhances its intimate character.'
        }

      ]
    }

  };

  const illustrations = {

    citrus: `
      <circle cx="160" cy="120" r="75"/>
      <circle cx="160" cy="120" r="67"/>
      <circle cx="160" cy="120" r="8"/>
      ${Array.from({length:10},(_,i)=>{
        const a=i*Math.PI/5;
        const b=a+.48;
        return '<path d="M160 120 Q'+
          (160+Math.cos(a)*35)+' '+
          (120+Math.sin(a)*35)+' '+
          (160+Math.cos(a)*64)+' '+
          (120+Math.sin(a)*64)+' A64 64 0 0 1 '+
          (160+Math.cos(b)*64)+' '+
          (120+Math.sin(b)*64)+' Z"/>';
      }).join('')}
      <path d="M180 47Q210 0 260 32Q225 68 180 47Z"/>
      <path d="M180 47L250 34"/>
    `,

    berries: `
      <path d="M95 215Q160 135 205 35"/>
      <path d="M145 145L95 65M170 100L240 65"/>
      ${Array.from({length:17},(_,i)=>{
        const x=160+Math.cos(i*2.4)*(30+i*3);
        const y=110+Math.sin(i*2.4)*(25+i*3);
        return '<circle cx="'+x+'" cy="'+y+
          '" r="'+(10+i%5)+'"/>';
      }).join('')}
      <path d="M195 60Q190 10 250 25Q240 65 195 60Z"/>
    `,

    resin: `
      <path d="M85 145L110 65L170 40L235 100L220 170L145 200Z"/>
      <path d="M110 65L150 120L170 40M150 120L235 100M150 120L145 200M150 120L220 170"/>
      <path d="M55 185L70 145L115 160L130 205L85 220Z"/>
      <path d="M205 185L245 150L275 180L260 215L220 220Z"/>
      <path d="M70 145L85 190L115 160M85 190L130 205"/>
    `,

    flower: `
      ${Array.from({length:22},(_,i)=>{
        const a=i*137.5;
        const r=12+i*2.2;
        return '<ellipse cx="160" cy="'+
          (120-r)+'" rx="'+(12+i*.8)+
          '" ry="'+(16+i*.6)+
          '" transform="rotate('+a+' 160 120)"/>';
      }).join('')}
      <path d="M160 155Q150 195 165 230"/>
      <path d="M160 205Q100 155 90 195Q125 220 160 205Z"/>
    `,

    roots: `
      ${Array.from({length:24},(_,i)=>{
        const x=65+i*8;
        return '<path d="M160 40 Q'+
          (100+i*5)+' 105 '+x+
          ' 170 Q'+(x+20)+' 190 '+
          (x-8)+' 225"/>';
      }).join('')}
      <path d="M160 80Q90 30 85 10M160 80Q230 30 235 10"/>
    `,

    wood: `
      ${Array.from({length:12},(_,i)=>
        '<ellipse cx="160" cy="120" rx="'+
        (12+i*6)+'" ry="'+(9+i*7)+
        '" transform="rotate('+
        (i*3)+' 160 120)"/>'
      ).join('')}
      <path d="M88 95L45 65M225 140L280 185M130 45L110 15"/>
    `,

    papyrus: `
      <path d="M160 225V65M120 225V95M205 225V110"/>
      ${Array.from({length:15},(_,i)=>{
        const a=i*Math.PI/14;
        return '<path d="M160 65 Q'+
          (160+Math.cos(a)*55)+' '+
          (65-Math.sin(a)*70)+' '+
          (160+Math.cos(a)*100)+' '+
          (65-Math.sin(a)*45)+'"/>';
      }).join('')}
      <path d="M120 95Q65 30 40 75M205 110Q260 40 290 90"/>
    `,

    saffron: `
      ${Array.from({length:12},(_,i)=>
        '<path d="M'+(70+i*15)+' 210 Q'+
        (210-i*7)+' 130 '+(80+i*13)+
        ' 40 Q'+(90+i*13)+' 25 '+
        (100+i*10)+' 35"/>'
      ).join('')}
    `,

    suede: `
      ${Array.from({length:20},(_,i)=>
        '<path d="M35 '+(25+i*10)+
        ' Q105 '+(i*10-5)+' 160 '+
        (25+i*10)+' T285 '+(25+i*10)+'"/>'
      ).join('')}
    `,

    smoke: `
      ${Array.from({length:15},(_,i)=>
        '<path d="M'+(130+i*4)+
        ' 225 C'+(45+i*5)+
        ' 170 '+(255-i*4)+
        ' 130 160 85 S'+
        (50+i*7)+' 25 '+(170+i*4)+' 10"/>'
      ).join('')}
    `,

    vanilla: `
      <path d="M90 215Q180 145 240 25Q255 20 245 45Q195 180 100 225Z"/>
      <path d="M70 220Q100 90 175 20Q185 15 185 30Q125 120 85 225Z"/>
      <path d="M130 200Q200 100 260 75Q275 75 270 90Q210 160 145 210Z"/>
      <path d="M100 210Q180 135 240 35M80 210Q110 100 175 30"/>
    `

  };

  const list = root.querySelector('.oa-list');

  const name = root.querySelector(
    '.oa-note-name'
  );

  const character = root.querySelector(
    '.oa-note-character'
  );

  const description = root.querySelector(
    '.oa-description'
  );

  const engraving = root.querySelector(
    '.oa-engraving'
  );

  const title = root.querySelector(
    '.oa-layer-title'
  );

  const tabs = Array.from(
    root.querySelectorAll('.oa-tab')
  );

  let activeLayer = 'top';

  function selectNote(index){

    const note =
      archive[activeLayer].notes[index];

    if (!note) return;

    root.style.setProperty(
      '--note-color',
      note.color
    );

    name.textContent = note.name;

    character.textContent = note.character;

    description.textContent =
      note.description;

    engraving.innerHTML =
      illustrations[note.art] || '';

    list.querySelectorAll('.oa-note')
      .forEach(function(button,i){

        const active = i === index;

        button.classList.toggle(
          'is-active', active
        );

        button.setAttribute(
          'aria-pressed', String(active)
        );

        button.querySelector('.oa-sign')
          .textContent = active ? '−' : '+';

      });

  }

  function selectLayer(layer){

    activeLayer = layer;

    const group = archive[layer];

    title.textContent = group.title;

    tabs.forEach(function(tab){

      const active =
        tab.dataset.layer === layer;

      tab.classList.toggle(
        'is-active', active
      );

      tab.setAttribute(
        'aria-pressed', String(active)
      );

    });

    list.innerHTML = '';

    group.notes.forEach(function(note,index){

      const button =
        document.createElement('button');

      button.type = 'button';

      button.className = 'oa-note';

      button.innerHTML =
        '<span class="oa-swatch" style="background:'+
        note.color+
        '"></span>'+
        '<span class="oa-note-text">'+
        note.name+
        '</span>'+
        '<span class="oa-sign">+</span>';

      button.addEventListener(
        'click',
        function(){
          selectNote(index);
        }
      );

      list.appendChild(button);

    });

    selectNote(0);

  }

  tabs.forEach(function(tab){

    tab.addEventListener(
      'click',
      function(){
        selectLayer(tab.dataset.layer);
      }
    );

  });

  root.querySelector('.oa-next')
    .addEventListener('click',function(e){

      const next = document.getElementById(
        'ap50-golden-touch'
      );

      if (next) {

        e.preventDefault();

        const reduced = window.matchMedia(
          '(prefers-reduced-motion: reduce)'
        ).matches;

        next.scrollIntoView({
          behavior: reduced ? 'auto' : 'smooth'
        });

      }

    });

  selectLayer('top');

})();

/* ap50-golden-touch */
(function(){

  const root = document.getElementById(
    'ap50-golden-touch'
  );

  if (!root || root.dataset.ready) return;

  root.dataset.ready = 'true';

  const slider = root.querySelector(
    '.gt-slider'
  );

  const reset = root.querySelector(
    '.gt-reset'
  );

  const reduced = window.matchMedia(
    '(prefers-reduced-motion: reduce)'
  ).matches;

  function reveal(value){

    root.style.setProperty(
      '--reveal',
      value + '%'
    );

    slider.setAttribute(
      'aria-valuetext',
      value + ' percent colour revealed'
    );

  }

  slider.addEventListener(
    'input',
    function(){
      reveal(slider.value);
    }
  );

  reset.addEventListener(
    'click',
    function(){
      slider.value = 50;
      reveal(50);
    }
  );

  reveal(slider.value);

  if ('IntersectionObserver' in window &&
      !reduced) {

    const elements = root.querySelectorAll(
      '.gt-intro, .gt-content, .gt-photo, .gt-ending'
    );

    const observer = new IntersectionObserver(
      function(entries){

        entries.forEach(function(entry){

          if (entry.isIntersecting) {

            entry.target.classList.add(
              'is-visible'
            );

            observer.unobserve(entry.target);

          }

        });

      },
      {threshold:.1}
    );

    elements.forEach(function(element){

      element.classList.add('gt-animate');

      observer.observe(element);

    });

  }

  root.querySelector('.gt-next')
    .addEventListener('click',function(e){

      const next = document.getElementById(
        'ap50-two-expressions'
      );

      if (next) {

        e.preventDefault();

        next.scrollIntoView({
          behavior: reduced ? 'auto' : 'smooth'
        });

      }

    });

})();

/* ap50-two-expressions */
(function(){

  const root = document.getElementById(
    'ap50-two-expressions'
  );

  if (!root || root.dataset.ready) return;

  root.dataset.ready = 'true';

  const versions = {

    original: {

      concentration: 20,

      title: 'The original expression.',

      description:
        'A distinctive composition of mineral woods, radiant spices and frankincense. An exploration of strength, balance and the connection to nature.',

      type: 'Eau de Parfum',

      notes: '12 notes',

      character:
        'Mineral woods and sacred frankincense.',

      caption:
        'PURPOSE · EAU DE PARFUM'

    },

    exceptional: {

      concentration: 50,

      title: 'The exceptional expression.',

      description:
        'A deeper interpretation of PURPOSE, enriched with the warmth of vanilla and an exceptional concentration of fragrance oils.',

      type: 'Exceptional Extrait',

      notes: '13 notes',

      character:
        'An additional touch of vanilla.',

      caption:
        'PURPOSE 50 · EXCEPTIONAL EXTRAIT'

    }

  };

  const buttons = Array.from(
    root.querySelectorAll('.de-tab')
  );

  const images = Array.from(
    root.querySelectorAll('.de-image-layer')
  );

  const wave = root.querySelector('.de-wave');

  const count = root.querySelector('.de-count');

  const details = root.querySelector(
    '.de-details'
  );

  const reduced = window.matchMedia(
    '(prefers-reduced-motion: reduce)'
  ).matches;

  let currentValue = 50;

  let animationFrame = 0;

  for (let i = 0; i < 100; i++) {

    const bar = document.createElement('span');

    const height =
      20 + Math.abs(Math.sin(i * .15)) * 75;

    bar.style.setProperty(
      '--height', height + '%'
    );

    bar.style.setProperty(
      '--delay', (i % 15) * -.12 + 's'
    );

    wave.appendChild(bar);

  }

  const bars = Array.from(wave.children);

  function render(value){

    currentValue = value;

    count.textContent = Math.round(value);

    bars.forEach(function(bar,index){

      bar.classList.toggle(
        'is-filled',
        index < Math.round(value)
      );

    });

  }

  function animateCount(target){

    cancelAnimationFrame(animationFrame);

    if (reduced) {
      render(target);
      return;
    }

    const from = currentValue;

    const start = performance.now();

    function frame(now){

      const progress = Math.min(
        (now - start) / 950, 1
      );

      const eased =
        1 - Math.pow(1 - progress, 3);

      render(
        from + (target - from) * eased
      );

      if (progress < 1) {

        animationFrame =
          requestAnimationFrame(frame);

      }

    }

    animationFrame =
      requestAnimationFrame(frame);

  }

  function selectVersion(key){

    const data = versions[key];

    if (!data) return;

    root.dataset.version = key;

    buttons.forEach(function(button){

      const active =
        button.dataset.choice === key;

      button.classList.toggle(
        'is-active', active
      );

      button.setAttribute(
        'aria-pressed', String(active)
      );

    });

    /* CHANGE PRODUCT IMAGE */

    images.forEach(function(image){

      const active =
        image.dataset.image === key;

      image.classList.toggle(
        'is-active', active
      );

      image.setAttribute(
        'aria-hidden', String(!active)
      );

    });

    root.querySelector('.de-image-caption')
      .textContent = data.caption;

    root.querySelector('.de-title')
      .textContent = data.title;

    root.querySelector('.de-description')
      .textContent = data.description;

    root.querySelector('.de-type')
      .textContent = data.type;

    root.querySelector('.de-notes')
      .textContent = data.notes;

    root.querySelector('.de-vanilla-text')
      .textContent = data.character;

    details.classList.remove('is-changing');

    void details.offsetWidth;

    details.classList.add('is-changing');

    animateCount(data.concentration);

  }

  buttons.forEach(function(button){

    button.addEventListener(
      'click',
      function(){

        selectVersion(
          button.dataset.choice
        );

      }
    );

  });

  root.querySelector('.de-next')
    .addEventListener('click',function(e){

      const next = document.getElementById(
        'ap50-art-object'
      );

      if (next) {

        e.preventDefault();

        next.scrollIntoView({
          behavior: reduced ? 'auto' : 'smooth'
        });

      }

    });

  render(50);

})();

/* ap50-beyond-borders */
(function(){

  const root = document.getElementById(
    'ap50-beyond-borders'
  );

  if (!root || root.dataset.ready) return;

  root.dataset.ready = 'true';

  const gallery = root.querySelector(
    '.bb-gallery'
  );

  const fill = root.querySelector(
    '.bb-progress-fill'
  );

  const slides = root.querySelectorAll(
    '.bb-slide'
  );

  const reduced = window.matchMedia(
    '(prefers-reduced-motion: reduce)'
  ).matches;

  function move(direction){

    const first = slides[0];

    const gap = parseFloat(
      getComputedStyle(gallery).gap
    ) || 0;

    const distance =
      first.getBoundingClientRect().width + gap;

    gallery.scrollBy({

      left: distance * direction,

      behavior: reduced ? 'auto' : 'smooth'

    });

  }

  function updateProgress(){

    const maximum =
      gallery.scrollWidth - gallery.clientWidth;

    const progress = maximum > 0
      ? Math.max(0,Math.min(1,gallery.scrollLeft / maximum))
      : 1;

    fill.style.width =
      (20 + progress * 80) + '%';

  }

  root.querySelector('.bb-prev')
    .addEventListener('click',function(){
      move(-1);
    });

  root.querySelector('.bb-forward')
    .addEventListener('click',function(){
      move(1);
    });

  gallery.addEventListener(
    'scroll',
    updateProgress,
    {passive:true}
  );

  window.addEventListener(
    'resize',
    updateProgress
  );

  updateProgress();

})();

/* ap50-voices */
(function(){

  function initVoices(){

    const root = document.getElementById(
      'ap50-voices'
    );

    if (!root || root.dataset.ready) return;

    root.dataset.ready = 'true';

    const reviews = Array.from(
      root.querySelectorAll('.v-review')
    );

    const dots = Array.from(
      root.querySelectorAll('.v-dot')
    );

    let current = 0;

    function showReview(index){

      current =
        (index + reviews.length) % reviews.length;

      reviews.forEach(function(review,i){

        review.hidden = i !== current;

        review.classList.toggle(
          'is-active',
          i === current
        );

      });

      dots.forEach(function(dot,i){

        dot.classList.toggle(
          'is-active',
          i === current
        );

        if(i === current){
          dot.setAttribute('aria-current','true');
        }else{
          dot.removeAttribute('aria-current');
        }

      });

    }

    root.querySelector('.v-prev')
      .addEventListener('click',function(){
        showReview(current - 1);
      });

    root.querySelector('.v-next')
      .addEventListener('click',function(){
        showReview(current + 1);
      });

    dots.forEach(function(dot,i){

      dot.addEventListener('click',function(){
        showReview(i);
      });

    });

    let startX = 0;
    let startY = 0;

    const carousel = root.querySelector(
      '.v-carousel'
    );

    carousel.addEventListener(
      'touchstart',
      function(event){

        startX = event.changedTouches[0].clientX;
        startY = event.changedTouches[0].clientY;

      },
      {passive:true}
    );

    carousel.addEventListener(
      'touchend',
      function(event){

        const dx =
          event.changedTouches[0].clientX - startX;

        const dy =
          event.changedTouches[0].clientY - startY;

        if(Math.abs(dx)>50 &&
           Math.abs(dx)>Math.abs(dy)*1.5){

          showReview(
            current + (dx<0 ? 1 : -1)
          );

        }

      },
      {passive:true}
    );

    showReview(0);

  }

  initVoices();

})();

/* ap50-final */
(function(){

  function initFinal(){

    const root = document.getElementById(
      'ap50-final'
    );

    if(!root || root.dataset.ready) return;

    root.dataset.ready = 'true';

    const video = root.querySelector('.f-video');

    const reduced = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;

    video.muted = true;
    video.defaultMuted = true;
    video.playsInline = true;
    video.controls = false;

    if(reduced){
      video.removeAttribute('autoplay');
      video.pause();
    }

    if('IntersectionObserver' in window){

      const observer = new IntersectionObserver(
        function(entries){

          entries.forEach(function(entry){

            if(entry.isIntersecting){

              root.classList.add('is-visible');

              if(!reduced){

                const play = video.play();

                if(play && play.catch){
                  play.catch(function(){});
                }

              }

            }else{

              video.pause();

            }

          });

        },
        {threshold:.15}
      );

      observer.observe(
        root.querySelector('.f-scene')
      );

    }else if(!reduced){

      video.play().catch(function(){});

    }

    const returnLink = root.querySelector(
      '.f-return'
    );

    returnLink.addEventListener(
      'click',
      function(event){

        const beginning = document.getElementById(
          'ap50-awakening'
        );

        if(beginning){

          event.preventDefault();

          beginning.scrollIntoView({
            behavior: reduced ? 'auto' : 'smooth',
            block:'start'
          });

        }

      }
    );

  }

  initFinal();

})();
