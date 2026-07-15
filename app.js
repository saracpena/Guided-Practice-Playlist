import express from "express";
import playlist from "#db/playlist";

const app = express();

app.get("/", (req, res) => {
  res.send("You've reached the Playlist API!");
});

app.get("/playlist", (req, res) => {
  res.send(playlist);
});

app.get("/playlist/:index", (req, res) => {
  const index = Number(req.params.index);
  const song = playlist[index];

  if (song === undefined) {
    return res
      .status(404)
      .send("That song does not exist in the playlist.");
  }

  res.send(song);
});

export default app;