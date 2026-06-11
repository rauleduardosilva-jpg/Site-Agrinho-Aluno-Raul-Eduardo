# Site-Agrinho-Aluno-Raul-Eduardo
Site para fins educacionais
O site do **Agrinho 2026: Planeta Sustentável** foi projetado com o estilo **Cartoon Educativo**, combinando elementos visuais lúdicos com códigos interativos estruturados de forma semântica. Abaixo, estão explicadas todas as funcionalidades técnicas e de experiência do usuário presentes no projeto:

---

### 1. Sistema de Menu Responsivo (Hambúrguer)

* **Comportamento Dinâmico:** No computador, o menu exibe os links de navegação alinhados horizontalmente. Em telas menores (celulares e tablets), o CSS oculta esses links e faz surgir um botão de menu (ícone de barras).
* **Controle via JavaScript:** O arquivo `main.js` monitora o clique nesse botão, aplicando ou removendo a classe `.open` no menu. Isso faz com que a lista de links apareça e desapareça de forma suave para o usuário de dispositivos móveis.
* **Fechamento Automático:** Para melhorar a experiência de navegação, o JavaScript também detecta quando o usuário clica em qualquer um dos links internos e fecha o menu automaticamente, evitando que ele cubra o conteúdo da tela.

### 2. Navegação com Rolagem Suave (Scroll Suave)

* **Animação Nativa:** Através da propriedade `scroll-behavior: smooth;` configurada no arquivo `style.css`, toda vez que um usuário clica em uma das opções do menu (como "Introdução" ou "Tecnologia"), a página realiza um deslize suave até a seção correspondente, em vez de dar um salto brusco.

### 3. Jogo do Quiz Interativo

* **Banco de Dados Local:** O arquivo `main.js` armazena uma estrutura de dados (`quizData`) contendo as perguntas, as alternativas e o índice da resposta correta. Isso permite alterar ou adicionar novas perguntas facilmente no código.
* **Renderização Dinâmica:** O JavaScript limpa o container de perguntas a cada rodada e reconstrói os botões na tela dinamicamente utilizando o método `appendChild`.
* **Feedback Visual Imediato:** Ao clicar em uma alternativa, o sistema bloqueia novos cliques para evitar trapaças e valida a resposta. Se o aluno acertar, o botão fica verde; se errar, o botão clicado fica vermelho e o botão correto se destaca em verde.
* **Tela de Resultados Personalizada:** Após a última pergunta, o JavaScript oculta a caixa de perguntas e exibe uma tela final. A mensagem principal dessa tela muda dinamicamente de acordo com a pontuação do estudante (ex: exibindo "Super Herói do Campo!" caso ele acerte todas). O botão "Jogar Novamente" limpa os pontos e reinicia o ciclo do jogo.

### 4. Estilização Temática e Efeitos Visuais (CSS Avançado)

* **Variáveis Nativas (:root):** O projeto centraliza a paleta de cores em variáveis CSS. Isso torna o código altamente customizável: se o aluno quiser mudar o tom de verde ou amarelo do site inteiro, basta alterar uma única linha no topo do arquivo `style.css`.
* **Estética Cartoon (Borda Sólida e Sombras):** Para criar a identidade de desenho animado, o layout utiliza contornos escuros bem marcados (`var(--borda-cartoon)`) e sombras sem desfoque (`box-shadow: 5px 5px 0px ...`) nos botões e cards, imitando o sombreamento de quadrinhos ou jogos 2D.
* **Efeito Hover Animado:** Os botões principais e os boxes de conteúdo possuem reações táteis ao passar o mouse. Os botões sofrem uma leve translação para baixo (`translateY`) dando a sensação de clique físico, enquanto os blocos de tecnologia sofrem um leve aumento de tamanho (`scale`), trazendo dinamismo à leitura.
* **Grid e Flexbox Responsivos:** O layout foi construído sem larguras fixas. Utilizando propriedades como `grid-template-columns: repeat(auto-fit, minmax(...))`, as seções de 2, 3 ou 4 colunas se reorganizam sozinhas em formato de lista vertical quando o site é aberto em telas estreitas.