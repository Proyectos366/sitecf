import { createAsyncThunk } from "@reduxjs/toolkit";
import axios from "axios";

// Thunk para obtener todas las nominas con manejo de errores
export const fetchNominas = createAsyncThunk(
  "nominas/fetchNominas",
  async (_, { rejectWithValue }) => {
    try {
      const response = await axios.get("/api/nominas/todas-nominas");
      return response.data.nominas;
    } catch (error) {
      // Puedes personalizar el mensaje de error según tus necesidades
      return rejectWithValue(
        error.response?.data?.message || "Error al obtener los nominas",
      );
    }
  },
);
