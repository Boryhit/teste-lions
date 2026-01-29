# Lions Code Challenge – Credit Buckets

CLI que simula uma conta de crédito com buckets de principal, juros, tarifas e limite disponível.

## Arquitetura

- Domain: regras de negócio puras
- Application: orquestração das operações
- CLI: leitura de stdin e saída em stdout

## Como executar

```bash
npm install
npm run build
npm start
``` 

## Testes

- Testes unitários validam as regras de domínio (BucketAccount)
- Testes de integração validam o CLI completo, simulando uso real via stdin/stdout

Antes dos testes de integração, é necessário rodar o build:

```bash
npm run build
npm test
``` 
