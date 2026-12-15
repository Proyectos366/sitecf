/**
 @fileoverview Función utilitaria para validar los datos necesarios antes de realizar una operación
 de edición de una nomina en la base de datos. @module services/nominas/validarEditarNomina
*/

import prisma from "@/config/prisma"; // Cliente Prisma para interactuar con la base de datos
import retornarRespuestaFunciones from "@/utils/respuestasValidaciones"; // Utilidad para generar respuestas estandarizadas
import obtenerDatosUsuarioToken from "@/services/obtenerDatosUsuarioToken"; // Función para obtener los datos del usuario activo
import validarCamposEditarNomina from "@/services/nominas/validarCamposEditarNomina"; // Función para validar los campos de entrada de la nomina

/**
 Valida los campos y la lógica de negocio para editar una nomina.
 @async
 @function validarEditarNomina
 @param {string} nombre - El nuevo nombre de la nomina.
 @param {string} descripcion - La nueva descripción de la nomina.
 @param {number} id_nomina - El ID de la nomina a editar.
 @returns {Promise<Response>} Respuesta estructurada con el resultado de la validación.
*/

export default async function validarEditarNomina(datos) {
  try {
    // 1. Obtener y validar el correo del usuario desde el token.
    const validaciones = await obtenerDatosUsuarioToken();

    // 2. Si el token es inválido, se retorna un error.
    if (validaciones.status === "error") {
      return retornarRespuestaFunciones(
        validaciones.status,
        validaciones.message,
      );
    }

    // 3. Validar los campos de entrada utilizando la funcion validarCamposEditarNomina.
    const validandoCampos = validarCamposEditarNomina(datos);

    // 4. Si los campos no son válidos, se retorna un error.
    if (validandoCampos.status === "error") {
      return retornarRespuestaFunciones(
        validandoCampos.status,
        validandoCampos.message,
        {
          id_usuario: validaciones.id_usuario,
        },
      );
    }

    // 5. Verificar si ya existe otra nomina con el mismo nombre.
    const existente = await prisma.nomina.findFirst({
      where: {
        nombre: validandoCampos.nombre,
        id: {
          not: validandoCampos.id_nomina, // excluye la nomina que estás editando
        },
      },
    });

    // 6. Si se encuentra un nomina con el mismo nombre, se retorna un error.
    if (existente) {
      return retornarRespuestaFunciones(
        "error",
        "Error, el nomina ya existe",
        { id_usuario: validaciones.id_usuario },
        400,
      );
    }

    // 7. Verificar si la nomina está siendo utilizada por algún usuario.
    const nominaUsada = await prisma.nomina.count({
      where: {
        id: validandoCampos.id_nomina,
        usuarios: { some: {} },
      },
    });

    const dataUpdate =
      nominaUsada >= 1
        ? {
            descripcion: validandoCampos.descripcion,
            observaciones: validandoCampos.observaciones,
          }
        : {
            nombre: validandoCampos.nombre,
            codigo: validandoCampos.codigo,
            descripcion: validandoCampos.descripcion,
            tipo: validandoCampos.tipo,
            frecuencia: validandoCampos.frecuencia,
            partida: validandoCampos.partida,
            fuente: validandoCampos.fuente,
            observaciones: validandoCampos.observaciones,
            id_usuario: validaciones.id_usuario,
          };

    // 8. Si todas las validaciones son correctas, se consolidan y retornan los datos.
    return retornarRespuestaFunciones("ok", "Validaciones correctas", {
      id_usuario: validaciones.id_usuario,
      dataUpdate: dataUpdate,
      id_nomina: validandoCampos.id_nomina,
      nominaUsada: nominaUsada,
    });
  } catch (error) {
    // 9. Manejo de errores inesperados.
    console.log(`Error interno al editar nomina:`, error);

    // Retorna una respuesta del error inesperado
    return retornarRespuestaFunciones(
      "error",
      "Error interno al editar nomina",
    );
  }
}
