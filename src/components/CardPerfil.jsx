import React from 'react';

function CardPerfil({ usuarioJson }) {
    return (
        <section className="perfil-container">
            {usuarioJson.avatar_url && (
                <img
                    src={usuarioJson.avatar_url}
                    alt={`Avatar de ${usuarioJson.login}`}
                />
            )}
            <div className="info-perfil">
                <h3 className="nome">{usuarioJson?.name}</h3>
                <p>@{usuarioJson?.login}</p>
                {usuarioJson?.bio && <p>{usuarioJson?.bio}</p>}
                <div className="info-perfil-numeros">
                    <div>
                        <p>Repositórios</p>
                        <p>{usuarioJson?.public_repos}</p>
                    </div>
                    <div>
                        <p>Seguidores</p>
                        <p>{usuarioJson?.followers}</p>
                    </div>
                    <div>
                        <p>Seguindo</p>
                        <p>{usuarioJson?.following}</p>
                    </div>
                </div>
            </div>
        </section>
    );
}

export default CardPerfil;
