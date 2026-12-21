# Escolinha de Futebol Coração Valente

Um site profissional desenvolvido com **Vite + Vanilla JavaScript**, seguindo as melhores práticas de desenvolvimento web moderno.

## 🎯 Características

- ✅ **Design Responsivo** - Funciona perfeitamente em desktop, tablet e mobile
- ✅ **Performance Otimizada** - Construído com Vite para máxima velocidade
- ✅ **SEO Friendly** - Meta tags e estrutura semântica otimizadas
- ✅ **Acessibilidade** - Seguindo padrões WCAG
- ✅ **Componentes Reutilizáveis** - Arquitetura modular e escalável
- ✅ **Smooth Scrolling** - Navegação fluida entre seções
- ✅ **Formulário de Contato** - Funcional e bem estruturado
- ✅ **Dark Mode Ready** - Suporte a tema escuro
- ✅ **Animações Elegantes** - Transições suaves e feedback visual

## 📁 Estrutura do Projeto

```
site-coracao-valente/
├── src/
│   ├── components/          # Componentes reutilizáveis
│   │   ├── navbar.js        # Componente de navegação
│   │   ├── sections.js      # Seções principais (hero, sobre, etc)
│   │   ├── contact.js       # Formulário de contato
│   │   └── footer.js        # Rodapé
│   ├── pages/               # Páginas (para futuras expansões)
│   ├── styles/              # Estilos CSS
│   │   ├── main.css         # Estilos globais
│   │   ├── components.css   # Estilos dos componentes
│   │   └── responsive.css   # Media queries
│   ├── utils/               # Funções utilitárias
│   │   ├── scroll-effects.js # Efeitos de scroll
│   │   └── theme.js         # Gerenciamento de temas
│   ├── config/              # Configurações
│   ├── assets/              # Imagens e ícones
│   ├── app.js               # Ponto de entrada da app
│   └── main.js              # Inicialização
├── index.html               # HTML principal
├── package.json             # Dependências
├── vite.config.js           # Configuração do Vite
└── README.md                # Este arquivo

```

## 🚀 Começando

### Pré-requisitos
- Node.js (v14+)
- npm ou yarn

### Instalação

```bash
# Clonar o repositório
git clone <seu-repositorio>

# Navegar até o projeto
cd site-coracao-valente

# Instalar dependências
npm install

# Iniciar servidor de desenvolvimento
npm run dev

# Build para produção
npm run build

# Preview do build
npm run preview
```

## 📱 Responsividade

O projeto é totalmente responsivo com breakpoints em:
- **Desktop**: 1024px+
- **Tablet**: 768px - 1024px
- **Mobile**: até 768px
- **Small Mobile**: até 480px

## 🎨 Paleta de Cores

```css
--primary-color: #dc2626     /* Vermelho Coração Valente */
--primary-dark: #991b1b      /* Vermelho Escuro */
--primary-light: #fecaca     /* Vermelho Claro */
--secondary-color: #1f2937   /* Cinza Escuro */
--accent-color: #0ea5e9      /* Azul */
--success-color: #10b981     /* Verde */
--warning-color: #f59e0b     /* Laranja */
--danger-color: #ef4444      /* Vermelho */
```

## 🧩 Componentes Principais

### Navbar
- Menu responsivo
- Link ativo dinâmico
- Efeito de scroll
- Toggle para mobile

### Hero Section
- CTA prominentes
- Gradiente de fundo
- Padrão SVG animado
- Responsivo

### Cards
- Hover effect elegante
- Sombra dinâmica
- Badges de categoria

### Formulário
- Validação de campo
- Feedback visual
- Responsivo

### Footer
- Links úteis
- Informações de contato
- Social media
- Copyright

## 📋 Páginas/Seções

1. **Home/Hero** - Apresentação principal
2. **Sobre** - História e filosofia da escola
3. **Categorias** - Programas por faixa etária
4. **Depoimentos** - Comentários de pais e alunos
5. **Contato** - Formulário e informações
6. **Footer** - Links e informações legais

## 🔧 Customizações

### Cores
Edite as variáveis CSS em `src/styles/main.css`

### Conteúdo
Edite as funções em `src/components/sections.js`

### Componentes
Crie novos componentes em `src/components/`

### Funcionalidades
Adicione scripts em `src/utils/`

## 🌐 Variáveis CSS Disponíveis

```css
--primary-color      /* Cor primária */
--text-primary       /* Texto principal */
--bg-primary         /* Fundo principal */
--border-radius      /* Raio de borda padrão */
--shadow-md          /* Sombra média */
--transition-normal  /* Transição padrão */
--spacing-lg         /* Espaçamento padrão */
```

## 📝 Gulias de Contribuição

1. Siga a estrutura de pastas existente
2. Use nomes descritivos para componentes
3. Mantenha a consistência de estilo
4. Teste em dispositivos diferentes
5. Atualize este README se adicionar recursos

## 🔐 Boas Práticas Aplicadas

✅ **Modularidade** - Componentes independentes e reutilizáveis
✅ **DRY** - Don't Repeat Yourself - evitar duplicação
✅ **Semântica HTML** - Uso adequado de tags HTML5
✅ **CSS Variables** - Fácil manutenção e consistência
✅ **Mobile First** - Começando do mobile e escalando
✅ **Performance** - Otimizado com Vite
✅ **Acessibilidade** - Labels, aria-labels, etc
✅ **SEO** - Meta tags, estrutura adequada

## 📦 Build & Deploy

```bash
# Build otimizado
npm run build

# Arquivos serão gerados em ./dist
# Pronto para upload ao servidor
```

## 🤝 Suporte

Para dúvidas ou sugestões sobre o site:
- 📧 nandotudodeucerto@gmail.com
- 📞 (71) 99322-2791

## 📄 Licença

Este projeto é propriedade da Escolinha de Futebol Coração Valente.

---

**Desenvolvido com ❤️ para a Escolinha de Futebol Coração Valente**
