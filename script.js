let produtos=JSON.parse(localStorage.getItem('produtos'))||[];
let vendas=JSON.parse(localStorage.getItem('vendas'))||[];
let vendaAtual=[],total=0;

function abrirTela(id){
document.querySelectorAll('.tela').forEach(t=>t.classList.add('hidden'));
document.getElementById(id).classList.remove('hidden');
}

function salvar(){
localStorage.setItem('produtos',JSON.stringify(produtos));
localStorage.setItem('vendas',JSON.stringify(vendas));
}

function addProduto(){
if(!pNome.value||!pPreco.value)return;
produtos.push({id:Date.now(),nome:pNome.value,preco:Number(pPreco.value)});
salvar();listarProdutos();carregarProdutos();
pNome.value=pPreco.value=pCategoria.value='';
}

function listarProdutos(){
listaProdutos.innerHTML='';
produtos.forEach(p=>{
listaProdutos.innerHTML+=`<li>${p.nome} - R$ ${p.preco.toFixed(2)}
<button class='excluir' onclick='excluirProduto(${p.id})'>X</button></li>`;
});
}

function excluirProduto(id){
produtos=produtos.filter(p=>p.id!==id);
salvar();listarProdutos();carregarProdutos();
}

function carregarProdutos(){
vProduto.innerHTML='';
produtos.forEach(p=>vProduto.innerHTML+=`<option value='${p.id}'>${p.nome}</option>`);
}

function addItem(){
let p=produtos.find(x=>x.id==vProduto.value);
let q=Number(vQtd.value);if(!p||q<=0)return;
let s=p.preco*q;vendaAtual.push({nome:p.nome,qtd:q,sub:s});total+=s;atualizarVenda();
}

function atualizarVenda(){
itensVenda.innerHTML='';
vendaAtual.forEach((i,n)=>{
itensVenda.innerHTML+=`<li>${i.nome} x${i.qtd} - R$ ${i.sub.toFixed(2)}
<button class='excluir' onclick='removerItem(${n})'>X</button></li>`;
});
totalVenda.textContent=total.toFixed(2);vQtd.value='';
}

function removerItem(i){
total-=vendaAtual[i].sub;vendaAtual.splice(i,1);atualizarVenda();
}

function cancelarVenda(){vendaAtual=[];total=0;atualizarVenda();}

function finalizarVenda(){
if(!vendaAtual.length)return;
vendas.push({id:Date.now(),data:new Date().toLocaleString(),total});
vendaAtual=[];total=0;salvar();atualizarVenda();listarVendas();
}

function listarVendas(){
listaVendas.innerHTML='';
vendas.forEach(v=>listaVendas.innerHTML+=`<li>${v.data} - R$ ${v.total.toFixed(2)}
<button class='excluir' onclick='excluirVenda(${v.id})'>X</button></li>`);
}

function excluirVenda(id){
vendas=vendas.filter(v=>v.id!==id);salvar();listarVendas();
}

listarProdutos();carregarProdutos();listarVendas();