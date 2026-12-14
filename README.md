# Mentora Dani

Plataforma educativa para aprendizagem guiada em Matemática no 5º ano.

Protótipo estático de uma plataforma de Matemática para o 5º ano, com:

- Jornada de atividades
- Mediação em etapas pela Mentora Dani
- Síntese do que a criança já sabe e do que construiu
- Registro básico de tentativas no navegador
- Visão simples da professora

## Executar localmente

```bash
cd mentora-dani
python3 -m http.server 4173
```

Acesse `http://localhost:4173`.

## Publicar no site

Envie os arquivos `index.html`, `styles.css` e `app.js` para a hospedagem estática. Eles podem ser usados em um hospedagem como GitHub Pages, Netlify, Vercel ou em um servidor comum.

## Dados

Esta versão não possui servidor, login ou banco de dados. Os registros ficam no `localStorage` do navegador e não representam um sistema seguro para produção com dados de crianças.

Antes de publicar com alunos reais, implemente:

- Login de responsável, professora e criança
- Consentimento e política de privacidade
- Banco de dados com controle de acesso
- Criptografia e retenção limitada dos dados
- Registro das atividades por turma e aluno
- Auditoria das respostas geradas pela Dani

## BNCC

Os códigos exibidos no protótipo são rótulos pedagógicos iniciais. Confirme ano, objeto de conhecimento e descrição oficial na versão vigente da BNCC antes do uso em sala ou do lançamento público.
