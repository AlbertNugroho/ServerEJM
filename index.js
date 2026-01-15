const express = require("express");

const app = express();
app.use(express.json());

const BOT_TOKEN = "8247859925:AAFr5xiXezqZas_nujQrdQk9gbiY2uxkrno";
const CHAT_ID = "-5122353256";

app.post("/qris", async (req, res) => {
    const { toko, nominal } = req.body;

    const message =
`💰 QRIS SUKSES
🏪 ${toko}
💵 Rp ${nominal}`;

    const url = `https://api.telegram.org/bot${BOT_TOKEN}/sendMessage`;

    await fetch(url, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
            chat_id: CHAT_ID,
            text: message
        })
    });

    res.json({ status: "ok" });
});

app.listen(3000, () => {
    console.log("Server running on port 3000");
});
