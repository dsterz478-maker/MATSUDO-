const express = require("express");
const path = require("path");

const app = express();
app.use(express.json({ limit: "20kb" }));
app.use(express.static(path.join(__dirname, "public")));

app.post("/api/application", async (req, res) => {
  const { discord, reason } = req.body || {};
  if (typeof discord !== "string" || !discord.trim() ||
      typeof reason !== "string" || !reason.trim()) {
    return res.status(400).json({ error: "Заполните все поля." });
  }

  const words = reason.trim().split(/\s+/).filter(Boolean);
  if (words.length < 20) {
    return res.status(400).json({ error: "Ответ должен содержать минимум 20 слов." });
  }

  const webhook = process.env.DISCORD_WEBHOOK_URL;
  if (!webhook) {
    return res.status(500).json({ error: "Администратор ещё не настроил отправку в Discord." });
  }

  const payload = {
    content: "**Новая анкета на повышение**",
    embeds: [{
      color: 5668596,
      fields: [
        { name: "Ник в Discord", value: discord.trim().slice(0, 1000) },
        { name: "Почему пришли именно к нам?", value: reason.trim().slice(0, 4000) }
      ],
      timestamp: new Date().toISOString()
    }]
  };

  try {
    const discordResponse = await fetch(webhook, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload)
    });
    if (!discordResponse.ok) {
      return res.status(502).json({ error: "Discord не принял анкету. Попробуйте позже." });
    }
    return res.json({ ok: true });
  } catch {
    return res.status(502).json({ error: "Не удалось связаться с Discord." });
  }
});

const port = process.env.PORT || 3000;
app.listen(port, () => console.log(`Сайт запущен: http://localhost:${port}`));
