import { Card, CardContent, Typography, Button, Box } from "@mui/material";
import { useDispatch, useSelector } from "react-redux";
import { toggleFavorite } from "../redux/favoritesSlice";

export default function ProductCard({ product }) {
  const dispatch = useDispatch();
  const favorites = useSelector((state) => state.favorites);
  const isFav = favorites.some((p) => p.id === product.id);

  return (
    <Card
      sx={{
        mb: 2,
        p: 1,
        boxShadow: 3,
        borderRadius: 2,
        transition: "0.2s",
        "&:hover": { boxShadow: 6 },
      }}
    >
      <CardContent>
        <Typography variant="h6" sx={{ mb: 1 }}>
          {product.name}
        </Typography>

        <Typography variant="body2" sx={{ mb: 2 }}>
          {product.description}
        </Typography>

        {/* Precio */}
        <Box sx={{ mb: 2 }}>
          <Typography
            variant="h6"
            sx={{
              color: "primary.main",
              fontWeight: "bold",
            }}
          >
            {product.price}
          </Typography>
        </Box>

        <Button
          variant={isFav ? "contained" : "outlined"}
          color="primary"
          onClick={() => dispatch(toggleFavorite(product))}
        >
          {isFav ? "Quitar Favorito" : "Agregar Favorito"}
        </Button>
      </CardContent>
    </Card>
  );
}
