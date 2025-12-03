const Api = "http://localhost:8080";

async function cadastrarSetores(event){
	event?.preventDefault();
	const nomeSet = document.getElementById("nomeSet").value.trim();
	
	try{
		const res = await fetch(`${Api}/setores/salvar`, {
			method:"POST",
			headers:{"Content-Type":"application/json"},
			body:JSON.stringify({setor:nomeSet})
		});
		if (!res.ok) throw new Error(res.status);
		alert("cadastrado com sucesso");
		document.getElementById("cadastroForm").reset();
	}catch(err){
		alert("erro ao cadastrar");
		console.error(err);
	}
}
async function cadastrarFuncionario() {
	const nomefunc = document.getElementById("nomefunc").value.trim();
	const salario = document.getElementById("salario").value;
	const setores = {
		idSet: document.getElementById("idsetor").value
	};
	
	try{
		const res = await fetch(`${Api}/funcionarios/salvar`, {
			method: "POST",
			headers: {"Content-Type":"application/json"},
			body: JSON.stringify({nomefunc,salario,setores})
	});
	if (!res.ok) throw new Error(res.status);
			alert("Funcionario cadastrado");
			document.getElementById("cadastroForm").reset();
		}catch(err){
					alert("Erro ao cadastrar");
					console.error(err);
		}
} 