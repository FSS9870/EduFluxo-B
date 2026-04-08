const senhas = {
    'professor': '123',
    'secretaria': '456',
    'direção': '789'
}

function Selecionar_cargo(cargo) {
    document.getElementById('cadastro').style.display = 'block';
}

function Validar_senha() {
    let senha_digitada = document.getElementsByName('senha').value;

    if (senha_digitada === senhas[0]) {
        cargo = 'professor';
        alert('Bem-vindo, Professor!');
    } else if (senha_digitada === senhas[1]) {
        cargo = 'secretaria';
        alert('Bem-vindo, Secretaria!');
    } else if (senha_digitada === senhas[2]) {
        cargo = 'direção';
        alert('Bem-vindo, Direção!');
    }
}

