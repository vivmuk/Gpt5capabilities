const API_ENDPOINT = 'https://api.venice.ai/api/v1/chat/completions';
// Hardcoded per user request. Do NOT use this in public deployments.
const API_KEY = 'ntmhtbP2fr_pOQsmuLPuN_nm6lm2INWKiNcvrdEfEC';

const $ = (sel) => document.querySelector(sel);
const $$ = (sel) => Array.from(document.querySelectorAll(sel));

const ui = {
  status: $('#status'),
  goal: $('#goal'),
  context: $('#context'),
  constraints: $('#constraints'),
  model: $('#model'),
  verbosity: $('#verbosity'),
  reasoning: $('#reasoning'),
  templatePreset: $('#templatePreset'),
  persistence: $('#persistence'),
  fixedBudget: $('#fixedBudget'),
  versions: $('#versions'),
  apiKey: $('#apiKey'),
  generate: $('#generate'),
  cancel: $('#cancel'),
  clear: $('#clear'),
  exportAll: $('#exportAll'),
  results: $('#results'),
  resultsGrid: $('#resultsGrid'),
  helpBtn: $('#helpBtn'),
  helpModal: $('#helpModal'),
  closeHelp: $('#closeHelp'),
};

function saveSettings() {
  const settings = {
    goal: ui.goal.value,
    context: ui.context.value,
    constraints: ui.constraints.value,
    model: ui.model.value,
    verbosity: ui.verbosity.value,
    reasoning: ui.reasoning.value,
    templatePreset: ui.templatePreset.value,
    persistence: ui.persistence.checked,
    fixedBudget: ui.fixedBudget.checked,
    versions: ui.versions.value,
  };
  localStorage.setItem('vsp_settings', JSON.stringify(settings));
  const key = (ui.apiKey.value || '').trim();
  if (key) localStorage.setItem('vsp_api_key', key);
}

function loadSettings() {
  const raw = localStorage.getItem('fsp_settings') || localStorage.getItem('vsp_settings');
  if (!raw) return;
  try {
    const s = JSON.parse(raw);
    if (s.goal) ui.goal.value = s.goal;
    if (s.context) ui.context.value = s.context;
    if (s.constraints) ui.constraints.value = s.constraints;
    if (s.model) ui.model.value = s.model;
    if (s.verbosity) ui.verbosity.value = s.verbosity;
    if (s.reasoning) ui.reasoning.value = s.reasoning;
    if (s.templatePreset) ui.templatePreset.value = s.templatePreset;
    if (typeof s.persistence === 'boolean') ui.persistence.checked = s.persistence;
    if (typeof s.fixedBudget === 'boolean') ui.fixedBudget.checked = s.fixedBudget;
    if (s.versions) ui.versions.value = s.versions;
  } catch {}
  const savedKey = localStorage.getItem('vsp_api_key');
  if (savedKey) ui.apiKey.value = savedKey;
}

function setStatus(text) {
  ui.status.textContent = text;
}

function cardTemplate(id, title, subtitle = '') {
  const wrapper = document.createElement('div');
  wrapper.className = 'card p-4';
  wrapper.innerHTML = `
    <div class="flex items-start justify-between mb-2">
      <div>
        <h3 class="font-semibold">${title}</h3>
        ${subtitle ? `<p class="text-xs text-zinc-500 mt-0.5">${subtitle}</p>` : ''}
      </div>
      <div class="flex items-center gap-2">
        <button data-copy="${id}" class="btn btn-ghost px-3 py-1.5 text-sm">Copy</button>
        <button data-download="${id}" class="btn btn-ghost px-3 py-1.5 text-sm">.md</button>
      </div>
    </div>
    <pre id="${id}" class="overflow-auto max-h-[60vh] rounded-lg border border-zinc-200 dark:border-zinc-800 p-3 bg-white dark:bg-zinc-950 text-sm whitespace-pre-wrap"><code><span class="animate-pulse text-zinc-400">Generating…</span>\n\n• Rephrasing goal\n• Building rubric/instructions\n• Assembling template…</code></pre>
  `;
  return wrapper;
}

