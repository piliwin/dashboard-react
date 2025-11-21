import { useSelector } from "react-redux";
import ProductCard from "../components/ProductCard";

export default function Favoritos() {
  const favorites = useSelector((state) => state.favorites);

  return (
    <>
      <h2>Favoritos</h2>
      {favorites.length === 0 && <p>No hay favoritos.</p>}

      {favorites.map((p) => (
        <ProductCard key={p.id} product={p} />
      ))}
    </>
  );
}
