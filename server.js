const express = require("express");
const cors = require("cors");

const app = express();
app.use(cors());
app.use(express.json());
app.use(express.static("public"));

const port = 5000;

let notes = [];
let id = 1;

app.post("/api/notes", (req, res) => {
    const {title, content} = req.body;

    if( !title || !content){
        return res.status(400).json({message: "Title and content required!"});

    }

    const newNote = {
        id: id++,
        title,
        content,
        createdAt: new Date()
    };

    notes.push(newNote);

    res.status(201).json(newNote);

});

app.get("/api/notes", (req, res) => {
    res.status(200).json(notes);
});


app.get("/api/notes/:id", (req, res) => {
    const note = notes.find(n=> n.id == req.params.id);

    if(!note){
        return res.status(404).json({message: "Note not found"});
    }

    note.title = req.body.title || note.title;
    note.content = req.body.content || note.content;

    res.status(200).json(note);
});

app.delete("/api/notes/:id", (req, res) => {
    const noteExists = notes.find(n=> n.id == req.params.id);

    if(!noteExists){
        return res.status(404).json({message: "Note does not exist"});
    }

    notes = notes.filter(n=> n.id != req.params.id)

    res.status(200).json({message: "Note was deleted"})

});

app.listen(port, ()=>{
    console.log(`Server running on http://localhost:${port}`);

});