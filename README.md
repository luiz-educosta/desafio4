# Marathon Runner API

API REST para cadastro de corredores de maratona desenvolvida em Node.js com Express.

## Funcionalidades

- Cadastro de corredores com validação de idade (18-65 anos)
- Cálculo automático da categoria baseado no tempo estimado (kmHora)
- Documentação interativa com Swagger
- Armazenamento em memória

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

3. Acesse a documentação Swagger em: http://localhost:3000/api-docs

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