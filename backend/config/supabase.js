
const { createClient } = require("@supabase/supabase-js");

// Datos de conexión
const supabaseUrl = process.env.SUPABASE_URL;
const supabaseKey = process.env.SUPABASE_KEY;
const supabaseSecretKey = process.env.SUPABASE_SECRET_KEY;

// Cliente público: operaciones sujetas a RLS
const supabase = createClient(supabaseUrl, supabaseKey);

// Cliente administrativo: uso exclusivo del backend
const supabaseAdmin = createClient(supabaseUrl, supabaseSecretKey, {
    auth: {
        autoRefreshToken: false,
        persistSession: false
    }
});

module.exports = supabase;
module.exports.supabaseAdmin = supabaseAdmin;
