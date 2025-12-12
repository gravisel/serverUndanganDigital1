import express from "express";
import fetch from "node-fetch";
import dotenv from "dotenv";
import cors from "cors";

dotenv.config();

const app = express();
app.use(cors());

// Endpoint dynamic voice: /voice?to=Nama+Tamu
app.get("/voice", async (req, res) => {
    const nama = req.query.to?.trim() || "tamu undangan";

    const sambutan = ` Halo ${nama}. Terima kasih telah membuka undangannya. 
    Semoga kehadiran Anda membawa kebaikan.`;

    try {
        const apiURL = `https://api.elevenlabs.io/v1/text-to-speech/${process.env.VOICE_ID}`;

        const response = await fetch(apiURL, {
            method: "POST",
            headers: {
                "xi-api-key": process.env.ELEVEN_API,
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                text: sambutan,
                model_id: "eleven_multilingual_v2"
            })
        });

        const audioBuffer = Buffer.from(await response.arrayBuffer());

        res.setHeader("Content-Type", "audio/mpeg");
        res.send(audioBuffer);

    } catch (error) {
        console.error("Voice error:", error);
        res.status(500).send("Gagal generate suara.");
    }
});

app.listen(3000, () => {
    console.log("Server berjalan di http://localhost:3000");
});