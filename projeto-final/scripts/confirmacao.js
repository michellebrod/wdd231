import { iniciarComum } from './comum.js';

iniciarComum();

const destino = document.querySelector('#respostas');
const params = new URLSearchParams(window.location.search);
const campos = [
    ['nome', 'Nome'],
    ['email', 'E-mail'],
    ['data', 'Data pretendida'],
    ['pessoas', 'Quantidade de pessoas'],
    ['estilo', 'Tipo de passeio'],
    ['atracoes', 'Atrações favoritas'],
    ['observacoes', 'Observações']
];

if (!params.get('nome')?.trim() || !params.get('email')?.trim()) {
    const aviso = document.createElement('p');
    aviso.id = destino.id;
    aviso.className = 'status';
    aviso.textContent = 'Nenhuma solicitação foi enviada. Preencha o formulário em Minha Viagem.';
    destino.replaceWith(aviso);
} else {
    campos.forEach(([chave, rotulo]) => {
        const item = document.createElement('div');
        const termo = document.createElement('dt');
        const valor = document.createElement('dd');
        termo.textContent = rotulo;
        valor.textContent = params.get(chave) || 'Não informado';
        item.append(termo, valor);
        destino.append(item);
    });
}
