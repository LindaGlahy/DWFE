# Ficha 08 - Gestão de séries

Aplicação Vue 3 + Vue Router 4 (Options API) com autenticação simulada.

## Conta admin inicial (fictícia)

- Email: `admin@series.pt`
- Palavra-passe: `admin123`

As contas de utilizador normal são criadas na página de registo (`/register`).

## Dados guardados

| Chave | Storage | Conteúdo |
|---|---|---|
| `ficha08_utilizadores` | localStorage | contas |
| `ficha08_series` | localStorage | catálogo de séries |
| `ficha08_vistas` | localStorage | séries vistas por utilizador |
| `ficha08_sessao` | sessionStorage | id do utilizador autenticado |
