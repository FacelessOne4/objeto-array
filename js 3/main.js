const cliente1 = {
    nome: 'João Silva',
    cpf: '123.456.789-00',
    idade: 25,
    celular: '(13) 99999-9999',
    nickname: 'joaosilva',
    senha: '123456'
}

const cliente2 = {
    nome: prompt('Digite o nome do cliente:'),
    cpf: prompt('Digite o CPF:'),
    idade: prompt('Digite a idade:'),
    celular: prompt('Digite o celular:'),
    nickname: prompt('Digite o nickname:'),
    senha: prompt('Digite a senha:')
}


alert(cliente1.nome)
alert(cliente1.cpf)

alert(cliente2.nome)
alert(cliente2.nickname)