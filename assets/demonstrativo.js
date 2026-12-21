/* LARÔ.IA — demonstrativo_relatorio.html: marcar uma etapa faz a simulação andar;
   desmarcar a última volta um passo. Paciente, datas e textos são fictícios. */

const ETAPAS = [
  { nome: 'Pedido recebido', status: ['pedido aberto', 'idle'], log: 'Relatório atualizado, pra sexta-feira.' },
  { nome: 'Relatório anterior encontrado', status: ['antigo encontrado', 'ok'], log: 'O último é de março do ano passado, em papel.' },
  {
    nome: 'Rascunho montado',
    status: ['rascunho pronto', 'warn'],
    log: 'Rascunho no seu modelo. O que não estava registrado ficou em aberto.',
  },
  { nome: 'Conferência feita', status: ['falta 1 item', 'risk'], log: 'Antes de assinar: preencher o exame psíquico.' },
  { nome: 'Você revisou e assinou', status: ['assinado por você', 'ok'], log: 'Pronto. O próximo já parte deste.' },
];
const RASCUNHO = 3; // etapas marcadas para o rascunho aparecer

const listaEl = document.getElementById('checklist');
const badge = document.getElementById('status-badge');
const infoEl = document.getElementById('paciente-info');
const rascunhoEl = document.getElementById('rascunho');
const logEl = document.getElementById('agent-log');
const resetBtn = document.getElementById('sim-reset');

listaEl.innerHTML = ETAPAS.map(({ nome }) => `<li><label><input type="checkbox"><span>${nome}</span></label></li>`).join('');
let rascunhoAtual = '';
const caixas = [...listaEl.querySelectorAll('input')];

function mostrar(feitas) {
  const fim = feitas === ETAPAS.length;
  caixas.forEach((caixa, i) => {
    caixa.checked = i < feitas;
    // só a próxima pode ser marcada e só a última marcada pode ser desfeita
    caixa.disabled = i !== feitas && i !== feitas - 1;
    caixa.closest('label').className = [i < feitas && 'is-done', i === feitas && 'is-next', i === feitas - 1 && 'is-last'].filter(Boolean).join(' ');
  });

  const [texto, tom] = feitas ? ETAPAS[feitas - 1].status : ['aguardando pedido', 'idle'];
  badge.textContent = texto;
  badge.className = `badge badge--${tom}`;
  infoEl.textContent = !feitas ? 'Nenhum pedido aberto' : `Paciente Exemplo · ${fim ? 'concluído' : 'prazo: sexta'}`;

  const partes = [
    ['Acompanhamento', 'Paciente Exemplo, em acompanhamento neste consultório.', 'do relatório anterior'],
    ['Seguimento', 'Comparecimento regular às consultas e boa adesão no período.', 'das suas anotações'],
    fim
      ? ['Exame psíquico', 'Orientação preservada, humor estável, pensamento organizado.', 'preenchido por você']
      : ['Exame psíquico', '[ preencher: só você pode descrever ]', 'não encontrado nas anotações'],
  ];
  const rascunho = feitas < RASCUNHO
    ? '<p class="sim__empty">O rascunho aparece aqui.</p>'
    : partes.map(([titulo, corpo, origem]) => `<div class="sim__memorial-item"><strong>${titulo}</strong><p>${corpo}</p><small>${origem}</small></div>`).join('');
  if (rascunho !== rascunhoAtual) rascunhoEl.innerHTML = rascunho; // só troca (e anima) quando muda
  rascunhoAtual = rascunho;
  logEl.innerHTML = feitas ? `<p>${ETAPAS[feitas - 1].log}</p>` : '<p>Marque a primeira etapa pra começar.</p>';
  resetBtn.hidden = !feitas;
}

caixas.forEach((caixa, i) => caixa.addEventListener('change', () => mostrar(caixa.checked ? i + 1 : i)));
resetBtn.addEventListener('click', () => {
  mostrar(0);
  caixas[0].focus();
});
mostrar(0);
