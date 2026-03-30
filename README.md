# Netflix Clone - Seleção de Perfil

Uma página web responsiva inspirada na interface de seleção de perfis da Netflix, com funcionalidade de dark e light mode.

## Funcionalidades

- **Interface responsiva**: Adapta-se perfeitamente a dispositivos móveis, tablets e desktops
- **Dark/Light Mode**: Alternância entre temas escuro (padrão Netflix) e claro
- **Acessibilidade**: Elementos semânticos HTML5 e suporte a leitores de tela
- **Animações suaves**: Transições e efeitos hover nos perfis
- **Persistência de tema**: Salva a preferência do usuário no localStorage

## Como usar

1. Abra o arquivo `index.html` em qualquer navegador moderno
2. Clique no botão de sol/lua (☀️/🌙) no canto superior direito para alternar entre os temas
3. A preferência será salva automaticamente e mantida nas próximas visitas

## Estrutura dos arquivos

- `index.html` - Estrutura HTML semântica
- `style.css` - Estilos responsivos com suporte a dark/light mode
- `script.js` - Funcionalidade JavaScript para alternância de temas
- `assets/` - Pasta com imagens dos perfis

## Tecnologias utilizadas

- HTML5 semântico
- CSS3 com Grid e Flexbox
- JavaScript vanilla (ES6+)
- Media Queries para responsividade
- localStorage para persistência

## Breakpoints responsivos

- **Mobile pequeno**: até 480px (1 coluna)
- **Mobile/tablet pequeno**: 481px - 768px (2 colunas)
- **Tablet**: 769px - 1024px (2 colunas)
- **Desktop pequeno**: 1025px - 1440px (2 colunas)
- **Desktop grande**: 1441px+ (2 colunas)

## Compatibilidade

Compatível com todos os navegadores modernos que suportam:
- CSS Grid
- ES6+ JavaScript
- localStorage
- Media Queries