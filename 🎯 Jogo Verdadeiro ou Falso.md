# 🎯 Jogo Verdadeiro ou Falso

Um jogo interativo de perguntas e respostas desenvolvido com HTML, CSS e JavaScript puro. Teste seus conhecimentos gerais com perguntas divertidas e educativas!

## 🌟 Características

- **Interface Moderna**: Design responsivo com gradientes coloridos e animações suaves
- **15 Perguntas Variadas**: Questões sobre ciência, geografia, história e conhecimentos gerais
- **Sistema de Pontuação**: Acompanhe seu desempenho em tempo real
- **Feedback Educativo**: Explicações detalhadas para cada resposta
- **Responsivo**: Funciona perfeitamente em desktop, tablet e mobile
- **Controles de Teclado**: Use as setas ou números 1/2 para responder
- **Animações Fluidas**: Transições suaves entre perguntas e feedback visual

## 🚀 Como Jogar

1. **Abra o jogo** no seu navegador
2. **Leia a pergunta** apresentada na tela
3. **Escolha sua resposta**:
   - Clique em "Verdadeiro" ou "Falso"
   - Use a seta esquerda (←) ou tecla "1" para Verdadeiro
   - Use a seta direita (→) ou tecla "2" para Falso
4. **Veja o feedback** com a explicação da resposta
5. **Continue** até completar todas as 10 perguntas
6. **Confira seu resultado** final e sua performance

## 📁 Estrutura do Projeto

```
jogo-verdadeiro-falso/
├── index.html          # Estrutura principal da página
├── style.css           # Estilos e animações
├── script.js           # Lógica do jogo
└── README.md           # Este arquivo
```

## 🛠️ Tecnologias Utilizadas

- **HTML5**: Estrutura semântica da aplicação
- **CSS3**: Estilização moderna com gradientes, animações e responsividade
- **JavaScript ES6+**: Lógica do jogo com classes e métodos modernos

## 🎨 Características Técnicas

### CSS
- Gradientes lineares para visual atrativo
- Animações CSS para transições suaves
- Design responsivo com media queries
- Efeitos hover e active nos botões
- Backdrop filter para efeito de vidro

### JavaScript
- Classe principal `TrueFalseGame` para organização do código
- Sistema de embaralhamento de perguntas
- Gerenciamento de estado do jogo
- Animações programáticas
- Suporte a controles de teclado
- Feedback visual e sonoro

## 🌐 Como Executar

### Opção 1: Executar Localmente
1. Faça o download ou clone este repositório
2. Abra o arquivo `index.html` em qualquer navegador moderno
3. Comece a jogar!

### Opção 2: GitHub Pages
1. Faça um fork deste repositório
2. Vá em Settings > Pages
3. Selecione a branch main como source
4. Acesse o link gerado pelo GitHub Pages

## 📱 Compatibilidade

- ✅ Chrome (versão 60+)
- ✅ Firefox (versão 55+)
- ✅ Safari (versão 12+)
- ✅ Edge (versão 79+)
- ✅ Dispositivos móveis (iOS/Android)

## 🎯 Funcionalidades Detalhadas

### Sistema de Perguntas
- 15 perguntas pré-definidas sobre diversos temas
- Seleção aleatória de 10 perguntas por partida
- Explicações educativas para cada resposta
- Mistura automática das perguntas a cada novo jogo

### Interface do Usuário
- Contador de pontuação em tempo real
- Indicador de progresso visual
- Barra de progresso animada
- Feedback colorido (verde para correto, vermelho para incorreto)
- Tela de resultado final com mensagem personalizada

### Controles e Acessibilidade
- Botões grandes e fáceis de clicar
- Suporte completo a teclado
- Dicas visuais para controles
- Design responsivo para todos os dispositivos
- Cores contrastantes para melhor legibilidade

## 🏆 Sistema de Pontuação

- **90-100%**: 🏆 Excelente! Você é um verdadeiro conhecedor!
- **70-89%**: 👏 Muito bem! Você tem um bom conhecimento geral!
- **50-69%**: 👍 Não foi mal! Continue estudando para melhorar!
- **0-49%**: 📚 Que tal estudar um pouco mais? Você pode melhorar!

## 🔧 Personalização

### Adicionar Novas Perguntas
Edite o array `questions` no arquivo `script.js`:

```javascript
{
    question: "Sua pergunta aqui?",
    answer: true, // ou false
    explanation: "Explicação da resposta aqui."
}
```

### Modificar Cores
Altere as variáveis CSS no arquivo `style.css` para personalizar o esquema de cores.

### Ajustar Número de Perguntas
Modifique a propriedade `totalQuestions` na classe `TrueFalseGame`.

## 📝 Licença

Este projeto está sob a licença MIT. Sinta-se livre para usar, modificar e distribuir.

## 🤝 Contribuições

Contribuições são bem-vindas! Sinta-se à vontade para:

1. Fazer um fork do projeto
2. Criar uma branch para sua feature (`git checkout -b feature/AmazingFeature`)
3. Commit suas mudanças (`git commit -m 'Add some AmazingFeature'`)
4. Push para a branch (`git push origin feature/AmazingFeature`)
5. Abrir um Pull Request

## 📞 Suporte

Se você encontrar algum problema ou tiver sugestões, por favor:
- Abra uma issue no GitHub
- Descreva o problema detalhadamente
- Inclua screenshots se necessário

---

**Divirta-se jogando e testando seus conhecimentos! 🎉**

