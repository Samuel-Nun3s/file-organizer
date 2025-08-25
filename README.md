# 📂 File Organizer CLI

Um organizador de arquivos simples em **Node.js** que busca arquivos em uma pasta e os organiza automaticamente em subpastas baseadas em suas extensões.

---

## ✨ Funcionalidades

* 🔍 Busca arquivos em uma pasta especificada.
* 📁 Cria automaticamente as subpastas necessárias (ex.: `images`, `docs`, `videos`, etc.).
* 📦 Move arquivos para suas respectivas pastas de destino.
* ✅ Garante que pastas existentes não sejam sobrescritas.
* 🚫 Ignora tentativas de mover arquivos para o mesmo diretório de origem.

---

## 📦 Instalação

Clone este repositório:

```bash
git clone https://github.com/samuel-nun3s/file-organizer.git
```

Entre na pasta do projeto:

```bash
cd file-organizer
```

Instale as dependências:

```bash
npm install
```

---

## ▶️ Uso

Execute o script passando como argumento a pasta que deseja organizar:

```bash
npm run start Downloads
```

Isso irá:

1. Procurar todos os arquivos dentro da pasta `Downloads`.
2. Criar subpastas automaticamente (caso não existam).
3. Mover cada arquivo para sua pasta correspondente.

---

## 📂 Estrutura do Projeto

```bash
file-organizer/
├── src/
│   ├── index.js                # Arquivo principal (entrypoint da aplicação)
│   ├── utils/
│   │   ├── folderValidator.js  # Função que valida/cria pastas
│   │   ├── fileSearcher.js     # Função que busca arquivos
│   │   ├── fileMover.js        # Função que move arquivos
│   │   └── helpers.js          # Funções auxiliares (ex.: pegar extensão)
├── package.json
└── README.md
```

---

## 🛠 Tecnologias Usadas

* [Node.js](https://nodejs.org/) (ESM - ES Modules)
* [fs-extra](https://www.npmjs.com/package/fs-extra) – operações avançadas com arquivos/pastas
* [globby](https://www.npmjs.com/package/globby) – busca de arquivos com suporte a padrões glob

---

## 🚀 Próximos Passos (Melhorias Futuras)

* [ ] Adicionar suporte a configuração via arquivo `.json` (ex.: mapear extensões → pastas).
* [ ] Suporte a logs detalhados (quantos arquivos movidos, peso total, etc.).
* [ ] Adicionar testes automatizados.
* [ ] Criar uma flag `--dry-run` para simular a execução sem mover arquivos.

---

## 📜 Licença

Este projeto está sob a licença **MIT** – fique à vontade para usar, modificar e distribuir.