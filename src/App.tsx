import { AppBar, Box, Button, Container, Toolbar, Typography } from "@mui/material";
import { NavLink, Route, Routes } from "react-router-dom";

import HomePage from "./pages/HomePage";
import ProductsPage from "./pages/ProductsPage";
import SumPage from "./pages/SumPage";
import AboutPage from "./pages/AboutPage";
import NotFoundPage from "./pages/NotFoundPage";

const linkBtnSx = {
  color: "white",
  textTransform: "Simpsons - Characters",
  borderRadius: 2,
  px: 2,
  "&.active": { bgcolor: "rgba(233, 2, 33, 0.94)" },
};

export default function App() {
  return (
    <>
      <AppBar position="static" sx={{ bgcolor: "black" }}>
        <Toolbar sx={{ gap: 1 }}>
          <Typography variant="h6" sx={{ fontWeight: 800, mr: 2 }}>
            Simpsons - Characters
          </Typography>

          <Button component={NavLink} to="/" end sx={linkBtnSx}>
            Home
          </Button>
          <Button component={NavLink} to="/Listado" sx={linkBtnSx}>
            Listado
          </Button>
          <Button component={NavLink} to="/Estadistica" sx={linkBtnSx}>
            Estadistica
          </Button>
          <Button component={NavLink} to="/Info" sx={linkBtnSx}>
            Info 
          </Button>

          <Box sx={{ flex: 1 }} />
        </Toolbar>
      </AppBar>

      <Container sx={{ py: 3 }}>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/Listado" element={<ProductsPage />} />
          <Route path="/Estadistica" element={<SumPage />} />
          <Route path="/Info" element={<AboutPage />} />
          <Route path="*" element={<NotFoundPage />} />
        </Routes>
      </Container>
    </>
  );
}