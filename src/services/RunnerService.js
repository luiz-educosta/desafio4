const Runner = require('../models/Runner');

class RunnerService {
  constructor() {
    this.runners = []; // in-memory storage
  }

  validateRunnerData(data) {
    const requiredFields = ['nome', 'email', 'dataNascimento'];
    for (const field of requiredFields) {
      if (!data[field]) {
        throw new Error(`Campo obrigatório: ${field}`);
      }
    }

    // Validar kmHora especificamente (permite valor 0)
    if (data.kmHora === undefined || data.kmHora === null) {
      throw new Error('Campo obrigatório: kmHora');
    }

    if (typeof data.kmHora !== 'number' || data.kmHora < 0) {
      throw new Error('kmHora deve ser um número maior ou igual a 0');
    }

    if (typeof data.email !== 'string' || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email)) {
      throw new Error('Formato de email inválido');
    }

    if (typeof data.dataNascimento !== 'string' || !/^([0-2]\d|3[01])\/(0[1-9]|1[0-2])\/\d{4}$/.test(data.dataNascimento)) {
      throw new Error('Formato de data de nascimento inválido. Use dd/mm/aaaa');
    }

    if (data.genero && typeof data.genero === 'string' && !/^(feminino|masculino)$/i.test(data.genero)) {
      throw new Error('Gênero deve ser feminino ou masculino');
    }

    if (data.telefone && !/^\d{11}$/.test(String(data.telefone))) {
      throw new Error('Telefone deve conter DDD seguido de 9 dígitos, apenas números');
    }
  }

  createRunner(data) {
    this.validateRunnerData(data);

    // Calcular idade a partir de dataNascimento
    const [day, month, year] = data.dataNascimento.split('/').map(Number);
    const birthDate = new Date(year, month - 1, day);
    const today = new Date();
    let age = today.getFullYear() - birthDate.getFullYear();
    const monthDiff = today.getMonth() - birthDate.getMonth();
    if (monthDiff < 0 || (monthDiff === 0 && today.getDate() < birthDate.getDate())) {
      age--;
    }
    data.idade = age;

    if (data.idade < 18 || data.idade > 65) {
      throw new Error('Idade não permitida para participar da maratona');
    }

    const runner = new Runner(data);
    this.runners.push(runner);
    return runner;
  }

  getAllRunners() {
    return this.runners;
  }
}

module.exports = new RunnerService();