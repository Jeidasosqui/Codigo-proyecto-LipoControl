
const supabaseAdmin = require("../config/supabaseAdmin");

async function verificarMedico(req, res, next) {
    try {
        const encabezado = req.headers.authorization;

        if (!encabezado || !encabezado.startsWith("Bearer ")) {
            return res.status(401).json({
                error: "No hay una sesión autenticada."
            });
        }

        const token = encabezado.split(" ")[1];

        const { data, error } = await supabaseAdmin.auth.getUser(token);

        if (error || !data.user) {
            return res.status(401).json({
                error: "La sesión no es válida."
            });
        }

        const { data: usuario, error: errorPerfil } = await supabaseAdmin
            .from("usuarios")
            .select("id, nombre, correo, tipo, auth_uid")
            .eq("auth_uid", data.user.id)
            .single();

        if (errorPerfil || !usuario || usuario.tipo !== "medico") {
            return res.status(403).json({
                error: "No tienes permisos de médico."
            });
        }

        req.usuario = usuario;
        req.authUser = data.user;

        next();

    } catch (error) {
        console.error("Error verificando médico:", error);

        return res.status(500).json({
            error: "Error verificando la autenticación."
        });
    }
}

module.exports = { verificarMedico };
