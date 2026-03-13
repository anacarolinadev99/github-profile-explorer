import React, { useEffect, useState } from 'react';
import BarraBusca from './components/BarraBusca';
import CardPerfil from './components/CardPerfil';
import ListaRepos from './components/ListaRepos';
import { buscarUsuario } from './services/githubService';
import useHistorico from './hooks/useHistorico';

function App() {
    const [usuarioJson, setUsuarioJson] = useState('');
    const [usuarioRepos, setUsuarioRepos] = useState('');
    const [isLoadingUsuario, setIsLoadingUsuario] = useState(false);
    const [isLoadingRepo, setIsLoadingRepo] = useState(false);
    const [errorMessage, setErrorMessage] = useState('');
    const { historico, atualizarHistorico } = useHistorico();

    const handleBuscar = async (usuarioParaPesquisar) => {
        if (!usuarioParaPesquisar.trim()) {
            return;
        }
        setUsuarioJson('');
        setUsuarioRepos('');
        setErrorMessage('');
        setIsLoadingUsuario(true);
        setIsLoadingRepo(true);

        try {
            const { usuarioDataJson, reposDataJson } =
                await buscarUsuario(usuarioParaPesquisar);
            setUsuarioJson(usuarioDataJson);
            setUsuarioRepos(reposDataJson);
            atualizarHistorico(usuarioParaPesquisar);
            setErrorMessage('');
        } catch (erro) {
            setUsuarioJson('');
            setUsuarioRepos('');
            setIsLoadingRepo(false);
            setIsLoadingUsuario(false);
            setErrorMessage(erro.message);
        }
    };

    useEffect(() => {
        setIsLoadingUsuario(false);
    }, [usuarioJson]);

    useEffect(() => {
        setIsLoadingRepo(false);
    }, [usuarioRepos]);

    return (
        <>
            <h1>Explorador de perfil Github</h1>

            <BarraBusca
                handleClick={handleBuscar}
                isloading={isLoadingUsuario && isLoadingRepo}
            />

            {errorMessage && <p className="mensagem-erro">{errorMessage}</p>}

            {historico.length > 0 && (
                <div className="container-historico">
                    <p>Recentes</p>
                    <div className="container-historico-botoes">
                        {historico.map((usuarioHistorico) => (
                            <button
                                key={usuarioHistorico}
                                onClick={() => {
                                    handleBuscar(usuarioHistorico);
                                }}
                            >
                                {usuarioHistorico}
                            </button>
                        ))}
                    </div>
                </div>
            )}

            {!isLoadingUsuario && !isLoadingRepo && !usuarioJson && (
                <p className="mensagem-inicio">
                    Procure um usuário do GitHub para começar
                </p>
            )}

            {isLoadingUsuario && <p className="mensagem-load">Carregando...</p>}

            {usuarioJson && <CardPerfil usuarioJson={usuarioJson} />}

            {isLoadingRepo && (
                <p className="mensagem-load">Carregando repositórios...</p>
            )}

            {usuarioRepos && <ListaRepos listaRepos={usuarioRepos} />}
        </>
    );
}

export default App;