function attachCardActions(container) {
  container.addEventListener('click', (e) => {
    const copyId = e.target.getAttribute('data-copy');
    const dlId = e.target.getAttribute('data-download');
    if (copyId) {
      const text = document.getElementById(copyId)?.innerText || '';
      navigator.clipboard.writeText(text).then(() => flash(`Copied ${copyId}`));
    }
    if (dlId) {
      const text = document.getElementById(dlId)?.innerText || '';
      const blob = new Blob([text], { type: 'text/markdown;charset=utf-8' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `${dlId}.md`;
      document.body.appendChild(a);
      a.click();
      URL.revokeObjectURL(url);
      a.remove();
    }
  });
}

function flash(msg) {
  setStatus(msg);
  setTimeout(() => setStatus('Idle'), 1500);
}

async function veniceChat({ model, content, temperature = 0.6, top_p = 0.95, max_tokens = 1200 }) {
  const overrideKey = (ui.apiKey.value || localStorage.getItem('vsp_api_key') || '').trim();
  const effectiveKey = overrideKey || API_KEY;
  const body = {
    model,
    messages: [ { role: 'user', content } ],
    temperature,
    top_p,
    max_tokens,
    stream: false,
    n: 1,
  };

  const res = await fetch(API_ENDPOINT, {
    method: 'POST',
    headers: {
      'Authorization': `Bearer ${effectiveKey}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(body),
  });

  if (!res.ok) {
    const text = await res.text();
    if (res.status === 401) {
      throw new Error('Venice API 401 Unauthorized. Provide a valid API key in the "Venice API key" field and try again.');
    }
    throw new Error(`Venice API error ${res.status}: ${text}`);
  }

  const data = await res.json();
  // Venice returns OpenAI-like structure
  const out = data?.choices?.[0]?.message?.content || data?.choices?.[0]?.text || '';
  return typeof out === 'string' ? out : JSON.stringify(out);
}

function buildSystemHeader({ verbosity, reasoning, persistence, fixedBudget }) {
  const v = `verbosity: ${verbosity}`;
  const r = `reasoning_effort: ${reasoning}`;
  const p = persistence ? `\n<persistence>\n- You are an agent - keep going until the user's query is completely resolved.\n- Do not hand back on uncertainty; deduce and proceed, then summarize.\n</persistence>` : '';
  const b = fixedBudget ? `\n<context_gathering>\n- Search depth: very low\n- Strongly bias to final answer quickly. Absolute max 2 tool calls. Proceed even under uncertainty.\n</context_gathering>` : '';
  return `You are GPT-5, optimized for agentic coding and instruction-following. Use ${v}, ${r}.` + p + b;
}

function templatePrompts(goal, ctx, cons, opts) {
  const sys = buildSystemHeader(opts);
  const core = `Goal: ${goal}\n${ctx ? `Context: ${ctx}\n` : ''}${cons ? `Constraints: ${cons}\n` : ''}`;
  const guard = `You are a Prompt Template Generator. Do not answer or solve the goal.\nReturn ONLY a reusable prompt TEMPLATE for GPT-5 to use later.\nOutput must be exactly one fenced Markdown code block using language 'text'.\nBegin with:\n\n\u0060\u0060\u0060text\n\nEnd with:\n\n\u0060\u0060\u0060\n\nInside the block, include placeholders like [GOAL], [CONTEXT], [CONSTRAINTS], and tailor content to the requested style. No commentary outside the code block.`;

  return [
    {
      id: 'agentic-less',
      title: 'Agentic Eagerness – Less (low exploration)',
      ask: `${sys}\n\n${guard}\n\nCraft a TEMPLATE that reduces agentic eagerness: low/medium reasoning, fixed tool budgets with escape hatch. Include <context_gathering> block with start-broad, parallelize, early-stop criteria, escalate-once. Ensure clause: may proceed even if not fully certain.\n\n${core}`,
    },
    {
      id: 'agentic-more',
      title: 'Agentic Eagerness – More (persistent)',
      ask: `${sys}\n\n${guard}\n\nCraft a TEMPLATE that increases autonomy and persistence. Include the <persistence> block (keep going until fully solved), explicit stop conditions, and safer vs unsafe actions guidance.\n\n${core}`,
    },
    {
      id: 'tool-preambles',
      title: 'Tool Preambles (plan + narrate)',
      ask: `${sys}\n\n${guard}\n\nCreate a TEMPLATE that enforces high-quality tool preambles: rephrase user goal, outline plan, narrate edits, and finalize with distinct summary.\n\n${core}`,
    },
    {
      id: 'minimal-reasoning',
      title: 'Minimal Reasoning (latency-optimized)',
      ask: `${sys}\n\n${guard}\n\nDesign a minimal-reasoning TEMPLATE for fastest latency. Require brief bullet summary of thought at start of the final answer, thorough preambles, disambiguated tool instructions, and a planning-first reminder.\n\n${core}`,
    },
    {
      id: 'markdown-formatting',
      title: 'Markdown Formatting Rules',
      ask: `${sys}\n\n${guard}\n\nWrite a compact TEMPLATE snippet to enforce Markdown usage only where semantically correct, including code fences and backticks for identifiers, with periodic reinforcement every 3-5 messages.\n\n${core}`,
    },
    {
      id: 'coding-excellence',
      title: 'Coding Excellence (zero-to-one + code editing rules)',
      ask: `${sys}\n\n${guard}\n\nCompose a coding-focused TEMPLATE combining: (1) zero-to-one rubric-driven generation (5–7 rubric categories, private), (2) code editing rules for existing repos with guiding principles, frontend defaults (Next.js TS, Tailwind, shadcn/ui), and UI/UX best practices.\n\n${core}`,
    },
    {
      id: 'metaprompt',
      title: 'Metaprompt (prompt self-optimizer)',
      ask: `${sys}\n\n${guard}\n\nCreate a METAPROMPT TEMPLATE that, when given a prompt and desired behavior vs undesired behavior, proposes minimal edits to improve outcomes, keeping the original mostly intact.\n\n${core}`,
    },
    // 11 Prompting Techniques
    {
      id: 'tech-1-think-harder',
      title: 'Technique 1 — Think/Work Harder',
      ask: `${sys}\n\n${guard}\n\nCreate a TEMPLATE that appends explicit deep-thinking directives. Include a basic form (e.g., "Think harder."), and an advanced Ultra-Think mode block instructing multi-angle verification, assumption challenges, and triple verification.\n\n${core}`,
    },
    {
      id: 'tech-2-planning-phases',
      title: 'Technique 2 — Planning Phases',
      ask: `${sys}\n\n${guard}\n\nCreate a TEMPLATE that requires a planning phase before answering: decomposition, ambiguity identification, structured approach, validation. Include an alternative mental to-do list format.\n\n${core}`,
    },
    {
      id: 'tech-3-be-explicit',
      title: 'Technique 3 — Be Extremely Explicit',
      ask: `${sys}\n\n${guard}\n\nCreate a TEMPLATE that makes tone, style, structure, and parameters highly explicit with clear expectations and uniform formatting.\n\n${core}`,
    },
    {
      id: 'tech-4-structure-prompts',
      title: 'Technique 4 — Structure Your Prompts',
      ask: `${sys}\n\n${guard}\n\nCreate a TEMPLATE using labeled sections (Definition, Required, Format and Style, Sequence, Avoid/Prohibited, Unclear Inputs). Add a line for reasoning and validation steps.\n\n${core}`,
    },
    {
      id: 'tech-5-share-thought-process',
      title: 'Technique 5 — Share Thought Process',
      ask: `${sys}\n\n${guard}\n\nCreate a TEMPLATE that asks for a brief explanation summarizing thought process at the start of the final answer and explanation of understanding and approach.\n\n${core}`,
    },
    {
      id: 'tech-6-avoid-conflicts',
      title: 'Technique 6 — Avoid Conflicting Instructions',
      ask: `${sys}\n\n${guard}\n\nCreate a TEMPLATE that surfaces potential instruction conflicts and states explicit resolution rules (include an example like emergency override: skip lookup, provide 911 guidance immediately).\n\n${core}`,
    },
    {
      id: 'tech-7-iteration-capabilities',
      title: 'Technique 7 — Call on Iteration Capabilities',
      ask: `${sys}\n\n${guard}\n\nCreate a TEMPLATE that instructs the model to internally construct an excellence rubric (5–7 categories), not shown to the user, and use it to iteratively refine the answer until top marks.\n\n${core}`,
    },
    {
      id: 'tech-8-metaprompting',
      title: 'Technique 8 — Metaprompting',
      ask: `${sys}\n\n${guard}\n\nCreate a TEMPLATE for generating improved prompts given a base prompt and known shortcomings; include guidance to provide minimal edits while keeping most content intact.\n\n${core}`,
    },
    {
      id: 'tech-9-parallel-processing',
      title: 'Technique 9 — Parallel Processing',
      ask: `${sys}\n\n${guard}\n\nCreate a TEMPLATE that authorizes parallel processing of independent tasks, with cautions to avoid parallelism when outputs depend on each other.\n\n${core}`,
    },
    {
      id: 'tech-10-reasoning-effort',
      title: 'Technique 10 — Reasoning Effort',
      ask: `${sys}\n\n${guard}\n\nCreate a TEMPLATE that sets the expected reasoning level (e.g., high vs quick surface-level), optionally parameterized with a [REASONING_LEVEL] placeholder.\n\n${core}`,
    },
    {
      id: 'tech-11-verbosity',
      title: 'Technique 11 — Verbosity',
      ask: `${sys}\n\n${guard}\n\nCreate a TEMPLATE that specifies verbosity preference (verbose vs concise) with a [VERBOSITY] placeholder and examples of expected output length.\n\n${core}`,
    },
  ];
}

function filterByPreset(list, preset) {
  if (preset === 'all') return list;
  const map = {
    agentic_eagerness: ['agentic-less', 'agentic-more'],
    tool_preambles: ['tool-preambles'],
    minimal_reasoning: ['minimal-reasoning'],
    markdown: ['markdown-formatting'],
    coding: ['coding-excellence'],
    metaprompt: ['metaprompt'],
    video_techniques: [
      'tech-1-think-harder',
      'tech-2-planning-phases',
      'tech-3-be-explicit',
      'tech-4-structure-prompts',
      'tech-5-share-thought-process',
      'tech-6-avoid-conflicts',
      'tech-7-iteration-capabilities',
      'tech-8-metaprompting',
      'tech-9-parallel-processing',
      'tech-10-reasoning-effort',
      'tech-11-verbosity',
    ],
  };
  const ids = new Set(map[preset] || []);
  return list.filter(x => ids.has(x.id));
}

async function generate() {
  const goal = ui.goal.value.trim() || 'Implement the requested task with high quality and speed.';
  const ctx = ui.context.value.trim();
  const cons = ui.constraints.value.trim();
  const opts = {
    verbosity: ui.verbosity.value,
    reasoning: ui.reasoning.value,
    persistence: ui.persistence.checked,
    fixedBudget: ui.fixedBudget.checked,
  };
  const all = templatePrompts(goal, ctx, cons, opts);
  const selected = filterByPreset(all, ui.templatePreset.value);
  ui.resultsGrid.innerHTML = '';
  selected.forEach(t => ui.resultsGrid.appendChild(cardTemplate(t.id, t.title, 'v1…v' + ui.versions.value)));
  attachCardActions(ui.resultsGrid);
  setStatus('Generating…');
  saveSettings();

  const model = ui.model.value;
  const versions = Math.max(1, parseInt(ui.versions.value || '1', 10));
  currentAbort?.abort();
  currentAbort = new AbortController();
  const signal = currentAbort.signal;
  try {
    await Promise.all(selected.map(async (t) => {
      // For each template, request N versions sequentially for clearer UI labelling
      let combined = '';
      for (let i = 1; i <= versions; i++) {
        if (signal.aborted) throw new Error('Cancelled');
        const content = await veniceChat({ model, content: `${t.ask}\n\nReturn variant #${i} with subtle diversity in tone/structure but identical intent fidelity.`, temperature: pickTemp(ui.verbosity.value) });
        combined += `# ${t.title} — Variant ${i}\n\n` + content + (i < versions ? `\n\n---\n\n` : '');
        const pre = document.getElementById(t.id);
        if (pre) pre.textContent = combined;
      }
    }));
    setStatus('Done');
  } catch (err) {
    console.error(err);
    setStatus(err?.message === 'Cancelled' ? 'Cancelled' : 'Error');
    const pre = document.createElement('pre');
    pre.className = 'card p-3 text-sm text-red-600 dark:text-red-400 overflow-auto';
    pre.textContent = String(err?.message || err);
    ui.resultsGrid.appendChild(pre);
  }
}

function pickTemp(verbosity) {
  if (verbosity === 'low') return 0.3;
  if (verbosity === 'high') return 0.9;
  return 0.6;
}

function wireUI() {
  ui.generate.addEventListener('click', generate);
  ui.cancel.addEventListener('click', () => {
    currentAbort?.abort();
    setStatus('Cancelled');
  });
  ui.clear.addEventListener('click', () => {
    ui.goal.value = '';
    ui.context.value = '';
    ui.constraints.value = '';
    ui.resultsGrid.innerHTML = '';
    setStatus('Cleared');
    saveSettings();
  });
  ui.exportAll.addEventListener('click', () => {
    const text = $$('#resultsGrid pre').map(p => p.innerText).join('\n\n---\n\n');
    const blob = new Blob([text], { type: 'text/markdown;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'prompts.md';
    document.body.appendChild(a);
    a.click();
    URL.revokeObjectURL(url);
    a.remove();
  });
  ui.helpBtn.addEventListener('click', () => ui.helpModal.classList.remove('hidden'));
  ui.closeHelp.addEventListener('click', () => ui.helpModal.classList.add('hidden'));
  ['change', 'input'].forEach(ev => {
    [ui.goal, ui.context, ui.constraints, ui.model, ui.verbosity, ui.reasoning, ui.templatePreset, ui.persistence, ui.fixedBudget, ui.versions]
      .forEach(el => el.addEventListener(ev, () => saveSettings()));
  });
}

let currentAbort = null;
loadSettings();
wireUI();
