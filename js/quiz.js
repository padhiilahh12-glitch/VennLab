(() => {
 const $=id=>document.getElementById(id);
 const masterBank=[
  {type:'mc', q:'Jika A={1,2,3} dan B={3,4,5}, hasil A ∩ B adalah?', opts:['{1, 2}','{3}','{1, 2, 3, 4, 5}','{4, 5}'], ans:1, exp:'Irisan adalah anggota yang sama pada A dan B, yaitu 3.'},
  {type:'mc', q:'Jika A={1,2} dan B={2,3}, hasil A ∪ B adalah?', opts:['{1, 2, 3}','{2}','{1, 3}','{1, 2}'], ans:0, exp:'Gabungan berisi seluruh anggota unik dari kedua himpunan.'},
  {type:'essay', q:'Diketahui U={1,2,3,4,5,6} dan A={2,4,6}. Tuliskan anggota A\' (Komplemen A) tanpa spasi (contoh: {1,3,5}):', ans:'{1,3,5}', exp:'Komplemen A adalah anggota U yang bukan anggota A, yaitu {1,3,5}.'},
  {type:'mc', q:'A={a,b,c}, B={b,c,d}. Hasil A − B adalah?', opts:['{a}','{d}','{b,c}','{a,b,c,d}'], ans:0, exp:'Selisih A − B menyisakan anggota A yang tidak ada di B.'},
  {type:'essay', q:'Jika A={1,2} dan B={3,4}, berapa jumlah anggota dari A ∪ B (kardinalitas)? Ketik angka saja:', ans:'4', exp:'A ∪ B = {1, 2, 3, 4}, sehingga kardinalitasnya adalah 4.'},
  {type:'mc', q:'Jika A={4,5,6} dan B={1,2,3}, maka A ∩ B adalah?', opts:['{1,2,3,4,5,6}','{ }','{4,5,6}','{1,2,3}'], ans:1, exp:'Kedua himpunan tidak memiliki anggota yang sama, sehingga irisannya himpunan kosong ({ }).'},
  {type:'essay', q:'Jika A={x,y} dan B={y,z}, tuliskan hasil beda simetris A ⊕ B tanpa spasi (contoh: {x,z}):', ans:'{x,z}', exp:'Beda simetris adalah anggota yang hanya ada di salah satu himpunan saja, yaitu {x,z}.'},
  {type:'mc', q:'Manakah yang merupakan himpunan kosong?', opts:['{0}','{x | x ≠ x}','{x | x = x}','{∅}'], ans:1, exp:'Sifat x ≠ x tidak pernah bernilai benar untuk anggota apapun, sehingga menghasilkan himpunan kosong.'},
  {type:'essay', q:'Jika himpunan A memiliki 3 buah anggota, berapa banyak anggota dari himpunan kuasa (powerset) P(A)? Ketik angka saja:', ans:'8', exp:'Jumlah anggota himpunan kuasa dihitung dengan rumus 2^n, yaitu 2^3 = 8.'},
  {type:'mc', q:'Jika A ⊆ B, maka hasil dari A ∩ B adalah?', opts:['A','B','{ }','A ∪ B'], ans:0, exp:'Jika A adalah himpunan bagian dari B, irisan keduanya adalah himpunan A itu sendiri.'}
 ];

 let currentBank = [];
 let i = 0, firstTryCorrect = 0, wrongQuestions = [];
 let answeredCurrent = false;

 function shuffle(array) {
  let arr = [...array];
  for (let idx = arr.length - 1; idx > 0; idx--) {
   let j = Math.floor(Math.random() * (idx + 1));
   [arr[idx], arr[j]] = [arr[j], arr[idx]];
  }
  return arr;
 }

 function history(){
  const h = JSON.parse(localStorage.getItem('matdisScores')||'[]');
  $('scoreHistory').textContent = h.length ? h.map(x=>`${x.score} (${x.date})`).join(' • ') : 'Belum ada.';
 }

 function show(){
  const q = currentBank[i];
  answeredCurrent = false;
  $('quizProgress').textContent = `Soal ${i+1} dari ${currentBank.length} (${q.type === 'mc' ? 'Pilihan Ganda' : 'Isian Singkat'})`;
  $('quizQuestion').textContent = q.q;
  $('quizFeedback').textContent = '';
  $('nextQuestion').hidden = true;

  if(q.type === 'mc'){
   $('quizOptions').innerHTML = q.opts.map((x,n)=>`<button type="button" class="option" data-answer="${n}">${String.fromCharCode(65+n)}. ${x}</button>`).join('');
   $('quizEssay').hidden = true;
   $('quizOptions').hidden = false;
  } else {
   $('quizOptions').innerHTML = '';
   $('quizOptions').hidden = true;
   $('quizEssay').hidden = false;
   $('essayInput').value = '';
   $('essayInput').disabled = false;
   $('submitEssay').disabled = false;
   $('essayInput').focus();
  }
 }

 $('startQuiz').onclick = () => {
  $('quizStart').hidden = true;
  $('quizArea').hidden = false;
  $('quizSummary').hidden = true;
  currentBank = shuffle(masterBank);
  i = 0; firstTryCorrect = 0; wrongQuestions = [];

  if(!$('quizEssay')){
   const div = document.createElement('div');
   div.id = 'quizEssay';
   div.hidden = true;
   div.innerHTML = `<input type="text" id="essayInput" placeholder="Ketik jawaban Anda..." style="margin:10px 0; padding:10px; width:100%; max-width:400px; border:1px solid #cbd5e1; border-radius:6px;"><br><button type="button" id="submitEssay" style="padding:8px 16px;">Jawab</button>`;
   $('quizArea').insertBefore(div, $('quizFeedback'));
   
   $('submitEssay').onclick = () => {
    const val = $('essayInput').value.trim().replace(/\s+/g,'');
    const q = currentBank[i];
    const ok = val.toLowerCase() === q.ans.toLowerCase().replace(/\s+/g,'');
    
    if(!answeredCurrent){
     answeredCurrent = true;
     if(ok){
      firstTryCorrect++;
     } else {
      wrongQuestions.push(i + 1);
     }
    }

    if(ok){
     $('quizFeedback').textContent = 'Benar!';
     $('quizFeedback').className = 'message warning';
     $('submitEssay').disabled = true;
     $('essayInput').disabled = true;
     $('nextQuestion').hidden = false;
    } else {
     $('quizFeedback').textContent = 'Belum tepat. Coba lagi sampai benar!';
     $('quizFeedback').className = 'message error';
     $('essayInput').value = '';
     $('essayInput').focus();
    }
   };
  }
  show();
 };

 $('quizOptions').addEventListener('click', e => {
  const b = e.target.closest('[data-answer]');
  if(!b) return;
  const q = currentBank[i];
  const chosen = Number(b.dataset.answer);
  const ok = chosen === q.ans;
  
  if(!answeredCurrent){
   answeredCurrent = true;
   if(ok){
    firstTryCorrect++;
   } else {
    wrongQuestions.push(i + 1);
   }
  }

  if(ok){
   b.classList.add('correct');
   [...$('quizOptions').children].forEach(x => x.disabled = true);
   $('quizFeedback').textContent = 'Benar!';
   $('quizFeedback').className = 'message warning';
   $('nextQuestion').hidden = false;
  } else {
   b.classList.add('wrong');
   b.disabled = true;
   $('quizFeedback').textContent = 'Belum tepat. Coba lagi sampai benar!';
   $('quizFeedback').className = 'message error';
  }
 });

 $('nextQuestion').onclick = () => {
  i++;
  if(i < currentBank.length) {
   show();
  } else {
   const total = currentBank.length;
   const wrongCount = wrongQuestions.length;
   const correctCount = firstTryCorrect;
   const finalScore = Math.round((correctCount / total) * 100);

   let wrongListHtml = wrongCount > 0 
    ? `<p style="color:#b91c1c; font-weight:600;">Nomor soal yang sempat salah: ${wrongQuestions.join(', ')}</p>` 
    : `<p style="color:#15803d; font-weight:600;">Luar biasa! Benar semua pada percobaan pertama.</p>`;

   $('quizArea').hidden = true;
   $('quizSummary').hidden = false;
   $('quizSummary').innerHTML = `
    <h3>Quiz Selesai!</h3>
    <p>Nilai Akhir: <b style="font-size:22px; color:#2563eb;">${finalScore}</b> / 100</p>
    <p>Jawaban Benar (Pertama Kali): <b>${correctCount}</b> dari ${total}</p>
    <p>Sempat Salah: <b>${wrongCount}</b> soal</p>
    ${wrongListHtml}
    <button id="retry">Ulangi Quiz (Soal Diacak)</button>
   `;
   $('retry').onclick = () => $('startQuiz').click();

   const entry = { score: `${finalScore} (${correctCount}/${total})`, date: new Date().toLocaleString('id-ID') };
   const h = JSON.parse(localStorage.getItem('matdisScores')||'[]');
   h.unshift(entry);
   localStorage.setItem('matdisScores', JSON.stringify(h.slice(0,10)));
   history();
  }
 };
 history();
})();
