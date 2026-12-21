/* LARÔ.IA — medição de acesso com Google Analytics 4.
   Sem GA_ID nada é carregado. Conta só o clique e em que parte da página foi,
   nunca o que a pessoa digita. */

// Ao preencher, trocar em privacidade.html a frase "Não usamos cookies" por uma que cite o Google Analytics.
const GA_ID = ''; // formato G-XXXXXXXXXX

if (/^G-[A-Z0-9]+$/.test(GA_ID)) {
  window.dataLayer = window.dataLayer || [];
  window.gtag = function gtag() { window.dataLayer.push(arguments); };
  window.gtag('js', new Date());
  window.gtag('config', GA_ID, { allow_google_signals: false, allow_ad_personalization_signals: false });
  const tag = document.createElement('script');
  tag.async = true;
  tag.src = `https://www.googletagmanager.com/gtag/js?id=${GA_ID}`;
  document.head.append(tag);

  const contar = (evento, el) => {
    const local = el.closest('section[id]')?.id || (el.closest('nav') && 'menu') || (el.closest('footer') && 'rodape') || (el.matches('.wa-float') && 'botao-flutuante') || 'pagina';
    window.gtag('event', evento, { local });
  };
  document.addEventListener('click', (e) => {
    const link = e.target.closest('a');
    if (!link) return;
    if (link.getAttribute('href') === '#testar') contar('ver_funcionando', link);
    if (link.hostname === 'wa.me') contar('clique_whatsapp', link);
  });
  document.addEventListener('submit', (e) => {
    if (e.target.id === 'teste-form') contar('montar_relatorio', e.target);
    if (e.target.id === 'diagnostico-form') contar('clique_whatsapp', e.target);
  });
}
