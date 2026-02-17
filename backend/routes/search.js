const express = require("express");
const router = express.Router();

const catalogo = require("../data/catalogo");

router.get("/", (req, res) => {

  const q = req.query.q || "";
  const category = req.query.category;
  const min = parseFloat(req.query.min);
  const max = parseFloat(req.query.max);
  const tags = req.query.tags;
  const sort = req.query.sort || "relevance";
  const page = parseInt(req.query.page) || 1;
  const limit = parseInt(req.query.limit) || 10;

  let results = [...catalogo];

  // 🔎 Búsqueda simple
  if (q.trim() !== "") {
    const texto = q.toLowerCase();

    results = results.filter(item =>
      item.title.toLowerCase().includes(texto) ||
      item.description.toLowerCase().includes(texto) ||
      item.tags.some(tag => tag.includes(texto))
    );
  }

  // 📂 Categoría
  if (category) {
    results = results.filter(item => item.category === category);
  }

  // 💰 Rango precio
  if (!isNaN(min)) {
    results = results.filter(item => item.price >= min);
  }

  if (!isNaN(max)) {
    results = results.filter(item => item.price <= max);
  }

  // 📅 Filtro por fecha

if (req.query.from) {
  const fromDate = new Date(req.query.from);
  fromDate.setHours(0, 0, 0, 0);

  results = results.filter(item =>
    new Date(item.date) >= fromDate
  );
}

if (req.query.to) {
  const toDate = new Date(req.query.to);
  toDate.setHours(23, 59, 59, 999);

  results = results.filter(item =>
    new Date(item.date) <= toDate
  );
}


  // 🏷 Tags múltiples
  if (tags) {
    const tagsArray = tags.split(",");
    results = results.filter(item =>
      tagsArray.some(tag => item.tags.includes(tag))
    );
  }

  // 🔀 Ordenamiento
  if (sort === "price_asc") {
    results.sort((a, b) => a.price - b.price);
  }

  if (sort === "price_desc") {
    results.sort((a, b) => b.price - a.price);
  }

  if (sort === "newest") {
    results.sort((a, b) => new Date(b.date) - new Date(a.date));
  }

  const total = results.length;

  // 📄 Paginación
  const start = (page - 1) * limit;
  const paginated = results.slice(start, start + limit);

  res.json({
    query: q,
    total,
    page,
    limit,
    items: paginated
  });
});

module.exports = router;
