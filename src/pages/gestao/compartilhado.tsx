import { ChefHat, CheckCheck, Clock, Pencil, Trash2, User, X } from 'lucide-react';
import { useState } from 'react';
import { useAgora } from '../../components/comuns';
import { EditorItens, itensParaEnviar, linhasDoPedido, totalDasLinhas, type LinhaEdicao } from '../../components/EditorItens';
import { useGestao } from './contexto';
import { Botao, Entrada, Janela, Selo, cx, useAvisos } from '../../components/ui';
import { gestao, mensagemDe } from '../../lib/api';
import { textoAdicionais } from '../../lib/adicionais';
import { minutosDesde, reais, tempoDesde } from '../../lib/formato';
import type { Pedido, StatusPedido } from '../../lib/tipos';

export const COR_STATUS: Record<StatusPedido, 'azul' | 'amarelo' | 'verde' | 'cinza' | 'vermelho'> = {
  recebido: 'azul',
  preparando: 'amarelo',
  pronto: 'verde',
  entregue: 'cinza',
  cancelado: 'vermelho',
};

export const PROXIMO: Partial<Record<StatusPedido, { status: StatusPedido; rotulo: string }>> = {
  recebido: { status: 'preparando', rotulo: 'Começar preparo' },
  preparando: { status: 'pronto', rotulo: 'Marcar como pronto' },
  pronto: { status: 'entregue', rotulo: 'Marcar entregue' },
};

export function CartaoPedido({ pedido, mostrarMesa = true, compacto }: { pedido: Pedido; mostrarMesa?: boolean; compacto?: boolean }) {
  const { avisar, confirmar } = useAvisos();
  const agora = useAgora();
  const [ocupado, setOcupado] = useState(false);
  const [editando, setEditando] = useState(false);
  const proximo = PROXIMO[pedido.status];
  const espera = minutosDesde(pedido.criadoEm);
  const atrasado = ['recebido', 'preparando'].includes(pedido.status) && espera >= 20;

  const mudar = async (status: StatusPedido) => {
    setOcupado(true);
    try {
      await gestao.patch(`/pedidos/${pedido.id}`, { status });
    } catch (e) {
      avisar(mensagemDe(e), 'erro');
    } finally {
      setOcupado(false);
    }
  };

  return (
    <article className={cx('cartao overflow-hidden', pedido.status === 'cancelado' && 'opacity-60', atrasado && 'ring-2 ring-red-300')}>
      <div className="flex items-center gap-2 border-b border-stone-100 px-4 py-2.5">
        {mostrarMesa && <span className="rounded-lg bg-stone-900 px-2 py-0.5 text-sm font-bold text-white">Mesa {pedido.mesa}</span>}
        <span className="text-sm font-semibold text-stone-500">#{pedido.id}</span>
        <span className="flex-1" />
        <span className={cx('flex items-center gap-1 text-xs', atrasado ? 'font-bold text-red-600' : 'text-stone-500')}>
          <Clock className="h-3.5 w-3.5" />
          {tempoDesde(pedido.criadoEm, agora)}
        </span>
      </div>
      {pedido.clienteNome && (
        <p className="flex items-center gap-1.5 px-4 pt-2.5 font-bold text-stone-900" title="Quem fez o pedido">
          <User className="h-4 w-4 shrink-0 text-marca" />
          <span className="break-words">{pedido.clienteNome}</span>
        </p>
      )}
      <ul className={cx('space-y-1 px-4', compacto ? 'py-2 text-sm' : 'py-3', pedido.clienteNome && 'pt-1.5')}>
        {pedido.itens.map((i) => (
          <li key={i.id}>
            <span className="font-bold">{i.quantidade}×</span> {i.nome}
            {i.observacao && <span className="ml-1 rounded bg-amber-100 px-1.5 text-xs font-medium text-amber-900">{i.observacao}</span>}
            {!!i.adicionais?.length && <span className="block pl-5 text-sm font-semibold text-sky-800">{textoAdicionais(i.adicionais)}</span>}
          </li>
        ))}
        {pedido.observacao && <li className="pt-1 text-sm italic text-stone-600">“{pedido.observacao}”</li>}
      </ul>
      <div className="flex flex-wrap items-center gap-2 border-t border-stone-100 bg-stone-50/60 px-4 py-2.5">
        <Selo cor={COR_STATUS[pedido.status]}>{pedido.status[0].toUpperCase() + pedido.status.slice(1)}</Selo>
        <span className="flex-1 text-sm font-semibold text-stone-700">{reais(pedido.total)}</span>
        {pedido.status !== 'cancelado' && (
          <button type="button" className="rounded-lg p-1.5 text-stone-400 hover:bg-stone-100 hover:text-stone-800" aria-label="Editar pedido" title="Editar pedido" onClick={() => setEditando(true)}>
            <Pencil className="h-4 w-4" />
          </button>
        )}
        <button
          type="button"
          className="rounded-lg p-1.5 text-stone-400 hover:bg-red-50 hover:text-red-600"
          aria-label="Eliminar pedido"
          title="Eliminar pedido"
          onClick={async () => {
            if (
              !(await confirmar({
                titulo: `Eliminar o pedido #${pedido.id}?`,
                texto: 'O pedido some da mesa, da cozinha e da conta, e os itens voltam para o stock. Não dá para desfazer.',
                confirmar: 'Eliminar pedido',
                perigo: true,
              }))
            )
              return;
            try {
              await gestao.del(`/pedidos/${pedido.id}`);
              avisar(`Pedido #${pedido.id} excluído.`);
            } catch (e) {
              avisar(mensagemDe(e), 'erro');
            }
          }}
        >
          <Trash2 className="h-4 w-4" />
        </button>
        {!['cancelado', 'entregue'].includes(pedido.status) && (
          <button
            type="button"
            className="rounded-lg p-1.5 text-stone-400 hover:bg-red-50 hover:text-red-600"
            aria-label="Cancelar pedido"
            title="Cancelar pedido"
            onClick={async () => {
              if (await confirmar({ titulo: `Cancelar o pedido #${pedido.id}?`, texto: 'Os itens saem da conta e voltam para o stock. Não dá para desfazer.', confirmar: 'Cancelar pedido', perigo: true }))
                mudar('cancelado');
            }}
          >
            <X className="h-4 w-4" />
          </button>
        )}
        {proximo && (
          <Botao
            tamanho="p"
            className="ml-auto"
            variante={proximo.status === 'pronto' ? 'sucesso' : proximo.status === 'entregue' ? 'secundario' : 'primario'}
            carregando={ocupado}
            onClick={() => mudar(proximo.status)}
            icone={proximo.status === 'preparando' ? <ChefHat className="h-4 w-4" /> : <CheckCheck className="h-4 w-4" />}
          >
            {proximo.rotulo}
          </Botao>
        )}
      </div>
      {editando && <JanelaEditarPedido pedido={pedido} aoFechar={() => setEditando(false)} />}
    </article>
  );
}

