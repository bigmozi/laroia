/* LARÔ.IA — demonstrativo_relatorio.html: simulação passo a passo de um relatório.
   Paciente, datas e textos são fictícios. */

const etapas = ['Pedido registrado', 'Relatório anterior encontrado', 'Papel transcrito', 'Rascunho montado', 'Conferência feita', 'Revisado e assinado'];

const steps = [
  {
    info: 'Paciente Exemplo · prazo: sexta',
    status: ['pedido aberto', 'idle'],
    agente: 'Apontador',
    log: 'Pedido de relatório atualizado registrado, com prazo pra sexta-feira.',
  },
  {
    status: ['antigo encontrado', 'ok'],
    agente: 'Arquivista',
    log: 'Achei o último relatório desta paciente: março do ano passado, digitalizado do papel.',
  },
  {
    status: ['1 trecho em dúvida', 'warn'],
    agente: 'Copista',
    log: 'Transcrevi o relatório. Uma palavra da segunda linha ficou ilegível e está marcada pra você conferir.',
  },
  {
    status: ['rascunho pronto', 'warn'],
    trechos: [
      ['Identificação', 'Paciente Exemplo, em acompanhamento neste consultório.', 'do relatório anterior'],
      ['Evolução', 'Comparecimento regular às consultas no período.', 'das anotações de consulta'],
      ['Finalidade', '[ preencher: pra que o relatório será usado ]', 'não encontrado nos registros'],
    ],
    agente: 'Memorialista',
    log: 'Montei o rascunho no seu modelo. Não achei a finalidade do relatório, então deixei em aberto.',
  },
  {
    status: ['faltam 2 itens', 'risk'],
    agente: 'Fiscal',
    log: 'Antes de assinar: preencher a finalidade e confirmar a palavra ilegível.',
  },
  {
    info: 'Paciente Exemplo · concluído',
    status: ['assinado por você', 'ok'],
    agente: 'Você',
    log: 'Preencheu a finalidade, conferiu a palavra e assinou. O relatório foi guardado na sua nuvem e já serve de base pro próximo.',
  },
];

let stepIndex = 0;
const badge = document.getElementById('status-badge');
const infoEl = document.getElementById('paciente-info');
const rascunhoEl = document.getElementById('rascunho');
const logEl = document.getElementById('agent-log');
const nextBtn = document.getElementById('sim-next');

function setBadge([text, mod]) {
  badge.textContent = text;
  badge.className = `badge badge--${mod}`;
}

function renderChecklist() {
  document.getElementById('checklist').innerHTML = etapas.map((label, i) => `
    <li>
      <input type="checkbox" disabled ${i < stepIndex ? 'checked' : ''} aria-label="${label}">
      <span class="${i < stepIndex ? 'is-done' : ''}">${label}</span>
    </li>`).join('');
}

function nextStep() {
  if (stepIndex >= steps.length) return;
  const s = steps[stepIndex++];
  renderChecklist();
  setBadge(s.status);
  if (s.info) infoEl.textContent = s.info;
  if (s.trechos) {
    rascunhoEl.innerHTML = s.trechos.map(([titulo, texto, origem]) => `
      <div class="sim__memorial-item">
        <strong>${titulo}</strong>
        <p>${texto}</p>
        <small>${origem}</small>
      </div>`).join('');
  }
  if (stepIndex === steps.length) {
    rascunhoEl.lastElementChild.innerHTML = '<strong>Finalidade</strong><p>Continuidade do acompanhamento.</p><small>preenchido por você</small>';
    nextBtn.disabled = true;
  }
  logEl.insertAdjacentHTML('afterbegin', `<p><b>${s.agente}:</b> ${s.log}</p>`);
}

function resetSim() {
  stepIndex = 0;
  nextBtn.disabled = false;
  renderChecklist();
  infoEl.textContent = 'Nenhum pedido aberto';
  setBadge(['aguardando pedido', 'idle']);
  rascunhoEl.innerHTML = '<p class="sim__empty">O rascunho aparece aqui.</p>';
  logEl.innerHTML = '';
}

nextBtn.addEventListener('click', nextStep);
document.getElementById('sim-reset').addEventListener('click', resetSim);
renderChecklist();
