// Monta as listas de conteudo.js e move as cenas pela rolagem. Texto se muda em conteudo.js, não aqui.
const C = window.CONTEUDO;
const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
const lim = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
const faixa = (v, a, b) => lim((v - a) / (b - a));
const suave = t => t < .5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
const salta = t => t <= 0 ? 0 : 1 + 2.7 * Math.pow(t - 1, 3) + 1.7 * Math.pow(t - 1, 2);
const mix = (a, b, t) => a + (b - a) * t;
const calmo = matchMedia('(prefers-reduced-motion:reduce)').matches;
if (!calmo) addEventListener('click', () => document.documentElement.style.scrollBehavior = 'smooth', {once: true, capture: true});   // só a partir do primeiro clique: quem chega por um link com # cai direto no lugar, sem atravessar a página
const emPe = matchMedia('(max-width:500px),(max-width:820px) and (orientation:portrait)'), estreito = () => emPe.matches;   // a mesma condição do estilo.css

// ---------- conteúdo: entra sempre como texto, nunca como HTML ----------
const cria = (tag, classe, ...filhos) => { const e = document.createElement(tag); if (classe) e.className = classe; e.append(...filhos); return e };
const junta = t => t.replace(/(\S)-(?=\S)/g, '$1\u2060-\u2060');                  // DASN-SIMEI nunca quebra no meio
const porPalavra = t => cria('h2', '', ...t.split(' ').flatMap((p, i) => { const x = cria('i', '', p); x.style.setProperty('--i', i); return [cria('span', '', x), ' '] }));   // o título sobe palavra por palavra

$('#frase').textContent = junta(C.perfil.frase);
$('.falas').append(...[C.servicos.abertura, ...C.servicos.itens, C.servicos.fim].map(x => cria('div', 'fala', porPalavra(x.titulo), cria('p', '', junta(x.texto)))));
$('.fala:last-child').append($('.hero .botao').cloneNode(true));
$('.trilho').append(...C.trajetoria.map(x => cria('article', 'marco', cria('h3', '', cria('span', 'quando', x.quando), x.titulo), cria('p', '', junta(x.texto)))));
$('#trajetoria').style.setProperty('--n', C.trajetoria.length);
const numero = n => n.toLocaleString('pt-BR');
$('#horas').textContent = numero(C.formacao.horasTotais);
$('#formacao ul').append(...C.formacao.itens.map(x => cria('li', '', x.nome, cria('span', '', numero(x.horas) + ' h'))));
$('#instagram').href = `https://www.instagram.com/${C.perfil.instagram}/`; $('#instagram').textContent = '@' + C.perfil.instagram;

