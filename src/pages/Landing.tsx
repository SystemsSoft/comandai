import {
  BellRing,
  Bike,
  Boxes,
  Camera,
  ChefHat,
  CirclePlus,
  Columns3,
  FileBarChart,
  LayoutDashboard,
  Link as IconeLink,
  LocateFixed,
  Palette,
  ReceiptText,
  Route,
  Smartphone,
  Sparkles,
  ShieldCheck,
  Users,
  Utensils,
  Wallet,
  QrCode,
  type LucideIcon,
} from 'lucide-react';
import { useState } from 'react';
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
      { icone: QrCode, titulo: 'Menu no QR Code', texto: 'O cliente lê o código da mesa, vê fotos e preços e pede pelo telemóvel, sem instalar nada. A mesa toda pede em conjunto.' },
      { icone: ChefHat, titulo: 'Cozinha em tempo real', texto: 'Os pedidos chegam na hora, com aviso sonoro. Muda o estado e o cliente acompanha cada etapa.' },
      { icone: BellRing, titulo: 'Empregado no telemóvel', texto: 'Avisos de mesa a chamar, prato pronto e conta pedida, mesmo com o ecrã bloqueado.' },
      { icone: Users, titulo: 'Todas as mesas num mapa', texto: 'Quem está a chamar, quanto cada mesa já consumiu e quem pediu a conta.' },
      { icone: CirclePlus, titulo: 'Extras', texto: 'Molho, bacon, queijo extra: o cliente escolhe e o preço é somado sozinho.' },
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
      { icone: ShieldCheck, titulo: 'Funciona com a sua faturação', texto: 'O Comandaí trata dos pedidos; as faturas continuam no seu programa certificado pela AT.' },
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
              <span className="mx-auto hidden rounded-md bg-white px-10 py-1 text-xs text-stone-400 ring-1 ring-stone-200 sm:block">comandai.pt/gestao</span>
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

      <section className="relative overflow-hidden bg-gradient-to-b from-marca-clara to-white">
        <div className="mx-auto grid max-w-6xl items-center gap-10 px-5 py-14 md:grid-cols-2 md:py-24">
          <div>
            <span className="inline-flex items-center gap-2 rounded-full bg-white px-3 py-1 text-sm font-semibold text-marca shadow-sm ring-1 ring-marca/20">
              <Smartphone className="h-4 w-4" /> Sala, entregas e gestão
            </span>
            <h1 className="mt-5 text-4xl font-extrabold leading-[1.08] tracking-tight text-stone-900 sm:text-5xl">
              O seu restaurante <span className="text-marca">inteiro</span> no telemóvel.
            </h1>
            <p className="mt-5 max-w-lg text-lg text-stone-600">
              Mesas, entregas, cozinha, empregados de mesa, caixa e stock num só sistema. No telemóvel, tablet ou computador, sem instalar aplicações.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Link to="/cadastro">
                <Botao tamanho="g" largo>
                  Começar agora
                </Botao>
              </Link>
              <a href="#funcionalidades">
                <Botao tamanho="g" variante="secundario" largo>
                  Ver como funciona
                </Botao>
              </a>
            </div>
            <p className="mt-3 text-sm text-stone-500">Sem cartão de crédito para começar.</p>
          </div>
          <div className="relative mx-auto w-full max-w-sm">
            <div className="absolute -inset-6 rounded-[3rem] bg-marca/10 blur-2xl" />
            <img src="/landing/cliente-cardapio.webp" alt="Menu no telemóvel" className="relative w-full rounded-[2rem] border-8 border-stone-900 shadow-flutuante" />
          </div>
        </div>
      </section>

      <section id="funcionalidades" className="mx-auto max-w-6xl px-5 py-16">
        <h2 className="text-center text-3xl font-extrabold tracking-tight">Tudo o que o restaurante precisa</h2>
        <p className="mx-auto mt-3 max-w-2xl text-center text-stone-600">Do pedido na mesa ao fecho de caixa, passando pelas entregas: cada parte fala com as outras.</p>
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

      <section className="mx-auto max-w-6xl px-5 pb-16">
        <h2 className="text-center text-3xl font-extrabold tracking-tight">Comece em 3 passos</h2>
        <div className="mt-8 grid gap-4 sm:grid-cols-3">
          {[
            { icone: Utensils, titulo: 'Registe o restaurante', texto: 'Aqui no site, em poucos minutos.' },
            { icone: Camera, titulo: 'Crie o menu', texto: 'Escreva os pratos ou tire uma fotografia do menu impresso.' },
            { icone: QrCode, titulo: 'Imprima os QR Codes', texto: 'E receba pedidos na mesa e nas entregas.' },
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
          <Users className="h-10 w-10" />
          <h2 className="text-3xl font-extrabold tracking-tight">Pronto para modernizar o serviço?</h2>
          <p className="max-w-lg text-white/85">Registe o restaurante, crie o menu e imprima os QR Codes. Em minutos já está a receber pedidos.</p>
          <Link to="/cadastro">
            <Botao tamanho="g" variante="secundario" className="text-marca">
              Criar a minha conta
            </Botao>
          </Link>
        </div>
      </section>

      <footer className="border-t border-stone-100 pb-10 pt-8 text-center text-sm text-stone-500">© {new Date().getFullYear()} Comandaí</footer>
    </div>
  );
}
