import { Container } from "@mui/material";
import Header from "../components/Header";

export default function DashboardLayout({ children, toggleTheme, mode }) {
  return (
    <>
      <Header toggleTheme={toggleTheme} mode={mode} />
      <Container sx={{ mt: 4 }}>{children}</Container>
    </>
  );
}
