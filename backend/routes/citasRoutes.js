
const express = require("express");
const router = express.Router();

const {
    crearCita,
    obtenerCitas,
    obtenerPacientesCitas
} = require("../controllers/citasController");

// Ruta para registrar una cita
router.post("/citas", crearCita);

// Ruta para consultar las citas
router.get("/citas", obtenerCitas);

// Ruta para consultar pacientes disponibles para citas
router.get("/citas/pacientes", obtenerPacientesCitas);



module.exports = router;
