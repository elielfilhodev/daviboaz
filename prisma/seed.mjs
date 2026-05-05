import "dotenv/config";
import { PrismaClient } from "@prisma/client";
import { PrismaPg } from "@prisma/adapter-pg";
import { Pool } from "pg";

const connectionString = process.env.DATABASE_URL;

if (!connectionString) {
  throw new Error("DATABASE_URL não configurada. Crie um arquivo .env com a URL real do NeonDB.");
}

const pool = new Pool({ connectionString });
const prisma = new PrismaClient({ adapter: new PrismaPg(pool) });

const CREATED_BY = "ADNA";

const folders = [
  {
    name: "Roupinhas",
    icon: "👶",
    description: "Peças essenciais para os primeiros meses do Davi Boaz.",
    categories: [
      {
        name: "Bodies",
        description: "Bodies separados por manga e tamanhos RN, P e M.",
        items: [
          { name: "Bodies manga curta (RN/P/M)", desiredQuantity: 3, priority: "HIGH" },
          { name: "Bodies manga longa (RN/P/M)", desiredQuantity: 3, priority: "HIGH" },
        ],
      },
      {
        name: "Peças principais",
        description: "Roupinhas de uso diário e sono.",
        items: [
          { name: "Macacões (RN/P/M)", desiredQuantity: 3, priority: "HIGH" },
          { name: "Culotes/calças", priority: "HIGH" },
          { name: "Pijamas", priority: "MEDIUM" },
        ],
      },
      {
        name: "Acessórios",
        description: "Peças pequenas para proteger e aquecer.",
        items: [
          { name: "Meias", priority: "HIGH" },
          { name: "Toucas", priority: "MEDIUM" },
          { name: "Luvinhas", priority: "MEDIUM" },
          { name: "Casaquinhos", priority: "MEDIUM" },
        ],
      },
    ],
  },
  {
    name: "Quarto",
    icon: "🛏️",
    description: "Estrutura, cama, troca e organização do quartinho.",
    categories: [
      {
        name: "Berço e cama",
        description: "Itens principais para o sono do bebê.",
        items: [
          { name: "Berço", priority: "HIGH" },
          { name: "Colchão", priority: "HIGH" },
          { name: "Lençóis (3+)", desiredQuantity: 3, priority: "HIGH" },
          { name: "Protetor de colchão", priority: "HIGH" },
          { name: "Mantas", priority: "MEDIUM" },
          { name: "Cobertores", priority: "MEDIUM" },
          { name: "Mosquiteiro", priority: "LOW" },
        ],
      },
      {
        name: "Troca e organização",
        description: "Apoio para rotina de fraldas, roupas e limpeza.",
        items: [
          { name: "Trocador", priority: "HIGH" },
          { name: "Cômoda", priority: "HIGH" },
          { name: "Lixeira", priority: "MEDIUM" },
          { name: "Cesto de roupa", priority: "MEDIUM" },
        ],
      },
    ],
  },
  {
    name: "Higiene e Banho",
    icon: "🛁",
    description: "Cuidados de banho, limpeza e higiene diária.",
    categories: [
      {
        name: "Banho",
        description: "Itens para banho com conforto e segurança.",
        items: [
          { name: "Banheira", priority: "HIGH" },
          { name: "Toalha com capuz", priority: "HIGH" },
          { name: "Toalha fralda", priority: "MEDIUM" },
          { name: "Sabonete neutro", priority: "HIGH" },
          { name: "Shampoo bebê", priority: "MEDIUM" },
          { name: "Escova/pente", priority: "MEDIUM" },
        ],
      },
      {
        name: "Higiene diária",
        description: "Produtos usados nas trocas e cuidados do dia a dia.",
        items: [
          { name: "Pomada assadura", priority: "HIGH" },
          { name: "Lenço umedecido", priority: "HIGH" },
          { name: "Algodão", priority: "HIGH" },
          { name: "Kit unha bebê", priority: "MEDIUM" },
          { name: "Álcool 70%", priority: "HIGH" },
          { name: "Termômetro", priority: "HIGH" },
        ],
      },
    ],
  },
  {
    name: "Alimentação",
    icon: "🍼",
    description: "Mamadeiras, utensílios e itens de apoio à amamentação.",
    categories: [
      {
        name: "Mamadeiras e utensílios",
        description: "Itens para leite, limpeza e transição alimentar.",
        items: [
          { name: "Mamadeiras", priority: "MEDIUM" },
          { name: "Escova de mamadeira", priority: "MEDIUM" },
          { name: "Babadores", priority: "MEDIUM" },
          { name: "Pratinho", priority: "LOW" },
          { name: "Colher bebê", priority: "LOW" },
          { name: "Copo de transição", priority: "LOW" },
          { name: "Porta leite em pó", priority: "LOW" },
        ],
      },
      {
        name: "Para mamãe",
        description: "Conforto e apoio na amamentação.",
        items: [
          { name: "Sutiã de amamentação", priority: "HIGH" },
          { name: "Absorvente de seio", priority: "HIGH" },
          { name: "Almofada de amamentação", priority: "MEDIUM" },
        ],
      },
    ],
  },
  {
    name: "Passeio",
    icon: "🚼",
    description: "Itens para sair com segurança e praticidade.",
    categories: [
      {
        name: "Transporte",
        description: "Equipamentos principais para passeios e carro.",
        items: [
          { name: "Carrinho de bebê", priority: "HIGH" },
          { name: "Bebê conforto", priority: "HIGH" },
          { name: "Canguru/sling", priority: "LOW" },
        ],
      },
      {
        name: "Bolsa e troca",
        description: "Apoio para trocas fora de casa.",
        items: [
          { name: "Bolsa maternidade", priority: "HIGH" },
          { name: "Trocador portátil", priority: "MEDIUM" },
        ],
      },
    ],
  },
  {
    name: "Apoio",
    icon: "🧺",
    description: "Itens extras de organização e rotina da casa.",
    categories: [
      {
        name: "Organização e lavanderia",
        description: "Pequenos apoios para manter tudo no lugar.",
        items: [
          { name: "Frasqueira", priority: "MEDIUM" },
          { name: "Organizador de gaveta", priority: "MEDIUM" },
          { name: "Varal pequeno", priority: "LOW" },
        ],
      },
    ],
  },
  {
    name: "Desenvolvimento",
    icon: "🧸",
    description: "Estímulos leves para brincar, explorar e desenvolver.",
    categories: [
      {
        name: "Brinquedos e estímulos",
        description: "Itens para interação e primeiros estímulos.",
        items: [
          { name: "Tapete de atividades", priority: "MEDIUM" },
          { name: "Chocalhos", priority: "LOW" },
          { name: "Mordedores", priority: "MEDIUM" },
          { name: "Brinquedos de banho", priority: "LOW" },
          { name: "Livrinhos", priority: "LOW" },
        ],
      },
    ],
  },
  {
    name: "Farmacinha",
    icon: "💊",
    description: "Itens básicos para cuidados e pequenas necessidades.",
    categories: [
      {
        name: "Cuidados básicos",
        description: "Itens para ter à mão em casa.",
        items: [
          { name: "Termômetro", priority: "HIGH" },
          { name: "Soro fisiológico", priority: "HIGH" },
          { name: "Aspirador nasal", priority: "MEDIUM" },
          { name: "Gaze", priority: "MEDIUM" },
          { name: "Pomada assadura", priority: "HIGH" },
        ],
      },
    ],
  },
  {
    name: "Opcionais",
    icon: "💤",
    description: "Itens úteis, mas que podem ficar para depois.",
    categories: [
      {
        name: "Conforto e praticidade",
        description: "Itens que facilitam a rotina, sem serem urgentes.",
        items: [
          { name: "Babá eletrônica", priority: "LOW" },
          { name: "Poltrona de amamentação", priority: "LOW" },
          { name: "Bomba tira leite", priority: "MEDIUM" },
          { name: "Esterilizador", priority: "LOW" },
          { name: "Aquecedor de mamadeira", priority: "LOW" },
        ],
      },
    ],
  },
  {
    name: "Extra importante",
    icon: "💡",
    description: "Preparativos finais que não podem passar batido.",
    categories: [
      {
        name: "Preparação final",
        description: "Checklist dos detalhes mais importantes antes da chegada.",
        items: [
          { name: "Bolsa da maternidade pronta", priority: "HIGH" },
          { name: "Documentos separados", priority: "HIGH" },
          { name: "Primeiras roupinhas lavadas", priority: "HIGH" },
          { name: "Fraldas RN/P compradas", priority: "HIGH" },
        ],
      },
    ],
  },
];

