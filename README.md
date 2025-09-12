# First‑project‑cypress

> Projeto simples de automação de testes **E2E** usando [Cypress](https://www.cypress.io/).

## 🚀 Como usar

### Pré‑requisitos

* **Node.js** (versão LTS recomendada)
* **npm**

Verifique se estão instalados:

```bash
node -v
npm -v
```

### Instalação

```bash
# clone o repositório
git clone https://github.com/Honorioo/First-project-cypress.git
cd First-project-cypress

# instale as dependências
npm install
```

### Executando os testes

Abrir o Test Runner interativo:

```bash
npx cypress open
```

Rodar em modo headless:

```bash
npx cypress run
```

## 📂 Estrutura

```
cypress/
├─ e2e/        # testes (.cy.js|.cy.ts)
├─ fixtures/   # massa de dados
├─ support/    # comandos customizados
cypress.config.js
package.json
```

## 🤝 Contribuição

1. Crie uma branch: `git checkout -b feat/nova-feature`
2. Commit: `git commit -m "feat: descrição"`
3. Push: `git push origin feat/nova-feature`
4. Abra um Pull Request

## 📄 Licença

Defina uma licença (ex.: MIT) e adicione o arquivo `LICENSE` na raiz.
