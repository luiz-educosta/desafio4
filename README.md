# Marathon Runner API

## Desafio #4: Construção e Teste de uma API de Cadastro

Este projeto apresenta a solução desenvolvida em equipe para o **Desafio #4** da **Mentoria 2.0**. O objetivo foi utilizar **IA generativa** para construir uma API voltada ao cadastro de corredores de maratona, incluindo a definição de regras de negócio e critérios de aceitação (como idade mínima e categorias).

Além da implementação da rota de criação, foram desenvolvidos **testes automatizados**, com apoio de IA, para validar os cenários e garantir que a API cumpra todas as regras antes de armazenar os dados.

API REST para cadastro de corredores de maratona desenvolvida em Node.js com Express.

## Funcionalidades

- Cadastro de corredores com validação de idade (18-65 anos)
- Cálculo automático da categoria baseado no tempo estimado (kmHora)
- Documentação interativa com Swagger
- Armazenamento em memória

## Estrutura do Projeto

```
marathon-runner-api/
├── src/
│   ├── app.js              # Configuração principal da aplicação Express
│   ├── server.js           # Inicialização do servidor
│   ├── controllers/
│   │   └── RunnerController.js  # Controlador para operações de corredores
│   ├── models/
│   │   └── Runner.js       # Modelo de dados do corredor
│   ├── routes/
│   │   └── runners.js      # Definições das rotas da API
│   └── services/
│       └── RunnerService.js # Lógica de negócio e validações
├── test/
│   └── runners/
│       ├── fixtures.js     # Dados de teste isolados
│       └── runners.test.js # Testes funcionais da API
├── .mocharc.js             # Configuração do Mocha para testes
├── package.json            # Dependências e scripts do projeto
└── README.md               # Documentação do projeto
```

## Instalação

1. Instale as dependências:
   ```bash
   npm install
   ```

2. Inicie o servidor:
   ```bash
   npm start
   ```

   Para desenvolvimento (com nodemon):
   ```bash
   npm run dev
   ```

3. Execute os testes:
   ```bash
   npm test
   ```

4. Acesse a documentação Swagger em: http://localhost:3000/api-docs

## Testes

A API inclui testes funcionais automatizados usando Mocha, Supertest e Chai.

Para executar os testes:
```bash
npm test
```

Os testes cobrem:
- Casos de sucesso com dados válidos
- Validação de campos obrigatórios
- Validações de formato (email, data, telefone, etc.)
- Cálculo automático de idade e categoria
- Tratamento de erros com status 400

Estrutura dos testes:
- `test/runners/` - Testes para o endpoint `/api/runners`
- `test/runners/fixtures.js` - Dados de teste isolados
- `test/runners/runners.test.js` - Casos de teste

## Endpoint

### POST /api/runners

Cadastra um novo corredor.

**Campos obrigatórios:**
- nome (string)
- email (string, formato válido como abcd@gmail.com)
- idade (integer)
- dataNascimento (string, formato dd/mm/aaaa)
- kmHora (number) - Tempo em horas para completar a maratona

**Campos opcionais:**
- telefone (string, DDD seguido de 9 dígitos, apenas números)
- genero (string, feminino ou masculino)
- cidade (string)
- uf (string)
- pais (string)

**Resposta de sucesso (201):**
```json
{
  "id": 123456789,
  "nome": "João Silva",
  "email": "joao@example.com",
  "idade": 30,
  "dataNascimento": "31/12/1994",
  "telefone": "11999999999",
  "genero": "feminino",
  "cidade": "São Paulo",
  "uf": "SP",
  "pais": "Brasil",
  "kmHora": 4.5,
  "categoria": "Amarelo"
}
```

**Resposta de erro (400):**
```json
{
  "error": "Idade não permitida para participar da maratona"
}
```

## Categorias

- **Verde**: até 4 horas
- **Amarelo**: entre 4 e 5 horas
- **Azul**: acima de 5 horas


## Participantes do Desafio

- **Nome:** Luiz Eduardo Costa Rodrigues  
  **LinkedIn:** https://www.linkedin.com/in/luizeduardo-qa  
  **GitHub:** https://github.com/luiz-educosta

- **Nome:** Alícia de Almeida Maia  
  **LinkedIn:** https://www.linkedin.com/in/dev-maia/  
  **GitHub:** https://github.com/Ali-Maia

- **Nome:** Isabela Cristina de Castro Campos  
  **LinkedIn:** www.linkedin.com/in/isabela-campos-77b19924  
  **GitHub:** https://github.com/IskbelaCampos

- **Nome:** Leticia Portella  
  **LinkedIn:**  
  **GitHub:** https://github.com/leticiaportella97-jpg
