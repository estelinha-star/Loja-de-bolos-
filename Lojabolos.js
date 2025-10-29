const express = require("express");
const app = express();
app.use(express.json()); 

let bolos = [
  { id: 1, nome: "Bolo de Chocolate", preco: 45.0 },
  { id: 2, nome: "Bolo de Cenoura com Cobertura", preco: 40.0 },
  { id: 3, nome: "Bolo de Morango", preco: 50.0 },
  { id: 4, nome: "Bolo de Leite Ninho", preco: 55.0 },
];


app.get("/bolos", (req, res) => {
  res.json(bolos);
});


app.get("/bolos/primeiro", (req, res) => {
  res.json(bolos[0]);
});


app.get("/bolos/ultimo", (req, res) => {
  res.json(bolos[bolos.length - 1]);
});


app.get("/bolos/quantidade", (req, res) => {
  res.json({ quantidade: bolos.length });
});


app.get("/bolos/estatisticas", (req, res) => {
  const media = bolos.reduce((soma, b) => soma + b.preco, 0) / bolos.length;
  res.json({ mediaPreco: Number(media.toFixed(2)) });
});


app.get("/bolos/:id", (req, res) => {
  const id = parseInt(req.params.id);
  const bolo = bolos.find((b) => b.id === id);
  if (!bolo) return res.status(404).json({ erro: "Bolo não encontrado" });
  res.json(bolo);
});


app.get("/bolos/filtro/preco/:valor", (req, res) => {
  const valor = parseFloat(req.params.valor);
  const filtrados = bolos.filter((b) => b.preco <= valor);
  res.json(filtrados);
});




app.post("/bolos", (req, res) => {
  const { nome, preco } = req.body;
  if (!nome || preco === undefined)
    return res.status(400).json({ erro: "Campos 'nome' e 'preco' são obrigatórios" });

  const novo = { id: bolos.length + 1, nome, preco: parseFloat(preco) };
  bolos.push(novo);
  res.status(201).json(novo);
});


app.post("/bolos/lote", (req, res) => {
  if (!Array.isArray(req.body))
    return res.status(400).json({ erro: "Envie uma lista de bolos" });

  const novos = req.body.map((b, i) => ({
    id: bolos.length + i + 1,
    nome: b.nome,
    preco: parseFloat(b.preco),
  }));

  bolos.push(...novos);
  res.status(201).json(novos);
});




app.put("/bolos/:id", (req, res) => {
  const id = parseInt(req.params.id);
  const index = bolos.findIndex((b) => b.id === id);

  if (index === -1) return res.status(404).json({ erro: "Bolo não encontrado" });

  const { nome, preco } = req.body;
  if (!nome || preco === undefined)
    return res.status(400).json({ erro: "Campos 'nome' e 'preco' são obrigatórios" });

  bolos[index] = { id, nome, preco: parseFloat(preco) };
  res.json(bolos[index]);
});




app.delete("/bolos/:id", (req, res) => {
  const id = parseInt(req.params.id);
  const existe = bolos.some((b) => b.id === id);

  if (!existe) return res.status(404).json({ erro: "Bolo não encontrado" });

  bolos = bolos.filter((b) => b.id !== id);
  res.json({ mensagem: "Bolo removido com sucesso" });
});



const PORT = 3000;
app.listen(PORT, () =>
  console.log(` Servidor da Loja de Bolos rodando na porta ${PORT}`)
);

