let tests=[];
const list=document.getElementById('quiz-list');
const area=document.getElementById('quiz-area');
async function init(){
  try{const r=await fetch('data/questions.json');tests=await r.json();render();}
  catch(e){list.innerHTML='<p>تعذر تحميل الاختبارات. تأكد من وجود ملف البيانات.</p>';}
}
function render(){
 const level=document.getElementById('level').value, subject=document.getElementById('subject').value;
 const filtered=tests.filter(t=>(level==='all'||t.level===level)&&(subject==='all'||t.subject===subject));
 list.innerHTML=filtered.map(t=>`<article class="quiz-card"><h3>${t.title}</h3><p>${t.level} · ${t.subject} · ${t.questions.length} أسئلة</p><button onclick="startQuiz('${t.id}')">ابدأ الآن</button></article>`).join('')||'<p>لا توجد اختبارات مطابقة حالياً.</p>';
}
function startQuiz(id){
 const test=tests.find(t=>t.id===id); if(!test)return;
 area.hidden=false;
 area.innerHTML=`<h2>${test.title}</h2><p>اختر إجابة واحدة لكل سؤال، ثم اضغط على تصحيح.</p>`+
 test.questions.map((q,i)=>`<div class="question"><strong>${i+1}. ${q.text}</strong>${q.options.map((o,j)=>`<label><input type="radio" name="q${i}" value="${j}"> ${o}</label>`).join('')}</div>`).join('')+
 '<button onclick="correctQuiz(\''+id+'\')">تصحيح الاختبار</button><div id="result"></div>';
 area.scrollIntoView({behavior:'smooth'});
}
function correctQuiz(id){
 const test=tests.find(t=>t.id===id);let score=0,answered=0;
 test.questions.forEach((q,i)=>{const a=document.querySelector(`input[name="q${i}"]:checked`);if(a){answered++;if(Number(a.value)===q.answer)score++;}});
 document.getElementById('result').innerHTML=`<p class="result">نتيجتك: ${score} / ${test.questions.length}</p><p>أجبت عن ${answered} من ${test.questions.length} أسئلة.</p>`;
}
document.getElementById('level').addEventListener('change',render);
document.getElementById('subject').addEventListener('change',render);
init();

const quizList = document.getElementById('quiz-list');

async function loadQuizzes() {
  try {
    const response = await fetch('./data/questions.json');

    if (!response.ok) {
      throw new Error('تعذر تحميل الأسئلة');
    }

    const questions = await response.json();

    quizList.innerHTML = '';

    questions.forEach((quiz, index) => {
      const item = document.createElement('div');

      item.className = 'quiz-item';
      item.textContent = quiz.title || `اختبار ${index + 1}`;

      quizList.appendChild(item);
    });

  } catch (error) {
    console.error('خطأ في تحميل الاختبارات:', error);
  }
}

if (quizList) {
  loadQuizzes();
}