// ---------- avaliações: a lista vem da planilha do Marcos, só com o que ele aprovou, e o convite manda para lá (ferramentas/avaliacoes.gs) ----------
const servico = C.perfil.avaliacoes, zap = texto => `https://wa.me/${C.perfil.whatsapp}?text=${encodeURIComponent(texto)}`;
const cinco = (tag, dentro = () => '') => { const s = '<svg viewBox="0 0 100 100" aria-hidden="true"'; return [1, 2, 3, 4, 5].map(n => `<${tag} class="astro" style="--i:${n}">${dentro(n)}${s}><use href="#estrela"/></svg>${s} fill="url(#acesa)"><use href="#estrela"/></svg></${tag}>`).join('') };
const acende = (onde, n) => $$('.astro', onde).forEach((x, i) => x.classList.toggle('acesa', i < n));
const mes = new Intl.DateTimeFormat('pt-BR', {month: 'long', year: 'numeric'});
const mostra = lista => {
  $('.ditas ul').append(...lista.map(x => {
    const nota = cria('div', 'nota'); nota.innerHTML = cinco('i'); nota.setAttribute('role', 'img'); nota.setAttribute('aria-label', `Nota ${x.nota} de 5`);
    new IntersectionObserver(([v], olho) => { if (v.isIntersecting) { acende(nota, x.nota); olho.disconnect() } }, {threshold: 1}).observe(nota);
    return cria('li', '', nota, cria('p', '', junta(x.texto)), cria('cite', '', junta(x.nome), cria('span', '', +new Date(x.quando) ? mes.format(new Date(x.quando)) : '')));
  }));
  const media = $('.media');                           // shortcut: conta só as que a página mostra, até 8; quando houver "ver todas", o programa manda o total
  $('b', media).textContent = (lista.reduce((s, x) => s + +x.nota, 0) / lista.length).toFixed(1).replace('.', ','); $('span', media).textContent = lista.length + (lista.length > 1 ? ' avaliações' : ' avaliação'); media.hidden = false;
  const y = scrollY, antes = avaliar.getBoundingClientRect().top, noFim = document.documentElement.scrollHeight - innerHeight - y < 5; $('.ditas').hidden = false;
  if (antes < innerHeight / 2) {                       // quem já está no convite, ou depois dele, continua vendo o que via
    scrollBy({top: avaliar.getBoundingClientRect().top - antes, behavior: 'instant'}); delete atual.pos;
    if (antes > 0 && location.hash === '#avaliacoes') S.aval.scrollIntoView({behavior: 'instant'});   // menos quem veio pelo link das avaliações: vê a lista
    else if (!noFim && /reload|back/.test(performance.getEntriesByType('navigation')[0]?.type)) scrollTo({top: y, behavior: 'instant'});   // e quem recarregou: o navegador já devolveu a posição de antes, que contava com a lista. shortcut: no celular, se sem a lista a página acaba antes dessa posição, fica no fim; guardar a posição se incomodar
  }
  refaz();
};
const avaliar = $('#avaliar'), sua = $('.estrelas'), recado = $('.recado');
if (servico) fetch(servico, {credentials: 'omit'}).then(r => r.json()).then(lista => lista.length && mostra(lista)).catch(() => {});   // sem a lista, a página continua inteira
sua.insertAdjacentHTML('beforeend', cinco('label', n => `<input type="radio" name="nota" value="${n}" aria-label="${n} de 5" required>`) + '<i class="passa"><i class="risco"></i></i>');
const passaLuz = n => { if (!calmo) $('.passa').animate([{opacity: 0, transform: 'none'}, {opacity: 1, offset: .12}, {opacity: 1, offset: .75}, {opacity: 0, transform: `translateX(${n * 20}%)`}], {duration: 260 + n * 130, easing: 'cubic-bezier(.4,0,.3,1)'}) };
sua.addEventListener('change', e => { const n = +e.target.value; acende(sua, n); avaliar.classList.add('pronta'); passaLuz(n) });
avaliar.addEventListener('change', e => e.target.value = e.target.value.trim());                 // só espaço não vale como resposta
const diz = (...partes) => { recado.replaceChildren(...partes); recado.scrollIntoView({block: 'nearest'}) };
avaliar.addEventListener('submit', async e => {
  e.preventDefault(); if (avaliar.matches('.indo')) return;
  const d = Object.fromEntries(new FormData(avaliar)), n = +d.nota, coluna = sua.parentElement;
  coluna.style.minHeight = coluna.offsetHeight + 'px'; avaliar.classList.add('indo'); diz('Enviando…');   // a altura fica, para a página não pular
  try {
    const r = await fetch(servico, {method: 'POST', body: JSON.stringify({...d, nota: n}), credentials: 'omit', signal: AbortSignal.timeout?.(20000)});
    if (!(await r.json()).ok) throw new Error('recusada');
    avaliar.classList.add('foi'); sua.inert = true; passaLuz(n);
    diz('Avaliação recebida, obrigado. Ela será publicada aqui após a minha verificação.');
  } catch {
    const a = cria('a', '', 'envie pelo WhatsApp'); a.href = zap(`Avaliação para o site\n${'★'.repeat(n)}${'☆'.repeat(5 - n)} ${n} de 5\n“${d.texto}”\n${d.nome}\nAutorizo a publicação no site.`);
    diz('Não foi possível enviar agora. Tente novamente ou ', a, '.');
  }
  avaliar.classList.remove('indo');
});

if (C.perfil.whatsapp) $$('[data-zap]').forEach(a => a.href = zap(C.perfil.mensagem));

// a citação acende palavra por palavra com a rolagem
const cit = $('.citacao'); cit.innerHTML = cit.textContent.split(' ').map(p => `<span>${p}</span>`).join(' ');
const palavras = $$('span', cit), falas = $$('.fala'), folhas = $$('.folha').reverse(), marcos = $$('.marco');
const linhas = $$('.org path'), caixas = $$('.org g'), blocos = $$('.bloco');
linhas.forEach(l => { l.style.strokeDasharray = 1; l.style.strokeDashoffset = 1 });
folhas.forEach(f => f.insertAdjacentHTML('beforeend', '<div class="tampa"><div class="sombra"></div></div><div class="visto"></div><div class="feixe"></div>'));
const fotos = $$('.fotoluz'), livres = fotos.filter(f => !f.closest('.preso'));
fotos.forEach(f => f.insertAdjacentHTML('beforeend', '<i class="risco"></i><i class="risco"></i>'));
const varre = (el, v) => { el.style.setProperty('--v', v); el.style.setProperty('--a', faixa(v, 0, .04) * (1 - faixa(v, .94, 1))) };

