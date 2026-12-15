import { createAsyncThunk } from "@reduxjs/toolkit";
import axios from "axios";

// Thunk para crear un nueva nomina
export const crearNomina = createAsyncThunk(
  "nominas/crearNomina",
  async (data, thunkAPI) => {
    try {
      const response = await axios.post(
        "/api/nominas/crear-nomina",
        data.nuevaNomina,
      );

      const nominaCreada = response.data.nominas;

      data.notify(response.data.message);

      thunkAPI.dispatch(data.cerrarModal("confirmar"));
      return nominaCreada;
    } catch (error) {
      data.notify(error?.response?.data.message);
      const mensajeError =
        error.response?.data?.message || error.message || "Error desconocido";
      return thunkAPI.rejectWithValue(mensajeError);
    }
  },
);
