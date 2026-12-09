export const CHAVE_FAVORITOS = 'bonjour-paris-favoritos-v1';
export function lerFavoritos(){try{const dados=JSON.parse(localStorage.getItem(CHAVE_FAVORITOS) || '[]');return Array.isArray(dados)?dados:[]}catch{return []}}
export function salvarFavoritos(lista){try{localStorage.setItem(CHAVE_FAVORITOS,JSON.stringify(lista))}catch(err){console.warn('Não foi possível armazenar favoritos',err)}}
export function alternarFavorito(id){const atuais=lerFavoritos();const novos=atuais.includes(id)?atuais.filter(x=>x!==id):[...atuais,id];salvarFavoritos(novos);return novos}
export async function carregarAtracoes(){const resposta=await fetch('data/atracoes.json');if(!resposta.ok)throw new Error(`Falha no carregamento: ${resposta.status}`);const dados=await resposta.json();if(!Array.isArray(dados))throw new Error('Formato dos dados inválido');return dados}
export function iniciarComum(){const menu=document.querySelector('#menu-principal');const botao=document.querySelector('#botao-menu');botao?.addEventListener('click',()=>{const aberto=menu.classList.toggle('aberto');botao.setAttribute('aria-expanded',String(aberto));botao.setAttribute('aria-label',aberto?'Fechar menu':'Abrir menu')});const ano=document.querySelector('#ano-atual');if(ano)ano.textContent=new Date().getFullYear();}
export function criarCartao(local, onFavorito, onDetalhes){const artigo=document.createElement('article');artigo.className='cartao';const favorito=lerFavoritos().includes(local.id);artigo.innerHTML=`<img src="${local.imagem}" alt="${local.descricaoImagem || local.nome}" width="480" height="300" loading="lazy" decoding="async"><div class="cartao-corpo"><span class="categoria">${local.categoria}</span><h3>${local.nome}</h3><p class="detalhes-curtos"><strong>Região:</strong> ${local.bairro} · <strong>Duração:</strong> ${local.duracao}</p><p class="detalhes-curtos"><strong>Acesso:</strong> ${local.acesso}</p><p>${local.descricao}</p><div class="acoes-cartao"><button type="button" class="detalhe">Saiba mais</button><button type="button" class="favorito" aria-pressed="${favorito}">${favorito?'♥ Salvo':'♡ Favoritar'}</button></div></div>`;artigo.querySelector('.detalhe').addEventListener('click',()=>onDetalhes(local));artigo.querySelector('.favorito').addEventListener('click',()=>{const lista=alternarFavorito(local.id);const atual=lista.includes(local.id);const botao=artigo.querySelector('.favorito');botao.setAttribute('aria-pressed',String(atual));botao.textContent=atual?'♥ Salvo':'♡ Favoritar';onFavorito?.(lista)});return artigo}
export function iniciarModal() {
    const modal = document.querySelector('#modal-atracao');
    if (!modal) return () => {};

    modal.querySelector('[data-fechar]')?.addEventListener('click', () => modal.close());
    modal.addEventListener('click', event => {
        if (event.target !== modal) return;
        const limites = modal.getBoundingClientRect();
        const fora = event.clientX < limites.left || event.clientX > limites.right
            || event.clientY < limites.top || event.clientY > limites.bottom;
        if (fora) modal.close();
    });

    return local => {
        modal.querySelector('#modal-titulo').textContent = local.nome;
        modal.querySelector('#modal-descricao').textContent = local.descricao;
        modal.querySelector('#modal-dica').textContent = local.dica;
        modal.querySelector('#modal-regiao').textContent = local.bairro;
        modal.querySelector('#modal-acesso').textContent = local.acesso;
        modal.showModal();
    };
}