// posição de cada folha espalhada: x, y (fração da tela) e giro
const solta = [[-.10,-.20,-14],[.17,-.10,11],[-.13,.20,8],[.13,.24,-9]];
const solta2 = [[-.24,-.10,-14],[.26,-.08,11],[-.22,.14,8],[.24,.15,-9]];

const S = {mesa: $('.mesa'), hero: $('.hero'), serv: $('#servicos'), traj: $('#trajetoria'), ideia: $('.ideia'), modelo: $('.modelo'), elogio: $('.elogio'), calex: $('.calex'), form: $('#formacao'), aval: $('#avaliacoes'), fim: $('#contato')};

// ---------- a tela: medida ao abrir e mantida ----------
// O navegador de dentro do Instagram muda a altura da janela no meio da leitura (a barra some, o teclado abre). Página que usa vh ou svh se refaz a cada
// mudança e joga a pessoa para outra parte. Aqui a medida vale do primeiro toque em diante, até o celular girar; aí refaz devolve a pessoa à parte em que estava.
const raiz = document.documentElement, regua = cria('i', 'regua', 'x'), mede = altura => { regua.style.height = altura; return regua.getBoundingClientRect().height }; document.body.append(regua);
let livre = true, largura = 0, vista = 0, alto = 0, sobraHero = 0;   // vista: altura em que o conteúdo tem de caber. alto: a maior janela até agora, para o fundo cobrir tudo
addEventListener('touchstart', () => livre = false, {passive: true});
function medirTela(){                                 // devolve se o tamanho mudou
  const antes = largura + 'x' + vista;
  if (raiz.clientWidth !== largura || innerHeight > vista * 1.4) livre = true;   // girou, ou a medida foi feita com o teclado aberto e ele fechou
  const poe = (nome, valor) => raiz.style.setProperty(nome, valor), letra = mede('auto') / 100, cheia = mede('100vh');
  alto = livre ? cheia : Math.max(alto, cheia); poe('--alto', alto + 'px');
  if (livre) {
    largura = raiz.clientWidth; vista = Math.min(mede('100svh'), innerHeight);   // navegador antigo ignora svh e fica com a medida de cima: vale a altura à vista
    const p = Math.min(1, ...estreito() ? [largura / 360, vista / 640] : [largura / 740, vista / 320]);   // o desenho cabe em 360x640 em pé e em 740x320 deitado; em tela menor, encolhe junto
    poe('--vh', vista / 100 + 'px'); poe('--p', p); poe('--k', 1 / letra); poe('--l', p / letra);
    raiz.classList.toggle('baixa', vista <= (largura <= 820 ? 760 : 540));
  }
  sobraHero = Math.max(0, S.hero.offsetHeight - vista); S.hero.style.setProperty('--st', -sobraHero + 'px'); S.mesa.style.height = sobraHero ? `calc(200*var(--vh) + ${sobraHero}px)` : '';   // se a abertura passar da tela, rola essa sobra antes de prender
  return antes !== largura + 'x' + vista;
}
const escala = () => estreito() ? Math.min(innerWidth / 640, vista / 1250) : Math.min(innerWidth / 1500, vista / 860);   // tamanho dos papéis

