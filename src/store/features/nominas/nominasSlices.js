// features/nominas/nominasSlice.js
import { createSlice } from "@reduxjs/toolkit";
import { fetchNominas } from "@/store/features/nominas/thunks/todasNominas";
import { crearNomina } from "@/store/features/nominas/thunks/crearNomina";
import { actualizarNomina } from "@/store/features/nominas/thunks/actualizarNomina";
import { eliminarRestaurarNomina } from "@/store/features/nominas/thunks/eliminarRestaurarNomina";

const nominasSlice = createSlice({
  name: "nominas",
  initialState: {
    nominas: [],
    loading: false,
    error: null,
  },
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchNominas.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchNominas.fulfilled, (state, action) => {
        state.loading = false;
        state.nominas = action.payload;
      })
      .addCase(fetchNominas.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message;
      })
      .addCase(crearNomina.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(crearNomina.fulfilled, (state, action) => {
        state.loading = false;
        state.nominas.push(action.payload);
      })
      .addCase(crearNomina.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error;
      })
      .addCase(actualizarNomina.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(actualizarNomina.fulfilled, (state, action) => {
        state.loading = false;
        const index = state.nominas.findIndex(
          (nomina) => nomina.id === action.payload.id,
        );
        if (index !== -1) {
          state.nominas[index] = action.payload;
        }
      })
      .addCase(actualizarNomina.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error;
      })
      .addCase(eliminarRestaurarNomina.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(eliminarRestaurarNomina.fulfilled, (state, action) => {
        state.loading = false;
        const nominaActualizado = action.payload;

        const index = state.nominas.findIndex(
          (u) => u.id === nominaActualizado.id,
        );
        if (index !== -1) {
          state.nominas[index] = nominaActualizado;
        }
      })
      .addCase(eliminarRestaurarNomina.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      });
  },
});

export default nominasSlice.reducer;
