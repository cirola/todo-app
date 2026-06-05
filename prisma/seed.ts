import { PrismaClient } from "@prisma/client";
import bcrypt from "bcryptjs";

const prisma = new PrismaClient();

async function main() {
  const hashedPassword = await bcrypt.hash("123456", 12);

  const user = await prisma.user.upsert({
    where: { email: "demo@example.com" },
    update: {},
    create: {
      email: "demo@example.com",
      password: hashedPassword,
      name: "Usuario Demo",
    },
  });

  console.log(`Usuario creado: ${user.email} (password: 123456)`);

  const tasks = [
    {
      title: "Comprar víveres",
      description: "Leche, pan, huevos, frutas y verduras",
      priority: "high",
      completed: false,
    },
    {
      title: "Hacer ejercicio",
      description: "30 minutos de cardio + estiramientos",
      priority: "medium",
      completed: false,
    },
    {
      title: "Leer un capítulo del libro",
      description: null,
      priority: "low",
      completed: true,
    },
    {
      title: "Enviar reporte semanal",
      description: "Incluir métricas de ventas y proyecciones",
      priority: "high",
      completed: false,
    },
    {
      title: "Llamar al dentista",
      description: "Agendar turno para limpieza",
      priority: "medium",
      completed: true,
    },
    {
      title: "Actualizar portfolio",
      description: "Agregar los últimos 2 proyectos",
      priority: "low",
      completed: false,
    },
  ];

  for (const task of tasks) {
    await prisma.task.create({
      data: {
        ...task,
        userId: user.id,
      },
    });
  }

  console.log(`${tasks.length} tareas creadas para ${user.email}`);
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