// quanto da cena já passou; ini e fim são telas de folga em que a cena só é revelada ou coberta
const fase = (el, ini = 0, fim = 0) => { const r = el.getBoundingClientRect(), v = vista; return lim((-r.top - ini * v) / (r.height - v * (1 + ini + fim))) };
const alvo = {}, atual = {}, partes = $$('main > *'); let lugar;   // lugar: a parte que está no alto da tela e quanto dela já passou
function medir(){
  const v = vista, m = estreito(), parte = partes.filter(x => x.getBoundingClientRect().top <= 1).pop() || partes[0], q = parte.getBoundingClientRect();
  lugar = {parte, passou: -q.top / q.height};
  alvo.hero = lim((scrollY - sobraHero) / v);
  alvo.papel = fase(S.serv);
  const t = S.traj.getBoundingClientRect();
  alvo.traj = m ? lim((v * .7 - t.top) / t.height) : fase(S.traj, 0, 1);
  alvo.cobre = m ? 0 : lim(1 - S.ideia.getBoundingClientRect().top / v);
  alvo.quadro = fase(S.modelo, 1); alvo.cita = fase(S.elogio);
  livres.forEach((f, i) => alvo['foto' + i] = faixa(1 - f.getBoundingClientRect().top / v, .12, .66));
  const o = $('.org').getBoundingClientRect(); alvo.org = lim((v * .92 - o.top) / (o.height * 1.05));
  const c = S.fim.getBoundingClientRect(); alvo.fim = faixa((v - c.top) / c.height, .3, 1);
  alvo.pos = scrollY;
}
let noite = 0, pulso = 0, dyPilha = 0;
const quase = o => Math.max(.004, o);               // nunca some de todo: o navegador deixa a camada pronta antes de ela aparecer, sem engasgo
function papelada(p){
  const m = estreito(), monta = suave(faixa(p, .08, .24)), fecha = suave(faixa(p, .80, .90)), capa = suave(faixa(p, .84, .94));
  noite = suave(faixa(p, .10, .20));
  const esc = escala(); $('.mundo').style.setProperty('--esc', esc);
  const passo = (p - .24) / .14;                       // 0..4 enquanto cada folha está em destaque
  const rx = mix(mix(0, 56, monta), 0, fecha), rz = mix(mix(0, -34, monta), -5, fecha), dy = mix(mix(0, mix(135, 25, lim(passo / 3.2)), monta), 0, fecha);   // a pilha sobe aos poucos
  dyPilha = mix(135, 25, lim(passo / 3.2));
  const base = `translateY(${dy}px) rotateX(${rx}deg) rotateZ(${rz}deg)`;
  let brilho = 0; pulso = 0;
  folhas.forEach((f, i) => {
    const s = (m ? solta2 : solta)[i], z = mix(mix(0, (3 - i) * 118, monta), (3 - i) * 2 + 2, fecha);
    const foco = monta * (1 - fecha) * (1 - faixa(Math.abs(passo - i - .5), .42, .72));
    const foi = i < 3 ? suave(faixa(passo, i + .84, i + 1.26)) * (1 - faixa(p, .80, .85)) : 0;  // folha já conferida sobe e some
    f.style.transform = `translate(${s[0] * innerWidth / esc * (1 - monta)}px,${s[1] * vista / esc * (1 - monta)}px) ${base} rotateZ(${s[2] * (1 - monta)}deg) translateZ(${z + foco * 26 + foi * 190}px) translateX(${foco * (m ? 24 : 60)}px)`;
    f.style.opacity = 1 - foi;
    // a luz desce pela folha: acima dela, claro; abaixo, penumbra
    const v = faixa(passo, i + .08, i + .62), [tampa, visto, feixe] = [...f.children].slice(-3), sombra = tampa.firstChild;
    sombra.style.opacity = quase(noite * .82); sombra.style.transform = `translateY(${v * 100}%)`;
    feixe.style.transform = `translateY(${v * 397}px)`; feixe.style.opacity = quase(noite * faixa(v, 0, .05) * (1 - faixa(v, .95, 1)));
    visto.style.transform = `scale(${salta(faixa(passo, i + .58, i + .76))})`;
    if (v > 0 && v < 1) brilho = Math.sin(v * Math.PI);
    const onda = faixa(passo, i + .58, i + 1.05); if (onda > 0 && onda < 1) pulso = onda;       // cada "conferido" solta uma onda no chão de luz
  });
  $('.dia').style.opacity = 1 - noite;
  $('.piso').style.opacity = quase(noite * mix(.4 + brilho * .4, .15, fecha));
  const [fundo, frente] = $$('.pasta'), halo = $('.halo');
  fundo.style.opacity = quase(faixa(p, .16, .24)); fundo.style.transform = `${base} translateZ(-14px)`;
  frente.style.opacity = quase(capa > 0 ? 1 : 0); frente.style.transform = `${base} translateZ(12px) rotateY(${mix(-150, 0, capa)}deg)`;
  frente.style.setProperty('--s', faixa(p, .925, .995));
  halo.style.transform = `${base} translateZ(-60px)`; halo.style.opacity = quase(fecha * mix(.35, .95, capa));
  const qual = p < .115 ? 0 : p < .20 ? -1 : p > .82 ? 5 : 1 + lim(Math.floor(passo), 0, 3);   // -1: a sala escurece sem texto
  falas.forEach((f, i) => { f.classList.toggle('on', i === qual); f.classList.toggle('foi', qual === -1 ? i === 0 : i < qual) });
}
function trajetoria(t){
  const m = estreito(), tr = $('.trilho'), fio = $('.fio'), ponta = m ? t : mix(.10, 1, t);
  const chegou = m ? fio.offsetTop + ponta * fio.offsetHeight : fio.offsetLeft + ponta * fio.offsetWidth;
  const onde = marcos.map(x => m ? x.offsetTop + 12 : x.offsetLeft + 6), fim = marcos[marcos.length - 1];
  const sobra = Math.max(0, fim.offsetLeft + fim.offsetWidth - innerWidth * .92);   // não usa scrollWidth: o clarão da ponta aumentaria a conta
  const largo = fio.offsetWidth; tr.style.transform = m ? '' : `translateX(${-t * sobra}px)`;
  $('.ponta').style.transform = m ? `translateY(${ponta * fio.offsetHeight}px)` : `translateX(${ponta * largo}px)`; $('.fio i').style.transform = m ? `scaleY(${ponta})` : `scaleX(${ponta})`;
  marcos.forEach((x, i) => x.classList.toggle('ok', onde[i] <= chegou));
}
const luzes = $$('.clarao,.facho,.tubo'); let altura = 0;
const recua = (el, c) => { el.style.transform = c ? `scale(${1 - c * .07})` : ''; el.style.opacity = 1 - c * .75 };   // a cena recua enquanto o papel desliza por cima
const cenas = {
  hero(h){                                             // a barra de luz desce atrás dele enquanto a página rola
    luzes.forEach(x => x.style.transform = `translateY(${h * .8 * altura}px)`); $('.contorno').style.opacity = 1 - faixa(h, .05, .5);
    if (!calmo) recua(S.hero, h); S.hero.style.visibility = h > .995 ? 'hidden' : 'visible';
  },
  papel: papelada, traj: trajetoria,
  cobre(c){ if (!estreito() && !calmo) recua($('.preso', S.traj), c); else $('.preso', S.traj).style.cssText = '' },
  quadro(p){                                           // a luz cruza o Canvas e acende cada bloco; no fim, sobra a proposta de valor
    const m = estreito(), v = faixa(p, .05, .72), q = $('.quadro'), fim = m ? q.offsetHeight : q.offsetWidth;
    const onde = blocos.map(b => m ? b.offsetTop + b.offsetHeight * .45 : b.offsetLeft + b.offsetWidth * .4);
    const luz = q.lastElementChild; luz.style.transform = m ? `translateY(${v * fim}px)` : `translateX(${v * fim}px)`; luz.style.opacity = quase(faixa(v, 0, .04) * (1 - faixa(v, .94, 1))); q.classList.toggle('foco', p > .8);
    blocos.forEach((b, i) => b.classList.toggle('aceso', v * fim >= onde[i])) },
  cita(p){ const n = palavras.length, c = faixa(p, .14, .88) * 1.35;
    varre($('.elogio .fotoluz'), faixa(p, 0, .3));
    palavras.forEach((w, i) => { w.style.opacity = mix(.16, 1, faixa(c, i / n, (i + 2.5) / n));
      w.style.color = `color-mix(in srgb,var(--marfim) ${faixa(c, (i + 2) / n, (i + 6) / n) * 100}%,color-mix(in srgb,var(--luz) 55%,#fff))` }) },
  org(p){ const ordem = [0, .14, .24, .36, .58, .66, .74], fios = [.08, .20, .30, .46, .52, .58];
    caixas.forEach((x, i) => x.style.opacity = faixa(p, ordem[i], ordem[i] + .1));
    linhas.forEach((l, i) => l.style.strokeDashoffset = 1 - faixa(p, fios[i], fios[i] + .14)) },
  fim(p){ $('.aurora').style.setProperty('--f', suave(p)) }
};
livres.forEach((f, i) => cenas['foto' + i] = v => varre(f, v));

