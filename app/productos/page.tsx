import { Suspense } from "react";
import ProductosClient from "./ProductosClient";

export default function Page() {
  return (
    <Suspense fallback={<div>Cargando...</div>}>
      <ProductosClient />
    </Suspense>
  );
}