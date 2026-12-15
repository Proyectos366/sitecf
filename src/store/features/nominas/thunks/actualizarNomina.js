import { createAsyncThunk } from "@reduxjs/toolkit";
import axios from "axios";

// Thunk para editar una nueva nomina
export const actualizarNomina = createAsyncThunk(
  "nominas/actualizarNomina",
  async (data, thunkAPI) => {
    try {
      const response = await axios.patch(
        "/api/nominas/actualizar-datos-nomina",
        data.updateNomina,
      );

      const nominasUpdate = response.data.nominas;

      data.notify(response.data.message);

      thunkAPI.dispatch(data.cerrarModal("confirmarCambios"));

      return nominasUpdate;
    } catch (error) {
      data.notify(error?.response?.data.message);
      const mensajeError =
        error.response?.data?.message || error.message || "Error desconocido";
      return thunkAPI.rejectWithValue(mensajeError);
    }
  },
);
