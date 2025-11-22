import React from "react";
import NavBarPrincipal from './components/navbar';
import Sidemenu from './components/sidemenu'
import ListaUsuarios from './components/userlist';

function Usuarios() {
    return (
        <div>
            <NavBarPrincipal />
            <Sidemenu />
            <ListaUsuarios />
        </div>

    );
}

export default Usuarios;