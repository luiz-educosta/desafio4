const request = require('supertest');
const app = require('../src/app');
const runnerService = require('../src/services/RunnerService');

const fixedNow = new Date(2026, 3, 12, 12, 0, 0);

const makePayload = (overrides = {}) => ({
  nome: 'João Silva',
  email: 'joao@example.com',
  idade: 99,
  dataNascimento: '12/04/1996',
  telefone: '11999999999',
  genero: 'masculino',
  kmHora: 4.5,
  ...overrides,
});

describe('Marathon Runner API - VADER', () => {
  beforeAll(() => {
    jest.useFakeTimers();
    jest.setSystemTime(fixedNow);
  });

  afterAll(() => {
    jest.useRealTimers();
  });

  beforeEach(() => {
    runnerService.runners = [];
  });

  describe('V - Validação', () => {
    it.each([
      ['nome obrigatório', { nome: undefined }, 'Campo obrigatório: nome'],
      ['email obrigatório', { email: undefined }, 'Campo obrigatório: email'],
      ['dataNascimento obrigatória', { dataNascimento: undefined }, 'Campo obrigatório: dataNascimento'],
      ['kmHora obrigatório', { kmHora: undefined }, 'Campo obrigatório: kmHora'],
      ['email inválido', { email: 'email-invalido' }, 'Formato de email inválido'],
      ['dataNascimento inválida', { dataNascimento: '1996-04-12' }, 'Formato de data de nascimento inválido. Use dd/mm/aaaa'],
      ['kmHora negativo', { kmHora: -1 }, 'kmHora deve ser um número maior ou igual a 0'],
      ['gênero inválido', { genero: 'outro' }, 'Gênero deve ser feminino ou masculino'],
      ['telefone inválido', { telefone: '1199999999' }, 'Telefone deve conter DDD seguido de 9 dígitos, apenas números'],
    ])('%s', async (_, overrides, expectedMessage) => {
      const response = await request(app)
        .post('/api/runners')
        .send(makePayload(overrides));

      expect(response.status).toBe(400);
      expect(response.body).toEqual({ error: expectedMessage });
    });
  });

  describe('A - Atributos', () => {
    it('deve cadastrar um corredor e preencher id, idade e campos opcionais com sucesso', async () => {
      const response = await request(app)
        .post('/api/runners')
        .send(makePayload({
          idade: 10,
          dataNascimento: '12/04/1996',
          kmHora: 4.5,
          cidade: undefined,
          uf: undefined,
          pais: undefined,
        }));

      expect(response.status).toBe(201);
      expect(response.body).toMatchObject({
        id: expect.any(Number),
        nome: 'João Silva',
        email: 'joao@example.com',
        idade: 30,
        dataNascimento: '12/04/1996',
        telefone: '11999999999',
        genero: 'masculino',
        cidade: '',
        uf: '',
        pais: '',
        kmHora: 4.5,
        categoria: 'Amarelo',
      });
    });

    it.each([
      [4, 'Verde'],
      [4.5, 'Amarelo'],
      [5, 'Amarelo'],
      [5.1, 'Azul'],
      [0, 'Azul'],
    ])('deve classificar kmHora=%p como %s', async (kmHora, expectedCategory) => {
      const response = await request(app)
        .post('/api/runners')
        .send(makePayload({ kmHora, dataNascimento: '12/04/1996' }));

      expect(response.status).toBe(201);
      expect(response.body.categoria).toBe(expectedCategory);
      expect(response.body.kmHora).toBe(kmHora);
    });
  });

  describe('D - Dados de negócio', () => {
    it('deve aceitar corredor com 18 anos completos', async () => {
      const response = await request(app)
        .post('/api/runners')
        .send(makePayload({ dataNascimento: '12/04/2008', kmHora: 4 }));

      expect(response.status).toBe(201);
      expect(response.body.idade).toBe(18);
      expect(response.body.categoria).toBe('Verde');
    });

    it('deve rejeitar corredor com menos de 18 anos', async () => {
      const response = await request(app)
        .post('/api/runners')
        .send(makePayload({ dataNascimento: '12/04/2009', kmHora: 4 }));

      expect(response.status).toBe(400);
      expect(response.body).toEqual({ error: 'Idade não permitida para participar da maratona' });
    });

    it('deve rejeitar corredor com mais de 65 anos', async () => {
      const response = await request(app)
        .post('/api/runners')
        .send(makePayload({ dataNascimento: '12/04/1960', kmHora: 4 }));

      expect(response.status).toBe(400);
      expect(response.body).toEqual({ error: 'Idade não permitida para participar da maratona' });
    });
  });

  describe('E - Erros', () => {
    it('deve armazenar os dados apenas em memória durante a execução', async () => {
      const firstResponse = await request(app)
        .post('/api/runners')
        .send(makePayload({ dataNascimento: '12/04/1996', kmHora: 4 }));

      expect(firstResponse.status).toBe(201);
      expect(runnerService.runners).toHaveLength(1);

      runnerService.runners = [];
      expect(runnerService.runners).toHaveLength(0);
    });
  });

  describe('R - Resposta', () => {
    it('deve retornar status 201 com payload de sucesso', async () => {
      const response = await request(app)
        .post('/api/runners')
        .send(makePayload({ dataNascimento: '12/04/1996', kmHora: 5 }));

      expect(response.status).toBe(201);
      expect(response.body).toMatchObject({
        nome: 'João Silva',
        email: 'joao@example.com',
        idade: 30,
        kmHora: 5,
        categoria: 'Amarelo',
      });
      expect(response.body).toHaveProperty('id');
    });
  });
});
