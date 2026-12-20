import {
  BellRing,
  Bike,
  Boxes,
  Camera,
  Check,
  ChefHat,
  Clock,
  Columns3,
  FileBarChart,
  HelpCircle,
  LayoutDashboard,
  Link as IconeLink,
  LocateFixed,
  MessageCircle,
  Mic,
  Palette,
  PencilLine,
  ReceiptText,
  Route,
  Send,
  ShieldCheck,
  Sparkles,
  Users,
  Utensils,
  Volume2,
  Wallet,
  QrCode,
  type LucideIcon,
} from 'lucide-react';
import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Logo } from '../components/comuns';
import { Botao } from '../components/ui';

type Recurso = { icone: LucideIcon; titulo: string; texto: string };

const GRUPOS: { icone: LucideIcon; titulo: string; sub: string; itens: Recurso[] }[] = [
  {
    icone: Utensils,
    titulo: 'Na sala',
    sub: 'Mesa, cozinha e empregado de mesa',
    itens: [
      { icone: Mic, titulo: 'Pedido por voz', texto: 'O empregado diz a mesa e o pedido; o Komandaí põe tudo no carrinho e só envia para a cozinha quando ele confirmar.' },
      { icone: QrCode, titulo: 'Menu no QR Code', texto: 'O cliente lê o código da mesa, vê fotos e preços e pede pelo telemóvel, sem instalar nada. A mesa toda pede em conjunto.' },
      { icone: ChefHat, titulo: 'Cozinha em tempo real', texto: 'Os pedidos chegam na hora, com aviso sonoro. Muda o estado e o cliente acompanha cada etapa.' },
      { icone: BellRing, titulo: 'Empregado no telemóvel', texto: 'Avisos de mesa a chamar, prato pronto e conta pedida, mesmo com o ecrã bloqueado.' },
      { icone: Users, titulo: 'Todas as mesas num mapa', texto: 'Quem está a chamar, quanto cada mesa já consumiu e quem pediu a conta.' },
      { icone: ReceiptText, titulo: 'Conta à sua maneira', texto: 'Junta ou dividida por pessoa, com ou sem taxa de serviço.' },
    ],
  },
  {
    icone: Bike,
    titulo: 'Entregas',
    sub: 'Do pedido à porta do cliente',
    itens: [
      { icone: IconeLink, titulo: 'Link e QR Code próprios', texto: 'Partilhe no WhatsApp, no Instagram, nas embalagens e no balcão. Sem comissões de plataformas.' },
      { icone: LocateFixed, titulo: 'Morada pelo GPS', texto: 'O cliente marca a casa no mapa e paga na entrega: MB WAY, Multibanco, cartão ou dinheiro.' },
      { icone: Route, titulo: 'Taxa fixa ou por distância', texto: 'Faixas de raio no mapa; a taxa sai pela localização do cliente.' },
      { icone: Bike, titulo: 'O cliente acompanha', texto: 'Recebido, em preparação, a caminho e entregue, a atualizar sozinho.' },
      { icone: Columns3, titulo: 'Quadro de entregas', texto: 'Aviso sonoro, contacto do cliente a um toque e rota no mapa.' },
      { icone: FileBarChart, titulo: 'Relatório das entregas', texto: 'Total, taxas, talão médio e formas de pagamento, separado no caixa.' },
    ],
  },
  {
    icone: LayoutDashboard,
    titulo: 'Na gestão',
    sub: 'Números, caixa e stock',
    itens: [
      { icone: LayoutDashboard, titulo: 'Painel', texto: 'Faturação, talão médio, horas de ponta e os pratos que mais e menos vendem.' },
      { icone: Wallet, titulo: 'Caixa por turno', texto: 'Abre e fecha quando quiser; cada fecho fica no histórico.' },
      { icone: Boxes, titulo: 'Stock automático', texto: 'Desconta a cada pedido; o artigo esgotado sai do menu sozinho.' },
      { icone: Sparkles, titulo: 'Menu por fotografia', texto: 'Fotografe o menu impresso e a inteligência artificial cria os artigos para rever.' },
      { icone: Palette, titulo: 'Com a sua marca', texto: 'Logótipo, cores e capa no menu, e QR Codes das mesas prontos a imprimir.' },
      { icone: ShieldCheck, titulo: 'Funciona com a sua faturação', texto: 'O Komandaí trata dos pedidos; as faturas continuam no seu programa certificado pela AT.' },
    ],
  },
];

