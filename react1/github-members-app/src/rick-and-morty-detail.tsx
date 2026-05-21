import React from "react";
import { Link, useParams } from "react-router-dom";
import { Container, Typography, Avatar, Button } from "@mui/material";

interface CharacterDetail {
  id: number;
  name: string;
  status: string;
  species: string;
  gender: string;
  origin: { name: string };
  location: { name: string };
  image: string;
}

export const RickAndMortyDetailPage: React.FC = () => {
  const { id } = useParams();
  const [character, setCharacter] = React.useState<CharacterDetail | null>(null);

  React.useEffect(() => {
    fetch(`https://rickandmortyapi.com/api/character/${id}`)
      .then((response) => response.json())
      .then((json) => setCharacter(json));
  }, [id]);

  if (!character) return <p>Cargando...</p>;

  return (
    <Container sx={{ mt: 4 }}>
      <Avatar src={character.image} sx={{ width: 150, height: 150, mb: 2 }} />
      <Typography variant="h4">{character.name}</Typography>
      <Typography>Estado: {character.status}</Typography>
      <Typography>Especie: {character.species}</Typography>
      <Typography>Género: {character.gender}</Typography>
      <Typography>Origen: {character.origin.name}</Typography>
      <Typography>Ubicación: {character.location.name}</Typography>
      <Button component={Link} to="/rick-and-morty" sx={{ mt: 2 }} variant="contained">
        Volver
      </Button>
    </Container>
  );
};