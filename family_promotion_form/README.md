# Анкета на повышение

## Запуск
1. Установите Node.js.
2. В этой папке выполните: `npm install`
3. Создайте Discord webhook в нужном канале (Настройки канала → Интеграции → Вебхуки).
4. Задайте переменную окружения `DISCORD_WEBHOOK_URL` со ссылкой вебхука.
   - macOS/Linux: `export DISCORD_WEBHOOK_URL="ВАША_ССЫЛКА"`
   - Windows PowerShell: `$env:DISCORD_WEBHOOK_URL="ВАША_ССЫЛКА"`
5. Запустите: `npm start`
6. Откройте `http://localhost:3000`.

Для публикации в интернете загрузите проект на хостинг, который поддерживает Node.js, и задайте
`DISCORD_WEBHOOK_URL` в настройках переменных окружения хостинга.

Важно: не вставляйте ссылку Discord webhook в `index.html` и не отправляйте её другим людям.
