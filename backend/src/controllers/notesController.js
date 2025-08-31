import Note from "../models/Note.js";

// export function getAllNotes(req, res) {
//     res.status(200).send("You got 200 notes.");
// }

export async function getAllNotes(_, res) {
    try {
        const notes = await Note.find().sort({createdAt: -1}); //-1 will sort in desc order (newest First)
        res.status(200).json(notes);
    }
    catch(error) {
        console.error("Error in getAllNotes controller", error);
        res.status(500).json({message: "Internal Server Error"});
    }
}

export async function getAllNoteById(req, res) {
    try {
        const notes = await Note.findById(req.params.id);
        if (!notes) return res.status(404).json({message: "Note Not Found"});
        
        res.status(200).json(notes);
    }
    catch(error) {
        console.error("Error in getAllNotesById controller", error);
        res.status(500).json({message: "Internal Server Error"});
    }
}

export async function createNote(req, res){
    try {
        const {title, content} = req.body;
        const newNote = new Note({title, content});

        const savedNote = await newNote.save();
        res.status(201).json({savedNote});
    }
    catch (error){
        console.error("Error in createNote Controller", error);
        res.status(500).json({message: "Internal server error"});
    }
}



export async function updateNote(req, res){
    try {
        const {title, content} = req.body;
        const updatedNote = await Note.findByIdAndUpdate(req.params.id, {title, content}, {new: true});
        if (!updatedNote) return res.status(404).json({message: "Notes Not Found"});
        res.status(200).json({updatedNote});
    }
    catch(error) {
        console.error("Error in updateNote Controller", error);
        res.status(500).json({mesage: "Internal Server error"});
    }
}

export async function deleteNote(req, res){
    try {
        const {title, content} = req.body;
        const deletedNote = await Note.findByIdAndDelete(req.params.id);
        if(!deletedNote) return res.status(404).json({message: "Note not found"});
        res.status(200).json({message: "Note deleted Successfully"});
    }catch(error) {
        console.error("Error in deleteNote Controller", error);
        res.status(500).json({mesage: "Internal Server error"});
    }
}
