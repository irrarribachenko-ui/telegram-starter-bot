
import { Keyboard } from "grammy"

const menu = new Keyboard()
  .text("💅 Записатися")
  .row()
  .text("Ціни та послуги")
  .text("Наші майстри")
  .row()
  .text("📍 Контакти")
  .resized()

export function registerCommands(bot) {
  bot.command("start", (ctx) =>
    ctx.reply(
      "Вітаємо у Nail Room! 💅\nОберіть, що вас цікавить:",
      { reply_markup: menu }
    )
  )

  bot.command("help", (ctx) =>
    ctx.reply("Скористайтеся кнопками меню нижче 👇", {
      reply_markup: menu
    })
  )

  bot.hears("💅 Записатися", (ctx) =>
    ctx.reply("Чудово! 💅 Скоро тут можна буде обрати послугу, майстра та зручний час.")
  )

  bot.hears("Ціни та послуги", (ctx) =>
    ctx.reply(
      "💅 НАШІ ПОСЛУГИ\n\n" +
      "Манікюр без покриття — 400 грн\n" +
      "Манікюр + гель-лак — 650 грн\n" +
      "Зняття + манікюр + покриття — 750 грн\n" +
      "Педикюр — 700 грн\n" +
      "Нарощування нігтів — 1000 грн"
    )
  )

  bot.hears("Наші майстри", (ctx) =>
    ctx.reply(
      "👩‍🎨 НАШІ МАЙСТРИ\n\n" +
      "Анна — майстер манікюру\n" +
      "Софія — майстер манікюру та педикюру\n" +
      "Марія — майстер нігтьового сервісу"
    )
  )

  bot.hears("📍 Контакти", (ctx) =>
    ctx.reply(
      "📍 Nail Room\nГрафік роботи:\nПн–Пт: 09:00–20:00\nСб: 10:00–18:00\nНд: вихідний"
    )
  )

  bot.on("message:text", (ctx) =>
    ctx.reply("Будь ласка, скористайтеся кнопками меню 👇", {
      reply_markup: menu
    })
  )
}
