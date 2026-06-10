const ref = db.ref("funcionarios");

let idcapturado = null;
$("#cancelar").hide();

$("#salvar").click(function () {
    let nome = $("#nome").val();
    let salario = $("#salario").val();
    let cargos = $("select[name='opcao']").val();

    if (nome === "" || salario === "" || cargos === "") {
        alert('Preencha todos os campos');
        return;
    }

    if (idcapturado) { // Editar
        ref.child(idcapturado).update({ nome, salario, cargos });
        idcapturado = null;
        $("#salvar").text("Salvar");
        $("#cancelar").hide();
        $("#salvar").removeClass("btn-success").addClass("btn-primary");
        $("#status").text("");
    } else { // Salvar
        ref.push({ nome, salario, cargos });
    }
    limpar();
});

ref.on("value", dados_tabela => {
    $("#lista").empty();

    $("#lista").append(`
        <tr>
            <th>Nome</th>
            <th>Salário</th>
            <th>Cargo</th>
            <th>ID</th>
            <th colspan="2">opções</th>
        </tr>
    `);

    dados_tabela.forEach(registro => {
        let reg = registro.val();
        let id = registro.key;

        $("#lista").append(`
            <tr>
                <td>${reg.nome}</td>
                <td>${reg.salario}</td>
                <td>${reg.cargos}</td>
                <td>${id}</td>
                <td>
                    <button class="btn btn-outline-danger btn-sm" onclick="excluir('${id}')">
                        <i class="bi bi-trash"></i>
                    </button>
                </td>
                <td>
                    <button class="btn btn-outline-warning btn-sm" onclick="editar('${id}', '${reg.nome}', '${reg.salario}', '${reg.cargos}')">
                        <i class="bi bi-pencil"></i>
                    </button>
                </td>
            </tr>
        `);
    });
});

function limpar() {
    $("#nome").val("");
    $("#salario").val("");
    $("select[name='opcao']").val("");
    $("#nome").focus();
}

function editar(id, nome, salario, cargos) {
    $("#nome").val(nome);
    $("#salario").val(salario);
    $("select[name='opcao']").val(cargos);

    idcapturado = id;

    $("#cancelar").show(); 

    $("#salvar")
    .text("Atualizar")
    .removeClass("btn-primary")
    .addClass("btn-success");

    $("#status").text("Editando Registro...");
}

function resetar() {
    idcapturado = null;
    limpar();
    $("#status").text("");
    $("#salvar")
    .text("Salvar")
    .removeClass("btn-success")
    .addClass("btn-primary");
    $("#cancelar").hide();
}

$("#cancelar").click(function () {
    resetar();
});

function excluir(id) {
    if (confirm("Deseja realmente excluir este registro?")) {
        ref.child(id).remove(); 
    }
}
