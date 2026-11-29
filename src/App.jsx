import { gql } from '@apollo/client';
import { useQuery } from '@apollo/client/react';

export const NOMBRE = gql`
  query Nombre {
    nombre
  }
`;

export default function App() {
  const { loading, error, data } = useQuery(NOMBRE);

  if (loading) return <p>Cargando...</p>;
  if (error) return <p>Error: {error.message}</p>;

  return <p>{data.nombre}</p>;
}
