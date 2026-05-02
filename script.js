// Passo 1: encontra no HTML o elemento <span> que tem id="ano".
// Passo 2: substitui o conteudo desse elemento pelo ano atual.
// new Date() cria a data/hora atual, e getFullYear() retorna apenas o ano (ex.: 2026).
// Isso evita atualizar manualmente o rodape todo ano.
document.getElementById('ano').textContent = new Date().getFullYear();