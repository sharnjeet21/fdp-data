// Live Beginner Memory & Variable Allocation Simulator (CPython-inspired conceptual model)
// Supports: x = 25, x = -5, x = 10**20, f = 3.14, s = "Aman", b = True,
//           lst = [1, 2], t = (1, 2), d = {"k": "v"}, alias = lst,
//           lst.append(99), t[0] = 5 (TypeError!), d["k"] = "v2", x is y, del x

const PRESETS = [
  'student_name = "Aman"',
  'age = 20',
  'marks = [85, 90, 78]',
  'copy_marks = marks',
  'copy_marks.append(95)',
  'location = (30.9, 75.8)',
  'location[0] = 99',
  'student = {"name": "Aman", "age": 20}',
  'marks is copy_marks',
  'del age',
];

const utf8Encoder = new TextEncoder();

function intByteSize(nBig) {
  const abs = nBig < 0n ? -nBig : nBig;
  if (abs === 0n) return 24;
  // CPython 64-bit PyLongObject: 24B header + 4B per 30-bit limb (approx.)
  const bits = abs.toString(2).length;
  return 24 + Math.ceil(bits / 30) * 4;
}

function twosComp8(n) {
  return ((n & 0xff) >>> 0).toString(2).padStart(8, '0');
}

function strBitsInfo(str) {
  const utf8Len = utf8Encoder.encode(str).length;
  const preview = [...str.slice(0, 4)]
    .map((ch) => `${ch}:U+${ch.codePointAt(0).toString(16).toUpperCase().padStart(4, '0')}`)
    .join(' ');
  return { utf8Len, preview: preview || '(empty string)' };
}

