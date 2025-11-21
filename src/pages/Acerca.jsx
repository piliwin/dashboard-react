import { Typography, Box } from "@mui/material";

export default function Acerca() {
  return (
    <Box sx={{ mt: 3 }}>
      <Typography variant="h4" gutterBottom sx={{ mb: 3 }}>
        Acerca de
      </Typography>

      <Typography variant="h5" gutterBottom sx={{ mb: 2 }}>
        Proyecto Final - Curso de React.js
      </Typography>

      <Typography variant="body1" sx={{ mb: 3, lineHeight: 1.8 }}>
        Este proyecto fue desarrollado como parte del curso de React.js de FrontEnd Academia 4.0.
        Integra conceptos fundamentales como componentes, hooks, React Router, Redux Toolkit y
        Material UI.
      </Typography>

      <Typography variant="h5" gutterBottom sx={{ mb: 2 }}>
        Mi experiencia con el curso
      </Typography>

      <Typography variant="body1" sx={{ mb: 3, lineHeight: 1.8 }}>
        El curso de FrontEnd Academia 4.0 fue una experiencia muy completa. Aprendí desde los
        fundamentos de React hasta conceptos avanzados como el manejo de estado global con Redux.
        Los proyectos prácticos fueron clave para consolidar el conocimiento.
      </Typography>

      <Typography variant="h6" sx={{ mt: 4 }}>
        Desarrollado por: Angelica Salas
      </Typography>
      <Typography variant="body2">
        Cel: 3013901175 | Email: angelicama.salas@gmail.com | Año: 2025
      </Typography>
    </Box>
  );
}
