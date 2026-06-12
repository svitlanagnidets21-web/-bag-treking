import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

async function main() {
  await prisma.ticket.deleteMany();

  await prisma.ticket.createMany({
    data: [
      {
        title: "Кнопка входу не працює на мобільних",
        description: "На iOS Safari кнопка «Увійти» не реагує на натискання.",
        status: "TODO",
        priority: "HIGH",
        assignee: "Олена",
      },
      {
        title: "Неправильне відображення дати",
        description: "Дата створення показується у форматі MM/DD замість DD.MM.",
        status: "IN_PROGRESS",
        priority: "MEDIUM",
        assignee: "Іван",
      },
      {
        title: "Помилка 500 при збереженні профілю",
        description: "Сервер повертає 500, якщо поле «Телефон» порожнє.",
        status: "IN_PROGRESS",
        priority: "CRITICAL",
        assignee: "Марія",
      },
      {
        title: "Додати темну тему",
        description: "Користувачі просять dark mode для вечірньої роботи.",
        status: "TODO",
        priority: "LOW",
        assignee: "Петро",
      },
      {
        title: "Виправити орфографію в футері",
        description: "Слово «контакти» написано з помилкою.",
        status: "DONE",
        priority: "LOW",
        assignee: "Олена",
      },
      {
        title: "Оптимізувати завантаження зображень",
        description: "Головна сторінка завантажується повільно через великі PNG.",
        status: "DONE",
        priority: "MEDIUM",
        assignee: "Іван",
      },
    ],
  });

  console.log("Seed completed: 6 tickets created");
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
