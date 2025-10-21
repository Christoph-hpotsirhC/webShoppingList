import express, { json } from "express";
import cors from "cors";

const PORT = 3000;
const app = express();

app.get("/", (req, res) => res.send("Hallo Welt!"));

app.use(cors());
app.use(express.json());

app.listen(PORT, () => {
    console.log(`Server läuft auf http://localhost:${PORT}`);
});