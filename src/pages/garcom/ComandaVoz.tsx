import { ArrowLeft, Bot, Loader2, Mic, Minus, Plus, SendHorizontal, Square, Trash2, X } from 'lucide-react';
import { useEffect, useMemo, useRef, useState } from 'react';
import { Aviso, Botao, Carregando, Selecao, cx, useAvisos } from '../../components/ui';
import { api, mensagemDe, nomeSalvo } from '../../lib/api';
import { adicionaisEscolhidos, precoComAdicionais, textoAdicionais } from '../../lib/adicionais';
import { reais } from '../../lib/formato';
import { DURACAO_MAXIMA_S, gravar, paraWavBase64, suportaGravacao, type Gravacao } from '../../lib/gravacao';
import type { Categoria, Produto } from '../../lib/tipos';

interface Item {
  produtoId: number;
  quantidade: number;
  observacao: string;
  adicionais: number[];
}

interface Mensagem {
  id: number;
  de: 'garcom' | 'ia';
  texto: string;
  voz?: boolean;
  pergunta?: boolean;
  erro?: boolean;
}

interface RespostaComanda {
  transcricao: string;
  mesa: number | null;
  itens: Item[];
  pergunta: boolean;
  resposta: string;
  usoMes: number;
  limiteMes: number;
}

let proximoId = 1;

/**
 * Comanda por voz, estilo chat: o empregado fala (ou escreve) a mesa e o pedido, a IA põe os produtos
 * no carrinho e o pedido só vai para a cozinha quando ele tocar em "Enviar".
 */
