/* LARÔ.IA — teste na home: separa anotações soltas nas partes de um relatório.
   Regras simples por palavra-chave, sem IA e sem rede. A frase entra como foi escrita. */

const PARTES = [
  ['Plano', /retorno|encaminh|pr[óo]xima consulta|reavalia/i],
  ['Medicação', /medica|rem[ée]dio|dose|\d\s?mg|comprimido/i],
  ['Sintomas', /ansiedade|ansios|humor|triste|p[âa]nico|irrita|sintoma|crise|queixa/i],
  ['Trabalho e rotina', /trabalh|estud|escola|fam[íi]lia|rotina|exerc[íi]cio/i],
  ['Evolução', /melhor|pior|est[áa]vel|dorm|sono|consultas|compareceu/i],
  ['Identificação', /\banos\b|acompanha|paciente/i],
];
const ORDEM = ['Identificação', 'Finalidade', 'Evolução', 'Sintomas', 'Trabalho e rotina', 'Medicação', 'Plano'];

const testeForm = document.getElementById('teste-form');
const draftEl = document.getElementById('teste-rascunho');

const frase = (s) => {
  const t = s.trim();
  return t.charAt(0).toUpperCase() + t.slice(1) + (/[.!?]$/.test(t) ? '' : '.');
};

function bloco(titulo, texto, origem, lacuna) {
  const el = document.createElement('div');
  el.className = `try__part${lacuna ? ' try__part--gap' : ''}`;
  [['strong', titulo], ['p', texto], ['small', origem]].forEach(([tag, conteudo]) => {
    const n = document.createElement(tag);
    n.textContent = conteudo;
    el.append(n);
  });
  return el;
}

testeForm.addEventListener('submit', (e) => {
  e.preventDefault();
  const achados = {};
  const soltas = [];
  document.getElementById('teste-notas').value
    .split(/\n|;|\.(?=\s|$)/)
    .filter((s) => s.trim())
    .forEach((s) => {
      const parte = PARTES.find(([, regra]) => regra.test(s));
      if (parte) (achados[parte[0]] ||= []).push(frase(s));
      else soltas.push(frase(s));
    });
  const finalidade = document.getElementById('teste-finalidade').value;
  if (finalidade) achados.Finalidade = [frase(finalidade)];

  draftEl.replaceChildren(...ORDEM.map((t) => (achados[t]
    ? bloco(t, achados[t].join(' '), t === 'Finalidade' ? 'escolhido por você' : 'das suas anotações')
    : bloco(t, 'Falta preencher', 'não encontrado nas anotações', true))));
  if (soltas.length) draftEl.append(bloco('Pra você encaixar', soltas.join(' '), 'não reconhecido pelo teste', true));

  const faltam = ORDEM.filter((t) => !achados[t]).length;
  const prontas = ORDEM.length - faltam;
  document.getElementById('teste-status').textContent = faltam
    ? `${prontas} de ${ORDEM.length} partes prontas. ${faltam === 1 ? 'Falta 1' : `Faltam ${faltam}`} pra você completar.`
    : `${prontas} de ${ORDEM.length} partes prontas. Agora é revisar e assinar.`;
  document.getElementById('teste-cta').hidden = false;
  if (window.matchMedia('(max-width: 859px)').matches) document.querySelector('.try__out').scrollIntoView();
});
