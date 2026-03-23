import express from "express"
import cors from "cors"
import fs from "fs"

const app = express()

app.use(cors())
app.use(express.json())

const movies = JSON.parse(fs.readFileSync("./Movies.json"))

app.get("/", (req, res) => {
  res.send("Movie API running")
})

app.get("/api/movies", (req, res) => {
  res.json(movies)
})

app.get("/api/movies/:id", (req, res) => {

  const movie = movies.find(
    m => m.id === parseInt(req.params.id)
  )

  if (!movie) {
    return res.status(404).json({ message: "Movie not found" })
  }

  res.json(movie)
})

app.listen(5000, () => {
  console.log("Server running on port 5000")
})