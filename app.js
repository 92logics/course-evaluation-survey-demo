
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => Array.from(r.querySelectorAll(s));
const esc = (s) => String(s).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
let toastT;
function toast(msg){ let t = $('#toast'); if(!t){ t = document.createElement('div'); t.id='toast'; t.className='toast'; t.setAttribute('role','status'); document.body.appendChild(t);} t.textContent = msg; t.hidden=false; clearTimeout(toastT); toastT=setTimeout(()=>{t.hidden=true;}, 3500); }
function initTabs(){
  const tabs = $$('[role=tab]');
  function show(tab, focus){
    tabs.forEach(t => { const on = t === tab; t.setAttribute('aria-selected', on ? 'true' : 'false'); t.tabIndex = on ? 0 : -1; $('#' + t.getAttribute('aria-controls')).hidden = !on; });
    if (focus) tab.focus();
    if (history.replaceState) history.replaceState(null, '', '#' + tab.getAttribute('aria-controls'));
  }
  tabs.forEach((t, i) => {
    t.addEventListener('click', () => show(t));
    t.addEventListener('keydown', e => {
      let j = null;
      if (e.key === 'ArrowRight') j = (i + 1) % tabs.length;
      if (e.key === 'ArrowLeft') j = (i - 1 + tabs.length) % tabs.length;
      if (e.key === 'Home') j = 0;
      if (e.key === 'End') j = tabs.length - 1;
      if (j !== null) { e.preventDefault(); show(tabs[j], true); }
    });
  });
  const h = location.hash.slice(1);
  const start = tabs.find(t => t.getAttribute('aria-controls') === h) || tabs[0];
  if (start) show(start);
}
document.addEventListener('DOMContentLoaded', initTabs);


const QS = ['The course content was well organised', 'The instructor explained concepts clearly', 'Feedback on my work was timely and useful', 'I would recommend this course'];
const responses = [];
// seed example responses
const seed = [[5,5,4,5],[4,5,3,4],[3,4,2,3],[5,4,4,5],[4,4,3,4],[2,3,2,2],[5,5,5,5],[4,3,3,4],[3,4,4,3],[4,5,4,4],[5,4,5,5],[3,3,2,3]];
seed.forEach(s => responses.push(s));
const comments = [
  'Lectures were clear and well structured.',
  'Would like faster feedback on assignments.',
  'The online materials were hard to find on the course site.',
  'Group project workload was too heavy near exams.',
  'Instructor was very helpful during office hours.',
  'Feedback came late, sometimes after the next assignment.',
  'More practical examples would help.',
  'The lecture slides were not uploaded before class.',
  'Enjoyed the labs and practical sessions.',
  'Deadlines for the group project were unclear.',
];
function renderQs(){
  $('#qs').innerHTML = QS.map((q,i) => '<fieldset class="q"><legend>' + (i+1) + '. ' + q + '</legend><div class="radio-row stars">' + [1,2,3,4,5].map(v => '<label><input type="radio" name="q' + i + '" value="' + v + '"' + (v===1?' required':'') + '><span aria-hidden="true">' + v + '</span><span class="sr-only">' + v + ' out of 5</span></label>').join('') + '</div><p class="small muted" style="font-weight:400;margin:.25rem 0 0">1 = strongly disagree, 5 = strongly agree</p></fieldset>').join('');
}
function renderDash(){
  const n = responses.length;
  const avgQ = QS.map((_,i) => responses.reduce((s,r)=>s+r[i],0)/n);
  const overall = avgQ.reduce((a,b)=>a+b,0)/avgQ.length;
  const rec = responses.filter(r => r[3] >= 4).length / n * 100;
  $('#kpis').innerHTML = '<div class="card stat"><span class="n">' + n + '</span><span class="l">Responses</span></div><div class="card stat"><span class="n">' + overall.toFixed(2) + '</span><span class="l">Overall average (of 5)</span></div><div class="card stat"><span class="n">' + Math.round(rec) + '%</span><span class="l">Would recommend</span></div><div class="card stat"><span class="n">' + comments.length + '</span><span class="l">Written comments</span></div>';
  $('#qbars').innerHTML = QS.map((q,i) => '<div class="bar"><span>' + esc(q.replace('The ','')) + '</span><div class="track" role="img" aria-label="' + esc(q) + ': average ' + avgQ[i].toFixed(2) + ' of 5"><span style="width:' + (avgQ[i]/5*100) + '%"></span></div><span>' + avgQ[i].toFixed(2) + '</span></div>').join('');
  const all = responses.flat();
  $('#dist').innerHTML = [5,4,3,2,1].map(v => { const c = all.filter(x => x===v).length; const p = Math.round(c/all.length*100); return '<div class="bar"><span>' + v + ' ' + (v===1?'star':'stars') + '</span><div class="track" role="img" aria-label="Rating ' + v + ': ' + p + '%"><span style="width:' + p + '%"></span></div><span>' + p + '%</span></div>'; }).join('');
}
const THEMES = [
  ['Feedback timing', /feedback|late/i],
  ['Course materials and online access', /materials|slides|site|uploaded/i],
  ['Workload and deadlines', /workload|deadline|project|exam/i],
  ['Teaching clarity and support', /clear|helpful|explained|office hours|examples/i],
  ['Practical sessions', /labs|practical/i],
];
document.addEventListener('DOMContentLoaded', () => {
  renderQs(); renderDash();
  $('#svForm').addEventListener('submit', e => {
    e.preventDefault();
    const r = QS.map((_,i) => { const c = $('input[name=q' + i + ']:checked'); return c ? +c.value : null; });
    if (r.some(v => v == null)) { $('#svMsg').textContent = 'Please answer every question.'; const i = r.findIndex(v => v == null); $('input[name=q' + i + ']').focus(); return; }
    responses.push(r); const c = $('#svComment').value.trim(); if (c) comments.push(c);
    renderDash(); $('#svForm').reset(); $('#svMsg').textContent = 'Thank you. Your evaluation was added to the example results.'; toast('Evaluation submitted');
  });
  $('#themeBtn').addEventListener('click', () => {
    const used = new Set();
    const rows = THEMES.map(([name, re]) => { const m = comments.filter(c => re.test(c)); m.forEach(c => used.add(c)); return {name, m}; }).filter(x => x.m.length).sort((a,b) => b.m.length - a.m.length);
    const other = comments.filter(c => !used.has(c));
    $('#themeOut').innerHTML = '<p><strong>' + rows.length + ' themes</strong> found in ' + comments.length + ' comments.</p><ul class="list">' + rows.map(x => '<li><strong>' + x.name + '</strong> <span class="badge b-info">' + x.m.length + '</span><br><span class="small muted">Example: “' + esc(x.m[0]) + '”</span></li>').join('') + (other.length ? '<li><strong>Other</strong> <span class="badge b-muted">' + other.length + '</span></li>' : '') + '</ul>';
  });
});
