const MatdisApp = (() => {
  let currentOp = 'union';
  const $ = id => document.getElementById(id);
  const parse = text => [...new Set(text.split(',').map(v => v.trim()).filter(Boolean))];
  const getData = () => ({ u: parse($('setU').value), a: parse($('setA').value), b: parse($('setB').value) });
  const calculate = ({u,a,b}, op) => {
    const A = new Set(a), B = new Set(b), U = new Set(u);
    if (op === 'union') return [...new Set([...a,...b])];
    if (op === 'intersection') return a.filter(x => B.has(x));
    if (op === 'diffAB') return a.filter(x => !B.has(x));
    if (op === 'diffBA') return b.filter(x => !A.has(x));
    if (op === 'compA') return u.filter(x => !A.has(x));
    return [...a.filter(x => !B.has(x)), ...b.filter(x => !A.has(x))];
  };
  const meta = {
    union:['Gabungan','A ∪ B','Semua anggota unik dari A dan B.'], intersection:['Irisan','A ∩ B','Anggota yang terdapat pada A dan B.'],
    diffAB:['Selisih A − B','A − B','Anggota A yang tidak ada di B.'], diffBA:['Selisih B − A','B − A','Anggota B yang tidak ada di A.'],
    compA:['Komplemen A','A\'','Anggota U yang tidak ada di A.'], symDiff:['Beda Simetris','A ⊕ B','Anggota yang hanya ada di salah satu himpunan.']
  };
  function validate(d) {
    const invalid = [...d.a,...d.b].filter(x => !d.u.includes(x));
    const bad = Object.values(d).some(arr => arr.some(x => !/^[a-zA-Z0-9]+$/.test(x)));
    $('validation').textContent = bad ? 'Gunakan angka atau huruf sederhana, dipisahkan koma.' : invalid.length ? `Peringatan: ${invalid.join(', ')} berada di A/B tetapi tidak ada di U.` : '';
    $('validation').className = `message ${bad ? 'error' : invalid.length ? 'warning' : ''}`;
    return !bad;
  }
  function draw(d, result) {
    const c=$('vennCanvas'), x=c.getContext('2d'); x.clearRect(0,0,c.width,c.height); x.strokeStyle='#94a3b8'; x.strokeRect(10,10,580,280); x.font='bold 14px sans-serif'; x.fillStyle='#475569'; x.fillText('U (Semesta)',20,30);
    const circles=[[220,145,85,'#2563eb','A'],[380,145,85,'#0d9488','B']];
    circles.forEach(([cx,cy,r,color,label])=>{x.beginPath();x.arc(cx,cy,r,0,Math.PI*2);x.fillStyle=color+'22';x.fill();x.strokeStyle=color;x.lineWidth=3;x.stroke();x.fillStyle=color;x.fillText(label,cx-8,cy-r-12);});
    const common=d.a.filter(v=>d.b.includes(v)), onlyA=d.a.filter(v=>!d.b.includes(v)), onlyB=d.b.filter(v=>!d.a.includes(v));
    x.fillStyle='#334155'; x.font='14px sans-serif'; onlyA.forEach((v,i)=>x.fillText(v,175,135+i*20)); common.forEach((v,i)=>x.fillText(v,292,135+i*20)); onlyB.forEach((v,i)=>x.fillText(v,405,135+i*20));
    x.fillStyle='#64748b'; x.font='12px sans-serif'; x.fillText('Hasil: { '+result.join(', ')+' }',20,280);
  }
  function update() { const d=getData(); if(!validate(d)) return; const result=calculate(d,currentOp), m=meta[currentOp]; $('opName').textContent=m[0]; $('opFormula').textContent=m[1]; $('opResult').textContent=result.length?`{ ${result.join(', ')} }`:'{ } (kosong)'; $('opCard').textContent=result.length; $('opExplanation').textContent=m[2]; draw(d,result); }
  document.addEventListener('click', e => { const op=e.target.closest('[data-op]'); if(op){currentOp=op.dataset.op; update();} const preset=e.target.closest('[data-preset]'); if(preset){$('setU').value='1, 2, 3, 4, 5, 6, 7, 8, 9, 10'; $('setA').value=preset.dataset.preset==='disjoint'?'1, 2, 3':'1, 2, 3, 4, 5'; $('setB').value=preset.dataset.preset==='disjoint'?'7, 8, 9':'4, 5, 6, 7, 8'; update();} });
  ['setU','setA','setB'].forEach(id=>$(id).addEventListener('input',update)); $('clearInputs').addEventListener('click',()=>{['setU','setA','setB'].forEach(id=>$(id).value='');update();}); update();
  window.MatdisApp = { calculate, parse };
})();
