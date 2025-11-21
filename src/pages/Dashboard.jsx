import { Grid } from "@mui/material";
import { products } from "../products";
import ProductCard from "../components/ProductCard";

export default function Dashboard() {
  return (
    <Grid
      container
      spacing={3}
      sx={{
        mt: 1,
        mb: 4,
      }}
    >
      {products.map((p) => (
        <Grid
          item
          key={p.id}
          xs={12}
          sm={6}
          md={4}
          lg={3}
        >
          <ProductCard product={p} />
        </Grid>
      ))}
    </Grid>
  );
}
