const ref = db.ref("clientes");

let idcapturado = null;
$("#cancelar").hide();

$("#salvar").click(function () {

    let nome = $("#nome").val().toUpperCase();
    let email = $("#email").val().toLowerCase();
    let telefone = $("#telefone").val();

    if (nome === "" || email === "" || telefone === "") {
        if (nome === "") {
            $("#nome").focus();
        } else if (email === "") {
            $("#email").focus();
        } else {
            $("#telefone").focus();
        }
        return;
    }

        if(idcapturado){//Editar
            ref.child(idcapturado).update({ nome, email, telefone });
            resetar();
        } else {//Salvar
             ref.push({ nome, email, telefone });
        }

    limpar();
});

ref.on("value", dados_tabela => {
    $("#lista").empty();

    $("#lista").append(`
        <tr>
            <th>Nome</th>
            <th>Email</th>
            <th>Telefone</th>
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
                <td>${reg.email}</td>
                <td>${reg.telefone}</td>
                <td>${id}</td>
                <td>
                    <button class="btn btn-outline-danger btn-sm" onclick="excluir('${id}')">
                        <i class="bi bi-trash"></i>
                    </button>
                </td>
                <td>
                    <button class="btn btn-outline-warning btn-sm" onclick="editar('${id}', '${reg.nome}', '${reg.email}', '${reg.telefone}')">
                        <i class="bi bi-pencil"></i>
                    </button>
                </td>
            </tr>
        `);
    });
});
function limpar() {
    $("#nome").val("");
    $("#email").val("");
    $("#nome").focus();
    $("#telefone").val("");

}

function editar(id, nome, email, telefone) {
    $("#nome").val(nome);
    $("#email").val(email);
    $("#telefone").val(telefone);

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
        db.ref("clientes/" + id).remove();
    }
}