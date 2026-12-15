import { createAsyncThunk } from "@reduxjs/toolkit";
import axios from "axios";

export const eliminarRestaurarNomina = createAsyncThunk(
  "nominas/eliminarRestaurarNomina",
  async (data, thunkAPI) => {
    try {
      const response = await axios.patch(
        `/api/nominas/${!data.estado ? "eliminar" : "restaurar"}-nomina`,
        {
          id_nomina: data.id_nomina,
          estado: data.estado,
        },
      );

      return response?.data?.nominas;
    } catch (error) {
      return thunkAPI.rejectWithValue(
        error?.response?.data?.message ||
          `Error al ${data.estado === true ? "eliminar" : "restaurar"} nomina`,
      );
    }
  },
);