export default function ComandaVoz({
  rid,
  q,
  mesas,
  mesaInicial,
  aoSair,
  aoEnviar,
}: {
  rid: string;
  q: string;
  mesas: number[];
  mesaInicial?: number | null;
  aoSair: () => void;
  aoEnviar: () => void;
}) {
  const { avisar, confirmar } = useAvisos();
  const [cardapio, setCardapio] = useState<Categoria[] | null>(null);
  const [erroCardapio, setErroCardapio] = useState('');
  const [mesa, setMesa] = useState<number | null>(mesaInicial ?? null);
  const [itens, setItens] = useState<Item[]>([]);
  const [mensagens, setMensagens] = useState<Mensagem[]>([
    {
      id: 0,
      de: 'ia',
      texto: mesaInicial
        ? `Mesa ${mesaInicial}. Diga o pedido, por exemplo: «duas imperiais e um prego no pão sem cebola».`
        : 'Diga a mesa e o pedido, por exemplo: «Mesa 7, duas imperiais e um prego no pão sem cebola».',
    },
  ]);
  const [texto, setTexto] = useState('');
  const [pensando, setPensando] = useState(false);
  const [gravando, setGravando] = useState(false);
  const [segundos, setSegundos] = useState(0);
  const [enviando, setEnviando] = useState(false);
  const gravacao = useRef<Gravacao | null>(null);
  const fim = useRef<HTMLDivElement>(null);

  const carregar = () =>
    api
      .get<Categoria[]>(`/cliente/${rid}/cardapio`)
      .then(setCardapio)
      .catch((e) => setErroCardapio(mensagemDe(e)));
  useEffect(() => {
    carregar();
    return () => gravacao.current?.cancelar();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [rid]);

  const produtos = useMemo(() => new Map((cardapio ?? []).flatMap((c) => c.produtos).map((p) => [p.id, p])), [cardapio]);
  const validos = itens.filter((i) => produtos.has(i.produtoId));
  const total = validos.reduce((s, i) => s + precoComAdicionais(produtos.get(i.produtoId)!, i.adicionais) * i.quantidade, 0);
  const qtd = validos.reduce((s, i) => s + i.quantidade, 0);

  useEffect(() => {
    fim.current?.scrollIntoView({ behavior: 'smooth', block: 'end' });
  }, [mensagens, pensando, itens.length]);

  // Cronómetro da gravação; para sozinho no limite.
  useEffect(() => {
    if (!gravando) return;
    const inicio = Date.now();
    const t = setInterval(() => {
      const s = Math.floor((Date.now() - inicio) / 1000);
      setSegundos(s);
      if (s >= DURACAO_MAXIMA_S) pararEEnviar();
    }, 250);
    return () => clearInterval(t);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [gravando]);

  const dizer = (m: Omit<Mensagem, 'id'>) => setMensagens((l) => [...l, { ...m, id: proximoId++ }]);

  const interpretar = async (corpo: { texto?: string; audio?: string; mime?: string }, mostrado: string, voz: boolean) => {
    if (!voz) dizer({ de: 'garcom', texto: mostrado });
    setPensando(true);
    try {
      const r = await api.post<RespostaComanda>(`/garcom/${rid}/comanda${q}`, { ...corpo, mesa, itens: validos });
      if (voz) dizer({ de: 'garcom', texto: r.transcricao || '(áudio)', voz: true });
      setItens(r.itens);
      if (r.mesa != null) setMesa(r.mesa);
      dizer({ de: 'ia', texto: r.resposta || 'Feito.', pergunta: r.pergunta });
    } catch (e) {
      if (voz) dizer({ de: 'garcom', texto: '(áudio)', voz: true });
      dizer({ de: 'ia', texto: mensagemDe(e), erro: true });
    } finally {
      setPensando(false);
    }
  };

  const enviarTexto = () => {
    const t = texto.trim();
    if (!t || pensando) return;
    setTexto('');
    interpretar({ texto: t }, t, false);
  };

  const comecarGravacao = async () => {
    if (pensando || gravando) return;
    try {
      gravacao.current = await gravar();
      setSegundos(0);
      setGravando(true);
    } catch {
      avisar('Não foi possível usar o microfone. Autorize o microfone nas definições do navegador.', 'erro');
    }
  };

  const pararEEnviar = async () => {
    const g = gravacao.current;
    if (!g) return;
    gravacao.current = null;
    setGravando(false);
    setPensando(true);
    try {
      const blob = await g.parar();
      if (blob.size < 1000) {
        setPensando(false);
        dizer({ de: 'ia', texto: 'Não ouvi nada. Toque no microfone, fale e toque outra vez para enviar.', erro: true });
        return;
      }
      const audio = await paraWavBase64(blob);
      await interpretar({ audio, mime: 'audio/wav' }, '', true);
    } catch (e) {
      setPensando(false);
      dizer({ de: 'ia', texto: mensagemDe(e) || 'Não consegui ler o áudio. Tente outra vez.', erro: true });
    }
  };

  const cancelarGravacao = () => {
    gravacao.current?.cancelar();
    gravacao.current = null;
    setGravando(false);
  };

  const mudar = (idx: number, quantidade: number) =>
    setItens((l) => {
      const v = l.filter((i) => produtos.has(i.produtoId));
      return quantidade <= 0 ? v.filter((_, j) => j !== idx) : v.map((i, j) => (j === idx ? { ...i, quantidade: Math.min(99, quantidade) } : i));
    });

  const enviarCozinha = async () => {
    if (!mesa) {
      avisar('Escolha a mesa antes de enviar.', 'erro');
      return;
    }
    setEnviando(true);
    try {
      await api.post(`/garcom/${rid}/mesas/${mesa}/pedidos${q}`, {
        itens: validos.map((i) => ({
          produtoId: i.produtoId,
          quantidade: i.quantidade,
          observacao: i.observacao,
          adicionais: adicionaisEscolhidos(produtos.get(i.produtoId)!, i.adicionais).map((a) => a.id),
        })),
        garcom: nomeSalvo.ler() || '',
      });
      avisar(`Pedido da mesa ${mesa} enviado para a cozinha.`);
      setItens([]);
      aoEnviar();
    } catch (e) {
      avisar(mensagemDe(e), 'erro');
      carregar();
    } finally {
      setEnviando(false);
    }
  };

  const sair = async () => {
    if (validos.length && !(await confirmar({ titulo: 'Sair sem enviar?', texto: 'Os itens do carrinho serão descartados.', confirmar: 'Descartar', perigo: true }))) return;
    cancelarGravacao();
    aoSair();
  };

  const podeGravar = suportaGravacao();

  return (
    <div className="mx-auto flex h-dvh max-w-2xl flex-col bg-stone-50">
      <header className="pt-seguro shrink-0 bg-marca text-white">
        <div className="flex items-center gap-3 px-4 py-3">
          <button type="button" onClick={sair} className="flex h-10 w-10 items-center justify-center rounded-xl bg-white/15" aria-label="Voltar">
            <ArrowLeft className="h-5 w-5" />
          </button>
          <div className="min-w-0 flex-1">
            <p className="text-xs font-medium opacity-80">Comanda por voz</p>
            <h1 className="truncate text-lg font-bold">{mesa ? `Mesa ${mesa}` : 'Mesa por escolher'}</h1>
          </div>
          <Selecao
            aria-label="Mesa"
            value={mesa ?? ''}
            onChange={(e) => setMesa(e.target.value ? Number(e.target.value) : null)}
            className="!w-auto !border-white/30 !bg-white/15 !text-white"
          >
            <option value="" className="text-stone-900">Mesa…</option>
            {mesas.map((n) => (
              <option key={n} value={n} className="text-stone-900">
                Mesa {n}
              </option>
            ))}
          </Selecao>
        </div>
      </header>

      <div className="min-h-0 flex-1 overflow-y-auto px-4 py-4">
        {erroCardapio && <Aviso tipo="erro">{erroCardapio}</Aviso>}
        {!cardapio && !erroCardapio && <Carregando />}
        <div className="space-y-3">
          {mensagens.map((m) =>
            m.de === 'garcom' ? (
              <div key={m.id} className="ml-auto max-w-[85%] rounded-2xl rounded-br-md bg-marca px-4 py-2.5 text-white">
                {m.voz && (
                  <p className="mb-0.5 flex items-center gap-1 text-[11px] font-semibold opacity-80">
                    <Mic className="h-3 w-3" /> por voz
                  </p>
                )}
                <p className="whitespace-pre-wrap">{m.texto}</p>
              </div>
            ) : (
              <div key={m.id} className="flex max-w-[90%] items-start gap-2">
                <span className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-marca-clara text-marca">
                  <Bot className="h-4 w-4" />
                </span>
                <p
                  className={cx(
                    'rounded-2xl rounded-tl-md px-4 py-2.5',
                    m.erro ? 'bg-red-50 text-red-800' : m.pergunta ? 'bg-amber-50 text-amber-900' : 'bg-white text-stone-800 shadow-sm',
                  )}
                >
                  {m.texto}
                </p>
              </div>
            ),
          )}
          {pensando && (
            <div className="flex items-center gap-2 text-sm text-stone-500">
              <Loader2 className="h-4 w-4 animate-spin" /> A interpretar o pedido…
            </div>
          )}
        </div>

        {validos.length > 0 && (
          <div className="mt-4 rounded-2xl border border-stone-200 bg-white p-4 shadow-sm">
            <div className="mb-2 flex items-center justify-between">
              <p className="font-bold">Carrinho · {mesa ? `Mesa ${mesa}` : 'sem mesa'}</p>
              <span className="text-sm text-stone-500">{qtd} {qtd === 1 ? 'item' : 'itens'}</span>
            </div>
            <ul className="divide-y divide-stone-100">
              {validos.map((i, idx) => {
                const p: Produto = produtos.get(i.produtoId)!;
                const extras = adicionaisEscolhidos(p, i.adicionais);
                return (
                  <li key={`${i.produtoId}-${idx}`} className="flex items-center gap-3 py-2.5">
                    <div className="min-w-0 flex-1">
                      <p className="font-semibold leading-tight">{p.nome}</p>
                      {extras.length > 0 && <p className="text-xs font-medium text-stone-600">{textoAdicionais(extras)}</p>}
                      {i.observacao && <p className="truncate text-xs text-stone-500">“{i.observacao}”</p>}
                      <p className="text-sm font-semibold text-stone-700">{reais(precoComAdicionais(p, i.adicionais) * i.quantidade)}</p>
                    </div>
                    <div className="flex items-center gap-1">
                      <button type="button" onClick={() => mudar(idx, i.quantidade - 1)} className="flex h-8 w-8 items-center justify-center rounded-lg bg-stone-100" aria-label="Diminuir">
                        {i.quantidade === 1 ? <Trash2 className="h-4 w-4 text-red-600" /> : <Minus className="h-4 w-4" />}
                      </button>
                      <span className="w-6 text-center font-bold tabular-nums">{i.quantidade}</span>
                      <button type="button" onClick={() => mudar(idx, i.quantidade + 1)} className="flex h-8 w-8 items-center justify-center rounded-lg bg-stone-100" aria-label="Aumentar">
                        <Plus className="h-4 w-4" />
                      </button>
                    </div>
                  </li>
                );
              })}
            </ul>
            <Botao largo tamanho="g" className="mt-3" carregando={enviando} disabled={pensando || gravando} onClick={enviarCozinha}>
              {mesa ? `Enviar para a cozinha · ${reais(total)}` : 'Escolha a mesa para enviar'}
            </Botao>
          </div>
        )}
        <div ref={fim} />
      </div>

      <div className="pb-seguro shrink-0 border-t border-stone-200 bg-white px-3 py-3">
        {gravando ? (
          <div className="flex items-center gap-3">
            <button type="button" onClick={cancelarGravacao} className="flex h-12 w-12 items-center justify-center rounded-full bg-stone-100" aria-label="Cancelar gravação">
              <X className="h-5 w-5" />
            </button>
            <div className="flex flex-1 items-center gap-2 font-semibold text-red-600">
              <span className="h-3 w-3 animate-pulse rounded-full bg-red-600" />
              A ouvir… 0:{String(segundos).padStart(2, '0')} / 0:{DURACAO_MAXIMA_S}
            </div>
            <button type="button" onClick={pararEEnviar} className="flex h-14 w-14 items-center justify-center rounded-full bg-red-600 text-white shadow-lg" aria-label="Parar e enviar">
              <Square className="h-5 w-5 fill-current" />
            </button>
          </div>
        ) : (
          <form
            className="flex items-center gap-2"
            onSubmit={(e) => {
              e.preventDefault();
              enviarTexto();
            }}
          >
            <input
              value={texto}
              onChange={(e) => setTexto(e.target.value)}
              placeholder="Escreva ou fale o pedido"
              maxLength={500}
              disabled={pensando}
              className="h-12 min-w-0 flex-1 rounded-full border border-stone-200 bg-stone-50 px-4 outline-none focus:border-marca"
            />
            {texto.trim() || !podeGravar ? (
              <button type="submit" disabled={pensando || !texto.trim()} className="flex h-12 w-12 items-center justify-center rounded-full bg-marca text-white disabled:opacity-40" aria-label="Enviar mensagem">
                <SendHorizontal className="h-5 w-5" />
              </button>
            ) : (
              <button type="button" onClick={comecarGravacao} disabled={pensando} className="flex h-14 w-14 items-center justify-center rounded-full bg-marca text-white shadow-lg disabled:opacity-40" aria-label="Falar o pedido">
                <Mic className="h-6 w-6" />
              </button>
            )}
          </form>
        )}
      </div>
    </div>
  );
}
