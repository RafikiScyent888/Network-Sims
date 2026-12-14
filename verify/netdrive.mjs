// netdrive.mjs SITE: drives the Network Sims faults fixed on 14 December 2026, on the real pages, and measures AAA contrast (aaa-detail's
// measure) in the windows only a drag, a drop or a filled-in form reaches. Prints ok/FAIL per check and NET DRIVE FAILURES n.
//   Device Placement: the extender's passphrase is graded from its own box (the point came free from the Access Point Name), the name box
//     keeps its name, a device dropped on a filled spot sends the first back to the list, and the WAP, extender, firewall and results windows.
//   RAID Troubleshooting: Submit with nothing done is not "Correct", every issue has a failed drive, a wrong spare can be taken out again,
//     the right spares pass. RAID Configuration: a drive moved out of a bay leaves the bay labelled.
//   Network Routing Simulation: Router B opened from the keyboard, the right route typed and the window closed scores 3/3; Reset Router and
//     Reset All stay reset. Network Troubleshooting: a device opened from the keyboard; every cable test has alt text and its text version.
//   STP Troubleshooting: typed text shows as typed. VLSM: the exam tip window; the celebration stops, once, and never with reduced motion.
//   Switch Port Configuration: wrong ports listed in words, a shut port's window, the cables drawn. Network Performance: both dashboards as text.
//   No page errors anywhere.
import http from 'node:http'; import fs from 'node:fs'; import path from 'node:path';
const ROOT = process.argv[2] || '.';
process.argv[1] = 'netdrive-lib';
const { measure } = await import('./aaa-detail.mjs?lib');
const T = { '.html': 'text/html', '.htm': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.svg': 'image/svg+xml', '.png': 'image/png', '.woff2': 'font/woff2', '.ttf': 'font/ttf' };
const srv = http.createServer((q, r) => { const rel = decodeURIComponent(q.url.split('?')[0]).slice(1) || 'index.html'; fs.readFile(path.join(ROOT, rel), (e, b) => { r.writeHead(e ? 404 : 200, { 'content-type': T[path.extname(rel)] || 'application/octet-stream' }); r.end(e ? '' : b); }); }).listen(0);
const pw = await import('/opt/node22/lib/node_modules/playwright/index.mjs'); const { chromium } = pw.default || pw;
const B = await chromium.launch({ executablePath: '/opt/pw-browsers/chromium', args: ['--headless=new', '--no-sandbox', '--use-gl=swiftshader', '--enable-unsafe-swiftshader'] });
let bad = 0; const ok = (c, m) => { console.log(`${c ? 'ok  ' : 'FAIL'} ${m}`); if (!c) bad++; };
const go = async (page, motion = 'reduce') => { const ctx = await B.newContext({ viewport: { width: 1400, height: 900 }, reducedMotion: motion }); const p = await ctx.newPage(); const st = { alerts: [], errors: [] };
  p.on('dialog', d => { st.alerts.push(d.message()); d.dismiss().catch(() => {}); }); p.on('pageerror', e => st.errors.push(e.message.split('\n')[0]));
  await p.goto('http://127.0.0.1:' + srv.address().port + '/' + page.split('/').map(encodeURIComponent).join('/'), { waitUntil: 'load' }); await p.waitForTimeout(500); return { p, st, ctx }; };
const aaa = async (p, label) => { await p.evaluate(() => { for (const a of document.getAnimations()) { try { if (isFinite(a.effect.getComputedTiming().endTime)) a.finish(); } catch (e) {} } }).catch(() => {});
  const m = await measure(p); ok(m.runs > 0 && m.bad.length === 0, `${label}: ${m.bad.length} of ${m.runs} runs under the floor` + (m.bad.length ? ' (' + m.bad.slice(0, 3).map(b => `"${b.text}" ${b.ratio}:1`).join('; ') + ')' : '')); };
const noErr = (st, label) => ok(st.errors.length === 0, `${label}: no page errors${st.errors.length ? ' (' + st.errors.slice(0, 2).join('; ') + ')' : ''}`);

// ---------------- Device Placement & Configuration ----------------
{ const DP = 'Device Placement & Configuration/Device Placement & Configuration.html';
  const place = (p, name, dz) => p.evaluate(([name, dz]) => { const d = [...document.querySelectorAll('#deviceList .device')].find(x => x.textContent.trim() === name); if (!d) return false;
    d.dispatchEvent(new Event('dragstart')); document.querySelector('.' + dz).dispatchEvent(new Event('drop')); return true; }, [name, dz]);
  const setAll = (p, pass) => p.evaluate(pass => { document.getElementById('wap-mode').value = 'AC'; document.getElementById('wap-channel').value = '36';
    document.getElementsByName('sec')[4].checked = true; const ex = document.getElementById('extenderDialog').querySelectorAll('select'); ex[0].value = 'AC'; ex[1].value = '36';
    document.getElementsByName('sec-ext')[4].checked = true; document.getElementById('extender-passphrase').value = pass;
    ['PERMIT', 'PERMIT', 'PERMIT', 'DENY', 'DENY'].forEach((v, i) => { document.querySelectorAll('#firewallDialog select')[i].value = v; }); }, pass);
  const { p, st, ctx } = await go(DP);
  const boxes = await p.evaluate(() => ({ name: document.querySelector('#extenderDialog input[type="text"]').value, pass: document.getElementById('extender-passphrase').value }));
  ok(boxes.name === 'WAP extender' && boxes.pass === 'N@En71$90*Ha', `the extender's name box keeps its name and its passphrase starts unmatched: name "${boxes.name}", passphrase "${boxes.pass}"`);
  for (const [n, z] of [['Switch', 'dz1'], ['WAP', 'dz2'], ['Firewall', 'dz3'], ['Router', 'dz4'], ['Wireless range extender', 'dz5']]) await place(p, n, z);
  await setAll(p, 'N@En71$90*Ha'); await p.evaluate(() => submitSimulation());
  let out = await p.evaluate(() => document.getElementById('scoreOutput').innerText);
  ok(/16 out of 17/.test(out) && /Extender Passphrase/.test(out), `everything right but the extender's passphrase scores 16 of 17 and says so: "${out.split('\n')[0]}"`);
  await aaa(p, 'Device Placement results window'); await p.evaluate(() => { document.getElementById('resultsDialog').style.display = 'none'; });
  await setAll(p, 'S3cretkey!'); await p.evaluate(() => submitSimulation()); out = await p.evaluate(() => document.getElementById('scoreOutput').innerText);
  ok(/Perfect/.test(out), `everything right, the passphrase matched: "${out.split('\n')[0]}"`); await p.evaluate(() => { document.getElementById('resultsDialog').style.display = 'none'; });
  for (const [z, id, lab] of [['dz2', 'wapDialog', 'WAP settings window'], ['dz5', 'extenderDialog', 'extender settings window'], ['dz3', 'firewallDialog', 'firewall window']]) {
    await p.click(`.${z} .config-btn`); const shown = await p.evaluate(id => getComputedStyle(document.getElementById(id)).display !== 'none', id); ok(shown, `${lab} opens from its magnifier`);
    await aaa(p, 'Device Placement ' + lab); await p.evaluate(id => { document.getElementById(id).style.display = 'none'; }, id); }
  await p.evaluate(() => resetAll()); await place(p, 'Hub', 'dz1'); await place(p, 'Switch', 'dz1');
  const back = await p.evaluate(() => ({ list: [...document.querySelectorAll('#deviceList .device')].map(d => d.textContent.trim()), dz1: document.querySelector('.dz1 .placed')?.childNodes[0].nodeValue.trim() }));
  ok(back.list.includes('Hub') && back.dz1 === 'Switch', `a device dropped on a filled spot sends the first back to the list: spot holds ${back.dz1}, list ${back.list.join(', ')}`);
  noErr(st, 'Device Placement'); await ctx.close(); }

// ---------------- RAID Troubleshooting ----------------
{ const { p, st, ctx } = await go('STP Troubleshooting Simulation/RAIDTroubleshooting.html');
  const zero = await p.evaluate(() => { let z = 0; for (let i = 0; i < 300; i++) { init(); if (!failedDrives.length) z++; } return z; });
  ok(zero === 0, `every issue has at least one failed drive (300 issues, ${zero} with none)`);
  await p.evaluate(() => submitChallenge()); let fb = await p.evaluate(() => document.getElementById('feedback').innerText);
  ok(!/Correct/.test(fb), `Submit with nothing done is not "Correct": "${fb}"`);
  const drop = (spareSel, bayId) => p.evaluate(([s, b]) => { const sp = typeof s === 'string' ? document.getElementById(s) : null; if (!sp) return; const dt = new DataTransfer(); dt.setData('text', sp.id);
    document.getElementById(b).dispatchEvent(new DragEvent('drop', { dataTransfer: dt, bubbles: true, cancelable: true })); }, [spareSel, bayId]);
  const plan = await p.evaluate(() => failedDrives.map(f => f.bayId));
  for (const bay of plan) await p.evaluate(b => document.querySelector('#' + b + ' .remove-btn')?.click(), bay);
  // a wrong spare first (one that matches no failed drive), taken out again with its cross
  const wrong = await p.evaluate(() => { const w = [...document.querySelectorAll('#spare-wrapper .drive')].find(s => !failedDrives.some(f => f.cap == s.dataset.capacity && f.spd == s.dataset.speed && f.type == s.dataset.type)); return w ? w.id : null; });
  if (wrong) { await drop(wrong, plan[0]); const inBay = await p.evaluate(([w, b]) => document.getElementById(b).contains(document.getElementById(w)), [wrong, plan[0]]);
    await aaa(p, 'RAID Troubleshooting with a spare in a bay and its cross');
    await p.evaluate(w => document.querySelector('#' + w + ' .take-out')?.click(), wrong);
    const after = await p.evaluate(([w, b]) => ({ back: document.getElementById('spare-wrapper').contains(document.getElementById(w)), empty: document.getElementById(b).classList.contains('empty') }), [wrong, plan[0]]);
    ok(inBay && after.back && after.empty, `a wrong spare can be taken out again: in the bay ${inBay}, back with the spares ${after.back}, bay empty again ${after.empty}`); }
  else ok(true, 'a wrong spare can be taken out again: (no non-matching spare in this issue)');
  for (const bay of plan) { const id = await p.evaluate(b => { const f = failedDrives.find(x => x.bayId === b); const s = [...document.querySelectorAll('#spare-wrapper .drive')].find(s => f.cap == s.dataset.capacity && f.spd == s.dataset.speed && f.type == s.dataset.type); return s ? s.id : null; }, bay); if (id) await drop(id, bay); }
  await p.evaluate(() => submitChallenge()); fb = await p.evaluate(() => document.getElementById('feedback').innerText);
  ok(/Correct!/.test(fb), `the matching spares in every failed bay: "${fb}"`);
  await p.evaluate(() => document.querySelector('#server-container .drive:not(.failed-drive)')?.click()); await aaa(p, 'RAID Troubleshooting drive report window');
  noErr(st, 'RAID Troubleshooting'); await ctx.close(); }

// ---------------- RAID Configuration ----------------
{ const { p, st, ctx } = await go('STP Troubleshooting Simulation/RAIDConfig.html');
  const drop = (id, target) => p.evaluate(([id, t]) => { const dt = new DataTransfer(); dt.setData('text/plain', id); document.getElementById(t).dispatchEvent(new DragEvent('drop', { dataTransfer: dt, bubbles: true, cancelable: true })); }, [id, target]);
  await drop('drive0', 'bay1'); await drop('drive0', 'bay2'); const a = await p.evaluate(() => [document.getElementById('bay1').textContent.trim(), !!document.querySelector('#bay2 #drive0')]);
  await drop('drive0', 'drive-wrapper'); const b = await p.evaluate(() => [document.getElementById('bay2').textContent.trim(), !!document.querySelector('#drive-wrapper #drive0')]);
  ok(a[0] === 'Bay 1' && a[1] && b[0] === 'Bay 2' && b[1], `a drive moved bay to bay, then back to the spares, leaves each bay labelled: "${a[0]}", "${b[0]}"`);
  noErr(st, 'RAID Configuration'); await ctx.close(); }

// ---------------- Network Routing Simulation ----------------
{ const NR = 'Network Routing Simulation/Network Routing Simulation.html';
  const fillB = p => p.evaluate(() => { switchTab('config'); document.querySelector('input[name="problemFound"][value="yes"]').checked = true;
    document.getElementById('destination').value = '10.0.4.0'; document.getElementById('mask').value = '255.255.252.0'; document.getElementById('interface').value = 'GigabitEthernet1'; });
  { const { p, st, ctx } = await go(NR); await p.focus('#routerB'); await p.keyboard.press('Enter'); await p.waitForTimeout(200);
    const open = await p.evaluate(() => document.getElementById('dialog').open && /Router-B/.test(document.getElementById('routingTable').textContent)); ok(open, 'Router B opens from the keyboard');
    if (!open) await p.evaluate(() => showDialog('B'));
    await aaa(p, 'Network Routing router window'); await fillB(p); await p.click('.close-btn'); await p.evaluate(() => checkAnswers());
    const s = await p.evaluate(() => document.getElementById('scoreResult').innerText); ok(/Score: 3\/3/.test(s), `the right route typed into Router B and the window closed: "${s.split('\n')[0]}"`);
    await p.evaluate(() => { showDialog('B'); resetCurrentRouter(); document.getElementById('dialog').close(); showDialog('B'); document.getElementById('dialog').close(); checkAnswers(); });
    const r = await p.evaluate(() => [document.getElementById('scoreResult').innerText, document.getElementById('destination').value]);
    ok(/Router B: Incorrect/.test(r[0]) && r[1] === '', `Reset Router stays reset when Router B opens again: "${r[0].replace(/\n/g, ' / ')}", destination "${r[1]}"`);
    noErr(st, 'Network Routing Simulation'); await ctx.close(); }
  { const { p, st, ctx } = await go(NR); await p.evaluate(() => showDialog('B')); await fillB(p); await p.click('.close-btn');
    await p.evaluate(() => { resetSimulation(); showDialog('A'); document.getElementById('dialog').close(); checkAnswers(); });
    const s = await p.evaluate(() => document.getElementById('scoreResult').innerText); ok(/Router B: Incorrect/.test(s), `Reset All stays reset when another router opens: "${s.replace(/\n/g, ' / ')}"`);
    noErr(st, 'Network Routing Simulation, Reset All'); await ctx.close(); } }

// ---------------- Network Troubleshooting ----------------
{ const { p, st, ctx } = await go('Network Troubleshooting Simulation/Network Troubleshooting Simulation.html');
  if (await p.$('button.device[aria-label="PC2"]')) { await p.focus('button.device[aria-label="PC2"]'); await p.keyboard.press('Enter'); } await p.waitForTimeout(150);
  const d = await p.evaluate(() => { const dl = document.getElementById('dialog-pc2'); return { shown: getComputedStyle(dl).display !== 'none', alt: dl.querySelector('img').alt, text: dl.querySelector('.as-text p')?.textContent || '' }; });
  ok(d.shown && /stops part way/.test(d.text) && d.alt.length > 10, `PC2 opens from the keyboard, with alt text and its cable test written out: "${d.text.slice(0, 60)}..."`);
  const all = await p.evaluate(() => [...document.querySelectorAll('.dialog')].map(dl => [dl.id, dl.querySelector('img').alt.length > 10 && (dl.querySelector('.as-text p')?.textContent || '').length > 40]));
  ok(all.length === 9 && all.every(a => a[1]), `all nine device windows carry alt text and a text version (${all.filter(a => a[1]).length} of ${all.length})`);
  await p.evaluate(() => { openDialog('pc2'); const d = document.querySelector('#dialog-pc2 details'); if (d) d.open = true; }); await aaa(p, 'Network Troubleshooting device window, text open');
  noErr(st, 'Network Troubleshooting'); await ctx.close(); }

// ---------------- STP Troubleshooting ----------------
{ const { p, st, ctx } = await go('STP Troubleshooting Simulation/STP Troubleshooting/STP Troubleshooting Sim.html');
  await p.fill('#cli-input', '<b>bold</b> & more'); await p.press('#cli-input', 'Enter'); await p.waitForTimeout(100);
  const o = await p.evaluate(() => ({ t: document.getElementById('cli-output').textContent, b: document.querySelectorAll('#cli-output b').length }));
  ok(o.t.includes('SW1# <b>bold</b> & more') && o.b === 0, `what is typed shows as typed (${o.b} elements made from it)`);
  noErr(st, 'STP Troubleshooting'); await ctx.close(); }

// ---------------- VLSM-CIDR Exercise ----------------
{ const fillRight = p => p.evaluate(() => { const sc = scenarios[currentScenarioIndex]; for (const [id, v] of Object.entries(sc.scheduleAnswers)) document.getElementById(id).value = v;
    const nets = document.querySelectorAll('.user-cons-net'), cidrs = document.querySelectorAll('.user-cons-cidr'); sc.consolidationAnswers.forEach((a, i) => { nets[i].value = a.net; cidrs[i].value = a.cidr; }); });
  { const { p, st, ctx } = await go('VLSM-CIDR Exercise.html'); await p.evaluate(() => checkAnswers()); await aaa(p, 'VLSM with every answer wrong');
    await fillRight(p); await p.evaluate(() => checkAnswers()); await p.waitForTimeout(300); await aaa(p, 'VLSM exam tip window');
    await p.evaluate(() => { closeModal(); currentScenarioIndex = scenarios.length - 1; loadScenario(currentScenarioIndex); }); await fillRight(p); await p.evaluate(() => { checkAnswers(); closeModal(); });
    await p.click('#doneBtn'); await p.waitForTimeout(200); const rm = await p.evaluate(() => getComputedStyle(document.getElementById('confetti-canvas')).display);
    ok(rm === 'none', `with reduced motion, no celebration falls over the page (canvas ${rm})`); noErr(st, 'VLSM'); await ctx.close(); }
  { const { p, st, ctx } = await go('VLSM-CIDR Exercise.html', 'no-preference');
    await p.evaluate(() => { currentScenarioIndex = scenarios.length - 1; loadScenario(currentScenarioIndex); }); await fillRight(p); await p.evaluate(() => { checkAnswers(); closeModal(); });
    await p.click('#doneBtn'); await p.waitForTimeout(300); await p.click('#doneBtn'); await p.waitForTimeout(300);
    const on = await p.evaluate(() => [getComputedStyle(document.getElementById('confetti-canvas')).display, confetti.length]);
    await p.waitForTimeout(5400); const off = await p.evaluate(() => [getComputedStyle(document.getElementById('confetti-canvas')).display, confetti.length]);
    ok(on[0] === 'block' && on[1] === 150 && off[0] === 'none' && off[1] === 0, `the celebration runs once (pressed twice: ${on[1]} pieces) and stops by itself (after 5.7 s: canvas ${off[0]})`);
    noErr(st, 'VLSM celebration'); await ctx.close(); } }

// ---------------- Switch Port Configuration ----------------
{ const { p, st, ctx } = await go('Switch Port Configuration.html'); await p.waitForTimeout(400);
  const lines = await p.evaluate(() => { const svg = document.getElementById('cableLines'); return { inside: !!svg.closest('#container'), n: svg.querySelectorAll('line').length,
    ends: [...svg.querySelectorAll('line')].every(l => +l.getAttribute('x1') > 0 && +l.getAttribute('y1') > 0 && +l.getAttribute('x2') > 0 && +l.getAttribute('y2') > 0) }; });
  ok(lines.inside && lines.n === 6 && lines.ends, `the six cables are drawn inside the switches' area (${lines.n} lines)`);
  await p.click('#submit-btn'); const s = await p.evaluate(() => ({ t: document.getElementById('score-display').textContent, n: document.querySelectorAll('.port.incorrect').length }));
  const listed = (s.t.match(/Switch \d port \d+/g) || []).length;
  ok(s.n > 0 && listed === s.n, `every port set wrong is listed in words as well as ringed (${s.n} ringed, ${listed} listed)`);
  await aaa(p, 'Switch Port Configuration after Submit');
  const shut = await p.$('.port.clickable.disabled'); if (shut) { await shut.click(); await p.waitForTimeout(100); await aaa(p, 'Switch Port Configuration, a shut port\'s window'); }
  else ok(true, 'a shut port\'s window: (no port starts shut in this run)');
  noErr(st, 'Switch Port Configuration'); await ctx.close(); }

// ---------------- Network Performance ----------------
{ const { p, st, ctx } = await go('Network Performance Simulation/Network_Performance_Simulation_embedded_complete.html');
  const t = await p.evaluate(() => { document.querySelectorAll('.as-text').forEach(d => d.open = true); return [...document.querySelectorAll('.as-text')].map(d => d.textContent); });
  ok(t.length === 2 && /2\.51%/.test(t[0]) && /24ms/.test(t[0]) && /206\.208\.133\.9/.test(t[1]) && /WAP 2, Down/.test(t[1]), 'both dashboards written out as text, with the figures the questions need');
  await aaa(p, 'Network Performance, Device Health as text'); await p.evaluate(() => document.querySelectorAll('.tab-button')[1].click()); await aaa(p, 'Network Performance, Device Monitoring as text');
  noErr(st, 'Network Performance'); await ctx.close(); }

// ---------------- STP Switches ----------------
{ const { p, st, ctx } = await go('STP Switches.html');
  const imgs = await p.evaluate(() => [...document.querySelectorAll('#canvas img')].map(i => [i.getAttribute('src'), i.hasAttribute('alt'), i.naturalWidth > 0]));
  ok(imgs.length === 6 && imgs.every(i => i[0].startsWith('images/') && i[1] && i[2]), `six pictures from the site itself, each with alt, each loaded (${imgs.filter(i => i[2]).length} of ${imgs.length})`);
  await p.click('.node.interactive >> text=Workstation-1'); await p.waitForTimeout(1200); await aaa(p, 'STP Switches workstation terminal'); await p.evaluate(() => closeModals());
  await p.click('.node.interactive >> text=Switch A'); await p.fill('#cli-input', 'help'); await p.press('#cli-input', 'Enter'); await aaa(p, 'STP Switches switch console');
  noErr(st, 'STP Switches'); await ctx.close(); }

console.log('NET DRIVE FAILURES', bad); await B.close(); srv.close(); process.exit(bad ? 1 : 0);
