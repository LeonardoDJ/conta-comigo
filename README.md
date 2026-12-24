# Conta Comigo

Aplicação web de controle financeiro pessoal. Esta versão permite registrar receitas e despesas, consultar o saldo calculado, filtrar o histórico por tipo e remover lançamentos.

**Acesse a versão publicada:** [conta-comigo-alpha.vercel.app](https://conta-comigo-alpha.vercel.app)

> **Estado atual:** protótipo front-end. Os dados são guardados no `localStorage` do navegador atual. Não há login, sincronização entre dispositivos, banco de dados na nuvem nem isolamento de dados por usuário. Limpar os dados do navegador pode apagar os lançamentos.

## Tecnologias

- Angular 22 e TypeScript
- HTML e CSS responsivo
- `localStorage` para persistência local
- npm para instalar dependências e executar os comandos

## Executar em uma máquina local

### Requisitos

- Git
- Node.js em uma versão compatível com Angular 22, que inclui o npm

### Instalação

1. Clone o repositório:

   ```bash
   git clone https://github.com/LeonardoDJ/conta-comigo.git
   cd conta-comigo
   ```

2. Instale as dependências usando o lockfile:

   ```bash
   npm ci
   ```

3. Inicie o servidor de desenvolvimento:

   ```bash
   npm start
   ```

4. Abra <http://localhost:4200> no navegador.

Cada pessoa ou máquina terá seus próprios dados locais. Para ver os mesmos lançamentos em dispositivos diferentes, será necessário adicionar autenticação e um banco de dados remoto.

## Comandos úteis

```bash
npm start                         # inicia o servidor local
npm run build                     # gera a versão de produção em dist/conta-comigo
npm run watch                     # recompila ao alterar arquivos
npm test                          # inicia os testes
```

## Docker

Docker **não é necessário** para desenvolver, executar ou publicar esta versão. O Node.js e o npm bastam para rodá-la localmente, e uma plataforma de hospedagem pode instalar as dependências e gerar a aplicação a partir do repositório.

Um `Dockerfile` pode ser útil mais adiante para padronizar ambientes ou empacotar um backend. Ele não adiciona, por si só, login, banco de dados ou sincronização. Para a aplicação atual, seria configuração extra sem benefício necessário.

## Publicação na Vercel

Esta versão pode ser publicada como aplicação estática, pois o comando de produção (`npm run build`) gera os arquivos do front-end e não depende de um servidor próprio. A Vercel pode importar o repositório GitHub e executar o build.

Configuração esperada na Vercel, caso não seja detectada automaticamente:

- **Framework Preset:** Angular
- **Build Command:** `npm run build`
- **Output Directory:** `dist/conta-comigo/browser`

O caminho de saída deve corresponder aos arquivos gerados pelo build Angular. Depois da importação, confira os logs da implantação e abra o endereço de preview para validar a versão publicada.

### Limitações antes de oferecer como SaaS

A publicação disponibiliza a interface, mas ainda não torna o sistema multiusuário. Antes de oferecer para outras pessoas com contas próprias, será necessário implementar cadastro e login, guardar os lançamentos em um backend e garantir que cada conta só possa acessar os próprios dados. Também será importante revisar segurança, privacidade, recuperação de conta e backups.

## Estrutura principal

- `src/app/components/home/`: painel, formulário e histórico de lançamentos
- `src/app/app.ts` e `src/app/app.html`: componente raiz
- `src/app/app.routes.ts`: rotas da aplicação
- `src/styles.css`: estilos globais
- `angular.json`: configuração de build e execução do Angular
