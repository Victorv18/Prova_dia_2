function entrar(){

    let email = document.getElementById("email").value;
    let senha = document.getElementById("senha").value;

    document.getElementById("erroEmail").innerHTML = "";
    document.getElementById("erroSenha").innerHTML = "";

    let erro = false;

    if(email.includes("@") == false){
        document.getElementById("erroEmail").innerHTML =
        "E-mail inválido";
        erro = true;
    }

    if(senha.length < 8){
        document.getElementById("erroSenha").innerHTML =
        "Senha deve ter no mínimo 8 caracteres";
        erro = true;
    }
    else if(senha == senha.toLowerCase()){
        document.getElementById("erroSenha").innerHTML =
        "A senha deve conter uma letra maiúscula";
        erro = true;
    }

    if(erro == false){
        alert("Login realizado com sucesso!");
    }
}

function cadastrar(){

    let email = document.getElementById("emailCadastro").value;
    let senha = document.getElementById("senhaCadastro").value;
    let confirmar = document.getElementById("confirmarSenha").value;

    document.getElementById("erroEmailCadastro").innerHTML = "";
    document.getElementById("erroSenhaCadastro").innerHTML = "";
    document.getElementById("erroConfirmarSenha").innerHTML = "";

    let erro = false;

    if(email.includes("@") == false){
        document.getElementById("erroEmailCadastro").innerHTML =
        "E-mail inválido";
        erro = true;
    }

    if(senha.length < 8){
        document.getElementById("erroSenhaCadastro").innerHTML =
        "Senha deve ter no mínimo 8 caracteres";
        erro = true;
    }
    else if(senha == senha.toLowerCase()){
        document.getElementById("erroSenhaCadastro").innerHTML =
        "A senha deve conter uma letra maiúscula";
        erro = true;
    }

    if(senha != confirmar){
        document.getElementById("erroConfirmarSenha").innerHTML =
        "As senhas são diferentes";
        erro = true;
    }

    if(erro == false){
        alert("Inscrição salva com sucesso!");s
        window.location = "index.html";
    }
}

function voltar(){
    window.location = "index.html";
}