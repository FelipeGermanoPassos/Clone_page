# Clone Page (Exemplo Educacional)

Este projeto demonstra como construir uma landing page moderna inspirada no layout da página inicial de grandes fabricantes, usando apenas HTML, CSS e JavaScript puros. Não utiliza marcas, textos, logotipos ou imagens proprietárias.

## Como executar

Você pode abrir o arquivo `index.html` diretamente no navegador, ou servir a pasta via um servidor HTTP simples para testar responsividade e rotas relativas:

```bash
# Dentro da pasta do projeto
python3 -m http.server 5173
# Depois, acesse: http://localhost:5173
```

## Estrutura

- `index.html`: marcação principal (nav, heróis, grid de promos e rodapé)
- `styles/main.css`: estilos responsivos (nav colante com blur, heróis, tiles, rodapé)
- `scripts/main.js`: menu mobile, acessibilidade básica (Esc, clique fora, foco)

## Customização

- Substitua as imagens de exemplo (Unsplash) nas seções de herói e tiles por seus próprios ativos.
- Ajuste a navegação, textos e CTAs diretamente no `index.html`.
- Edite variáveis no `:root` em `styles/main.css` para alterar cores, larguras e alturas.

## Observações legais

Este repositório é apenas para fins educacionais. Ele não é afiliado a nenhuma marca. Evite usar logotipos, textos e imagens proprietárias de terceiros sem permissão. Nomes de produtos e serviços citados podem ser marcas de seus respectivos proprietários.

## Próximos passos (ideias)

- Adicionar carrossel/slider acessível com rolagem horizontal e indicadores.
- Criar variações temáticas (dark/light) controladas por CSS Variables.
- Otimizar imagens (formatos modernos e `srcset`/`sizes`).
