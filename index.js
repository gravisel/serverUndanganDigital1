import express from "express";
import fetch from "node-fetch";
import dotenv from "dotenv";
import cors from "cors";

dotenv.config();

const app = express();
app.use(cors());

app.get("/voice", async (req, res) => {
    const nama = req.query.to || "Tamu Undangan";

    if (!process.env.ELEVEN_API || !process.env.VOICE_ID) {
        return res.status(500).send("ENV ELEVEN_API atau VOICE_ID belum ada");
    }

    const text = `Selamat datang ${nama}. Terima kasih telah membuka undangan ini,`;

    try {
        const response = await fetch(
            `https://api.elevenlabs.io/v1/text-to-speech/${process.env.VOICE_ID}`,
            {
                method: "POST",
                headers: {
                    "xi-api-key": process.env.ELEVEN_API,
                    "Content-Type": "application/json",
                    "Accept": "audio/mpeg"
                },
                body: JSON.stringify({
                    text,
                    model_id: "eleven_multilingual_v2"
                })
            }
        );

        if (!response.ok) {
            const errText = await response.text();
            console.error("ElevenLabs STATUS:", response.status);
            console.error("ElevenLabs RESPONSE:", errText);
            return res.status(500).send("ElevenLabs error");
        }
        const audioBuffer = Buffer.from(await response.arrayBuffer());

        res.setHeader("Content-Type", "audio/mpeg");
        res.setHeader("Content-Length", audioBuffer.length);
        res.send(audioBuffer);

    } catch (err) {
        console.error("SERVER ERROR:", err);
        res.status(500).send("Server error");
    }
});

app.listen(3000, () => {
    console.log("Server berjalan di port 3000");
});