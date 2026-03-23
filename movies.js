const express = require("express");
const router = express.Router();

const movies = require("../Movies.json");

router.get("/movies", (req, res) => {
  res.json(movies);
});

router.get("/movies/:id", (req, res) => {

  const movie = movies.find(
    m => m.id === parseInt(req.params.id)
  );

  if (!movie) {
    return res.status(404).json({message:"Movie not found"});
  }

  res.json(movie);
  console.log(movies);
  
});

module.exports = router;