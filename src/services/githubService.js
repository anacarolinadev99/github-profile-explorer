export async function buscarUsuario(usuario) {
    const usuarioDataRequisicao = await fetch(
        `https://api.github.com/users/${usuario}`,
    );

    if (!usuarioDataRequisicao.ok) {
        if (usuarioDataRequisicao.status === 404) {
            throw new Error('Usuário não encontrado');
        }
        throw new Error('Erro ao buscar usuário');
    }

    const usuarioJson = await usuarioDataRequisicao.json();

    const reposDataRequisicao = await fetch(
        `https://api.github.com/users/${usuario}/repos?per_page=100`,
    );

    const reposJson = await reposDataRequisicao.json();
    return { usuarioDataJson: usuarioJson, reposDataJson: reposJson };
}
