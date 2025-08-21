/*************** Conocimientos base (FAQ) ***************/
const FAQ = [
  { patterns: ["me duele el estomago","dolor de estomago","dolor abdominal"],
    answer: "Un *dolor de estómago* puede deberse a indigestión, gastritis o incluso estrés.\n👉 Recomendaciones: descansar, tomar agua, evitar comidas pesadas o picantes.\n⚠️ Acude a urgencias si el dolor es muy fuerte, constante, aparece fiebre o vómito con sangre." },

  { patterns: ["gases","flatulencia","mucho aire","meteorismo"],
    answer: "Los *gases intestinales* pueden causar dolor e hinchazón.\n👉 Medidas: comer despacio, evitar refrescos y chicles, reducir legumbres y comidas muy grasosas.\nEjercicio suave (caminar) puede ayudar." },

  { patterns: ["vomito","nauseas","devolver comida"],
    answer: "El *vómito* suele deberse a infecciones, intoxicaciones o gastritis.\n👉 Recomendaciones: mantenerse hidratado en pequeños sorbos, dieta blanda (arroz, pan, plátano).\n⚠️ Urgencia si hay vómito con sangre, deshidratación o dolor abdominal intenso." },

  { patterns: ["hinchazon","vientre inflamado","panza inflamada"],
    answer: "La *hinchazón abdominal* puede ser por gases, estreñimiento o intolerancias.\n👉 Medidas: evitar bebidas carbonatadas, comer despacio, revisar si lácteos o gluten empeoran.\nSi es persistente, consulta a un médico." },

  { patterns: ["dieta blanda","que comer","alimentacion para estomago"],
    answer: "La *dieta blanda* incluye arroz, pan tostado, plátano, pollo cocido, manzana cocida.\n👉 Evita: café, alcohol, comidas picantes, fritos y lácteos enteros.\nEs útil en diarrea, gastritis o después de vómito." },

  { patterns: ["ansiedad estomago","estres estomago","nervios estomago"],
    answer: "El *estrés y la ansiedad* pueden causar dolor abdominal, diarrea o gastritis.\n👉 Recomendaciones: técnicas de relajación, ejercicio suave, evitar exceso de café.\nSi los síntomas son frecuentes, busca apoyo médico y psicológico." },

  { patterns: ["gastritis","ardor estómago","acidez estómago"],
    answer: "La *gastritis* es la inflamación del revestimiento del estómago.\nSíntomas: dolor o ardor, náusea, llenura, eructos.\nQué ayuda: comidas pequeñas, evitar alcohol, café y picante, usar antiácidos bajo indicación.\n⚠️ Urgencias: vómito con sangre, heces negras, dolor intenso, fiebre alta." },

  { patterns: ["diarrea","heces liquidas","gastroenteritis","intoxicación","estómago suelto","muchas veces al baño"],
    answer: "La *diarrea aguda* suele ser por infecciones.\n👉 Clave: hidratación (sueros), dieta suave (arroz, plátano, pan tostado), evitar lácteos y grasas.\n⚠️ Consulta si dura >3 días, hay sangre, fiebre alta, o deshidratación." },

  { patterns: ["reflujo","acidez","agruras","ardor pecho","regurgitacion","quema garganta"],
    answer: "El *reflujo* provoca ardor en el pecho y regurgitación.\n👉 Medidas: elevar cabecera, no comer antes de dormir, evitar café, alcohol y picante.\nTratamiento médico: antiácidos o IBP bajo indicación." },

  { patterns: ["estreñimiento","no puedo evacuar","heces duras","dificil ir baño","poca evacuación"],
    answer: "Para *estreñimiento*: aumenta fibra (frutas, verduras), agua suficiente, ejercicio regular.\n⚠️ Consulta médica si es persistente o con dolor intenso." },

  { patterns: ["colon irritable","sii","ibs","colitis nerviosa","tripas suenan","inflamación colon"],
    answer: "El *síndrome de intestino irritable (SII)* causa dolor crónico y cambios intestinales.\n👉 Mejora con dieta baja en FODMAP, manejo del estrés, fibra soluble y supervisión médica." },

  { patterns: ["úlceras","ulcera gastrica","ulcera duodenal","dolor estomago noche","dolor estomago ayunas"],
    answer: "Las *úlceras* son heridas en el estómago o duodeno.\n👉 Síntomas: dolor que mejora al comer o al tomar antiácidos, náusea, vómito.\n⚠️ Consulta urgente si hay vómito con sangre, heces negras o dolor muy fuerte." },

  { patterns: ["hepatitis","higado inflamado","piel amarilla","ojos amarillos","ictericia"],
    answer: "La *hepatitis* es inflamación del hígado (viral, tóxica, etc.).\n👉 Síntomas: cansancio, náusea, orina oscura, piel u ojos amarillos.\n⚠️ Urgente acudir a un médico si aparecen estos signos." },

  { patterns: ["pancreatitis","dolor arriba abdomen","dolor se va espalda","dolor despues alcohol"],
    answer: "La *pancreatitis* es inflamación del páncreas, muchas veces causada por alcohol o cálculos.\n👉 Síntomas: dolor abdominal fuerte que se va a la espalda, vómito, fiebre.\n⚠️ Es una urgencia médica, acude a hospital." },

  { patterns: ["apendicitis","dolor lado derecho abajo","dolor abdominal fuerte","nauseas con dolor"],
    answer: "La *apendicitis* suele dar dolor en la parte baja derecha del abdomen, acompañado de fiebre, náusea y pérdida de apetito.\n⚠️ Requiere atención médica inmediata (posible cirugía)." },

  { patterns: ["hemorroides","sangre papel","sangrado ano","bulto ano","picor ano"],
    answer: "Las *hemorroides* son venas inflamadas en el recto/ano.\n👉 Síntomas: dolor, sangrado al evacuar, comezón.\nQué ayuda: fibra, líquidos, baños de asiento, pomadas locales.\n⚠️ Consulta si hay sangrado abundante o dolor intenso." },

  { patterns: ["intolerancia lactosa","leche me cae mal","gases con leche","diarrea leche"],
    answer: "La *intolerancia a la lactosa* es la dificultad de digerir el azúcar de la leche.\n👉 Síntomas: gases, hinchazón, diarrea tras consumir lácteos.\nMedida principal: evitar leche o usar deslactosada." },

  { patterns: ["celiaquia","gluten","trigo me enferma","pan me hace daño"],
    answer: "La *celiaquía* es una enfermedad en la que el gluten daña el intestino.\n👉 Síntomas: diarrea crónica, pérdida de peso, anemia, distensión.\nTratamiento: dieta estricta sin gluten (de por vida)." }
];

