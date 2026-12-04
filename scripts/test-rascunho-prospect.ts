import assert from "node:assert/strict";
import { test } from "node:test";

if (!/^file:.*\/qold-prospect-smoke\.db$/.test(process.env.DATABASE_URL ?? "")) {
  throw new Error("Use um banco SQLite de teste chamado qold-prospect-smoke.db.");
}

const { prisma } = await import("@/lib/prisma");
const { rascunhoProspect } = await import("@/lib/central/rascunho-prospect");

test("revisa a proposta e vincula apenas a peça textual aprovada da mesma conta", async () => {
  const owner = await prisma.account.create({ data: { nome: "CRM smoke" } });
  const other = await prisma.account.create({ data: { nome: "Outra conta smoke" } });
  const base = { accountId: owner.id, departamento: "VENDAS", chefe: "Negociador Trato" } as const;

  async function seedPair(parent?: string) {
    const chefe = await prisma.execucaoSkill.create({
      data: { ...base, tipo: "CHEFE", entrada: {}, status: "CONCLUIDA", execucaoPaiId: parent },
    });
    const skill = await prisma.execucaoSkill.create({
      data: {
        ...base, tipo: "SKILL", entrada: {}, status: "CONCLUIDA", execucaoPaiId: chefe.id,
        concluidaEm: new Date(Date.now() - 20_000), decisao: "PENDENTE", saida: "Proposta sintética",
      },
    });
    return { chefe, skill };
  }

  try {
    const original = await seedPair();
    const ticket = { tipo: "chefe", execucaoId: original.chefe.id } as const;
    assert.deepEqual(await rascunhoProspect(other.id, ticket), { estado: "encerrado" });
    assert.deepEqual(await rascunhoProspect(owner.id, ticket), {
      estado: "em_revisao", decisaoId: original.skill.id, texto: "Proposta sintética",
    });

    await prisma.execucaoSkill.update({
      where: { id: original.skill.id }, data: { decisao: "AJUSTAR", decididaEm: new Date() },
    });
    assert.deepEqual(await rascunhoProspect(owner.id, ticket), { estado: "preparando" });

    const revision = await seedPair(original.skill.id);
    assert.deepEqual(await rascunhoProspect(owner.id, ticket), {
      estado: "em_revisao", decisaoId: revision.skill.id, texto: "Proposta sintética",
    });
    await prisma.execucaoSkill.update({
      where: { id: revision.skill.id }, data: { decisao: "APROVADA", decididaEm: new Date() },
    });
    assert.deepEqual(await rascunhoProspect(owner.id, ticket), { estado: "produzindo" });

    const delivery = await prisma.entregaChefe.create({
      data: {
        ...base, execucaoOrigemId: revision.skill.id, tipo: "TEXTO", titulo: "Teste",
        status: "PRONTA", texto: "Mensagem final sintética",
      },
    });
    assert.deepEqual(await rascunhoProspect(owner.id, ticket), {
      estado: "pronto", entregaId: delivery.id, texto: "Mensagem final sintética",
    });
  } finally {
    await prisma.account.deleteMany({ where: { id: { in: [owner.id, other.id] } } });
    await prisma.$disconnect();
  }
});
