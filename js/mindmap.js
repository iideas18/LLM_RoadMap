// ── MINDMAP ──
(function(){
  const canvas = document.getElementById('mindmapCanvas');
  if (!canvas) return; // skip on pages without mindmap
  const wrap = document.getElementById('mindmapWrap');
  const ctx = canvas.getContext('2d');
  const dpr = window.devicePixelRatio || 1;

  function isLight() { return document.documentElement.getAttribute('data-theme') === 'light'; }

  // ── Node data ──
  const COLORS = { core:'#6c63ff', p12:'#ff6584', p34:'#43e97b', p5:'#f8d800', p6:'#a78bfa' };
  const nodes = [
    { id:'root', label:'LLM\nExpert', x:0, y:0, r:38, color:COLORS.core, font:16, children:['p1','p2','p3','p4','p5','p6'],
      link:'#overview', checklist:[] },

    // Phase 1
    { id:'p1', label:'Phase 1\nFoundations', x:-420, y:-220, r:30, color:COLORS.p12, font:12,
      children:['p1a','p1b','p1c','p1d'], link:'#roadmap', checklist:['c1','c2','c3','c4'] },
    { id:'p1a', label:'Linear Algebra\n& Calculus', x:-620, y:-340, r:22, color:COLORS.p12, font:10, children:[],
      link:'https://www.youtube.com/playlist?list=PLZHQObOWTQDPD3MizzM2xVFitgF8hE_ab', checklist:['c1'] },
    { id:'p1b', label:'Probability\n& Statistics', x:-560, y:-160, r:22, color:COLORS.p12, font:10, children:[],
      link:'https://cs229.stanford.edu/', checklist:['c1'] },
    { id:'p1c', label:'Python &\nNumPy', x:-340, y:-380, r:22, color:COLORS.p12, font:10, children:[],
      link:'https://pytorch.org/tutorials/', checklist:['c2','c4'] },
    { id:'p1d', label:'ML\nFundamentals', x:-280, y:-130, r:22, color:COLORS.p12, font:10, children:[],
      link:'https://course.fast.ai/', checklist:['c3'] },

    // Phase 2
    { id:'p2', label:'Phase 2\nNLP Core', x:-380, y:140, r:30, color:COLORS.p12, font:12,
      children:['p2a','p2b','p2c','p2d'], link:'#roadmap', checklist:['c5','c6','c7','c8','c9','c10'] },
    { id:'p2a', label:'Tokenization\nBPE / WP', x:-600, y:60, r:22, color:COLORS.p12, font:10, children:[],
      link:'https://huggingface.co/learn/nlp-course', checklist:['c5'] },
    { id:'p2b', label:'Word\nEmbeddings', x:-580, y:220, r:22, color:COLORS.p12, font:10, children:[],
      link:'https://web.stanford.edu/class/cs224n/', checklist:['c5'] },
    { id:'p2c', label:'Sequence\nModels', x:-340, y:310, r:22, color:COLORS.p12, font:10, children:[],
      link:'https://web.stanford.edu/class/cs224n/', checklist:['c6'] },
    { id:'p2d', label:'Transformers\nDeep Dive', x:-180, y:240, r:22, color:COLORS.p12, font:10, children:[],
      link:'https://jalammar.github.io/illustrated-transformer/', checklist:['c7','c8'] },

    // Phase 3
    { id:'p3', label:'Phase 3\nLLM Arch', x:0, y:-300, r:30, color:COLORS.p34, font:12,
      children:['p3a','p3b','p3c','p3d'], link:'#roadmap', checklist:['c11','c12','c13','c14'] },
    { id:'p3a', label:'Scaling\nLaws', x:-160, y:-440, r:22, color:COLORS.p34, font:10, children:[],
      link:'https://arxiv.org/abs/2203.15556', checklist:['c12'] },
    { id:'p3b', label:'GPT / LLaMA\nMistral', x:60, y:-460, r:22, color:COLORS.p34, font:10, children:[],
      link:'https://github.com/karpathy/nanoGPT', checklist:['c11'] },
    { id:'p3c', label:'Distributed\nTraining', x:180, y:-380, r:22, color:COLORS.p34, font:10, children:[],
      link:'https://github.com/microsoft/DeepSpeed', checklist:['c13'] },
    { id:'p3d', label:'FlashAttention\nRoPE / MQA', x:-80, y:-200, r:22, color:COLORS.p34, font:10, children:[],
      link:'https://arxiv.org/abs/2205.14135', checklist:['c14'] },

    // Phase 4
    { id:'p4', label:'Phase 4\nFine-Tuning', x:380, y:-200, r:30, color:COLORS.p34, font:12,
      children:['p4a','p4b','p4c','p4d'], link:'#roadmap', checklist:['c15','c16','c17'] },
    { id:'p4a', label:'SFT &\nInstruct', x:520, y:-360, r:22, color:COLORS.p34, font:10, children:[],
      link:'https://huggingface.co/blog/rlhf', checklist:['c15'] },
    { id:'p4b', label:'RLHF &\nDPO', x:600, y:-200, r:22, color:COLORS.p34, font:10, children:[],
      link:'https://arxiv.org/abs/2305.18290', checklist:['c16','c17'] },
    { id:'p4c', label:'LoRA\nQLoRA', x:560, y:-60, r:22, color:COLORS.p34, font:10, children:[],
      link:'https://github.com/huggingface/peft', checklist:['c15'] },
    { id:'p4d', label:'Evaluation\nBenchmarks', x:320, y:-380, r:22, color:COLORS.p34, font:10, children:[],
      link:'https://github.com/EleutherAI/lm-evaluation-harness', checklist:[] },

    // Phase 5
    { id:'p5', label:'Phase 5\nApplications', x:400, y:120, r:30, color:COLORS.p5, font:12,
      children:['p5a','p5b','p5c','p5d'], link:'#roadmap', checklist:['c18','c19','c20','c21'] },
    { id:'p5a', label:'Prompt\nEngineering', x:600, y:30, r:22, color:COLORS.p5, font:10, children:[],
      link:'https://www.promptingguide.ai/', checklist:['c18'] },
    { id:'p5b', label:'RAG\nSystems', x:620, y:180, r:22, color:COLORS.p5, font:10, children:[],
      link:'https://python.langchain.com/docs/tutorials/rag/', checklist:['c19'] },
    { id:'p5c', label:'AI Agents\nTool Use', x:540, y:300, r:22, color:COLORS.p5, font:10, children:[],
      link:'https://github.com/langchain-ai/langgraph', checklist:['c20'] },
    { id:'p5d', label:'Inference\nvLLM / TRT', x:300, y:280, r:22, color:COLORS.p5, font:10, children:[],
      link:'https://github.com/vllm-project/vllm', checklist:['c21'] },

    // Phase 6
    { id:'p6', label:'Phase 6\nResearch', x:60, y:280, r:30, color:COLORS.p6, font:12,
      children:['p6a','p6b','p6c','p6d'], link:'#roadmap', checklist:['c22','c23','c24','c25'] },
    { id:'p6a', label:'Multimodal\nVision+Lang', x:-120, y:380, r:22, color:COLORS.p6, font:10, children:[],
      link:'https://github.com/haotian-liu/LLaVA', checklist:['c22'] },
    { id:'p6b', label:'Reasoning\n& Planning', x:60, y:440, r:22, color:COLORS.p6, font:10, children:[],
      link:'https://arxiv.org/list/cs.CL/recent', checklist:['c23'] },
    { id:'p6c', label:'Safety &\nAlignment', x:240, y:420, r:22, color:COLORS.p6, font:10, children:[],
      link:'https://transformer-circuits.pub/', checklist:['c24'] },
    { id:'p6d', label:'Long Context\n& Efficiency', x:-40, y:170, r:22, color:COLORS.p6, font:10, children:[],
      link:'https://arxiv.org/abs/2205.14135', checklist:['c25'] },
  ];

  const nodeMap = {};
  nodes.forEach(n => nodeMap[n.id] = n);

  const edges = [];
  nodes.forEach(n => n.children.forEach(cid => edges.push([n.id, cid])));

  // ── Progress from localStorage ──
  const STORAGE_KEY = 'llm-roadmap-progress';
  function getProgress() {
    try { return JSON.parse(localStorage.getItem(STORAGE_KEY)) || {}; } catch { return {}; }
  }
  function nodeProgress(n) {
    if (!n.checklist || n.checklist.length === 0) return -1; // no tracking
    const prog = getProgress();
    const done = n.checklist.filter(id => prog[id]).length;
    return done / n.checklist.length; // 0..1
  }

  // ── Camera ──
  let cam = { x:0, y:0, zoom:1 };
  let dragging = false, dragStart = { x:0, y:0 }, camStart = { x:0, y:0 };
  let hovered = null;
  let didDrag = false; // distinguish click from drag

  function resize() {
    const w = wrap.clientWidth;
    const h = Math.max(520, Math.min(700, window.innerHeight * 0.65));
    canvas.width = w * dpr;
    canvas.height = h * dpr;
    canvas.style.height = h + 'px';
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    draw();
  }

  function worldToScreen(wx, wy) {
    const cw = canvas.width / dpr, ch = canvas.height / dpr;
    return { x: cw/2 + (wx - cam.x) * cam.zoom, y: ch/2 + (wy - cam.y) * cam.zoom };
  }
  function screenToWorld(sx, sy) {
    const cw = canvas.width / dpr, ch = canvas.height / dpr;
    return { x: (sx - cw/2) / cam.zoom + cam.x, y: (sy - ch/2) / cam.zoom + cam.y };
  }

  function draw() {
    const cw = canvas.width / dpr, ch = canvas.height / dpr;
    ctx.clearRect(0, 0, cw, ch);

    // edges
    edges.forEach(([aid,bid]) => {
      const a = nodeMap[aid], b = nodeMap[bid];
      const sa = worldToScreen(a.x, a.y), sb = worldToScreen(b.x, b.y);
      const bProg = nodeProgress(b);
      ctx.save();
      ctx.strokeStyle = b.color + (bProg >= 1 ? '88' : '33');
      ctx.lineWidth = (bProg >= 1 ? 3 : 2) * cam.zoom;
      ctx.beginPath();
      const mx = (sa.x + sb.x) / 2, my = (sa.y + sb.y) / 2;
      const dx = sb.x - sa.x, dy = sb.y - sa.y;
      const cx = mx - dy * 0.12, cy = my + dx * 0.12;
      ctx.moveTo(sa.x, sa.y);
      ctx.quadraticCurveTo(cx, cy, sb.x, sb.y);
      ctx.stroke();
      ctx.restore();
    });

    // nodes
    nodes.forEach(n => {
      const s = worldToScreen(n.x, n.y);
      const r = n.r * cam.zoom;
      const isHov = hovered === n.id;
      const prog = nodeProgress(n);
      const completed = prog >= 1;
      const started = prog > 0 && prog < 1;
      const notStarted = prog === 0;

      // completed glow
      if (completed) {
        ctx.save();
        ctx.shadowColor = n.color;
        ctx.shadowBlur = 20 * cam.zoom;
        ctx.beginPath();
        ctx.arc(s.x, s.y, r + 3*cam.zoom, 0, Math.PI*2);
        ctx.fillStyle = n.color + '33';
        ctx.fill();
        ctx.restore();
      }

      // hover glow
      if (isHov) {
        ctx.save();
        ctx.shadowColor = n.color;
        ctx.shadowBlur = 25 * cam.zoom;
        ctx.beginPath();
        ctx.arc(s.x, s.y, r + 4*cam.zoom, 0, Math.PI*2);
        ctx.fillStyle = n.color + '22';
        ctx.fill();
        ctx.restore();
      }

      // node circle
      ctx.save();
      ctx.beginPath();
      ctx.arc(s.x, s.y, r, 0, Math.PI*2);
      const opacity = notStarted ? '55' : (completed ? 'dd' : 'aa');
      const opacityHi = notStarted ? '44' : (completed ? 'bb' : '77');
      const grad = ctx.createRadialGradient(s.x - r*0.3, s.y - r*0.3, r*0.1, s.x, s.y, r);
      grad.addColorStop(0, n.color + (isHov ? 'ee' : opacity));
      grad.addColorStop(1, n.color + (isHov ? 'aa' : opacityHi));
      ctx.fillStyle = grad;
      ctx.fill();
      ctx.strokeStyle = n.color + (notStarted ? '88' : 'ff');
      ctx.lineWidth = isHov ? 2.5 : (completed ? 2.5 : 1.5);
      ctx.stroke();
      ctx.restore();

      // progress arc for partially completed
      if (started && prog > 0) {
        ctx.save();
        ctx.beginPath();
        ctx.arc(s.x, s.y, r + 2*cam.zoom, -Math.PI/2, -Math.PI/2 + Math.PI*2*prog);
        ctx.strokeStyle = n.color;
        ctx.lineWidth = 3 * cam.zoom;
        ctx.lineCap = 'round';
        ctx.stroke();
        ctx.restore();
      }

      // checkmark for completed
      if (completed && n.id !== 'root') {
        ctx.save();
        ctx.font = `${Math.max(10, 14*cam.zoom)}px sans-serif`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillStyle = '#fff';
        ctx.fillText('✓', s.x + r*0.65, s.y - r*0.65);
        ctx.restore();
      }

      // label
      const lines = n.label.split('\n');
      const fsize = Math.max(8, n.font * cam.zoom);
      ctx.save();
      ctx.fillStyle = isLight() ? '#1a1a2e' : '#fff';
      if (notStarted) ctx.globalAlpha = 0.6;
      ctx.font = `600 ${fsize}px 'Segoe UI', system-ui, sans-serif`;
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      const lh = fsize * 1.2;
      const startY = s.y - (lines.length - 1) * lh / 2;
      lines.forEach((line, i) => { ctx.fillText(line, s.x, startY + i * lh); });
      ctx.restore();
    });

    // tooltip
    if (hovered) {
      const n = nodeMap[hovered];
      const s = worldToScreen(n.x, n.y);
      const r = n.r * cam.zoom;
      const prog = nodeProgress(n);
      const progText = prog < 0 ? '' : ` (${Math.round(prog*100)}%)`;

      let hint;
      if (n.children.length > 0) {
        hint = n.children.map(c => nodeMap[c].label.replace('\n',' ')).join('  •  ');
      } else {
        hint = '🔗 Click to open resource';
      }
      hint += progText;

      ctx.save();
      ctx.font = `500 ${Math.max(10,11*cam.zoom)}px 'Segoe UI', system-ui, sans-serif`;
      const tw = ctx.measureText(hint).width;
      const px = 12;
      const bx = s.x - tw/2 - px, by = s.y + r + 12*cam.zoom;
      ctx.fillStyle = isLight() ? 'rgba(255,255,255,.95)' : 'rgba(26,26,46,.95)';
      ctx.strokeStyle = n.color + '88';
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.roundRect(bx, by, tw + px*2, 28*cam.zoom, 8);
      ctx.fill(); ctx.stroke();
      ctx.fillStyle = isLight() ? '#333' : '#ccc';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText(hint, s.x, by + 14*cam.zoom);
      ctx.restore();
    }
  }

  // ── Interaction ──
  function getMousePos(e) {
    const rect = canvas.getBoundingClientRect();
    return { x: e.clientX - rect.left, y: e.clientY - rect.top };
  }
  function hitTest(mx, my) {
    const w = screenToWorld(mx, my);
    for (let i = nodes.length - 1; i >= 0; i--) {
      const n = nodes[i];
      const dx = w.x - n.x, dy = w.y - n.y;
      if (dx*dx + dy*dy <= n.r*n.r) return n.id;
    }
    return null;
  }

  function handleNodeClick(nodeId) {
    const n = nodeMap[nodeId];
    if (!n || !n.link) return;
    if (n.link.startsWith('#')) {
      // scroll to section on same page
      const el = document.querySelector(n.link);
      if (el) el.scrollIntoView({ behavior:'smooth' });
    } else {
      // open external link
      window.open(n.link, '_blank', 'noopener');
    }
  }

  canvas.addEventListener('mousedown', e => {
    dragging = true;
    didDrag = false;
    dragStart = getMousePos(e);
    camStart = { x:cam.x, y:cam.y };
  });
  canvas.addEventListener('mousemove', e => {
    const p = getMousePos(e);
    if (dragging) {
      const dx = p.x - dragStart.x, dy = p.y - dragStart.y;
      if (Math.abs(dx) > 3 || Math.abs(dy) > 3) didDrag = true;
      cam.x = camStart.x - dx / cam.zoom;
      cam.y = camStart.y - dy / cam.zoom;
      draw();
    } else {
      const h = hitTest(p.x, p.y);
      if (h !== hovered) { hovered = h; canvas.style.cursor = h ? 'pointer' : 'grab'; draw(); }
    }
  });
  canvas.addEventListener('mouseup', e => {
    if (!didDrag) {
      const p = getMousePos(e);
      const hit = hitTest(p.x, p.y);
      if (hit) handleNodeClick(hit);
    }
    dragging = false;
  });
  canvas.addEventListener('mouseleave', () => { dragging = false; if(hovered){hovered=null;draw();} });
  canvas.addEventListener('wheel', e => {
    e.preventDefault();
    const factor = e.deltaY < 0 ? 1.12 : 0.89;
    cam.zoom = Math.max(0.3, Math.min(3, cam.zoom * factor));
    draw();
  }, { passive:false });

  // touch support
  let lastTouchDist = 0;
  let touchStartTime = 0;
  canvas.addEventListener('touchstart', e => {
    if (e.touches.length === 1) {
      dragging = true;
      didDrag = false;
      touchStartTime = Date.now();
      const t = e.touches[0];
      const rect = canvas.getBoundingClientRect();
      dragStart = { x: t.clientX - rect.left, y: t.clientY - rect.top };
      camStart = { x:cam.x, y:cam.y };
    } else if (e.touches.length === 2) {
      const dx = e.touches[0].clientX - e.touches[1].clientX;
      const dy = e.touches[0].clientY - e.touches[1].clientY;
      lastTouchDist = Math.sqrt(dx*dx + dy*dy);
    }
  }, {passive:true});
  canvas.addEventListener('touchmove', e => {
    e.preventDefault();
    if (e.touches.length === 1 && dragging) {
      const t = e.touches[0];
      const rect = canvas.getBoundingClientRect();
      const p = { x: t.clientX - rect.left, y: t.clientY - rect.top };
      const dx = p.x - dragStart.x, dy = p.y - dragStart.y;
      if (Math.abs(dx) > 5 || Math.abs(dy) > 5) didDrag = true;
      cam.x = camStart.x - dx / cam.zoom;
      cam.y = camStart.y - dy / cam.zoom;
      draw();
    } else if (e.touches.length === 2) {
      const dx = e.touches[0].clientX - e.touches[1].clientX;
      const dy = e.touches[0].clientY - e.touches[1].clientY;
      const dist = Math.sqrt(dx*dx + dy*dy);
      if (lastTouchDist) {
        cam.zoom = Math.max(0.3, Math.min(3, cam.zoom * (dist / lastTouchDist)));
        draw();
      }
      lastTouchDist = dist;
    }
  }, {passive:false});
  canvas.addEventListener('touchend', e => {
    if (!didDrag && Date.now() - touchStartTime < 300) {
      const hit = hitTest(dragStart.x, dragStart.y);
      if (hit) handleNodeClick(hit);
    }
    dragging = false;
    lastTouchDist = 0;
  });

  // buttons
  document.getElementById('mmZoomIn').addEventListener('click', () => { cam.zoom = Math.min(3, cam.zoom * 1.25); draw(); });
  document.getElementById('mmZoomOut').addEventListener('click', () => { cam.zoom = Math.max(0.3, cam.zoom * 0.8); draw(); });
  document.getElementById('mmReset').addEventListener('click', () => { cam = {x:0,y:0,zoom:1}; draw(); });

  window.addEventListener('resize', resize);
  window.addEventListener('themechange', draw);
  // redraw when progress changes
  window.addEventListener('storage', e => { if (e.key === STORAGE_KEY) draw(); });
  resize();

  // also listen for checkbox changes on the same page
  document.querySelectorAll('#checklist input[type=checkbox]').forEach(box => {
    box.addEventListener('change', () => requestAnimationFrame(draw));
  });
})();
