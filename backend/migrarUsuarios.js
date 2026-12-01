
require("dotenv").config({
    path: require("path").join(__dirname, ".env")
    
});

console.log("El archivo de migración se está ejecutando...");

const supabaseAdmin = require("./config/supabaseAdmin");

async function migrarUsuarios() {
    console.log("Iniciando migración de usuarios...");

    // 1. Consultar usuarios existentes
    const { data: usuarios, error } = await supabaseAdmin
        .from("usuarios")
        .select("id, nombre, correo, password, tipo, auth_uid");

    if (error) {
        console.error("Error consultando usuarios:", error.message);
        return;
    }

    let migrados = 0;
    let omitidos = 0;

    // 2. Procesar cada usuario
    for (const usuario of usuarios) {
        const correo = usuario.correo?.trim().toLowerCase();

        if (!correo || !usuario.password) {
            console.log(`Usuario ${usuario.id}: datos incompletos.`);
            omitidos++;
            continue;
        }

        if (usuario.auth_uid) {
            console.log(`${correo}: ya está vinculado.`);
            omitidos++;
            continue;
        }

        // 3. Crear cuenta en Supabase Auth
        const { data, error: errorAuth } =
            await supabaseAdmin.auth.admin.createUser({
                email: correo,
                password: usuario.password,
                email_confirm: true,
                user_metadata: {
                    nombre: usuario.nombre,
                    tipo: usuario.tipo,
                    usuario_id: usuario.id
                }
            });

        if (errorAuth) {
            console.error(
                `Error creando ${correo}:`,
                errorAuth.message
            );
            omitidos++;
            continue;
        }

        // 4. Vincular Auth con la tabla usuarios
        const { error: errorActualizar } = await supabaseAdmin
            .from("usuarios")
            .update({ auth_uid: data.user.id })
            .eq("id", usuario.id);

        if (errorActualizar) {
            console.error(
                `Cuenta creada, pero no vinculada: ${correo}`,
                errorActualizar.message
            );
            omitidos++;
            continue;
        }

        console.log(`Migrado correctamente: ${correo}`);
        migrados++;
    }

    console.log("--------------------------------");
    console.log("MIGRACIÓN FINALIZADA");
    console.log("Usuarios migrados:", migrados);
    console.log("Usuarios omitidos:", omitidos);
}

migrarUsuarios();