/*************** Small talk (respuestas sociales) ***************/
const SMALLTALK = [
  { patterns: ["hola","buenas","hey","holi","qué tal"],
    answers: ["¡Hola! ¿Cómo estás? 😊", "¡Hey! Bienvenido 👋", "¡Hola! ¿Tienes alguna molestia gastrointestinal de la que quieras hablar?"] },
  { patterns: ["gracias","muchas gracias","te lo agradezco"],
    answers: ["¡De nada! ✨", "Con gusto, estoy para orientarte 🤗", "¡Un placer ayudarte!"] },
  { patterns: ["adiós","bye","nos vemos","hasta luego","chao"],
    answers: ["¡Hasta luego! Cuida tu salud 🙌", "Nos vemos pronto 👋", "Adiós, recuerda mantener una dieta balanceada 🍎"] }
];

/*************** Sugerencias ***************/
const SUGGESTIONS = [
  "Tengo diarrea, ¿qué puedo tomar?",
  "¿Cómo calmar la acidez por la noche?",
  "Me duele el estómago, ¿qué hago?",
  "Tengo gases y me siento inflamado",
  "¿Qué comer con gastritis?",
  "¿Qué dieta seguir si tengo diarrea?",
  "Tengo reflujo después de cenar",
  "¿Cómo aliviar el estreñimiento?",
  "Tengo vómito, ¿qué debo hacer?"
];

/*************** Utilidades ***************/
const chatEl = document.getElementById('chat');
const inputEl = document.getElementById('input');
const sendBtn = document.getElementById('send');
const pillbar = document.getElementById('pillbar');

function addMessage(role, content){
  const msg = document.createElement('div');
  msg.className = "msg " + role;
  msg.innerHTML = `<div class="avatar">${role === 'user' ? '🧑' : '🤖'}</div><div class="bubble"></div>`;
  msg.querySelector('.bubble').textContent = content;
  chatEl.appendChild(msg);
  chatEl.scrollTop = chatEl.scrollHeight;
  return msg.querySelector('.bubble');
}

function normalize(str){
  return str.toLowerCase().normalize('NFD').replace(/\p{Diacritic}/gu,'');
}

function bestFAQ(text){
  const t = normalize(text);
  for(const item of FAQ){
    for(const p of item.patterns){
      if(t.includes(normalize(p))){
        return item.answer;
      }
    }
  }
  return null;
}

function bestSmalltalk(text){
  const t = normalize(text);
  for(const group of SMALLTALK){
    for(const p of group.patterns){
      if(t.includes(normalize(p))){
        return group.answers[Math.floor(Math.random()*group.answers.length)];
      }
    }
  }
  return null;
}

function handleSend(text){
  if(!text.trim()) return;
  inputEl.value = '';
  addMessage('user', text.trim());

  const botBubble = addMessage('bot', "Escribiendo");
  botBubble.classList.add('dots');

  setTimeout(() => {
    botBubble.classList.remove('dots');
    let reply = bestSmalltalk(text) || bestFAQ(text);
    if(reply){
      botBubble.textContent = reply;
    } else {
      botBubble.textContent = "Lo siento, no entendí 🤔. Puedo orientarte en temas como gastritis, diarrea, reflujo, estreñimiento o colon irritable.";
    }
  }, 1200);
}

/*************** Eventos UI ***************/
sendBtn.addEventListener('click', () => handleSend(inputEl.value));
inputEl.addEventListener('keydown', e => {
  if(e.key === 'Enter' && !e.shiftKey){
    e.preventDefault();
    handleSend(inputEl.value);
  }
});

SUGGESTIONS.forEach(txt => {
  const p = document.createElement('button');
  p.className = 'pill';
  p.textContent = txt;
  p.onclick = () => handleSend(txt);
  pillbar.appendChild(p);
});

// Mensaje inicial
addMessage('bot', "👋 ¡Hola! Soy **GI Salud**. Puedo orientarte sobre síntomas comunes, autocuidado y señales de alarma en problemas gastrointestinales.");
