# Novo site da BRISA — Tabacaria, no padrão BAB Studio

## O que encontrei

- **Loja atual (tabacaria-bianca):** site da BRISA — Tabacaria (Titanzinho, Fortaleza/CE) com vitrine, busca e categorias, sacola, estimativa de frete por CEP, pedido pelo WhatsApp com desconto e painel em /admin. Hoje é uma demonstração: produtos, pedidos e ajustes ficam salvos só no navegador de quem abre, sem login e sem pagamento. As fotos dos produtos estão hospedadas fora do projeto e não vêm junto.
- **Referência (BAB Studio):** fundo de concreto quente (quase preto ou areia clara), laranja vivo como única cor de destaque, títulos grandes e pesados em Urbanist, botões e cartões em forma de pílula, formas fluidas de pincel, nada de degradê, tema claro e escuro sempre juntos.

## O que vou assumir (me diga se quiser mudar)

- **Nome:** continua BRISA — Tabacaria, com o slogan "Das praias pro seu rolê".
- **Fechamento do pedido:** pelo WhatsApp, como hoje. O pedido passa a ficar registrado de verdade no painel. Pagamento no site fica como etapa futura.
- **Blog:** você escreve e publica pelo painel. Eu deixo os primeiros artigos prontos.

## Visual

- Linguagem do BAB Studio aplicada à BRISA: base de concreto quente, laranja de amanhecer como destaque, pílulas, traços fluidos de onda, textos curtos e diretos. Tema claro e escuro.
- **Logo nova:** um símbolo próprio que une sol, onda e fumaça em um traço só de pincel, com o nome BRISA em letra pesada. Vou gerar 3 propostas para você escolher antes de aplicar no site, na aba do navegador e nos compartilhamentos.
- Fotos novas de produto e de capa geradas no mesmo clima (praia, luz laranja), para substituir as que não vieram.
- A homenagem a Iemanjá no fim da página é mantida, redesenhada no novo traço.

## Páginas

```text
/                    Início: capa, destaques da loja, últimos artigos, WhatsApp
/loja                Vitrine com busca e categorias
/loja/produto        Página de cada produto
/blog                Lista de artigos por tema
/blog/artigo         Artigo + comentários
/entrar              Entrar e criar conta
/redefinir-senha     Trocar a senha pelo link do e-mail
/minha-conta         Dados e pedidos do cliente
/admin               Painel (só administradores)
```

Aviso 18+ na entrada do site, como hoje.

## Loja

- Vitrine, busca, categorias, sacola e estimativa de frete por CEP mantidas.
- Produtos, preços e ajustes da loja passam a valer para todos os visitantes, não só no seu navegador.
- Pedido pelo WhatsApp com a mensagem pronta e o desconto configurável; cada pedido fica registrado no painel com status (Novo, Em atendimento, Separando, Concluído, Cancelado).
- O total do pedido é calculado no servidor a partir dos preços cadastrados, nunca pelo navegador do cliente.

## Painel (/admin)

- Acesso só com login de administrador (hoje é aberto a qualquer pessoa).
- Resumo, produtos (criar, editar, remover, foto), pedidos e status, ajustes de WhatsApp, desconto e frete.
- Novo: artigos do blog (escrever, publicar, despublicar) e moderação de comentários (ocultar ou apagar).

## Blog

- Artigos iniciais, com foco em cuidado com as peças e uso responsável:
  - Como limpar bong de vidro
  - Como limpar piteira de vidro
  - Como bolar: passo a passo para iniciantes
  - Seda, piteira e filtro: qual escolher
  - Como escolher e cuidar do dichavador
  - Como guardar para manter o frescor
- Cada artigo indica produtos da loja relacionados.
- **Comentários:** todo mundo lê; só quem tem conta e está logado comenta. Quem não está logado vê um convite para entrar. Cada pessoa pode apagar o próprio comentário; o administrador pode apagar qualquer um.

## Contas

- Cadastro com e-mail e senha, com confirmação por e-mail e recuperação de senha.
- Cada conta tem um nome de exibição, usado nos comentários.
- No início da construção vou pedir o e-mail que deve ser o administrador.

## Ordem de construção

1. Ligar o Lovable Cloud e criar a estrutura de dados e de contas.
2. Identidade visual: propostas de logo, cores, tipografia, fotos.
3. Início e loja (vitrine, produto, sacola, pedido pelo WhatsApp).
4. Contas e painel protegido.
5. Blog, artigos iniciais e comentários.
6. Conferência em computador e celular, nos temas claro e escuro.

## Detalhes técnicos

- A origem é um projeto Manus (React, Express, tRPC, Drizzle/MySQL, login Manus). O login Manus e o servidor dele não são trazidos; a única tabela é `users`, sem registros exportados e sem uso pela loja, então não há dados a migrar. A loja é reconstruída em TanStack Start, com rotas próprias em vez de âncoras.
- Lovable Cloud, tabelas: `profiles` (nome de exibição), `user_roles` (admin), `products`, `shop_settings`, `orders`, `order_items`, `posts`, `comments`. RLS em todas.
  - Leitura pública: produtos disponíveis, artigos publicados, comentários visíveis, ajustes públicos da loja.
  - `comments`: inserir só autenticado com `user_id = auth.uid()`; apagar pelo autor ou admin.
  - Escrita em produtos, artigos, ajustes e status de pedido: só admin, verificado no servidor por `has_role`.
  - Pedidos: criados por função de servidor que recalcula subtotal, desconto e frete a partir do banco; o cliente logado vê os seus, o admin vê todos.
- Login por e-mail e senha (Supabase Auth do Cloud), com página `/redefinir-senha`. `/admin` e `/minha-conta` sob layout protegido; a checagem de papel acontece também em cada função de servidor.
- Artigos ficam no banco, não em arquivos de código. Fotos de produto em armazenamento do Cloud; imagens geradas como assets.
- Cada página com título, descrição e imagem de compartilhamento próprios; sitemap com loja e blog.
- Testes para as regras: cálculo do total do pedido (desconto e frete) e bloqueio de comentário sem login.

## Ideias opcionais

- Pagamento no site (cartão ou Pix).
- Cálculo de frete real por transportadora.
- Controle de estoque.
- Login com Google.
