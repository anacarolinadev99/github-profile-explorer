import React, { useState } from 'react';

function BarraBusca({ handleClick, isloading }) {
    const [usuario, setUsuario] = useState('');
    return (
        <div className="container-busca">
            <input
                type="text"
                placeholder="Username"
                name="barra-pesquisa"
                onChange={(e) => {
                    const value = e.target.value;
                    setUsuario(value);
                }}
            />
            <button onClick={() => handleClick(usuario)} disabled={isloading}>
                Buscar
            </button>
        </div>
    );
}

export default BarraBusca;
