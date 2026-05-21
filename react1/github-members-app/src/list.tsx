import React from "react";
import { Link , useSearchParams } from "react-router-dom"; // LINK navega entre paginas sin recargar la pagina, <a> pero para react y GENERATEPATH crea URLs seguras
import { Button, TextField, Container, Typography, Table, TableBody, TableCell, TableHead, TableRow, Avatar } from "@mui/material";


interface MemberEntity {
  id: number;
  login: string;
  avatar_url: string;
}

export const ListPage: React.FC = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const [members, setMembers] = React.useState<MemberEntity[]>([]); // array de miembros que se va actualizando, se inicializa como array vacio hay que indicarle que es MemberEntity
  const [inputValue, setInputValue] = React.useState(searchParams.get("org") ?? "lemoncode"); //intenta leer org en la URL y si no hay usa por defecto lemncode
  const [organization, setOrganization] = React.useState(searchParams.get("org") ?? "lemoncode"); 
  const [page, setPage] = React.useState(1); // guarda numero de pag actual y empieza en 1, setPage para cambiuar paginas
  const [hasMore, setHasMore] = React.useState(true);
 

  React.useEffect(() => {
    fetch(`https://api.github.com/orgs/${organization}/members?per_page=10&page=${page}`) //hace la llamada a la API,  ${organization} metemos variables dentro del string, añadimos paginacio e indicamos miembros por pagina y pagina actual
      .then((response) => response.json()) // llegan los datos y se convierten a JSON
      .then((json) => {
        setMembers(json); //los guardamos en nuestro array de members
        setHasMore(json.length === 10);
       });
  }, [organization, page ]); // se ejecuta cada vez que cambie el valor de orrganización

  const handleSearch = () => { // el boton coge el valor de inputValue y lo mete en organization
    if (inputValue.trim() === "") return;
    setPage(1);
    setOrganization(inputValue);
    setSearchParams({ org: inputValue });
  }; 

  const handlePrevPage = () => {
  setPage(page - 1);
  };

  const handleNextPage = () => {
  setPage(page + 1);
  };

  return (
        <Container>
            <Typography variant="h4" sx={{ my: 2 }}>
                Miembros de la organización
            </Typography>
            <TextField
                label="Organización"
                value={inputValue}
                onChange={(e) => setInputValue(e.target.value)}
                onFocus={() => setInputValue("")}
                size="small"
            />
            <Button variant="contained" onClick={handleSearch} sx={{ ml: 1 }}>
                Buscar
            </Button>
            <Table>
                <TableHead>
                    <TableRow>
                        <TableCell>Avatar</TableCell>
                        <TableCell>Id</TableCell>
                        <TableCell>Nombre</TableCell>
                    </TableRow>
                </TableHead>
                <TableBody>
                    {members.map((member) => (
                    <TableRow key={member.id}>
                        <TableCell>
                            <Avatar src={member.avatar_url} />
                        </TableCell>
                        <TableCell>{member.id}</TableCell>
                        <TableCell>
                            <Link to={`/detail/${member.login}?org=${organization}`}>
                                {member.login}
                            </Link>
                        </TableCell>
                    </TableRow>
                    ))}
                </TableBody>
            </Table>
           <Button disabled={page === 1} onClick={handlePrevPage} sx={{ my: 2, mr: 1 }}>
                 Anterior
            </Button>
            <Button disabled={!hasMore} onClick={handleNextPage} sx={{ my: 2 }}>
                Siguiente
            </Button>
        </Container>
    );
};