async function findOrCreateFolder(folder) {
  const existing = await prisma.folder.findFirst({
    where: { name: folder.name },
  });

  if (existing) {
    return prisma.folder.update({
      where: { id: existing.id },
      data: {
        description: folder.description,
        icon: folder.icon,
        createdBy: CREATED_BY,
      },
    });
  }

  return prisma.folder.create({
    data: {
      name: folder.name,
      description: folder.description,
      icon: folder.icon,
      createdBy: CREATED_BY,
    },
  });
}

async function findOrCreateCategory(folderId, category, order) {
  const existing = await prisma.category.findFirst({
    where: {
      folderId,
      name: category.name,
    },
  });

  if (existing) {
    return prisma.category.update({
      where: { id: existing.id },
      data: {
        description: category.description,
        order,
      },
    });
  }

  return prisma.category.create({
    data: {
      name: category.name,
      description: category.description,
      order,
      folderId,
    },
  });
}

async function findOrCreateItem(folderId, categoryId, item) {
  const existing = await prisma.checklistItem.findFirst({
    where: {
      folderId,
      categoryId,
      name: item.name,
    },
  });

  const data = {
    name: item.name,
    desiredQuantity: item.desiredQuantity ?? 1,
    purchasedQuantity: 0,
    completed: false,
    priority: item.priority ?? "MEDIUM",
    createdBy: CREATED_BY,
    description: item.description ?? null,
    notes: item.notes ?? null,
    productLink: null,
    folderId,
    categoryId,
  };

  if (existing) {
    return prisma.checklistItem.update({
      where: { id: existing.id },
      data: {
        desiredQuantity: data.desiredQuantity,
        priority: data.priority,
        description: data.description,
        notes: data.notes,
      },
    });
  }

  return prisma.checklistItem.create({ data });
}

async function main() {
  let folderCount = 0;
  let categoryCount = 0;
  let itemCount = 0;

  for (const folderData of folders) {
    const folder = await findOrCreateFolder(folderData);
    folderCount += 1;

    for (const [categoryIndex, categoryData] of folderData.categories.entries()) {
      const category = await findOrCreateCategory(folder.id, categoryData, categoryIndex);
      categoryCount += 1;

      for (const itemData of categoryData.items) {
        await findOrCreateItem(folder.id, category.id, itemData);
        itemCount += 1;
      }
    }
  }

  console.log(`Seed concluído: ${folderCount} pastas, ${categoryCount} categorias e ${itemCount} itens verificados/criados.`);
}

main()
  .catch((error) => {
    console.error(error);
    process.exitCode = 1;
  })
  .finally(async () => {
    await prisma.$disconnect();
    await pool.end();
  });