/* ---------- campo de luz: um só conjunto de pontos que muda de forma a cada cena ---------- */
const VERT = `
attribute vec2 g; attribute vec4 r;
uniform vec2 W,pc,dedo,fx; uniform float dpr,t,m,fa,fb,esc,dy,pulso,xc,lx,voz,da,cel,lado;
varying float b;
float sino(float x){ return exp(-x*x); }
vec4 mar(float s){                                   // superfície de luz, vista em perspectiva
  float z=mix(1.1,9.,pow(g.y,1.5)), x=(g.x-.5)*1.24*W.x/W.y*z, f=.9*W.y;
  float h=.17*sin(x*1.05+t*.42)+.12*sin(z*1.8-t*.6)+.07*sin(x*2.2-z*1.35+t*.8);
  float sx=W.x*.5+x*f/z, sy=W.y*mix(mix(.60,.70,cel),.64,s)+(.52-h)*f/z;
  float k=smoothstep(-.3,.36,h)*smoothstep(1.,.78,g.y)*smoothstep(0.,.08,g.y);
  float foco=sino((sx-mix(W.x*lado,W.x*.6,s))/(W.x*mix(.30,.36,s)));
  return vec4(sx,sy,clamp(3.3/z,.9,2.5),k*mix(.16+foco*.75,.30+foco*.85,s)*mix(1.,.55,cel*(1.-s)));
}
vec4 piso(){                                         // chão quadriculado embaixo dos documentos
  vec2 a=(g-.5)*1800.; if(r.w<.5) a.y=floor(a.y/90.+.5)*90.; else a.x=floor(a.x/90.+.5)*90.;
  float cz=.8290,sz=-.5592,cx=.5592,sn=.8290;
  vec3 p=vec3(a.x*cz-a.y*sz,a.x*sz+a.y*cz,-46.), q=vec3(p.x,p.y*cx-p.z*sn+dy,p.y*sn+p.z*cx);
  float d=length(a), e=1800./(1800.-q.z);
  float k=.20*sino(d/600.)+sino((d-pulso*1050.)/75.)*step(.001,pulso)*(1.-pulso)*.9;
  return vec4(pc+q.xy*esc*e,1.15,k);
}
vec4 fluxo(){                                        // atrás da luz: linhas de livro-caixa; à frente: poeira
  float L=floor(r.y*7.)-3.;
  if(cel>.5){
    float y=fract(g.x+t*.006*(.5+r.x))*(W.y+200.)-100., d=(y-xc)/W.y, s=smoothstep(-.03,.45,d);
    return vec4(lx+mix(L*3.,r.z*W.x*.95+sin(y*.008+r.x*6.28+t*.6)*18.-20.,s),y,1.1+s*r.w,mix(.05,.20*(.3+.7*r.w),s)+exp(-d*d*300.)*.25);
  }
  float x=fract(g.x+t*.005*(.5+r.x))*(W.x+240.)-120., d=(x-xc)/W.x, s=smoothstep(-.03,.46,d);
  float c=(r.z-.5)*W.y*.72*(.3+.7*r.y)+sin(x*.006+r.x*6.28+t*.5)*42.;
  return vec4(x,W.y*.5+mix(L*11.,c,s),1.+s*(.4+r.w*1.1),mix(L==0.?0.:.055,.34*(.25+.75*r.w),s)+exp(-d*d*300.)*.28);
}
vec4 matriz(){                                       // marcas de planilha; acendem quando a luz do Canvas passa
  vec2 n=vec2(ceil(W.x/52.)+1.,ceil(W.y/52.)+1.), o=floor(g*.9999*n)*52.-8.;
  float k=.035+.05*(.5+.5*sin((o.x+o.y)*.0055-t*.8))+.32*sino((o.x-fx.x)/110.)+.32*sino((o.y-fx.y)/80.);
  o+=r.w<.5?vec2((r.x-.5)*9.,0.):vec2(0.,(r.x-.5)*9.);
  return vec4(o,1.,k);
}
vec4 onda(){                                         // a voz do professor
  float n=mix(110.,46.,cel), c=floor(g.x*.9999*n), u=(c+.5)/n, e=pow(sin(3.14159*u),.8);
  float a=(.18+.82*abs(sin(c*1.7+t*1.1)*sin(c*.61-t*.75)))*e, on=smoothstep(u-.02,u+.07,voz);
  return vec4(u*W.x,W.y*.885+(g.y-.5)*2.*mix(1.5,W.y*.085*a+2.,on),1.2,mix(.03,.12,on));
}
vec4 ceu(){                                          // avaliações: poucas estrelas fortes, o resto é poeira
  float e=pow(r.w,16.);
  return vec4(fract(g.x+t*.0012)*(W.x+40.)-20.,g.y*W.y,mix(.9,2.4,e),mix(.07,.95,e)*(.62+.38*sin(t*(.5+r.x*1.6)+r.y*6.28)));
}
vec4 forma(float f){ if(f<.5) return mar(0.); if(f<1.5) return piso(); if(f<2.5) return fluxo(); if(f<3.5) return matriz(); if(f<4.5) return onda(); if(f<5.5) return mar(1.); return ceu(); }
void main(){
  vec4 A=forma(fa); if(m>.001){ vec4 B=forma(fb); float e=smoothstep(r.x*.4,.6+r.x*.4,m); A=mix(A,B,e); A.xy+=vec2(cos(r.y*6.28),sin(r.y*6.28))*46.*sin(3.14159*e); }
  vec2 v=A.xy-dedo; float q=exp(-dot(v,v)/21000.)*da; A.xy+=normalize(v+.001)*q*16.; A.w*=1.+q*2.2;
  gl_Position=vec4(A.x/W.x*2.-1.,1.-A.y/W.y*2.,0.,1.); float g2=clamp(min(W.x/1366.,W.y/768.),1.,1.7); gl_PointSize=A.z*dpr*g2+.6; b=A.w*mix(1.,1.25,g2-1.);
}`;
const FRAG = `precision mediump float; varying float b; uniform vec3 luz,clara; uniform float alfa;
void main(){ float d=length(gl_PointCoord-.5), a=smoothstep(.5,.1,d)*b*alfa; gl_FragColor=vec4(mix(luz,clara,clamp(b*.9,0.,1.))*a,1.); }`;
const tela = $('#campo'), campo = (() => {
  const gl = tela.getContext('webgl', {alpha: false, antialias: false, depth: false, powerPreference: 'low-power'}); if (!gl) { tela.remove(); return null }
  const pr = gl.createProgram();
  const partes = [[gl.VERTEX_SHADER, VERT], [gl.FRAGMENT_SHADER, FRAG]].map(([tipo, fonte]) => { const s = gl.createShader(tipo); gl.shaderSource(s, fonte); gl.compileShader(s); gl.attachShader(pr, s); return s });
  gl.linkProgram(pr); const par = gl.getExtension('KHR_parallel_shader_compile'), c = {gl, desde: 0, morto: false};
  c.pronto = () => { if (c.desde) return true; if (c.morto || par && !gl.getProgramParameter(pr, par.COMPLETION_STATUS_KHR)) return false;
  if (!gl.getProgramParameter(pr, gl.LINK_STATUS)) { console.error('campo de luz:', gl.getProgramInfoLog(pr), ...partes.map(s => gl.getShaderInfoLog(s))); tela.remove(); c.morto = true; return false }
  gl.useProgram(pr);
  const cel = estreito(), nx = cel ? 118 : 190, ny = cel ? 62 : 88, n = nx * ny, d = new Float32Array(n * 6);
  let sm = 7; const sorte = () => (sm = sm * 16807 % 2147483647) / 2147483647;
  for (let i = 0; i < n; i++) d.set([(i % nx + sorte()) / nx, (Math.floor(i / nx) + sorte()) / ny, sorte(), sorte(), sorte(), sorte()], i * 6);
  gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer()); gl.bufferData(gl.ARRAY_BUFFER, d, gl.STATIC_DRAW);
  for (const [nome, tam, ini] of [['g', 2, 0], ['r', 4, 8]]) { const l = gl.getAttribLocation(pr, nome); gl.enableVertexAttribArray(l); gl.vertexAttribPointer(l, tam, gl.FLOAT, false, 24, ini) }
  const u = {}; for (let i = gl.getProgramParameter(pr, gl.ACTIVE_UNIFORMS); i--;) { const {name} = gl.getActiveUniform(pr, i); u[name] = gl.getUniformLocation(pr, name) }
  gl.enable(gl.BLEND); gl.blendFunc(gl.ONE, gl.ONE); gl.clearColor(10 / 255, 21 / 255, 38 / 255, 1);
  c.u = u; c.n = n; c.desde = performance.now(); tela.style.visibility = 'visible'; return true };   // antes do primeiro desenho a tela do campo é preta
  return c;
})();
let cores;
const lerCores = () => { const t = document.createElement('i'); t.style.cssText = 'color:var(--luz);background:var(--clara);display:none'; document.body.append(t); const c = getComputedStyle(t);
  cores = [c.color, c.backgroundColor].map(x => { const v = x.match(/[\d.]+/g).slice(0, 3).map(Number); return /^color\(/.test(x) ? v : v.map(n => n / 255) }); t.remove() };
const dedo = {x: -999, y: -999, a: 0, alvo: 0};
addEventListener('pointermove', e => { dedo.x = e.clientX; dedo.y = e.clientY; dedo.alvo = 1; acorda() }, {passive: true});
const solta0 = () => dedo.alvo = 0; document.documentElement.addEventListener('mouseleave', solta0); addEventListener('pointercancel', solta0); addEventListener('pointerup', e => { if (e.pointerType !== 'mouse') solta0() });
let inicio = [];
function onde(){                                      // em que ponto da rolagem cada forma está completa
  const topo = el => el.getBoundingClientRect().top + scrollY, v = vista;
  inicio = [[0, 0], [topo(S.serv), 1], [topo(S.traj), 2], [topo(S.modelo) + v, 3], [topo(S.elogio), 4], [topo(S.calex) + v * .1, 3], [topo(S.aval), 6], [topo(S.fim), 5]];
}
const nasce = performance.now();
function desenhar(agora){
  if (!campo || !campo.pronto()) return; const {gl, u, n} = campo, w = innerWidth, h = alto, m = estreito(), dpr = Math.min(devicePixelRatio || 1, m ? 1.6 : 1.75);
  if (tela.width !== Math.round(w * dpr) || tela.height !== Math.round(h * dpr)) { tela.width = Math.round(w * dpr); tela.height = Math.round(h * dpr); gl.viewport(0, 0, tela.width, tela.height) }
  if (!cores) lerCores();
  const p = atual.pos; let k = 0; while (k < inicio.length - 1 && p >= inicio[k + 1][0] - h) k++;
  const de = inicio[Math.max(0, k - 1)][1], para = inicio[k][1], anda = k ? lim((p - inicio[k][0] + h) / h) : 1;
  const pal = $('.palco').getBoundingClientRect(), pt = $('.ponta').getBoundingClientRect(), qd = $('.quadro').getBoundingClientRect(), v = faixa(atual.quadro, .05, .72), viva = v > 0 && v < 1;
  gl.uniform2f(u.W, w, h); gl.uniform1f(u.dpr, dpr); gl.uniform1f(u.t, calmo ? 4 : (agora - nasce) / 1000);
  gl.uniform1f(u.fa, anda >= 1 ? para : de); gl.uniform1f(u.fb, para); gl.uniform1f(u.m, anda >= 1 ? 0 : anda);
  gl.uniform2f(u.pc, pal.left, pal.top); gl.uniform1f(u.esc, escala()); gl.uniform1f(u.dy, dyPilha); gl.uniform1f(u.pulso, pulso);
  gl.uniform1f(u.xc, m ? pt.top : pt.left); gl.uniform1f(u.lx, pt.left); gl.uniform1f(u.voz, faixa(atual.cita, .14, .8)); gl.uniform1f(u.cel, m ? 1 : 0); gl.uniform1f(u.lado, m ? .5 : .72);
  gl.uniform2f(u.fx, viva && !m ? qd.left + v * qd.width : -9999, viva && m ? qd.top + v * qd.height : -9999);
  gl.uniform2f(u.dedo, dedo.x, dedo.y); gl.uniform1f(u.da, dedo.a); gl.uniform1f(u.alfa, calmo ? .9 : faixa(agora - campo.desde, 0, 2000));
  gl.uniform3fv(u.luz, cores[0]); gl.uniform3fv(u.clara, cores[1]);
  gl.clear(gl.COLOR_BUFFER_BIT); gl.drawArrays(gl.POINTS, 0, n);
}
// o campo só gasta bateria quando aparece: para com a aba oculta ou com o papel cobrindo a tela
const papeis = [S.ideia, S.form];
const aparece = () => !document.hidden && !papeis.some(x => { const r = x.getBoundingClientRect(); return r.top <= 0 && r.bottom >= innerHeight }) && !(S.serv.getBoundingClientRect().top <= 0 && atual.papel < .1);

const topo = $('.topo'); let pintado = {};
function pintar(){
  for (const k in cenas) if (pintado[k] !== atual[k]) { pintado[k] = atual[k]; cenas[k](atual[k]) }   // só mexe na cena que mudou
  const sobre = x => { const r = x.getBoundingClientRect(); return r.top <= 42 && r.bottom > 42 };
  topo.classList.toggle('claro', papeis.some(sobre) || sobre(S.serv) && noite < .5);
}
let rodando = false, antes = 0;
function quadro(agora){                                // segue a rolagem com um leve atraso, o que tira os trancos
  const dt = Math.min(agora - antes, 400), passa = 1 - Math.exp(-dt / 140); antes = agora;
  let falta = false; medir();
  for (const k in alvo) { const d = alvo[k] - (atual[k] ?? alvo[k]); atual[k] = calmo || Math.abs(d) < (k === 'pos' ? .4 : .0004) ? alvo[k] : (falta = true, atual[k] + d * passa) }
  dedo.a += (dedo.alvo - dedo.a) * passa;
  pintar(); const vivo = campo && !campo.morto && (calmo ? !campo.desde : aparece()); if (vivo || calmo) desenhar(agora);
  if (falta || vivo) requestAnimationFrame(quadro); else rodando = false;
}
// teclado e leitor de tela: focar o botão do fim dos serviços antes de ele aparecer leva a rolagem até lá
document.addEventListener('focusin', e => { if (e.target.closest('.fala:not(.on)')) scrollTo({top: S.serv.getBoundingClientRect().top + scrollY + (S.serv.offsetHeight - innerHeight) * .97, behavior: 'instant'}) });
const acorda = () => { if (!rodando) { rodando = true; antes = performance.now(); requestAnimationFrame(quadro) } };
const refaz = () => {
  if (medirTela() && lugar) { const r = lugar.parte.getBoundingClientRect(); scrollBy({top: r.top + lugar.passou * r.height, behavior: 'instant'}); delete atual.pos }   // girou: a pessoa continua na mesma parte
  altura = $('.retrato').offsetHeight; onde(); pintado = {}; acorda();
};
addEventListener('scroll', acorda, {passive: true}); addEventListener('resize', refaz); addEventListener('load', refaz); document.addEventListener('visibilitychange', acorda); document.fonts.ready.then(() => { refaz(); document.documentElement.style.overflowAnchor = 'auto' }); refaz();
