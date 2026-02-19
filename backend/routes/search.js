const express = require("express");
const router = express.Router();

const catalogo = require("../data/catalogo");

router.get("/", (req, res) => {
  try {

    const q = req.query.q || "";
    const category = req.query.category;
    const min = parseFloat(req.query.min);
    const max = parseFloat(req.query.max);
    const tags = req.query.tags;
    const sort = req.query.sort || "relevance";

    // Validar page
    const pageRaw = parseInt(req.query.page);
    const page = pageRaw > 0 ? pageRaw : 1;

    //  Validar limit con máximo
    const limitRaw = parseInt(req.query.limit);
    const limit = Math.min(limitRaw || 10, 50);

    // Validar longitud de búsqueda
    if (q.length > 100) {
      return res.status(400).json({
        error: "La búsqueda es demasiado larga (máximo 100 caracteres)"
      });
    }

    // Validar rango precio
    if (!isNaN(min) && !isNaN(max) && min > max) {
      return res.status(400).json({
        error: "El precio mínimo no puede ser mayor que el máximo"
      });
    }

    let results = [...catalogo];

    // Búsqueda simple
    if (q.trim() !== "") {
      const texto = q.toLowerCase();

      results = results.filter(item =>
        item.title.toLowerCase().includes(texto) ||
        item.description.toLowerCase().includes(texto) ||
        item.tags.some(tag => tag.includes(texto))
      );
    }

    // Categoría
    if (category) {
      results = results.filter(item => item.category === category);
    }

    // Rango precio
    if (!isNaN(min)) {
      results = results.filter(item => item.price >= min);
    }

    if (!isNaN(max)) {
      results = results.filter(item => item.price <= max);
    }

    // fecha
    if (req.query.from) {
      const fromDate = new Date(req.query.from);
      fromDate.setHours(0, 0, 0, 0);
      results = results.filter(item => new Date(item.date) >= fromDate);
    }

    if (req.query.to) {
      const toDate = new Date(req.query.to);
      toDate.setHours(23, 59, 59, 999);
      results = results.filter(item => new Date(item.date) <= toDate);
    }

    // Tags
    if (tags) {
      const tagsArray = tags.split(",");
      results = results.filter(item =>
        tagsArray.some(tag => item.tags.includes(tag))
      );
    }

    // Ordenamiento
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
    const totalPages = Math.ceil(total / limit);

    // Paginación
    const start = (page - 1) * limit;
    const paginated = results.slice(start, start + limit);

    res.json({
      query: q,
      total,
      totalPages,
      page,
      limit,
      items: paginated
    });

  } catch (error) {
    res.status(500).json({
      error: "Error interno del servidor"
    });
  }
});


module.exports = router;
