
const { default: makeWASocket, useMultiFileAuthState } = require("@whiskeysockets/baileys");

const jokes = [
"ههههه والله أنك جبت العيد 😂",
"اصبر، البوت يضحك قبل ما يجاوب 🤣",
"يا ساتر، السؤال هذا يحتاج لجنة تحقيق 😆",
"تمت دراسة الموضوع والنتيجة: ضحك 😂",
"أنا بوت معتمد من وزارة الهسترة 🤪"
];

async function startBot() {
  const { state, saveCreds } = await useMultiFileAuthState("auth");

  const sock = makeWASocket({
    auth: state,
    printQRInTerminal: true
  });

  sock.ev.on("creds.update", saveCreds);

  sock.ev.on("messages.upsert", async ({ messages }) => {
    const msg = messages[0];
    if (!msg.message || msg.key.fromMe) return;

    const reply = jokes[Math.floor(Math.random() * jokes.length)];

    await sock.sendMessage(msg.key.remoteJid, {
      text: reply + "\n\n🎨 تصميم بكيل المرغمي"
    });
  });
}

startBot();
