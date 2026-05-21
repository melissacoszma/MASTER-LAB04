import React from "react";
import { Link } from "react-router-dom";
import { Container, Typography, Table, TableBody, TableCell, TableHead, TableRow, Avatar, TextField } from "@mui/material";
import { useDebounce } from "./use-debounce";

interface CharacterEntity {
  id: number;
  name: string;
  status: string;
  species: string;
  image: string;
}

export const RickAndMortyPage: React.FC = () => {
  const [characters, setCharacters] = React.useState<CharacterEntity[]>([]);
  const [search, setSearch] = React.useState("");
  const debouncedSearch = useDebounce(search, 500);

  React.useEffect(() => {
    fetch(`https://rickandmortyapi.com/api/character?name=${debouncedSearch}`)
      .then((response) => response.json())
      .then((json) => setCharacters(json.results ?? [])); // ojo json.results no json directamente > setMembers(json) porque la API devolvía directamente un array pero aquí la API devuelve un objeto
  }, [debouncedSearch]);

  return (
    <Container>
      <Typography variant="h4" sx={{ my: 2 }}>
        Personajes de Rick y Morty
      </Typography>
      <TextField
        label="Buscar personaje"
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        size="small"
        sx={{ mb: 2 }}
       />
      <Table>
        <TableHead>
          <TableRow>
            <TableCell>Imagen</TableCell>
            <TableCell>Nombre</TableCell>
            <TableCell>Estado</TableCell>
            <TableCell>Especie</TableCell>
          </TableRow>
        </TableHead>
        <TableBody>
          {characters.map((character) => (
            <TableRow key={character.id}>
              <TableCell>
                <Avatar src={character.image} />
              </TableCell>
              <TableCell>
                <Link to={`/rick-and-morty/${character.id}`}>
                    {character.name}
                </Link>
              </TableCell>
              <TableCell>{character.status}</TableCell>
              <TableCell>{character.species}</TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </Container>
  );
};