import { AppBar, Toolbar, Typography, IconButton } from "@mui/material";
import { Brightness4, Brightness7 } from "@mui/icons-material";
import { Link } from "react-router-dom";

export default function Header({ toggleTheme, mode }) {
  return (
    <AppBar position="static">
      <Toolbar sx={{ gap: 3 }}>
        <Typography variant="h6" sx={{ flexGrow: 1 }}>
          Mini Dashboard
        </Typography>

        <Link to="/">Inicio</Link>
        <Link to="/favoritos">Favoritos</Link>
        <Link to="/acerca">Acerca</Link>
        <Link to="/contacto">Contacto</Link>

        <IconButton color="inherit" onClick={toggleTheme}>
          {mode === "light" ? <Brightness4 /> : <Brightness7 />}
        </IconButton>
      </Toolbar>
    </AppBar>
  );
}
