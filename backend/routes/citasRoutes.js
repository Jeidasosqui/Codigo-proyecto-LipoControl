

const express = require("express");
const router = express.Router();

const {
    crearCita,
    obtenerCitas,
    obtenerPacientesCitas
} = require("../controllers/citasController");

const { verificarMedico } = require("../middleware/authMiddleware");

// Registrar una cita: solamente médicos autenticados
router.post("/citas", verificarMedico, crearCita);

// Consultar citas: solamente médicos autenticados
router.get("/citas", verificarMedico, obtenerCitas);

// Consultar pacientes para citas: solamente médicos autenticados
router.get("/citas/pacientes", verificarMedico, obtenerPacientesCitas);

module.exports = router;