/** Restaurante corrige um pedido de mesa já enviado: itens, quantidades, observações e nome. */
function JanelaEditarPedido({ pedido, aoFechar }: { pedido: Pedido; aoFechar: () => void }) {
  const { restaurante } = useGestao();
  const { avisar } = useAvisos();
  const [linhas, setLinhas] = useState<LinhaEdicao[]>(() => linhasDoPedido(pedido.itens));
  const [nome, setNome] = useState(pedido.clienteNome);
  const [obs, setObs] = useState(pedido.observacao);
  const [salvando, setSalvando] = useState(false);

  const salvar = async () => {
    if (!linhas.length) return avisar('O pedido precisa ter pelo menos um item. Para tirar tudo, exclua o pedido.', 'erro');
    setSalvando(true);
    try {
      await gestao.put(`/pedidos/${pedido.id}`, { clienteNome: nome, observacao: obs, itens: itensParaEnviar(linhas) });
      avisar(`Pedido #${pedido.id} atualizado.`);
      aoFechar();
    } catch (e) {
      avisar(mensagemDe(e), 'erro');
    } finally {
      setSalvando(false);
    }
  };

  return (
    <Janela
      aberta
      aoFechar={aoFechar}
      titulo={`Editar pedido #${pedido.id} · Mesa ${pedido.mesa}`}
      largura="max-w-xl"
      cheiaNoCelular
      rodape={
        <Botao tamanho="g" largo carregando={salvando} disabled={!linhas.length} onClick={salvar}>
          Salvar alterações · {reais(totalDasLinhas(linhas))}
        </Botao>
      }
    >
      <div className="space-y-4">
        <div className="grid gap-3 sm:grid-cols-2">
          <label className="block">
            <span className="rotulo">Nome do cliente</span>
            <Entrada value={nome} onChange={(e) => setNome(e.target.value)} maxLength={40} />
          </label>
          <label className="block">
            <span className="rotulo">Observação do pedido</span>
            <Entrada value={obs} onChange={(e) => setObs(e.target.value)} maxLength={300} placeholder="opcional" />
          </label>
        </div>
        <section>
          <h3 className="mb-2 text-sm font-bold uppercase tracking-wide text-stone-500">Itens</h3>
          {restaurante && <EditorItens rid={restaurante.id} linhas={linhas} aoMudar={setLinhas} />}
        </section>
        <p className="text-xs text-stone-500">A cozinha, o empregado e o telemóvel da mesa veem a mudança na hora. O stock é ajustado sozinho.</p>
      </div>
    </Janela>
  );
}
