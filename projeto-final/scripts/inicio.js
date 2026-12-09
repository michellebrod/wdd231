import{iniciarComum,carregarAtracoes,criarCartao,iniciarModal}from './comum.js';
iniciarComum();const grade=document.querySelector('#destaques');const status=document.querySelector('#status-destaques');const detalhes=iniciarModal();
async function iniciar(){try{const locais=await carregarAtracoes();const escolhidos=locais.filter(x=>['torre-eiffel','museu-louvre','jardim-luxemburgo'].includes(x.id));grade.replaceChildren(...escolhidos.map(x=>criarCartao(x,null,detalhes)));status.textContent='Explore nossos lugares favoritos.'}catch(erro){status.textContent='Não foi possível carregar os destaques. Atualize a página.';console.error(erro)}}
iniciar();
