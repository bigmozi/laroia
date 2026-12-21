/* LARÔ.IA — teste na home: separa anotações soltas nas partes de um relatório.
   Regras simples por palavra-chave, sem IA e sem rede. A frase entra como foi escrita. */

// A ordem das regras importa: a primeira que reconhecer a frase fica com ela
const PARTES = [
  ['Exame psíquico', /exame ps|orientad|eut[íi]mic|colaborativ|afeto|ju[íi]zo|del[íi]ri|alucina|pensamento/i],
  ['Medicações', /\d\s?(mg|ml|gotas?)\b|medica|rem[ée]dio|dose|comprimido/i],
  ['Avaliação mais recente', /[úu]ltima consulta|hoje|atualmente|refere|relata|melhor|pior|est[áa]vel/i],
  ['Conduta', /retorno|encaminh|manter|mant[ée]m|reavalia|pr[óo]xima consulta|necessidade/i],
  ['Seguimento', /terapia|psic[óo]log|psican[áa]l|atividade f[íi]sica|caminhada|exerc[íi]cio|ades[ãa]o|compareceu|consultas/i],
  ['Quadro inicial', /chegou|in[íi]cio|inicial|queixa|apresentava|sintoma|ins[ôo]nia|trist|ansie|ansios|p[âa]nico|humor|crise|irrita/i],
  ['Acompanhamento', /acompanh|desde/i],
  ['Identificação', /\banos\b|paciente/i],
];
const ORDEM = ['Identificação', 'Acompanhamento', 'Quadro inicial', 'Seguimento', 'Medicações', 'Avaliação mais recente', 'Exame psíquico', 'Conduta'];

const testeForm = document.getElementById('teste-form');
const draftEl = document.getElementById('teste-rascunho');

const frase = (s) => {
  const t = s.trim();
  return t.charAt(0).toUpperCase() + t.slice(1) + (/[.!?]$/.test(t) ? '' : '.');
};

// texto em lista vira tópicos, como as medicações costumam aparecer no relatório
function bloco(titulo, texto, origem, lacuna) {
  const el = document.createElement('div');
  el.className = `try__part${lacuna ? ' try__part--gap' : ''}`;
  [['strong', titulo], [Array.isArray(texto) ? 'ul' : 'p', texto], ['small', origem]].forEach(([tag, conteudo]) => {
    const n = document.createElement(tag);
    if (tag === 'ul') {
      n.append(...conteudo.map((item) => {
        const li = document.createElement('li');
        li.textContent = item;
        return li;
      }));
    } else n.textContent = conteudo;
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

  draftEl.replaceChildren(...ORDEM.map((t) => (achados[t]
    ? bloco(t, t === 'Medicações' ? achados[t] : achados[t].join(' '), 'das suas anotações')
    : bloco(t, t === 'Exame psíquico' ? 'Falta preencher. Essa parte só você pode descrever.' : 'Falta preencher', 'não encontrado nas anotações', true))));
  if (soltas.length) draftEl.append(bloco('Pra você encaixar', soltas.join(' '), 'não reconhecido pelo teste', true));

  const faltam = ORDEM.filter((t) => !achados[t]).length;
  const prontas = ORDEM.length - faltam;
  document.getElementById('teste-status').textContent = faltam
    ? `${prontas} de ${ORDEM.length} partes prontas sozinhas. ${faltam === 1 ? 'Falta 1' : `Faltam ${faltam}`} pra você completar.`
    : `${prontas} de ${ORDEM.length} partes prontas. Agora é revisar e assinar.`;
  document.getElementById('teste-cta').hidden = false;
  if (window.matchMedia('(max-width: 859px)').matches) document.querySelector('.try__out').scrollIntoView();
});
