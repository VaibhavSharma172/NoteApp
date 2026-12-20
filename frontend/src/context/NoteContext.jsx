import {createContext, useState, useContext, useEffect } from "react";
import AxiosInstance from "./AxiosInstance.js";

export const NoteContext = createContext();

export const NoteProvider = ({children})=> {
const [notes, setNotes] = useState([]);
const [loading, setLoading] = useState(true);


//api ?
const getNotes = async()=> {
    setLoading(true);
    try{
        const response = await AxiosInstance.get("note/getNotes");
        console.log("response:", response.data);
        setNotes(response.data.notes || []);
    }catch(error) {
        console.error("error fetching notes", error);
        setNotes([]);
    } finally {
        setLoading(false);
    }
};

const createNote = async(note)=> {
    try {
    const res = await AxiosInstance.post("note/addNote", note);
    console.log("created note:", res.data);
    setNotes((prevNotes)=> [...prevNotes, res.data]);
    return res.data
  } catch (error) {
    console.log("error creating:", error);
    throw error;
  }
};

const updateNote = async(id, note) => {
    try {
      const response = await AxiosInstance.put(
        `note/notes/${id}`,
        note
      );

      setNotes((prevNotes) =>
        prevNotes.map((n) =>
          n._id === id ? response.data : n
        )
      );

      return response.data;

    } catch (error) {
      console.error("Error updating note:", error);
      throw error;
    }
}

const deleteNote = async(id)=> {
     try {
      await AxiosInstance.delete(
        `note/notes/${id}`
      );

      setNotes((prevNotes) =>
        prevNotes.filter((n) => n._id !== id)
      );

    } catch (error) {
      console.error("Error deleting note:", error);
      throw error;
    }
}

 useEffect(() => {
    getNotes();
  }, []);

return(
    <NoteContext.Provider value={{notes, loading, getNotes, createNote, updateNote, deleteNote}}>
 {children}   
    </NoteContext.Provider>
)
}
export const useAppContext = ()=>{
    return useContext(NoteContext)
}