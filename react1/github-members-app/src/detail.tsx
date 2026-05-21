import React from "react";
import { Link, useParams, useSearchParams } from "react-router-dom"; // nos permite leer parametros de la URL

export const DetailPage: React.FC = () => {
  const { id } = useParams();
  const [searchParams] = useSearchParams();
  const org = searchParams.get("org") ?? "lemoncode";

  return (
    <>
      <h2>Detalle del miembro</h2>
      <h3>Usuario: {id}</h3>
       <Link to={`/list?org=${org}`}>Volver a la lista</Link>
    </>
  );
};