function parseValue(raw) {
  const v = raw.trim();
  if (v === 'True' || v === 'False') {
    return { type: 'bool', value: v === 'True', display: v, bytes: 28, bits: v === 'True' ? '1 (subclass of int in Python)' : '0 (subclass of int in Python)', mode3d: 'switches', color: '#059669' };
  }
  if (/^-?\d+\*\*\d+$/.test(v)) {
    const [base, exp] = v.split('**').map((x) => BigInt(x));
    const clampedExp = exp > 200n ? 200n : exp;
    const big = base ** clampedExp;
    const bytes = intByteSize(big);
    return {
      type: 'int',
      value: big,
      display: big.toString().length > 26 ? `${big.toString().slice(0, 12)}…(${big.toString().length} digits)` : big.toString(),
      bytes,
      bits: `arbitrary-precision (${big.toString(2).length} value bits, ${bytes} B PyObject)`,
      mode3d: 'bytes',
      color: '#2563eb',
    };
  }
  if (/^-?\d+$/.test(v)) {
    const big = BigInt(v);
    const n = Number(v);
    const bytes = intByteSize(big);
    const binNote = n >= -128 && n <= 255
      ? (n < 0 ? `${twosComp8(n)} (8-bit Two's Complement)` : `${twosComp8(n)} (binary)`)
      : `${(big < 0n ? -big : big).toString(2).slice(0, 16)}… (${(big < 0n ? -big : big).toString(2).length} bits)`;
    return { type: 'int', value: n, display: v, bytes, bits: binNote, mode3d: 'binary5', color: '#2563eb' };
  }
  if (/^-?\d+\.\d+$/.test(v)) {
    const n = Number(v);
    const buf = new ArrayBuffer(4);
    const dv = new DataView(buf);
    dv.setFloat32(0, n, false);
    let b = '';
    for (let i = 0; i < 4; i++) b += dv.getUint8(i).toString(2).padStart(8, '0');
    return {
      type: 'float',
      value: n,
      display: String(n),
      bytes: 24,
      bits: `IEEE 754 float32 preview: ${b[0]} | ${b.slice(1, 9)} | ${b.slice(9, 20)}… (CPython uses 64-bit)`,
      mode3d: 'types_shelf',
      color: '#0284c7',
    };
  }
  if ((v.startsWith('"') && v.endsWith('"')) || (v.startsWith("'") && v.endsWith("'"))) {
    const s = v.slice(1, -1);
    const info = strBitsInfo(s);
    return {
      type: 'str',
      value: s,
      display: `"${s}"`,
      bytes: 49 + info.utf8Len,
      bits: `${info.preview} · ${info.utf8Len} UTF-8 byte(s)`,
      mode3d: 'decoder_box',
      color: '#0f766e',
    };
  }
  if (v.startsWith('[') && v.endsWith(']')) {
    const inner = v.slice(1, -1).trim();
    const items = inner ? inner.split(',').map((x) => x.trim()).filter(Boolean) : [];
    const cap = items.length === 0 ? 0 : Math.max(4, items.length + 1);
    return {
      type: 'list',
      value: items,
      display: `[${items.join(', ')}]`,
      bytes: 56 + cap * 8,
      cap,
      bits: `${items.length} used / ${cap} pointer slots (8 B refs each)`,
      mode3d: 'list',
      color: '#c2410c',
    };
  }
  if (v.startsWith('(') && v.endsWith(')')) {
    const inner = v.slice(1, -1).trim();
    const items = inner ? inner.split(',').map((x) => x.trim()).filter(Boolean) : [];
    return {
      type: 'tuple',
      value: items,
      display: `(${items.join(', ')})`,
      bytes: 40 + items.length * 8,
      bits: `${items.length} locked pointer slots · zero spare buffer`,
      mode3d: 'tuple',
      color: '#6d28d9',
    };
  }
  if (v.startsWith('{') && v.endsWith('}')) {
    const inner = v.slice(1, -1).trim();
    const map = {};
    if (inner) {
      inner.split(',').forEach((pair) => {
        const idx = pair.indexOf(':');
        if (idx > -1) map[pair.slice(0, idx).trim().replace(/^["']|["']$/g, '')] = pair.slice(idx + 1).trim();
      });
    }
    const keys = Object.keys(map);
    const buckets = Math.max(8, Math.pow(2, Math.ceil(Math.log2(Math.max(1, keys.length) * 1.5))));
    return {
      type: 'dict',
      value: map,
      display: `{${keys.map((k) => `"${k}": ${map[k]}`).join(', ')}}`,
      bytes: 64 + buckets * 16,
      buckets,
      bits: `hash table: ${keys.length} entries / ${buckets} buckets (~33% spare)`,
      mode3d: 'dict',
      color: '#047857',
    };
  }
  return null;
}

export function initMemorySimulator(onModeChange, onToggleState) {
  const modal = document.createElement('section');
  modal.id = 'memSimModal';
  modal.className = 'overview';
  modal.innerHTML = `
    <div style="max-width:1100px;margin:0 auto">
      <div style="display:flex;justify-content:space-between;align-items:center;gap:12px;flex-wrap:wrap">
        <div>
          <div class="eyebrow" style="margin-bottom:4px">LIVE MEMORY & VARIABLE LAB</div>
          <h2 style="font-family:var(--serif);font-weight:400;font-size:30px;margin-bottom:2px">Type a Variable — Watch Where It Lives in RAM</h2>
          <p style="font-size:13.5px;color:#4b6360">Conceptual CPython model: Sticky Notes (Stack) reference Heap Objects. Hover any label to trace its box!</p>
        </div>
        <div style="display:flex;gap:8px">
          <button class="outline-btn" id="simResetBtn">Reset RAM</button>
          <button class="outline-btn" id="simCloseBtn">Close (Esc)</button>
        </div>
      </div>

      <div style="margin-top:14px;display:flex;gap:8px;flex-wrap:wrap">
        <input id="simInput" placeholder='Try: age = 20 | x = -5 | big = 10**25 | location[0] = 99 | marks is copy_marks | del age'
          style="flex:1;min-width:260px;padding:10px 14px;border-radius:8px;border:1px solid #152e2d;background:#fff;color:#152e2d;font-family:var(--mono);font-size:13.5px" />
        <button class="outline-btn" id="simRunBtn" style="background:#152e2d;color:#f7f8f4">Run Line ↵</button>
        <button class="outline-btn" id="simAutoBtn" style="border-color:#b86a1f;color:#b86a1f">Next Demo Step →</button>
      </div>

      <div style="display:flex;flex-wrap:wrap;gap:6px;margin-top:10px" id="simPresetRow"></div>

      <div id="simLog" style="margin-top:12px;padding:10px 14px;border-radius:8px;background:#e6f0ed;border-left:3px solid #1d5752;font-size:13.2px;color:#152e2d;font-weight:600">
        Ready! Type any statement above or click <b>Next Demo Step →</b> to walk through Aman’s student record in memory.
      </div>

      <div class="grid-2" style="margin-top:14px;align-items:start">
        <div class="subcard">
          <div class="badge cyan">Call Stack (Labels)</div>
          <h3 style="margin-bottom:10px;font-size:15px">Variable Names → Addresses</h3>
          <div id="simStack" style="display:grid;gap:8px;font-family:var(--mono);font-size:12.5px"></div>
        </div>
        <div class="subcard">
          <div class="badge violet">Heap Memory (Objects + Bits)</div>
          <h3 style="margin-bottom:10px;font-size:15px">Allocated Objects <span id="simStats" style="font-size:12px;color:#4b6360;font-weight:500"></span></h3>
          <div id="simHeap" style="display:grid;gap:10px"></div>
        </div>
      </div>
    </div>
  `;
  document.body.appendChild(modal);

  let nextAddr = 0x1000;
  let presetIdx = 0;
  let activeHighlight = null;
  const stack = new Map();
  const heap = new Map();
  const allocAddr = () => {
    const a = '0x' + nextAddr.toString(16).toUpperCase();
    nextAddr += 0x20;
    return a;
  };
  const countRefs = (addr) => {
    let n = 0;
    for (const target of stack.values()) if (target === addr) n++;
    return n;
  };

  const stackEl = modal.querySelector('#simStack');
  const heapEl = modal.querySelector('#simHeap');
  const statsEl = modal.querySelector('#simStats');
  const logEl = modal.querySelector('#simLog');
  const inputEl = modal.querySelector('#simInput');
  const presetRow = modal.querySelector('#simPresetRow');

  presetRow.innerHTML = PRESETS.map(
    (p) => `<button class="chip-btn" style="font-family:var(--mono)" data-cmd="${p.replace(/"/g, '&quot;')}">${p}</button>`
  ).join('');
  presetRow.querySelectorAll('button').forEach((b) => { b.onclick = () => runLine(b.dataset.cmd); });

  function setLog(msg, isError = false) {
    logEl.style.background = isError ? '#fef2f2' : '#e6f0ed';
    logEl.style.borderLeftColor = isError ? '#b42318' : '#1d5752';
    logEl.style.color = isError ? '#991b1b' : '#152e2d';
    logEl.textContent = msg;
  }

  function render(highlightAddr = activeHighlight) {
    activeHighlight = highlightAddr;
    if (stack.size === 0) {
      stackEl.innerHTML = `<div style="color:#64748b;font-size:12.5px;padding:10px">No variables yet. Run <code>age = 20</code>!</div>`;
    } else {
      stackEl.innerHTML = [...stack.entries()].map(([name, addr]) => {
        const obj = heap.get(addr);
        const hi = addr === highlightAddr;
        return `
          <div class="sim-stack-row" data-addr="${addr}" style="display:flex;justify-content:space-between;align-items:center;padding:9px 12px;border-radius:8px;cursor:pointer;background:${hi ? '#fef3c7' : '#f7f8f4'};border:1.5px solid ${hi ? '#b86a1f' : '#d6ddd5'}">
            <span><b>${name}</b> <span style="color:#4b6360">(${obj?.type || '?'})</span></span>
            <span style="color:#1d5752;font-weight:800">──▶ ${addr}</span>
          </div>`;
      }).join('');
    }

    let totalBytes = 0;
    const boxes = [...heap.entries()];
    if (boxes.length === 0) {
      heapEl.innerHTML = `<div style="color:#64748b;font-size:12.5px;padding:10px">Heap RAM is empty (0 bytes live).</div>`;
    } else {
      heapEl.innerHTML = boxes.map(([addr, obj]) => {
        const refs = countRefs(addr);
        const freed = refs === 0;
        const hi = addr === highlightAddr;
        if (!freed) totalBytes += obj.bytes;
        return `
          <div class="sim-heap-row" data-addr="${addr}" style="padding:11px 13px;border-radius:10px;cursor:pointer;background:${freed ? '#fef2f2' : hi ? '#fffbeb' : '#f7f8f4'};border:1.5px solid ${freed ? '#fca5a5' : hi ? '#b86a1f' : obj.color};opacity:${freed ? 0.72 : 1}">
            <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap">
              <span style="font-family:var(--mono);font-weight:800;font-size:12px;color:${obj.color}">${addr} · ${obj.type}</span>
              <span style="font-family:var(--mono);font-size:11px;font-weight:700;padding:2px 8px;border-radius:999px;background:${freed ? '#fee2e2' : '#d1fae5'};color:${freed ? '#991b1b' : '#065f46'}">
                ${freed ? 'FREED (ref=0)' : `refs: ${refs} · ${obj.bytes} B (${obj.bytes * 8} bits)`}
              </span>
            </div>
            <div style="font-family:var(--mono);font-size:13.5px;font-weight:800;color:#152e2d;margin:4px 0">${obj.display}</div>
            <div style="font-family:var(--mono);font-size:11px;color:#4b6360;word-break:break-all">Layout: <b>${obj.bits}</b></div>
          </div>`;
      }).join('');
    }
    statsEl.textContent = `· ${totalBytes} B (${totalBytes * 8} bits) live`;

    // Interactive cross-highlighting: hover stack label ↔ heap object!
    modal.querySelectorAll('.sim-stack-row, .sim-heap-row').forEach((el) => {
      el.onmouseenter = () => render(el.dataset.addr);
      el.onmouseleave = () => render(null);
    });
  }

  function runLine(raw) {
    const line = (raw ?? inputEl.value).trim();
    if (!line) return;
    inputEl.value = '';

    // Identity check: a is b
    const isMatch = line.match(/^([A-Za-z_]\w*)\s+is\s+([A-Za-z_]\w*)$/);
    if (isMatch) {
      const [, a, b] = isMatch;
      if (!stack.has(a) || !stack.has(b)) return setLog(`Define both "${a}" and "${b}" first.`, true);
      const same = stack.get(a) === stack.get(b);
      setLog(`${a} is ${b} → ${same ? 'True' : 'False'}  (${stack.get(a)} vs ${stack.get(b)})`);
      return render(same ? stack.get(a) : null);
    }

    // del x
    const delMatch = line.match(/^del\s+([A-Za-z_]\w*)$/);
    if (delMatch) {
      const name = delMatch[1];
      if (!stack.has(name)) return setLog(`NameError: name '${name}' is not defined.`, true);
      const addr = stack.get(name);
      stack.delete(name);
      const refs = countRefs(addr);
      setLog(`Removed label "${name}". Box ${addr} now has ${refs} reference(s)${refs === 0 ? ' → memory FREED!' : ' (still alive!).'}`);
      return render(addr);
    }

    // Subscript assignment: obj[k] = val (tests tuple TypeError & dict/list mutation!)
    const subMatch = line.match(/^([A-Za-z_]\w*)\[(.+)\]\s*=\s*(.+)$/);
    if (subMatch) {
      const [, name, keyRaw, valRaw] = subMatch;
      const addr = stack.get(name);
      const obj = addr ? heap.get(addr) : null;
      if (!obj) return setLog(`NameError: name '${name}' is not defined.`, true);
      if (obj.type === 'tuple') return setLog(`TypeError: 'tuple' object does not support item assignment! (${addr} is locked/immutable)`, true);
      if (obj.type === 'str') return setLog(`TypeError: 'str' object does not support item assignment! Strings are immutable.`, true);
      if (obj.type === 'dict') {
        const k = keyRaw.trim().replace(/^["']|["']$/g, '');
        obj.value[k] = valRaw.trim();
        const keys = Object.keys(obj.value);
        obj.display = `{${keys.map((x) => `"${x}": ${obj.value[x]}`).join(', ')}}`;
        obj.bits = `hash table: ${keys.length} entries / ${obj.buckets} buckets (~33% spare)`;
        setLog(`Updated dict ${addr} IN PLACE: key "${k}" → ${valRaw.trim()}.`);
        onModeChange?.('dict');
        return render(addr);
      }
      if (obj.type === 'list') {
        const i = Number(keyRaw.trim());
        if (!Number.isInteger(i) || i < 0 || i >= obj.value.length) return setLog(`IndexError: list assignment index out of range.`, true);
        obj.value[i] = valRaw.trim();
        obj.display = `[${obj.value.join(', ')}]`;
        setLog(`Replaced index ${i} in list ${addr} IN PLACE.`);
        onModeChange?.('list');
        return render(addr);
      }
    }

    // lst.append(val)
    const appMatch = line.match(/^([A-Za-z_]\w*)\.append\((.+)\)$/);
    if (appMatch) {
      const [, name, valRaw] = appMatch;
      const addr = stack.get(name);
      const obj = addr ? heap.get(addr) : null;
      if (!obj || obj.type !== 'list') return setLog(`AttributeError: '${obj?.type || 'undefined'}' has no attribute 'append'.`, true);
      obj.value.push(valRaw.trim());
      obj.display = `[${obj.value.join(', ')}]`;
      if (obj.value.length > obj.cap) obj.cap = Math.max(4, Math.ceil(obj.cap * 1.5));
      obj.bytes = 56 + obj.cap * 8;
      obj.bits = `${obj.value.length} used / ${obj.cap} pointer slots (8 B refs each)`;
      const shared = countRefs(addr);
      setLog(`Mutated list at ${addr} IN PLACE! Added ${valRaw.trim()}.${shared > 1 ? ` All ${shared} labels pointing to ${addr} see the change!` : ''}`);
      onModeChange?.('list');
      return render(addr);
    }

    // var = expr
    const assignMatch = line.match(/^([A-Za-z_]\w*)\s*=\s*(.+)$/);
    if (!assignMatch) return setLog('Try: age = 20, x = -5, big = 10**25, marks.append(95), location[0] = 99, or marks is copy_marks', true);
    const [, name, rhs] = assignMatch;

    // Reassigning an existing name frees the old target if refcount drops to 0!
    const oldAddr = stack.get(name);
    if (stack.has(rhs.trim())) {
      const targetAddr = stack.get(rhs.trim());
      stack.set(name, targetAddr);
      const extra = oldAddr && oldAddr !== targetAddr && countRefs(oldAddr) === 0 ? ` Old box ${oldAddr} FREED!` : '';
      setLog(`NO new box allocated! Stuck label "${name}" onto ${targetAddr} (refs: ${countRefs(targetAddr)}).${extra}`);
      onModeChange?.('pointers');
      return render(targetAddr);
    }

    const parsed = parseValue(rhs);
    if (!parsed) return setLog(`SyntaxError/Unsupported: "${rhs}". Try int, -int, 10**20, float, "str", True/False, [list], (tuple), or {"k": "v"}.`, true);
    const addr = allocAddr();
    heap.set(addr, parsed);
    stack.set(name, addr);
    const freedNote = oldAddr && countRefs(oldAddr) === 0 ? ` Old object at ${oldAddr} hit ref=0 → FREED!` : '';
    setLog(`Allocated ${parsed.bytes} B (${parsed.bytes * 8} bits) at ${addr} for ${parsed.type} ${parsed.display}, bound label "${name}".${freedNote}`);
    onModeChange?.(parsed.mode3d);
    render(addr);
  }

  const notify = () => onToggleState?.(modal.classList.contains('open'));
  modal.querySelector('#simRunBtn').onclick = () => runLine();
  inputEl.onkeydown = (e) => { if (e.key === 'Enter') runLine(); };
  modal.querySelector('#simAutoBtn').onclick = () => { runLine(PRESETS[presetIdx % PRESETS.length]); presetIdx++; };
  modal.querySelector('#simResetBtn').onclick = () => {
    stack.clear(); heap.clear(); nextAddr = 0x1000; presetIdx = 0;
    setLog('RAM cleared! Start fresh with any Python-like statement.');
    render(null);
  };
  modal.querySelector('#simCloseBtn').onclick = () => { modal.classList.remove('open'); notify(); };

  render(null);
  return {
    toggle: (force) => { modal.classList.toggle('open', force); notify(); },
    isOpen: () => modal.classList.contains('open'),
    close: () => { modal.classList.remove('open'); notify(); },
    runLine,
  };
}
