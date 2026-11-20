
require("dotenv").config({ path: require("path").join(__dirname, ".env") });
console.log("URL de Supabase cargada:", !!process.env.SUPABASE_URL);
console.log("Clave de Supabase cargada:", !!process.env.SUPABASE_KEY);

const express = require("express");
const cors = require("cors");

const loginRoutes = require("./routes/loginRoutes");
const citasRoutes = require("./routes/citasRoutes");

const app = express();
const PORT = process.env.PORT || 3001;

// Configuración de CORS
app.use(cors({
    origin: [
        "http://localhost:5500",
        "http://127.0.0.1:5500",
        "http://localhost:5501",
        "http://127.0.0.1:5501",
        "http://localhost:3001"
    ],
    credentials: true
}));

// Permitir recibir datos JSON
app.use(express.json());

// Mostrar las solicitudes recibidas
app.use((req, res, next) => {
    console.log(req.method, req.url);
    next();
});

// Rutas de la aplicación
app.use(loginRoutes);
app.use(citasRoutes);

// Ruta principal para comprobar el servidor
app.get("/", (req, res) => {
    res.send("API de LipoControl en funcionamiento");
});

// Iniciar servidor
app.listen(PORT, () => {
    console.log(`Servidor ejecutándose en http://localhost:${PORT}`);
});
