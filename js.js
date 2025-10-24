function entrada() {
    let user = document.querySelector("#user").value;
    let pass = document.querySelector("#pass").value;

    const usuarioCorreto = "Andre";
    const senhaCorreta = "1234";

    if (user === usuarioCorreto && pass === senhaCorreta) {
        window.location.href = 'index02.html';
    } else {
        alert("Usuário ou senha incorretos");
    }
}
