
const supabase = require("../config/supabase");
const supabaseAdmin = require("../config/supabaseAdmin");

// =====================================
// REGISTRAR UNA CITA
// =====================================
async function crearCita(req, res) {
    try {
        
const {
    medico,
    paciente,
    fecha,
    hora,
    lugar,
    motivo
} = req.body;


        // Validar campos obligatorios
        
if (
    !medico ||
    !paciente ||
    !fecha ||
    !hora ||
    !lugar ||
    !motivo
) {
    return res.status(400).json({
        error: "Todos los campos son obligatorios."
    });
}


        // Validar que la fecha no esté en el pasado
        const hoy = new Date();
        const fechaLocal = [
            hoy.getFullYear(),
            String(hoy.getMonth() + 1).padStart(2, "0"),
            String(hoy.getDate()).padStart(2, "0")
        ].join("-");

        if (fecha < fechaLocal) {
            return res.status(400).json({
                error: "La fecha de la cita no puede estar en el pasado."
            });
        }

        // Insertar la cita en Supabase
        const { data, error } = await supabase
            .from("citas")
            
    .insert([{
        medico,
        paciente,
        fecha,
        hora,
        lugar,
        motivo,
        estado: "Programada"
    }])

            .select()
            .single();

        if (error) {
            console.error("Error al registrar cita:", error);

            return res.status(500).json({
                error: "No fue posible registrar la cita."
            });
        }

        return res.status(201).json({
            mensaje: "Cita registrada correctamente.",
            cita: data
        });

    } catch (error) {
        console.error("Error inesperado:", error);

        return res.status(500).json({
            error: "Error interno del servidor."
        });
    }
}


// =====================================
// CONSULTAR CITAS
// =====================================
async function obtenerCitas(req, res) {
    try {
        const { data, error } = await supabase
            .from("citas")
            .select("*")
            .order("fecha", { ascending: true })
            .order("hora", { ascending: true });

        if (error) {
            console.error("Error al consultar citas:", error);

            return res.status(500).json({
                error: "No fue posible consultar las citas."
            });
        }

        return res.status(200).json(data);

    } catch (error) {
        console.error("Error inesperado:", error);

        return res.status(500).json({
            error: "Error interno del servidor."
        });
    }
}

// =====================================
// CONSULTAR PACIENTES PARA LAS CITAS
// =====================================

async function obtenerPacientesCitas(req, res) {
    try {
        const { data, error } = await supabaseAdmin
            .from("usuarios")
            .select("nombre, correo")
            .eq("tipo", "paciente")
            .order("nombre", { ascending: true });

        if (error) {
            console.error("Error al consultar pacientes:", error);

            return res.status(500).json({
                error: "No fue posible consultar los pacientes."
            });
        }

        console.log("Pacientes encontrados:", data.length);

        return res.status(200).json(data);

    } catch (error) {
        console.error("Error inesperado:", error);

        return res.status(500).json({
            error: "Error interno del servidor."
        });
    }
}



module.exports = {
    crearCita,
    obtenerCitas,
    obtenerPacientesCitas
};
