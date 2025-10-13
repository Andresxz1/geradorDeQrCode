# Gerador de QR Code 📲

![Demonstração do Gerador de QR Code](./qrcode-demo.gif)

## 🚀 Acesso ao Projeto

Crie seus próprios QR Codes de forma rápida e fácil acessando a ferramenta pelo link abaixo:

**[Ver Projeto Online](https://andresxxyz.github.io/geradorDeQrCode/)**

---

## ✨ Sobre o Projeto

Este é um projeto de ferramenta simples e funcional: um **Gerador de QR Code**. O objetivo principal foi praticar o consumo de uma API externa e demonstrar a manipulação do DOM em resposta a uma ação do usuário, seguindo o ciclo de "Entrada -> Processamento -> Saída".

O usuário digita um texto ou uma URL, e a aplicação consome a API do `goqr.me` para gerar e exibir um QR Code correspondente em tempo real.

---

## 💡 Principais Características Técnicas

* **Geração em Tempo Real:** O QR Code é gerado e exibido instantaneamente após o clique no botão, sem a necessidade de recarregar a página.
* **Integração com API Externa:** O projeto utiliza JavaScript para fazer uma requisição (`fetch`) a uma API pública, passando os dados do usuário como parâmetros na URL.
* **Manipulação Dinâmica do DOM:** O JavaScript é responsável por pegar o texto do `input`, montar a URL da API e atualizar o atributo `src` da tag `<img>` para exibir o resultado.
* **Validação de Entrada:** O código verifica se o campo de texto não está vazio antes de tentar gerar o código, evitando chamadas desnecessárias à API e melhorando a experiência do usuário.
* **Opção para Salvar:** Inclui um botão que abre a imagem do QR Code em uma nova aba, permitindo que o usuário a salve facilmente em seu dispositivo (uma solução UX para contornar as restrições de segurança CORS do navegador).

---

## 🛠️ Tecnologias Utilizadas

* **HTML5:** Para a estrutura da interface.
* **CSS3:** Para a estilização do layout e dos componentes.
* **JavaScript (ES6+):** Para toda a lógica funcional, incluindo eventos, validação e consumo da API.
* **API Externa:** [goqr.me API](https://goqr.me/api/) para a geração dos QR Codes.
* **Git & GitHub:** Para versionamento e deploy via GitHub Pages.

---

## 💻 Como Executar Localmente

1.  **Clone o repositório:**
    ```bash
    git clone [https://github.com/Andresxxyz/geradorDeQrCode.git](https://github.com/Andresxxyz/geradorDeQrCode.git)
    ```

2.  **Navegue até o diretório do projeto:**
    ```bash
    cd geradorDeQrCode
    ```

3.  **Abra o arquivo `index.html` no seu navegador.**

---

## 👨‍💻 Autor

Feito por **Rafael Andres**.

[![LinkedIn](https://img.shields.io/badge/LinkedIn-0077B5?style=for-the-badge&logo=linkedin&logoColor=white)](https://www.linkedin.com/in/seu-usuario/)
[![GitHub](https://img.shields.io/badge/GitHub-181717?style=for-the-badge&logo=github&logoColor=white)](https://github.com/Andresxxyz)
