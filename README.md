# Vitrine IA — loja de afiliados

Site estático profissional, pronto para GitHub Pages. Inclui vitrine responsiva, busca, ordenação, cartões de produto, links de afiliado, página de transparência e painel local para preparar novos produtos.

## O que já está configurado

- 7 links de afiliado Shopee fornecidos pelo proprietário.
- Layout responsivo para celular e computador.
- Busca e ordenação por nome.
- Botões que abrem a oferta na Shopee.
- Aviso de transparência sobre afiliados.
- Painel `admin.html` para adicionar produtos e exportar `products.js`.

**Atenção:** os 7 links curtos não revelam de forma confiável os nomes, fotos e preços dos produtos. Por isso, a loja não inventa esses dados: os cartões estão identificados temporariamente como Produto Shopee 01–07. Edite `assets/js/products.js` com os dados confirmados. Ainda faltam 3 links para completar 10 produtos reais.

## Publicar no GitHub Pages

1. Crie um repositório público no GitHub, por exemplo `vitrine-ia`.
2. Extraia o ZIP e envie todos os arquivos e pastas para a raiz do repositório.
3. No GitHub, abra **Settings → Pages**.
4. Em **Build and deployment**, selecione **Deploy from a branch**.
5. Selecione `main` e `/ (root)` e salve.
6. Aguarde o GitHub publicar. O endereço será parecido com `https://SEU-USUARIO.github.io/vitrine-ia/`.

Não renomeie `index.html` nem mova as pastas `assets`.

## Cadastrar/editar produtos

### Método recomendado
Edite `assets/js/products.js`. Cada produto usa este formato:

```js
{
  id: "produto-08",
  title: "Nome confirmado do produto",
  description: "Descrição curta baseada nas informações reais do vendedor.",
  affiliateUrl: "https://s.shopee.com.br/SEU-LINK",
  image: "https://URL-PUBLICA-DA-IMAGEM.jpg",
  category: "Shopee",
  emoji: "✦"
}
```

A imagem é opcional. Use uma URL HTTPS pública e tenha autorização para utilizar a imagem. Não copie preço ou avaliações sem conferir a página do vendedor.

### Pelo painel
Abra `admin.html`, adicione o nome, link e dados confirmados. O painel salva os itens no `localStorage` do navegador atual. Clique em **Exportar products.js** e substitua `assets/js/products.js` pelo arquivo baixado; depois faça commit/push para publicar para todos.

**O painel não publica diretamente no GitHub** e os produtos adicionados nele não ficam visíveis aos demais visitantes até o arquivo ser atualizado no repositório.

## Sobre a automação por agentes de IA

GitHub Pages hospeda apenas arquivos estáticos. Ele não executa agentes, não guarda segredos e não faz scraping confiável dos links curtos da Shopee.

Para automação real, acrescente um backend separado (por exemplo, Cloudflare Workers) com:
- endpoint protegido para receber o link;
- integração com uma fonte de dados de produtos autorizada (API/feed da plataforma ou dados inseridos pelo administrador);
- provedor de IA para redigir títulos e descrições com base nos dados confirmados;
- armazenamento persistente (D1/KV ou outro banco);
- autenticação de administrador;
- mecanismo de publicação (GitHub API com token guardado exclusivamente no backend, ou banco consultado pelo site).

Não coloque chaves de API, tokens do GitHub ou credenciais em `assets/js/*.js`, HTML ou qualquer arquivo público. Não presuma que um link curto permite extrair automaticamente nome, imagem, preço ou estoque. Respeite os termos da plataforma e as regras do programa de afiliados.

## Estrutura

```text
vitrine-ia/
├── index.html
├── admin.html
├── privacidade.html
├── README.md
└── assets/
    ├── css/
    │   ├── style.css
    │   └── admin.css
    └── js/
        ├── products.js
        ├── app.js
        └── admin.js
```

## Checklist antes de divulgar

- [ ] Substituir nomes genéricos pelos nomes reais dos produtos.
- [ ] Confirmar se cada link é o seu link de afiliado correto.
- [ ] Adicionar imagens autorizadas e descrições verdadeiras.
- [ ] Testar todos os links no celular.
- [ ] Inserir seus dados de contato e identificação comercial, se aplicável.
- [ ] Conferir regras atuais do programa de afiliados e obrigações legais aplicáveis.
