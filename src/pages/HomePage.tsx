import { Paper, Typography } from "@mui/material";

export default function HomePage() {
  return (
    <Paper sx={{ p: 3, borderRadius: 3 }}>
      <Typography variant="h4" fontWeight={900} gutterBottom>
        Bienvenido A los personajes de los Simpsons
      </Typography>

      <Typography color="text.secondary">
        Listado dinámico usando API pública + CDN estable.
      </Typography>

      <Typography sx={{ mt: 2 }}>
        Usa el menú superior (oscuro) para navegar entre páginas ("Examen final de programación").
      </Typography>
    </Paper>

  );
  
}