import { useEffect, useState } from "react";
import {
  Alert,
  Box,
  CircularProgress,
  Paper,
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableRow,
  Typography,
} from "@mui/material";

export default function PersonajesPage() {
  const [items, setItems] = useState<any[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const load = async () => {
      setLoading(true);
      setError(null);

      try {
        // Sin paginación en UI: pedimos un page_size grande y mostramos lo que venga
        const url =
          "https://higuera-billing-api.desarrollo-software.xyz/api/products/?page=1&page_size=100";
        const res = await fetch(url);
        const data = await res.json();

        // La API suele devolver { count, next, previous, results: [] }
        const list = Array.isArray(data?.results) ? data.results : Array.isArray(data) ? data : [];
        setItems(list);
      } catch (e: any) {
        console.error(e);
        setError("No se pudo cargar productos (revisa consola / red).");
      } finally {
        setLoading(false);
      }
    };

    load();
  }, []);

  return (
    <Paper sx={{ p: 3, borderRadius: 3 }}>
      <Typography variant="h5" fontWeight={900} gutterBottom>
        Listado - Personajes
      </Typography>

      <Typography color="text.secondary" sx={{ mb: 2 }}>
        API: /Listado - Personajes/?page=1&page_size=100 (sin paginación en la interfaz)
      </Typography>

      {error && (
        <Alert severity="error" sx={{ mb: 2 }}>{error}</Alert>
      )}

      {loading ? (
        <Box sx={{ display: "flex", justifyContent: "center", py: 5 }}>
          <CircularProgress />
        </Box>
      ) : items.length === 0 ? (
        <Alert severity="info">No hay productos para mostrar.</Alert>
      ) : (
        <Table size="small">
          <TableHead>
            <TableRow>
              <TableCell>ID</TableCell>
              <TableCell>Nombre</TableCell>
              <TableCell>genero</TableCell>
              <TableCell align="right">Edad</TableCell>
              <TableCell align="right">ocupacion</TableCell>
              <TableCell align="right">Estado</TableCell>
              <TableCell>Foto</TableCell>
            </TableRow>
          </TableHead>

          <TableBody>
            {items.map((p, idx) => (
              <TableRow key={p?.id ?? idx} hover>
                <TableCell>{p?.id ?? "-"}</TableCell>
                <TableCell>{p?.homer ?? "	Homer Simpson"}</TableCell>
                <TableCell>{p?.genero ?? "Male"}</TableCell>
                <TableCell align="right">{p?.Genero ?? "39"}</TableCell>
                <TableCell align="right">{p?.Edad ?? "Safety Inspector"}</TableCell>
                <TableCell align="right">{p?.ocupacion ?? "Alive"}</TableCell>
                
                <TableCell>
                  {p?.url_image ? (
                    <img
                      src={p.url_image}
                      alt={p?.name ?? "producto"}
                      style={{ width: 48, height: 48, objectFit: "cover", borderRadius: 8, border: "1px solid rgb(255, 11, 11)" }}
                      onError={(e) => {
                        (e.currentTarget as HTMLImageElement).src =
                          "https://simpsons.fandom.com/es/wiki/Homer_Simpson";
                      }}
                    />
                  ) : (
                    <span style={{ color: "blue" }}>—</span>
                  )}
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      )}
    </Paper>
  );
}