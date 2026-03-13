import React, { useEffect, useState } from 'react';
import RepoCard from './RepoCard';
import { organizarPorPaginas } from '../utils/githubFerramentas';

function ListaRepos({ listaRepos }) {
    const listaRepoOrganizada = [...listaRepos].sort(
        (a, b) => b.stargazers_count - a.stargazers_count,
    );

    const [paginaAtual, setPaginaAtual] = useState(1);
    const [conteudoPagina, setConteudoPagina] = useState([]);

    const listaPaginada = organizarPorPaginas(listaRepoOrganizada);

    useEffect(() => {
        setConteudoPagina(
            listaPaginada.find((pagina) => pagina.pagina === paginaAtual)
                ?.repos || [],
        );
    }, [paginaAtual, listaRepos]);

    return (
        <section className="repos-container">
            {listaRepoOrganizada && listaRepoOrganizada?.length > 0 && (
                <>
                    <h3>Repositórios</h3>
                    <div className="repos-container-card">
                        {conteudoPagina.map((repo) => (
                            <RepoCard key={repo.id} repo={repo} />
                        ))}
                    </div>
                    {listaPaginada.length > 1 && (
                        <ul className="lista-paginacao">
                            {listaPaginada.map((pagina) => (
                                <li key={pagina.pagina}>
                                    <button
                                        className="pagina-numero-botao"
                                        onClick={() =>
                                            setPaginaAtual(pagina.pagina)
                                        }
                                        disabled={
                                            pagina.pagina === paginaAtual
                                                ? true
                                                : false
                                        }
                                    >
                                        {pagina.pagina}
                                    </button>
                                </li>
                            ))}
                        </ul>
                    )}
                </>
            )}
        </section>
    );
}

export default ListaRepos;
