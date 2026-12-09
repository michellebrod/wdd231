import { iniciarComum } from './comum.js';

iniciarComum();

const lista = document.querySelector('#creditos-fotografias');
const status = document.querySelector('#status-creditos');

async function carregarCreditos() {
    try {
        const resposta = await fetch('data/fotografias.json');
        if (!resposta.ok) throw new Error(`Falha ao carregar créditos: ${resposta.status}`);
        const fotografias = await resposta.json();

        fotografias.forEach(foto => {
            const item = document.createElement('li');
            const titulo = document.createElement('h3');
            titulo.textContent = foto.nome;
            const autor = document.createElement('p');
            autor.textContent = `Fotografia: ${foto.autor}.`;
            const referencias = document.createElement('p');
            const fonte = document.createElement('a');
            fonte.href = foto.fonte;
            fonte.textContent = 'Fotografia original';
            const licenca = document.createElement('a');
            licenca.href = foto.urlLicenca;
            licenca.textContent = foto.licenca;
            referencias.append(fonte, ' · ', licenca);
            item.append(titulo, autor, referencias);
            lista.append(item);
        });

        status.textContent = `${fotografias.length} fotografias com autoria e licença identificadas.`;
    } catch (erro) {
        status.textContent = 'Não foi possível carregar os créditos. Atualize a página para tentar novamente.';
        console.error(erro);
    }
}

carregarCreditos();
