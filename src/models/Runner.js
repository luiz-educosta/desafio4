class Runner {
  constructor(data) {
    this.id = Date.now(); // simple id
    this.nome = data.nome;
    this.email = data.email;
    this.idade = data.idade;
    this.dataNascimento = data.dataNascimento;
    this.telefone = data.telefone;
    this.genero = data.genero;
    this.cidade = data.cidade || '';
    this.uf = data.uf || '';
    this.pais = data.pais || '';
    this.kmHora = data.kmHora;
    this.categoria = this.calculateCategoria(data.kmHora);
  }

  calculateCategoria(kmHora) {
    if (kmHora === 0 || kmHora >5) return 'Azul';
    if (kmHora <= 4) return 'Verde';
    if (kmHora <= 5) return 'Amarelo';
    return 'Azul';
  }
}

module.exports = Runner;