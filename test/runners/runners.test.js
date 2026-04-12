const request = require('supertest');
const chai = require('chai');
const app = require('../../src/app');
const { validRunnerData, invalidRunnerData } = require('./fixtures');

const { expect } = chai;

describe('POST /api/runners', () => {
  beforeEach(() => {
    // Reset the in-memory storage before each test
    const runnerService = require('../../src/services/RunnerService');
    runnerService.runners = [];
  });

  describe('Casos de sucesso', () => {
    it('deve cadastrar um corredor com dados válidos', (done) => {
      request(app)
        .post('/api/runners')
        .send(validRunnerData)
        .expect(201)
        .end((err, res) => {
          if (err) return done(err);
          expect(res.body).to.have.property('id');
          expect(res.body.nome).to.equal(validRunnerData.nome);
          expect(res.body.email).to.equal(validRunnerData.email);
          expect(res.body.idade).to.equal(35); // Calculado a partir de 15/05/1990
          expect(res.body.dataNascimento).to.equal(validRunnerData.dataNascimento);
          expect(res.body.kmHora).to.equal(validRunnerData.kmHora);
          expect(res.body.categoria).to.equal('Amarelo'); // 4.5 horas = Amarelo
          expect(res.body.telefone).to.equal(validRunnerData.telefone);
          expect(res.body.genero).to.equal(validRunnerData.genero);
          expect(res.body.cidade).to.equal(validRunnerData.cidade);
          expect(res.body.uf).to.equal(validRunnerData.uf);
          expect(res.body.pais).to.equal(validRunnerData.pais);
          done();
        });
    });

    it('deve calcular categoria Verde para kmHora <= 4', (done) => {
      const data = { ...validRunnerData, kmHora: 4 };
      request(app)
        .post('/api/runners')
        .send(data)
        .expect(201)
        .end((err, res) => {
          if (err) return done(err);
          expect(res.body.categoria).to.equal('Verde');
          done();
        });
    });

    it('deve calcular categoria Amarelo para kmHora > 4 e <= 5', (done) => {
      const data = { ...validRunnerData, kmHora: 5 };
      request(app)
        .post('/api/runners')
        .send(data)
        .expect(201)
        .end((err, res) => {
          if (err) return done(err);
          expect(res.body.categoria).to.equal('Amarelo');
          done();
        });
    });

    it('deve calcular categoria Azul para kmHora > 5', (done) => {
      request(app)
        .post('/api/runners')
        .send(invalidRunnerData.highKmHora)
        .expect(201)
        .end((err, res) => {
          if (err) return done(err);
          expect(res.body.categoria).to.equal('Azul');
          done();
        });
    });

    it('deve calcular categoria Azul para kmHora = 0', (done) => {
      request(app)
        .post('/api/runners')
        .send(invalidRunnerData.zeroKmHora)
        .expect(201)
        .end((err, res) => {
          if (err) return done(err);
          expect(res.body.categoria).to.equal('Azul');
          done();
        });
    });

    it('deve aceitar campos opcionais vazios', (done) => {
      const minimalData = {
        nome: 'João Silva',
        email: 'joao.silva@example.com',
        dataNascimento: '15/05/1990',
        kmHora: 4.5
      };
      request(app)
        .post('/api/runners')
        .send(minimalData)
        .expect(201)
        .end((err, res) => {
          if (err) return done(err);
          expect(res.body.cidade).to.equal('');
          expect(res.body.uf).to.equal('');
          expect(res.body.pais).to.equal('');
          done();
        });
    });
  });

  describe('Casos de erro - Campos obrigatórios', () => {
    it('deve retornar erro quando nome não é informado', (done) => {
      request(app)
        .post('/api/runners')
        .send(invalidRunnerData.missingNome)
        .expect(400)
        .end((err, res) => {
          if (err) return done(err);
          expect(res.body.error).to.equal('Campo obrigatório: nome');
          done();
        });
    });

    it('deve retornar erro quando email não é informado', (done) => {
      request(app)
        .post('/api/runners')
        .send(invalidRunnerData.missingEmail)
        .expect(400)
        .end((err, res) => {
          if (err) return done(err);
          expect(res.body.error).to.equal('Campo obrigatório: email');
          done();
        });
    });

    it('deve retornar erro quando dataNascimento não é informada', (done) => {
      request(app)
        .post('/api/runners')
        .send(invalidRunnerData.missingDataNascimento)
        .expect(400)
        .end((err, res) => {
          if (err) return done(err);
          expect(res.body.error).to.equal('Campo obrigatório: dataNascimento');
          done();
        });
    });

    it('deve retornar erro quando kmHora não é informado', (done) => {
      request(app)
        .post('/api/runners')
        .send(invalidRunnerData.missingKmHora)
        .expect(400)
        .end((err, res) => {
          if (err) return done(err);
          expect(res.body.error).to.equal('Campo obrigatório: kmHora');
          done();
        });
    });
  });

  describe('Casos de erro - Validações de formato', () => {
    it('deve retornar erro para email com formato inválido', (done) => {
      request(app)
        .post('/api/runners')
        .send(invalidRunnerData.invalidEmail)
        .expect(400)
        .end((err, res) => {
          if (err) return done(err);
          expect(res.body.error).to.equal('Formato de email inválido');
          done();
        });
    });

    it('deve retornar erro para dataNascimento com formato inválido', (done) => {
      request(app)
        .post('/api/runners')
        .send(invalidRunnerData.invalidDataNascimento)
        .expect(400)
        .end((err, res) => {
          if (err) return done(err);
          expect(res.body.error).to.equal('Formato de data de nascimento inválido. Use dd/mm/aaaa');
          done();
        });
    });

    it('deve retornar erro para kmHora negativo', (done) => {
      request(app)
        .post('/api/runners')
        .send(invalidRunnerData.negativeKmHora)
        .expect(400)
        .end((err, res) => {
          if (err) return done(err);
          expect(res.body.error).to.equal('kmHora deve ser um número maior ou igual a 0');
          done();
        });
    });

    it('deve retornar erro para gênero inválido', (done) => {
      request(app)
        .post('/api/runners')
        .send(invalidRunnerData.invalidGenero)
        .expect(400)
        .end((err, res) => {
          if (err) return done(err);
          expect(res.body.error).to.equal('Gênero deve ser feminino ou masculino');
          done();
        });
    });

    it('deve retornar erro para telefone com formato inválido', (done) => {
      request(app)
        .post('/api/runners')
        .send(invalidRunnerData.invalidTelefone)
        .expect(400)
        .end((err, res) => {
          if (err) return done(err);
          expect(res.body.error).to.equal('Telefone deve conter DDD seguido de 9 dígitos, apenas números');
          done();
        });
    });
  });

  describe('Casos de erro - Validações de idade', () => {
    it('deve retornar erro para corredor menor de 18 anos', (done) => {
      request(app)
        .post('/api/runners')
        .send(invalidRunnerData.underageRunner)
        .expect(400)
        .end((err, res) => {
          if (err) return done(err);
          expect(res.body.error).to.equal('Idade não permitida para participar da maratona');
          done();
        });
    });

    it('deve retornar erro para corredor maior de 65 anos', (done) => {
      request(app)
        .post('/api/runners')
        .send(invalidRunnerData.overageRunner)
        .expect(400)
        .end((err, res) => {
          if (err) return done(err);
          expect(res.body.error).to.equal('Idade não permitida para participar da maratona');
          done();
        });
    });
  });
});