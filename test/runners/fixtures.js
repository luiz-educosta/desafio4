const validRunnerData = {
  nome: 'João Silva',
  email: 'joao.silva@example.com',
  dataNascimento: '15/05/1990',
  kmHora: 4.5,
  telefone: '11999999999',
  genero: 'masculino',
  cidade: 'São Paulo',
  uf: 'SP',
  pais: 'Brasil'
};

const invalidRunnerData = {
  missingNome: {
    email: 'joao.silva@example.com',
    dataNascimento: '15/05/1990',
    kmHora: 4.5
  },
  missingEmail: {
    nome: 'João Silva',
    dataNascimento: '15/05/1990',
    kmHora: 4.5
  },
  missingDataNascimento: {
    nome: 'João Silva',
    email: 'joao.silva@example.com',
    kmHora: 4.5
  },
  missingKmHora: {
    nome: 'João Silva',
    email: 'joao.silva@example.com',
    dataNascimento: '15/05/1990'
  },
  invalidEmail: {
    nome: 'João Silva',
    email: 'invalid-email',
    dataNascimento: '15/05/1990',
    kmHora: 4.5
  },
  invalidDataNascimento: {
    nome: 'João Silva',
    email: 'joao.silva@example.com',
    dataNascimento: '1990-05-15',
    kmHora: 4.5
  },
  negativeKmHora: {
    nome: 'João Silva',
    email: 'joao.silva@example.com',
    dataNascimento: '15/05/1990',
    kmHora: -1
  },
  invalidGenero: {
    nome: 'João Silva',
    email: 'joao.silva@example.com',
    dataNascimento: '15/05/1990',
    kmHora: 4.5,
    genero: 'outro'
  },
  invalidTelefone: {
    nome: 'João Silva',
    email: 'joao.silva@example.com',
    dataNascimento: '15/05/1990',
    kmHora: 4.5,
    telefone: '119999999'
  },
  underageRunner: {
    nome: 'João Silva',
    email: 'joao.silva@example.com',
    dataNascimento: '15/05/2010',
    kmHora: 4.5
  },
  overageRunner: {
    nome: 'João Silva',
    email: 'joao.silva@example.com',
    dataNascimento: '15/05/1950',
    kmHora: 4.5
  },
  zeroKmHora: {
    nome: 'João Silva',
    email: 'joao.silva@example.com',
    dataNascimento: '15/05/1990',
    kmHora: 0
  },
  highKmHora: {
    nome: 'João Silva',
    email: 'joao.silva@example.com',
    dataNascimento: '15/05/1990',
    kmHora: 6
  }
};

module.exports = {
  validRunnerData,
  invalidRunnerData
};