// Prints inteiros, cada um na moldura certa: ecrãs largos numa janela de navegador, ecrãs de telemóvel num telemóvel.
const TELAS_PC = [
  { img: 'gestao-mesas', titulo: 'Mapa de mesas', texto: 'Quem chamou o empregado, quanto cada mesa consumiu e quem pediu a conta.' },
  { img: 'gestao-pedidos', titulo: 'Pedidos da cozinha', texto: 'Os pedidos chegam na hora, com aviso sonoro, e avançam num toque.' },
  { img: 'gestao-fechar-mesa', titulo: 'Fechar a conta', texto: 'Conta junta ou dividida, com ou sem taxa de serviço.' },
  { img: 'gestao-estoque', titulo: 'Stock', texto: 'Desconta a cada pedido; o artigo esgotado sai do menu sozinho.' },
];

const TELAS_CELULAR = [
  { img: 'cliente-cardapio', titulo: 'Menu do cliente' },
  { img: 'garcom', titulo: 'App do empregado' },
  { img: 'cliente-delivery', titulo: 'Entregas' },
  { img: 'gestao-dashboard', titulo: 'Painel' },
  { img: 'cliente-conta', titulo: 'Conta da mesa' },
];

function TelasDoSistema() {
  const [atual, setAtual] = useState(0);
  const tela = TELAS_PC[atual];
  return (
    <section className="overflow-hidden bg-gradient-to-b from-white via-stone-50 to-white py-20">
      <div className="mx-auto max-w-6xl px-5">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="text-3xl font-extrabold tracking-tight sm:text-4xl">Feito para o telemóvel e para o computador</h2>
          <p className="mt-3 text-stone-600">Os ecrãs reais do sistema: a gestão no computador e, no telemóvel, o cliente, o empregado e o gerente.</p>
        </div>

        {/* Computador: janela de navegador com o print inteiro e separadores para trocar */}
        <div className="mt-12 flex flex-wrap justify-center gap-2">
          {TELAS_PC.map((t, i) => (
            <button
              key={t.img}
              type="button"
              onClick={() => setAtual(i)}
              className={`rounded-full px-4 py-2 text-sm font-semibold transition ${i === atual ? 'bg-stone-900 text-white shadow-cartao' : 'bg-white text-stone-600 ring-1 ring-stone-200 hover:text-stone-900'}`}
            >
              {t.titulo}
            </button>
          ))}
        </div>
        <p className="mt-4 text-center text-sm text-stone-500">{tela.texto}</p>
        <div className="relative mx-auto mt-6 max-w-5xl">
          <div className="absolute -inset-x-10 -inset-y-8 -z-0 rounded-[3rem] bg-marca/5 blur-3xl" />
          <div className="relative overflow-hidden rounded-2xl bg-white shadow-flutuante ring-1 ring-stone-900/10">
            <div className="flex items-center gap-2 border-b border-stone-100 bg-stone-50 px-4 py-3">
              <span className="h-3 w-3 rounded-full bg-[#ff5f57]" />
              <span className="h-3 w-3 rounded-full bg-[#febc2e]" />
              <span className="h-3 w-3 rounded-full bg-[#28c840]" />
              <span className="mx-auto hidden rounded-md bg-white px-10 py-1 text-xs text-stone-400 ring-1 ring-stone-200 sm:block">komandai.pt/gestao</span>
            </div>
            <img key={tela.img} src={`/landing/${tela.img}.webp`} alt={tela.titulo} loading="lazy" className="block h-auto w-full animate-[aparecer_.35s_ease-out]" />
          </div>
        </div>

        {/* Telemóvel: cada ecrã inteiro numa moldura de telemóvel */}
        <div className="sem-rolagem -mx-5 mt-20 flex snap-x snap-mandatory gap-6 overflow-x-auto px-5 pb-6 lg:mx-0 lg:grid lg:grid-cols-5 lg:overflow-visible lg:px-0">
          {TELAS_CELULAR.map((t, i) => (
            <figure key={t.img} className={`w-56 shrink-0 snap-center lg:w-auto ${i % 2 ? 'lg:translate-y-8' : ''}`}>
              <div className="rounded-[2.2rem] bg-stone-900 p-2 shadow-flutuante ring-1 ring-stone-900/20">
                <div className="relative overflow-hidden rounded-[1.75rem] bg-white">
                  <img src={`/landing/${t.img}.webp`} alt={t.titulo} loading="lazy" className="block aspect-[780/1688] h-auto w-full" />
                </div>
              </div>
              <figcaption className="mt-4 text-center text-sm font-semibold text-stone-700">{t.titulo}</figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}

const WHATSAPP = '5524992062668';
const linkWhatsApp = (texto: string) => `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(texto)}`;
const MSG_DEMO = 'Olá! Quero ver uma demonstração do pedido por voz do Komandaí.';

/** Simulação do app do empregado: fala → carrinho preenchido → enviado para a cozinha, em ciclo. */
const DEMO_ITENS = [
  { nome: 'Bitoque', obs: 'mal passado', qtd: 2, preco: '22,00 €' },
  { nome: 'Imperial', obs: '', qtd: 2, preco: '3,60 €' },
  { nome: 'Pudim', obs: '', qtd: 1, preco: '3,00 €' },
];
const DEMO_FALA = 'Mesa 7: dois bitoques mal passados, duas imperiais e um pudim.';

function DemoVoz() {
  // 0 a ouvir · 1 fala transcrita · 2 a interpretar · 3 carrinho · 4 enviado
  const [passo, setPasso] = useState(() => (window.matchMedia?.('(prefers-reduced-motion: reduce)').matches ? 3 : 0));
  useEffect(() => {
    if (window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) return;
    const tempos = [2200, 1400, 1200, 3200, 2200];
    const t = setTimeout(() => setPasso((p) => (p + 1) % 5), tempos[passo]);
    return () => clearTimeout(t);
  }, [passo]);

  return (
    <div className="relative mx-auto w-full max-w-[19rem]">
      <div className="absolute -inset-8 rounded-[3rem] bg-marca/15 blur-3xl" />
      <div className="relative rounded-[2.4rem] bg-stone-900 p-2.5 shadow-flutuante">
        <div className="flex h-[34rem] flex-col overflow-hidden rounded-[2rem] bg-stone-50">
          <div className="bg-marca px-4 pb-3 pt-5 text-white">
            <p className="text-[11px] font-medium opacity-80">Comanda por voz</p>
            <p className="text-base font-bold">{passo >= 1 ? 'Mesa 7' : 'Mesa por escolher'}</p>
          </div>
          <div className="flex-1 space-y-2.5 overflow-hidden p-3 text-[13px]">
            <p className="max-w-[90%] rounded-2xl rounded-tl-md bg-white px-3 py-2 text-stone-700 shadow-sm">Diga a mesa e o pedido.</p>
            {passo >= 1 && (
              <div className="ml-auto max-w-[88%] animate-[aparecer_.3s_ease-out] rounded-2xl rounded-br-md bg-marca px-3 py-2 text-white">
                <p className="flex items-center gap-1 text-[10px] font-semibold opacity-80">
                  <Mic className="h-3 w-3" /> por voz
                </p>
                {DEMO_FALA}
              </div>
            )}
            {passo === 2 && <p className="animate-pulse text-xs text-stone-500">A interpretar o pedido…</p>}
            {passo >= 3 && (
              <>
                <p className="max-w-[90%] animate-[aparecer_.3s_ease-out] rounded-2xl rounded-tl-md bg-white px-3 py-2 text-stone-700 shadow-sm">
                  Adicionei 2 bitoques, 2 imperiais e 1 pudim.
                </p>
                <div className="animate-[aparecer_.35s_ease-out] rounded-2xl border border-stone-200 bg-white p-3 shadow-sm">
                  <p className="mb-1 text-xs font-bold">Carrinho · Mesa 7</p>
                  {DEMO_ITENS.map((i) => (
                    <div key={i.nome} className="flex items-center justify-between border-b border-dashed border-stone-100 py-1.5 last:border-0">
                      <div>
                        <p className="font-semibold leading-tight">
                          {i.qtd}× {i.nome}
                        </p>
                        {i.obs && <p className="text-[11px] text-stone-500">“{i.obs}”</p>}
                      </div>
                      <span className="text-xs font-semibold text-stone-600">{i.preco}</span>
                    </div>
                  ))}
                  <div className={`mt-2 flex items-center justify-center gap-1.5 rounded-xl py-2 text-xs font-bold text-white transition ${passo === 4 ? 'bg-emerald-600' : 'bg-stone-900'}`}>
                    {passo === 4 ? (
                      <>
                        <Check className="h-4 w-4" /> Enviado para a cozinha
                      </>
                    ) : (
                      'Enviar para a cozinha · 28,60 €'
                    )}
                  </div>
                </div>
              </>
            )}
          </div>
          <div className="flex items-center gap-2 border-t border-stone-200 bg-white p-2.5">
            <div className="h-10 flex-1 rounded-full bg-stone-100 px-3 text-xs leading-10 text-stone-400">{passo === 0 ? 'A ouvir…' : 'Escreva ou fale o pedido'}</div>
            <div className={`relative flex h-11 w-11 items-center justify-center rounded-full text-white ${passo === 0 ? 'bg-red-600' : 'bg-marca'}`}>
              {passo === 0 && <span className="absolute inset-0 animate-ping rounded-full bg-red-500/40" />}
              <Mic className="relative h-5 w-5" />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

const PASSOS_VOZ = [
  { icone: Mic, titulo: 'Fale', texto: 'Toque no microfone e diga a mesa e o pedido, como diria na cozinha. Ou escreva, se preferir.' },
  { icone: PencilLine, titulo: 'Confira', texto: 'Os artigos do seu menu aparecem no carrinho, com quantidades e observações. Corrija com um toque.' },
  { icone: Send, titulo: 'Envie', texto: 'Um toque em «Enviar» e o pedido chega à cozinha, com o nome do empregado e a mesa certa.' },
];

const VANTAGENS: Recurso[] = [
  { icone: Clock, titulo: 'Mais rápido que o bloco', texto: 'Uma frase de poucos segundos substitui escrever, subir ao balcão e voltar a ditar o pedido.' },
  { icone: Utensils, titulo: 'Entende o seu menu', texto: '«Uma imperial», «coca zero», «dois pregos sem cebola»: liga cada pedido ao artigo certo do seu menu.' },
  { icone: HelpCircle, titulo: 'Pergunta quando há dúvida', texto: 'Se «batata» puder ser frita ou rústica, pergunta em vez de adivinhar. Nada inventado.' },
  { icone: ShieldCheck, titulo: 'Nada vai sem confirmação', texto: 'O carrinho fica à espera do empregado. A cozinha só recebe o que ele confirmou.' },
  { icone: Volume2, titulo: 'Feito para sala cheia', texto: 'Grava só enquanto o microfone está ligado, até 30 segundos, e funciona com auriculares.' },
  { icone: Sparkles, titulo: 'Inteligência artificial a sério', texto: 'A fala é interpretada por IA. Sem aplicações para instalar: funciona no navegador do telemóvel.' },
];

const PERGUNTAS = [
  { p: 'Preciso de comprar equipamento?', r: 'Não. Funciona no telemóvel que o empregado já tem, Android ou iPhone, pelo navegador.' },
  { p: 'E se a IA perceber mal?', r: 'O pedido fica no carrinho para conferir: o empregado corrige com um toque, ou diz «são três, não duas». Nada segue para a cozinha sem confirmação.' },
  { p: 'Há limite de pedidos por voz?', r: 'O plano inclui até 3.000 pedidos por voz por mês, mais do que a maioria dos restaurantes usa. Acima disso, o empregado continua a lançar pelo menu.' },
  { p: 'O áudio fica guardado?', r: 'Não. O áudio é usado só para interpretar o pedido e não fica guardado no Komandaí.' },
  { p: 'E a faturação?', r: 'O Komandaí trata dos pedidos, da sala e das entregas. As faturas continuam no seu programa certificado pela AT.' },
];

export default function Landing() {
  return (
    <div className="min-h-dvh bg-white">
      <header className="sticky top-0 z-30 border-b border-stone-100 bg-white/90 backdrop-blur">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-5 py-3">
          <Logo />
          <div className="flex items-center gap-2">
            <Link to="/">
              <Botao variante="fantasma">Entrar</Botao>
            </Link>
            <Link to="/cadastro" className="hidden sm:block">
              <Botao>Experimentar</Botao>
            </Link>
          </div>
        </div>
      </header>

      {/* Herói: o pedido por voz */}
      <section className="relative overflow-hidden bg-gradient-to-b from-marca-clara to-white">
        <div className="mx-auto grid max-w-6xl items-center gap-12 px-5 py-14 md:grid-cols-[1.1fr_1fr] md:py-20">
          <div>
            <span className="inline-flex items-center gap-2 rounded-full bg-white px-3 py-1 text-sm font-semibold text-marca shadow-sm ring-1 ring-marca/20">
              <Mic className="h-4 w-4" /> Novo · Pedido por voz com IA
            </span>
            <h1 className="mt-5 text-4xl font-extrabold leading-[1.06] tracking-tight text-stone-900 sm:text-6xl">
              O empregado <span className="text-marca">diz</span>.<br />A cozinha recebe.
            </h1>
            <p className="mt-5 max-w-lg text-lg text-stone-600">
              «Mesa 7, dois bitoques mal passados e duas imperiais.» O Komandaí percebe, põe tudo no carrinho com os artigos do seu menu e o empregado só toca em <strong>Enviar</strong>.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <a href={linkWhatsApp(MSG_DEMO)} target="_blank" rel="noopener">
                <Botao tamanho="g" largo icone={<MessageCircle className="h-5 w-5" />}>
                  Pedir demonstração
                </Botao>
              </a>
              <Link to="/cadastro">
                <Botao tamanho="g" variante="secundario" largo>
                  Experimentar grátis
                </Botao>
              </Link>
            </div>
            <p className="mt-3 text-sm text-stone-500">Sem cartão de crédito. Sem aplicações para instalar.</p>
          </div>
          <DemoVoz />
        </div>
      </section>

      {/* Como funciona */}
      <section className="mx-auto max-w-6xl px-5 py-16">
        <h2 className="text-center text-3xl font-extrabold tracking-tight sm:text-4xl">Fale, confira, envie</h2>
        <p className="mx-auto mt-3 max-w-2xl text-center text-stone-600">O bloco de notas fica no bolso. O pedido sai da mesa para a cozinha em segundos.</p>
        <div className="mt-10 grid gap-5 sm:grid-cols-3">
          {PASSOS_VOZ.map(({ icone: Icone, titulo, texto }, i) => (
            <div key={titulo} className="cartao relative p-6">
              <span className="absolute right-5 top-4 text-5xl font-black text-stone-100">{i + 1}</span>
              <div className="relative flex h-12 w-12 items-center justify-center rounded-2xl bg-marca text-white">
                <Icone className="h-6 w-6" />
              </div>
              <h3 className="relative mt-4 text-xl font-extrabold">{titulo}</h3>
              <p className="relative mt-1 text-stone-600">{texto}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Porquê voz */}
      <section className="bg-stone-900 py-16 text-white">
        <div className="mx-auto max-w-6xl px-5">
          <h2 className="text-center text-3xl font-extrabold tracking-tight sm:text-4xl">Porque é que a sala anda mais depressa</h2>
          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {VANTAGENS.map(({ icone: Icone, titulo, texto }) => (
              <div key={titulo} className="rounded-2xl bg-white/5 p-5 ring-1 ring-white/10">
                <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-white text-stone-900">
                  <Icone className="h-5 w-5" />
                </span>
                <h3 className="mt-3 font-bold">{titulo}</h3>
                <p className="mt-1 text-sm text-white/70">{texto}</p>
              </div>
            ))}
          </div>
          <div className="mt-10 flex justify-center">
            <a href={linkWhatsApp(MSG_DEMO)} target="_blank" rel="noopener">
              <Botao tamanho="g" variante="secundario" icone={<MessageCircle className="h-5 w-5" />}>
                Ver a voz a funcionar no meu restaurante
              </Botao>
            </a>
          </div>
        </div>
      </section>

      <section id="funcionalidades" className="mx-auto max-w-6xl px-5 py-16">
        <h2 className="text-center text-3xl font-extrabold tracking-tight">E todo o resto do restaurante</h2>
        <p className="mx-auto mt-3 max-w-2xl text-center text-stone-600">Menu no QR Code, cozinha, entregas, caixa e stock num só sistema: cada parte fala com as outras.</p>
        <div className="mt-10 grid gap-5 lg:grid-cols-3">
          {GRUPOS.map(({ icone: IconeGrupo, titulo, sub, itens }) => (
            <div key={titulo} className="cartao p-6">
              <div className="flex items-center gap-3 border-b border-stone-100 pb-4">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-stone-900 text-white">
                  <IconeGrupo className="h-5 w-5" />
                </div>
                <div>
                  <h3 className="text-xl font-extrabold tracking-tight">{titulo}</h3>
                  <p className="text-sm text-stone-500">{sub}</p>
                </div>
              </div>
              <ul className="divide-y divide-dashed divide-stone-200">
                {itens.map(({ icone: Icone, titulo: t, texto }) => (
                  <li key={t} className="flex gap-3 py-4">
                    <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-marca-clara text-marca">
                      <Icone className="h-4 w-4" />
                    </div>
                    <div>
                      <h4 className="font-bold">{t}</h4>
                      <p className="mt-0.5 text-sm text-stone-600">{texto}</p>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      <TelasDoSistema />

      <section className="mx-auto max-w-3xl px-5 py-16">
        <h2 className="text-center text-3xl font-extrabold tracking-tight">Perguntas frequentes</h2>
        <div className="mt-8 divide-y divide-stone-200 rounded-2xl ring-1 ring-stone-200">
          {PERGUNTAS.map(({ p, r }) => (
            <details key={p} className="group px-5 py-4">
              <summary className="cursor-pointer list-none font-bold marker:hidden">
                <span className="flex items-center justify-between gap-3">
                  {p}
                  <span className="text-xl text-marca transition group-open:rotate-45">+</span>
                </span>
              </summary>
              <p className="mt-2 text-stone-600">{r}</p>
            </details>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-5 pb-16">
        <h2 className="text-center text-3xl font-extrabold tracking-tight">Comece em 3 passos</h2>
        <div className="mt-8 grid gap-4 sm:grid-cols-3">
          {[
            { icone: Utensils, titulo: 'Registe o restaurante', texto: 'Aqui no site, em poucos minutos.' },
            { icone: Camera, titulo: 'Crie o menu', texto: 'Escreva os pratos ou tire uma fotografia do menu impresso.' },
            { icone: Mic, titulo: 'Dê o QR aos empregados', texto: 'Leem o código, abrem o app e já fazem pedidos por voz.' },
          ].map(({ icone: Icone, titulo, texto }, i) => (
            <div key={titulo} className="cartao flex gap-4 p-5">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-stone-900 font-extrabold text-white">{i + 1}</div>
              <div>
                <h3 className="flex items-center gap-2 font-bold">
                  {titulo} <Icone className="h-4 w-4 text-marca" />
                </h3>
                <p className="mt-1 text-sm text-stone-600">{texto}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="px-5 pb-20">
        <div className="mx-auto flex max-w-4xl flex-col items-center gap-5 rounded-3xl bg-marca px-6 py-12 text-center text-white">
          <Mic className="h-10 w-10" />
          <h2 className="text-3xl font-extrabold tracking-tight">Veja o pedido por voz no seu restaurante</h2>
          <p className="max-w-lg text-white/85">Fale connosco pelo WhatsApp: fazemos uma demonstração com o seu menu, sem compromisso.</p>
          <div className="flex flex-col gap-3 sm:flex-row">
            <a href={linkWhatsApp(MSG_DEMO)} target="_blank" rel="noopener">
              <Botao tamanho="g" variante="secundario" className="text-marca" icone={<MessageCircle className="h-5 w-5" />}>
                Falar no WhatsApp
              </Botao>
            </a>
            <Link to="/cadastro">
              <Botao tamanho="g" variante="secundario" className="!bg-white/15 !text-white !ring-white/30">
                Criar a minha conta
              </Botao>
            </Link>
          </div>
        </div>
      </section>

      <footer className="border-t border-stone-100 pb-24 pt-8 text-center text-sm text-stone-500">
        © {new Date().getFullYear()} Komandaí ·{' '}
        <a href={linkWhatsApp('Olá! Tenho uma pergunta sobre o Komandaí.')} target="_blank" rel="noopener" className="font-semibold text-stone-700 underline">
          WhatsApp
        </a>
      </footer>

      {/* Botão flutuante do WhatsApp */}
      <a
        href={linkWhatsApp(MSG_DEMO)}
        target="_blank"
        rel="noopener"
        aria-label="Falar connosco no WhatsApp"
        className="pb-seguro fixed bottom-5 right-5 z-40 flex h-14 w-14 items-center justify-center rounded-full bg-[#25D366] text-white shadow-flutuante transition hover:scale-105 active:scale-95"
      >
        <svg viewBox="0 0 32 32" className="h-8 w-8" fill="currentColor" aria-hidden="true">
          <path d="M16 3C9 3 3.4 8.6 3.4 15.6c0 2.5.7 4.9 2 7L3 29l6.6-2.3c2 1.1 4.2 1.7 6.4 1.7 7 0 12.6-5.6 12.6-12.6S23 3 16 3Zm0 23.1c-2 0-4-.6-5.7-1.6l-.4-.2-3.9 1.3 1.3-3.8-.3-.4a10.4 10.4 0 0 1-1.7-5.7C5.3 9.8 10.1 5 16 5s10.6 4.8 10.6 10.6S21.9 26.1 16 26.1Zm5.8-7.9c-.3-.2-1.9-.9-2.2-1-.3-.1-.5-.2-.7.2l-1 1.2c-.2.2-.4.2-.7.1-.3-.2-1.3-.5-2.5-1.6-.9-.8-1.6-1.8-1.7-2.1-.2-.3 0-.5.1-.6l.5-.6.3-.5c.1-.2 0-.4 0-.6l-1-2.4c-.3-.6-.5-.5-.7-.5h-.6c-.2 0-.6.1-.9.4-.3.3-1.2 1.2-1.2 2.9s1.2 3.4 1.4 3.6c.2.2 2.4 3.7 5.9 5.2.8.4 1.5.6 2 .7.8.3 1.6.2 2.2.1.7-.1 1.9-.8 2.2-1.5.3-.7.3-1.4.2-1.5l-.6-.3Z" />
        </svg>
      </a>
    </div>
  );
}
