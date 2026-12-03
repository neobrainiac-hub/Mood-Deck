(() => {
  const $ = id => document.getElementById(id);
  let canvas = $('waterCanvas');
  if (!canvas) return;

  const modes = {
    release: {
      title: 'Let it settle.',
      line: 'You do not have to solve everything in this moment.',
      accent: [0.69, 0.79, 0.72],
      prompts: [
        'What are you ready to put down, even for a little while?',
        'What has been taking up more space in your mind than it deserves?',
        'If you could set one weight down for today, what would it be?'
      ]
    },
    reflect: {
      title: 'Notice what is here.',
      line: 'You can observe a feeling without becoming the feeling.',
      accent: [0.72, 0.78, 0.86],
      prompts: [
        'What feeling has been asking for your attention?',
        'What might this moment be teaching you about yourself?',
        'What do you know now that you did not know a little while ago?'
      ]
    },
    restore: {
      title: 'Return gently.',
      line: 'Rest is not something you have to earn.',
      accent: [0.79, 0.75, 0.65],
      prompts: [
        'What would feeling cared for look like today?',
        'Where could you make a little more room to breathe?',
        'What is one small thing that helps you feel grounded?'
      ]
    },
    thanks: {
      title: 'Make room for gratitude.',
      line: 'Let the small good things count, too.',
      accent: [0.82, 0.78, 0.62],
      prompts: [
        'What is one ordinary thing you are grateful for today?',
        'Who has made your life a little lighter recently?',
        'What quiet gift have you almost overlooked?'
      ]
    }
  };

  const vertexSource = `
    attribute vec2 a_position;
    void main(){ gl_Position = vec4(a_position, 0.0, 1.0); }
  `;
  const fragmentSource = `
    precision highp float;
    uniform vec2 u_resolution;
    uniform float u_time;
    uniform vec2 u_pointer;
    uniform float u_pointer_time;
    uniform vec3 u_accent;
    uniform vec3 u_ripples[8];
    uniform float u_reduced;

    float boxSDF(vec2 p, vec2 b, float r){
      vec2 q = abs(p) - b + r;
      return length(max(q, 0.0)) + min(max(q.x, q.y), 0.0) - r;
    }
    float rippleField(vec2 p){
      float field = 0.0;
      for(int i = 0; i < 8; i++){
        vec3 ripple = u_ripples[i];
        float age = max(0.0, u_time - ripple.z);
        float distanceFrom = length((p - ripple.xy) * vec2(u_resolution.x/u_resolution.y, 1.0));
        float envelope = exp(-age * 0.48) * exp(-distanceFrom * 2.6);
        field += sin(distanceFrom * 72.0 - age * 7.0) * envelope * step(age, 5.5);
      }
      return field;
    }
    void main(){
      vec2 uv = gl_FragCoord.xy / u_resolution;
      vec2 p = uv - 0.5;
      p.x *= u_resolution.x / u_resolution.y;
      float t = u_time * (1.0 - u_reduced);

      vec3 wallTop = vec3(0.035, 0.075, 0.065);
      vec3 wallLow = vec3(0.12, 0.20, 0.16);
      float wallMix = smoothstep(0.15, 0.92, uv.y);
      vec3 color = mix(wallLow, wallTop, wallMix);
      color += vec3(0.035, 0.052, 0.040) * (1.0 - smoothstep(0.0, 0.9, abs(p.x)));

      // A quiet architectural frame around a distant, warmly lit opening.
      float leftWall = boxSDF(p - vec2(-0.70, 0.02), vec2(0.085, 0.62), 0.025);
      float rightWall = boxSDF(p - vec2(0.70, 0.02), vec2(0.085, 0.62), 0.025);
      float lintel = boxSDF(p - vec2(0.0, 0.48), vec2(0.78, 0.075), 0.035);
      float architecture = min(min(leftWall, rightWall), lintel);
      float archLight = exp(-abs(p.x) * 3.2) * smoothstep(0.18, 0.65, uv.y) * 0.22;
      color += vec3(0.36, 0.40, 0.29) * (1.0 - smoothstep(-0.012, 0.012, architecture));
      color += vec3(0.40, 0.31, 0.18) * archLight;

      float opening = exp(-pow(p.x * 2.9, 2.0)) * smoothstep(0.18, 0.72, uv.y);
      color += vec3(0.12, 0.15, 0.10) * opening;
      float distantGlow = exp(-length(vec2(p.x * 1.2, (uv.y - 0.57) * 1.5)) * 4.5);
      color += vec3(0.25, 0.22, 0.14) * distantGlow * 0.34;

      // The lower half is a reflective water plane with perspective movement.
      float waterLine = 0.47 + 0.008 * sin(p.x * 5.0 + t * 0.22);
      float water = 1.0 - smoothstep(waterLine - 0.008, waterLine + 0.012, uv.y);
      float depth = clamp((waterLine - uv.y) / waterLine, 0.0, 1.0);
      float waveA = sin(uv.x * 42.0 + t * 0.65 + sin(uv.y * 18.0)) * 0.012;
      float waveB = sin(uv.x * 91.0 - t * 0.38 + uv.y * 31.0) * 0.006;
      float waveC = sin(uv.x * 18.0 + t * 0.22) * 0.012;
      float ripples = rippleField(uv);
      float shimmer = sin((uv.x + waveA + waveB + ripples * 0.0018) * 150.0 + uv.y * 24.0 + t * 0.2);
      float reflection = smoothstep(0.15, 0.9, shimmer * 0.5 + 0.5) * (0.025 + depth * 0.08);
      float centralReflection = exp(-pow((uv.x - 0.5) * 9.0, 2.0)) * (0.07 + 0.10 * depth);
      vec3 waterColor = vec3(0.035, 0.105, 0.088) + u_accent * (0.025 + depth * 0.035);
      waterColor += vec3(reflection + centralReflection * 0.22);
      waterColor += vec3(0.48, 0.54, 0.43) * max(0.0, ripples) * 0.075;
      waterColor += vec3(0.025, 0.035, 0.026) * waveC;
      color = mix(color, waterColor, water);

      float edgeFade = smoothstep(0.0, 0.22, uv.x) * (1.0 - smoothstep(0.78, 1.0, uv.x));
      float vignette = 1.0 - 0.38 * length(vec2(p.x * 0.72, p.y * 0.68));
      color *= vignette * (0.72 + edgeFade * 0.28);
      color += vec3(0.13, 0.16, 0.12) * exp(-pow((uv.y - 0.48) * 24.0, 2.0)) * 0.12;
      gl_FragColor = vec4(color, 1.0);
    }
  `;

  let gl = null;
  let fallbackContext = null;
  let program = null;
  let uniforms = {};
  let animationFrame = 0;
  let width = 0;
  let height = 0;
  let dpr = 1;
  let mode = 'release';
  let lastPrompt = -1;
  let audioOn = false;
  let reducedMotion = false;
  let rippleIndex = 0;
  const ripples = Array.from({ length: 8 }, () => [0.5, 0.5, -100]);
  const audio = $('rippleAmbient');

  let savedNotes = [];
  try {
    savedNotes = JSON.parse(localStorage.getItem('moodDeckRippleNotes') || '[]');
    if (!Array.isArray(savedNotes)) savedNotes = [];
  } catch { savedNotes = []; }

  const escapeHTML = value => String(value ?? '').replace(/[&<>"']/g, char => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
  }[char]));

  function motionPreference(){
    let stored = {};
    try { stored = JSON.parse(localStorage.getItem('moodDeckPreferencesV1') || '{}') || {}; } catch {}
    return stored.motion === true || document.documentElement.dataset.reduceMotion === 'true' ||
      !!window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
  }

  function compileShader(type, source){
    const shader = gl.createShader(type);
    gl.shaderSource(shader, source);
    gl.compileShader(shader);
    if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {
      const message = gl.getShaderInfoLog(shader);
      gl.deleteShader(shader);
      throw new Error(message || 'Shader compilation failed');
    }
    return shader;
  }

  function initWebGL(){
    gl = canvas.getContext('webgl', { alpha: false, antialias: true, powerPreference: 'low-power' }) ||
      canvas.getContext('experimental-webgl', { alpha: false, antialias: true });
    if (!gl) return false;
    try {
      const vertex = compileShader(gl.VERTEX_SHADER, vertexSource);
      const fragment = compileShader(gl.FRAGMENT_SHADER, fragmentSource);
      program = gl.createProgram();
      gl.attachShader(program, vertex);
      gl.attachShader(program, fragment);
      gl.linkProgram(program);
      gl.deleteShader(vertex);
      gl.deleteShader(fragment);
      if (!gl.getProgramParameter(program, gl.LINK_STATUS)) throw new Error(gl.getProgramInfoLog(program));
      gl.useProgram(program);
      const buffer = gl.createBuffer();
      gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
      gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1,-1, 1,-1, -1,1, 1,1]), gl.STATIC_DRAW);
      const position = gl.getAttribLocation(program, 'a_position');
      gl.enableVertexAttribArray(position);
      gl.vertexAttribPointer(position, 2, gl.FLOAT, false, 0, 0);
      ['u_resolution','u_time','u_pointer','u_pointer_time','u_accent','u_ripples','u_reduced'].forEach(name => {
        uniforms[name] = gl.getUniformLocation(program, name);
      });
      return true;
    } catch (error) {
      console.warn('Ripple Room WebGL unavailable; using the 2D fallback.', error);
      if (gl) gl.getExtension('WEBGL_lose_context')?.loseContext();
      gl = null;
      const replacement = document.createElement('canvas');
      replacement.id = canvas.id;
      replacement.className = canvas.className;
      replacement.setAttribute('aria-label', canvas.getAttribute('aria-label') || 'Interactive water surface.');
      canvas.replaceWith(replacement);
      canvas = replacement;
      return false;
    }
  }

  function resize(){
    const rect = canvas.getBoundingClientRect();
    dpr = Math.min(window.devicePixelRatio || 1, 1.65);
    width = Math.max(1, rect.width);
    height = Math.max(1, rect.height);
    canvas.width = Math.round(width * dpr);
    canvas.height = Math.round(height * dpr);
    if (gl) {
      gl.viewport(0, 0, canvas.width, canvas.height);
      gl.useProgram(program);
      gl.uniform2f(uniforms.u_resolution, canvas.width, canvas.height);
      render(performance.now() / 1000);
    } else {
      drawFallback();
    }
  }

  function render(time){
    if (!gl || !program) return;
    gl.useProgram(program);
    gl.uniform1f(uniforms.u_time, time);
    gl.uniform2f(uniforms.u_pointer, 0.5, 0.5);
    gl.uniform1f(uniforms.u_pointer_time, 0);
    gl.uniform3fv(uniforms.u_accent, new Float32Array(modes[mode].accent));
    gl.uniform1fv(uniforms.u_reduced, new Float32Array([reducedMotion ? 1 : 0]));
    gl.uniform3fv(uniforms.u_ripples, new Float32Array(ripples.flat()));
    gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
  }

  function drawFallback(){
    fallbackContext = fallbackContext || canvas.getContext('2d');
    const ctx = fallbackContext;
    if (!ctx) return;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    const gradient = ctx.createLinearGradient(0, 0, width, height);
    gradient.addColorStop(0, '#142c25');
    gradient.addColorStop(.48, '#38584a');
    gradient.addColorStop(1, '#10231e');
    ctx.fillStyle = gradient;
    ctx.fillRect(0, 0, width, height);
    const glow = ctx.createRadialGradient(width * .5, height * .45, 4, width * .5, height * .45, width * .55);
    glow.addColorStop(0, '#d0c39a55');
    glow.addColorStop(1, '#d0c39a00');
    ctx.fillStyle = glow;
    ctx.fillRect(0, 0, width, height);
    ctx.fillStyle = '#263e33';
    ctx.fillRect(0, 0, width * .12, height * .76);
    ctx.fillRect(width * .88, 0, width * .12, height * .76);
    ctx.fillRect(0, 0, width, height * .11);
    const water = ctx.createLinearGradient(0, height * .47, 0, height);
    water.addColorStop(0, '#315b4d');
    water.addColorStop(1, '#102a24');
    ctx.fillStyle = water;
    ctx.fillRect(0, height * .47, width, height * .53);
    ctx.strokeStyle = '#d8e6d255';
    ripples.forEach(([x, y, born]) => {
      const age = reducedMotion ? .55 : Math.max(0, performance.now() / 1000 - born);
      if (age > 5) return;
      const radius = Math.max(8, age * Math.min(width, height) * .11);
      ctx.beginPath();
      ctx.ellipse(x * width, (1 - y) * height, radius, radius * .35, 0, 0, Math.PI * 2);
      ctx.stroke();
    });
  }

  function addRipple(clientX, clientY){
    const rect = canvas.getBoundingClientRect();
    const x = Math.min(1, Math.max(0, (clientX - rect.left) / rect.width));
    const y = Math.min(1, Math.max(0, 1 - (clientY - rect.top) / rect.height));
    ripples[rippleIndex] = [x, y, performance.now() / 1000];
    rippleIndex = (rippleIndex + 1) % ripples.length;
    if (reducedMotion) {
      if (gl) render(performance.now() / 1000);
      else drawFallback();
    }
  }

  function animate(now){
    if (gl) render(now / 1000);
    else drawFallback();
    animationFrame = window.requestAnimationFrame(animate);
  }

  function applyMotionSetting(){
    reducedMotion = motionPreference();
    if (animationFrame) window.cancelAnimationFrame(animationFrame);
    animationFrame = 0;
    if (reducedMotion) {
      if (gl) render(performance.now() / 1000);
      else drawFallback();
    } else {
      animationFrame = window.requestAnimationFrame(animate);
    }
  }

  function setMode(next){
    if (!modes[next]) return;
    mode = next;
    document.querySelectorAll('.mode-btn').forEach(button => {
      const selected = button.dataset.mode === mode;
      button.classList.toggle('selected', selected);
      button.setAttribute('aria-pressed', String(selected));
    });
    $('modeTitle').textContent = modes[mode].title;
    $('modePrompt').textContent = modes[mode].line;
    nextPrompt();
    if (reducedMotion) {
      if (gl) render(performance.now() / 1000);
      else drawFallback();
    }
  }

  function nextPrompt(){
    const prompts = modes[mode].prompts;
    let next = Math.floor(Math.random() * prompts.length);
    if (prompts.length > 1 && next === lastPrompt) next = (next + 1) % prompts.length;
    lastPrompt = next;
    $('reflectionPrompt').textContent = prompts[next];
  }

  function renderSavedNotes(){
    const box = $('savedRippleNotes');
    if (!box) return;
    box.innerHTML = savedNotes.length ? savedNotes.map((note, index) => `
      <article class="saved-ripple-note">
        <div><small>${escapeHTML(modes[note.mode]?.title || 'Reflection')} · ${escapeHTML(new Date(note.createdAt).toLocaleDateString())}</small><p>${escapeHTML(note.text)}</p></div>
        <div class="saved-ripple-actions"><button type="button" data-load-note="${index}">Revisit</button><button type="button" data-delete-note="${index}">Delete</button></div>
      </article>`).join('') : '<p class="tiny">Your reflections will appear here after you save one.</p>';
  }

  function saveReflection(){
    const text = $('rippleNote').value.trim();
    if (!text) {
      $('saveStatus').textContent = 'Write a thought first, if you wish.';
      $('rippleNote').focus();
      return;
    }
    savedNotes.unshift({ mode, text, createdAt: new Date().toISOString() });
    try {
      localStorage.setItem('moodDeckRippleNotes', JSON.stringify(savedNotes));
      $('rippleNote').value = '';
      $('saveStatus').textContent = 'Your reflection has been saved on this device.';
      renderSavedNotes();
    } catch {
      savedNotes.shift();
      $('saveStatus').textContent = 'This browser could not save the reflection. Check available storage.';
    }
  }

  function toggleAudio(){
    if (!audio) return;
    if (!audioOn) {
      audio.volume = 0.24;
      const playRequest = audio.play();
      if (playRequest?.then) {
        playRequest.then(() => {
          audioOn = true;
          $('rippleSound').textContent = '♫ Sound on';
          $('rippleSound').setAttribute('aria-pressed', 'true');
        }).catch(() => {
          $('saveStatus').textContent = 'Sound could not start. Try again or check your device volume.';
        });
      }
    } else {
      audio.pause();
      audio.currentTime = 0;
      audioOn = false;
      $('rippleSound').textContent = '♫ Sound off';
      $('rippleSound').setAttribute('aria-pressed', 'false');
    }
  }

  canvas.addEventListener('pointerdown', event => {
    if (event.pointerType === 'mouse' && event.button !== 0) return;
    try { canvas.setPointerCapture(event.pointerId); } catch {}
    addRipple(event.clientX, event.clientY);
  });
  canvas.addEventListener('pointermove', event => {
    if (event.pointerType === 'mouse' && event.buttons === 0) return;
    if (event.pointerType !== 'mouse' && event.pressure === 0) return;
    addRipple(event.clientX, event.clientY);
  });
  document.querySelectorAll('.mode-btn').forEach(button => button.addEventListener('click', () => setMode(button.dataset.mode)));
  $('newPrompt').addEventListener('click', nextPrompt);
  $('rippleSound').addEventListener('click', toggleAudio);
  $('saveThought').addEventListener('click', saveReflection);
  $('savedRippleNotes').addEventListener('click', event => {
    const load = event.target.closest('[data-load-note]');
    const remove = event.target.closest('[data-delete-note]');
    if (load) {
      const note = savedNotes[Number(load.dataset.loadNote)];
      if (note) {
        $('rippleNote').value = note.text;
        setMode(modes[note.mode] ? note.mode : 'reflect');
        $('rippleNote').focus();
      }
    }
    if (remove) {
      const index = Number(remove.dataset.deleteNote);
      if (!Number.isInteger(index) || !savedNotes[index]) return;
      if (!window.confirm('Delete this private reflection?')) return;
      savedNotes.splice(index, 1);
      try {
        localStorage.setItem('moodDeckRippleNotes', JSON.stringify(savedNotes));
        renderSavedNotes();
      } catch {
        $('saveStatus').textContent = 'This browser could not update saved reflections.';
      }
    }
  });

  const motionQuery = window.matchMedia?.('(prefers-reduced-motion: reduce)');
  motionQuery?.addEventListener?.('change', applyMotionSetting);
  window.addEventListener('mooddeck:preferences-updated', applyMotionSetting);
  window.addEventListener('storage', event => { if (event.key === 'moodDeckPreferencesV1') applyMotionSetting(); });
  window.addEventListener('resize', resize);
  window.addEventListener('pagehide', () => {
    if (animationFrame) window.cancelAnimationFrame(animationFrame);
    if (audio) audio.pause();
  });

  renderSavedNotes();
  reducedMotion = motionPreference();
  const hasWebGL = initWebGL();
  setMode('release');
  $('rippleLoader').classList.add('hidden');
  $('rippleStage').classList.remove('hidden');
  resize();
  if (!hasWebGL) canvas.setAttribute('aria-label', 'Interactive water scene. Tap or drag to create ripples. A simplified visual is being used because WebGL is unavailable.');
  if (!reducedMotion) animationFrame = window.requestAnimationFrame(animate);
  addRipple(canvas.getBoundingClientRect().left + canvas.clientWidth * .52, canvas.getBoundingClientRect().top + canvas.clientHeight * .72);
})();
