export function organizarPorPaginas(listaRepos) {
    const listaPaginada = listaRepos.reduce((listaRepo, repoAtual, index) => {
        const pagina = Math.floor(index / 10) + 1;
        const paginaExistente = listaRepo.find(
            (repo) => repo.pagina === pagina,
        );

        if (!paginaExistente) {
            listaRepo.push({
                pagina,
                repos: [repoAtual],
            });
        } else {
            paginaExistente.repos.push(repoAtual);
        }

        return listaRepo;
    }, []);

    return listaPaginada;
}
