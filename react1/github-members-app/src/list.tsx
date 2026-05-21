import React from "react";
import { Link , useSearchParams } from "react-router-dom"; // LINK navega entre paginas sin recargar la pagina, <a> pero para react y GENERATEPATH crea URLs seguras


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
 

  React.useEffect(() => {
    fetch(`https://api.github.com/orgs/${organization}/members`) //hace la llamada a la API,  ${organization} metemos variables dentro del string
      .then((response) => response.json()) // llegan los datos y se convierten a JSON
      .then((json) => setMembers(json));  //los guardamos en nuestro array de miembros
  }, [organization]); // se ejecuta cada vez que cambie el valor de orrganización

  const handleSearch = () => { // el boton coge el valor de inputValue y lo mete en organization
    setOrganization(inputValue);
    setSearchParams({ org: inputValue });
  }; 

  return (
    <>
      <h2>Miembros de la organización</h2>
      <input
        value={inputValue} //actualiza inputValue mientras el usuario escribe
        onChange={(e) => setInputValue(e.target.value)} //cada vez que el usuario escribe algo actualiza el valor actual del input
        onFocus={() => setInputValue("")} // borra el atributo por defecto al clickar para no tener que hacerlo nosotros
      />
      <button onClick={handleSearch}>Buscar</button> 
      <div className="list-user-list-container">
        <span className="list-header">Avatar</span>
        <span className="list-header">Id</span>
        <span className="list-header">Nombre</span>
        {members.map((member) => ( //  recorre el array para pintar avatar id y nombre
          <React.Fragment key={member.id}>
            <img src={member.avatar_url} />
            <span>{member.id}</span>
            <Link to={`/detail/${member.login}?org=${organization}`}>
                {member.login}
            </Link>
          </React.Fragment> // contenedor para el grid
        ))}
      </div>
    </>
  );
};