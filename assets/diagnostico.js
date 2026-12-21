/* LARÔ.IA — diagnostico.html: monta a mensagem do formulário e abre o WhatsApp.
   Depende de LAROIA_WHATSAPP, definido em main.js (carregado antes). */

const form = document.getElementById('diagnostico-form');
const dorEl = document.getElementById('dor');

// Quem chega por "Incluir no diagnóstico" num card de agente já vem com ele citado
const AGENTES = ['Memória', 'Transcrição', 'Síntese', 'Revisão', 'Evolução', 'Retorno'];
const agente = new URLSearchParams(window.location.search).get('agente');
if (AGENTES.includes(agente)) dorEl.value = `Quero entender se o agente ${agente} da LARÔ.IA serve pro meu consultório.`;

form.addEventListener('submit', (e) => {
  e.preventDefault();
  const nome = document.getElementById('nome').value.trim();
  const consultorio = document.getElementById('consultorio').value.trim();
  const situacao = document.getElementById('situacao').value;
  const dor = dorEl.value.trim();

  let msg = `Olá! Sou ${nome}`;
  if (consultorio) msg += `, do consultório ${consultorio}`;
  msg += `. Consultório de psiquiatria, com os relatórios hoje ${situacao}.`;
  if (dor) msg += ` O que mais pesa: ${dor}`;
  if (dor && !/[.!?]$/.test(dor)) msg += '.';
  msg += ' Quero agendar o diagnóstico gratuito da LARÔ.IA.';

  window.open(`https://wa.me/${LAROIA_WHATSAPP}?text=${encodeURIComponent(msg)}`, '_blank', 'noopener');
});
