# Quantum Glass — Website

Site oficial da Quantum Glass Projects LLC.
Newark, NJ · Atendendo NJ, NY, PA & CT.

---

## 📁 Estrutura de Arquivos

```
quantum-glass-site/
│
├── index.html          ← Página principal (HTML)
├── README.md           ← Este arquivo
│
├── css/
│   └── styles.css      ← Todos os estilos do site
│
├── js/
│   └── script.js       ← Funcionalidades (carrosséis, formulário, etc.)
│
└── images/
    ├── logo.png
    ├── hero-shower.jpg
    ├── why-railing.jpg
    ├── contact-shower.jpg
    │
    ├── shower-1.jpg ... shower-11.jpg   (11 fotos)
    ├── railing-1.jpg ... railing-9.jpg  (9 fotos)
    └── partition-1.jpg, partition-2.jpg (2 fotos)
```

---

## 🚀 Como Publicar o Site

### Opção 1 — Hospedagem própria (mais comum)

1. Conecte ao seu servidor via FTP, cPanel ou painel da hospedagem
2. Faça upload da pasta `quantum-glass-site/` inteira para a pasta pública (geralmente `public_html/` ou `www/`)
3. O site estará disponível em `www.quantum-glass.com`

### Opção 2 — Testar localmente antes

Abra o arquivo `index.html` direto no navegador (duplo clique).

---

## ⚙️ Configurar o Formulário de Contato (IMPORTANTE)

Por padrão, o formulário está em **modo demo** — funciona, mas não envia emails ainda.

### Como ativar (5 minutos):

1. Acesse https://formspree.io e crie uma conta grátis usando o email **contact@quantum-glass.com**
2. Confirme o email (eles mandam um link de verificação)
3. No painel, clique em **"+ New Form"** e dê um nome (ex: "Quantum Glass Quotes")
4. Você vai receber uma URL tipo: `https://formspree.io/f/xyzabc123`
5. Copie só a parte final: `xyzabc123`
6. Abra o arquivo `index.html` em um editor de texto
7. Procure a linha:
   ```html
   <form id="quoteForm" action="https://formspree.io/f/YOUR_FORM_ID" method="POST">
   ```
8. Troque `YOUR_FORM_ID` pelo seu código:
   ```html
   <form id="quoteForm" action="https://formspree.io/f/xyzabc123" method="POST">
   ```
9. Salve e faça upload novamente do `index.html`

✅ Pronto! Toda vez que alguém enviar o formulário, você recebe um email no contact@quantum-glass.com com nome, telefone, email e descrição do projeto.

**Plano grátis:** 50 envios por mês.

---

## ✏️ Como Editar o Site

### Trocar textos
Abra `index.html` e procure o texto que quer mudar.

### Trocar fotos
1. Coloque a nova foto na pasta `images/` com o mesmo nome (ex: `shower-1.jpg`)
2. Ou troque o caminho no HTML, ex: `<img src="images/shower-1.jpg">` → `<img src="images/nova-foto.jpg">`

### Adicionar mais fotos na galeria
1. Coloque a foto nova em `images/` (ex: `shower-12.jpg`)
2. No `index.html`, dentro do carrossel correspondente, adicione mais um bloco `<div class="carousel-slide">`
3. No `js/script.js`, atualize o número total na linha:
   ```js
   shower: { idx: 0, total: 12 },  // mude para 13
   ```

### Mudar cores
Abra `css/styles.css` e procure a seção `:root` no topo. Troque os valores `--blue`, `--blue-sky`, etc.

### Mudar telefone, email ou website
Use Find & Replace no `index.html`:
- Telefone: `(973) 558-6246` e `19735586246` (sem formatação no `tel:` e WhatsApp)
- Email: `contact@quantum-glass.com`
- Site: `www.quantum-glass.com`

---

## 📞 Contato

- **Telefone / WhatsApp:** (973) 558-6246
- **Email:** contact@quantum-glass.com
- **Website:** www.quantum-glass.com
- **Localização:** Newark, NJ

---

© 2025 Quantum Glass Projects LLC · All Rights Reserved
