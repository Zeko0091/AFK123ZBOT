const { createClient } = require("bedrock-protocol");

const SERVER_IP = "goadzillaa.aternos.me";
const SERVER_PORT = 25273;
const BOT_NAME = "muqtada0091";

function connect() {
  const client = createClient({
    host: SERVER_IP,
    port: SERVER_PORT,
    username: BOT_NAME,
    offline: true
  });

  client.on("join", () => {
    console.log(`✅ البوت "${BOT_NAME}" دخل السيرفر وبقى AFK`);
  });

  client.on("end", () => {
    console.log("❌ انطرد البوت، يعيد الاتصال بعد 5 ثواني...");
    setTimeout(connect, 5000);
  });

  client.on("error", (err) => {
    console.log("⚠️ خطأ:", err);
  });
}

connect();