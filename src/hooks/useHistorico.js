import React, { useEffect, useState } from 'react';

function useHistorico() {
    const [historico, setHistorico] = useState(
        JSON.parse(localStorage.getItem('historicoGitHubExplorer')) || [],
    );

    const atualizarHistorico = (usuarioPesquisado) => {
        setHistorico((prev) => {
            const historicoFiltrado = prev.filter(
                (usuario) => usuario !== usuarioPesquisado,
            );
            return [usuarioPesquisado, ...historicoFiltrado].slice(0, 5);
        });
    };

    useEffect(() => {
        localStorage.setItem(
            'historicoGitHubExplorer',
            JSON.stringify(historico),
        );
    }, [historico]);

    return { historico, atualizarHistorico };
}

export default useHistorico;
