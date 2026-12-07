const express = require("express");
const axios = require("axios");

const app = express();
app.use(express.json());

const TOKEN = process.env.ZALO_BOT_TOKEN;
const SECRET = process.env.ZALO_SECRET_TOKEN;

const REPLY = `Chào bạn! 👋
Lên đơn tim sao / buff TT vui lòng CK trước vào STK: 8809463048 + bao nhiêu sao/tim, giúp mình nha 💖 và ID acc.
🕒 Đi công chuyện (đơn CK sau giờ mình lên đơn vào buổi sáng). Gửi thông tin đơn cho mình ngay nhé! ⚡`;

app.post("/webhook", async (req, res) => {
  // Xác thực webhook bằng Secret Token
  if (SECRET && req.headers["x-bot-api-secret-token"] !== SECRET) {
    return res.sendStatus(401);
  }

  // Hỗ trợ payload dạng trực tiếp hoặc nằm trong result
  const update = req.body?.result || req.body;
  const message = update?.message;

  if (
    update?.event_name !== "message.text.received" ||
    typeof message?.text !== "string" ||
    message.text.trim().toLowerCase() !== "/don"
  ) {
    return res.sendStatus(200);
  }

  try {
    await axios.post(
      `https://bot-api.zaloplatforms.com/bot${TOKEN}/sendMessage`,
      {
        chat_id: message.chat.id,
        text: REPLY
      }
    );
  } catch (error) {
    console.error("Không gửi được tin nhắn:", error.response?.data || error.message);
  }

  res.sendStatus(200);
});

app.get("/", (req, res) => res.send("Pé Nhi đang chạy"));

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`Bot chạy ở cổng ${PORT}`));
