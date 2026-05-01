const express = require("express");
const noteModel = require("./models/note.model");

const app = express();

app.use(express.json());

app.get("/notes", async (req, res) => {
  const notes = await noteModel.find().select("title description");
  //   res.send(notes);
  res.status(200).json({
    message: "Notes fetched successfully",
    notes: notes,
  });
});

app.post("/notes", async (req, res) => {
  const data = req.body;
  await noteModel.create({
    title: data.title,
    description: data.description,
  });

  res.status(201).json({
    message: "Note created",
  });
});

app.delete("/notes/:id", async (req, res) => {
  const id = req.params.id;
  await noteModel.findByIdAndDelete(id);

  res.status(200).json({
    message: "Note deleted successfully",
  });
});

app.patch("/notes/:id", async (req, res) => {
  const id = req.params.id;
  const updateNote = req.body;
  await noteModel.findByIdAndUpdate(id, updateNote);

  res.status(200).json({
    message: "Note updated succesfully",
  })
});

module.exports = app;
