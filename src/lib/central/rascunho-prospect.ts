import "server-only";

import { statusPedido, type Ticket } from "@/lib/central/dados";
import { PRAZO_FILA_MS } from "@/lib/central/producao-trabalho";
import { prisma } from "@/lib/prisma";

const MAX_REVISOES = 8;

export async function rascunhoProspect(accountId: string, ticket: Extract<Ticket, { tipo: "chefe" }>) {
  let execucaoId = ticket.execucaoId;

  for (let revisao = 0; revisao <= MAX_REVISOES; revisao++) {
    const pedido = await statusPedido(accountId, { tipo: "chefe", execucaoId });
    if (pedido.estado === "preparando") return { estado: "preparando" };
    if (pedido.estado !== "concluida" || !pedido.execucaoId) return { estado: "encerrado" };

    const decisao = await prisma.execucaoSkill.findFirst({
      where: { id: pedido.execucaoId, accountId, tipo: "SKILL", departamento: "VENDAS" },
      select: { id: true, decisao: true, decididaEm: true },
    });
    if (!decisao) return { estado: "encerrado" };

    const expirou = Date.now() - (decisao.decididaEm?.getTime() ?? Date.now()) > PRAZO_FILA_MS;
    if (decisao.decisao === "AJUSTAR") {
      const novoPedido = await prisma.execucaoSkill.findFirst({
        where: { accountId, execucaoPaiId: decisao.id, tipo: "CHEFE", departamento: "VENDAS" },
        select: { id: true },
        orderBy: [{ criadaEm: "desc" }, { id: "desc" }],
      });
      if (!novoPedido) return { estado: expirou ? "encerrado" : "preparando" };
      execucaoId = novoPedido.id;
      continue;
    }

    if (decisao.decisao === "PASSADA") return { estado: "encerrado" };
    if (decisao.decisao !== "APROVADA") {
      return decisao.decisao === "PENDENTE" && pedido.texto && pedido.texto.length <= 10_000
        ? { estado: "em_revisao", decisaoId: decisao.id, texto: pedido.texto }
        : { estado: "encerrado" };
    }

    const entrega = await prisma.entregaChefe.findFirst({
      where: { accountId, execucaoOrigemId: decisao.id, departamento: "VENDAS" },
      select: { id: true, status: true, texto: true, producaoPrazo: true },
    });
    const texto = entrega?.texto?.trim();
    if (entrega?.status === "PRONTA" && texto && texto.length <= 10_000) {
      return { estado: "pronto", entregaId: entrega.id, texto };
    }
    if (entrega?.status === "ERRO" || entrega?.producaoPrazo && entrega.producaoPrazo.getTime() < Date.now()
        || !entrega && expirou) return { estado: "producao_falhou" };
    if (entrega?.status === "PRONTA") return { estado: "encerrado" };
    return { estado: "produzindo" };
  }

  return { estado: "encerrado" };
}
