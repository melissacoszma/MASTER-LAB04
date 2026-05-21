import React from "react";
import { Link, useParams, useSearchParams } from "react-router-dom";
import { Container, Typography, Avatar, Button } from "@mui/material";

interface GithubUser {
  login: string;
  name: string;
  avatar_url: string;
  company: string;
  location: string;
  bio: string;
  public_repos: number;
  followers: number;
  following: number;
}

export const DetailPage: React.FC = () => {
  const { id } = useParams();
  const [searchParams] = useSearchParams();
  const org = searchParams.get("org") ?? "lemoncode";
  const [user, setUser] = React.useState<GithubUser | null>(null);

  React.useEffect(() => {
    fetch(`https://api.github.com/users/${id}`)
      .then((response) => response.json())
      .then((json) => setUser(json));
  }, [id]);

  if (!user) return <p>Cargando...</p>;

  return (
    <Container sx={{ mt: 4 }}>
      <Avatar src={user.avatar_url} sx={{ width: 150, height: 150, mb: 2 }} />
      <Typography variant="h4">{user.name}</Typography>
      <Typography>Usuario: {user.login}</Typography>
      <Typography>Empresa: {user.company}</Typography>
      <Typography>Ubicación: {user.location}</Typography>
      <Typography>Repositorios públicos: {user.public_repos}</Typography>
      <Typography>Seguidores: {user.followers}</Typography>
      <Typography>Siguiendo: {user.following}</Typography>
      <Button component={Link} to={`/list?org=${org}`} sx={{ mt: 2 }} variant="contained">
        Volver
      </Button>
    </Container>
  );
};