/**
 @fileoverview Controlador de API para la actualización de una nomina. Este archivo maneja la lógica
 para editar un registro en la base de datos a través de una solicitud PATCH. Utiliza Prisma para
 la interacción con la base de datos y un sistema de registro de eventos para seguridad.
 @module
*/

// Importaciones de módulos y librerías
import prisma from "@/config/prisma"; // Cliente de Prisma para la conexión a la base de datos.
import { generarRespuesta } from "@/utils/respuestasAlFront"; // Utilidad para estandarizar las respuestas de la API.
import registrarEventoSeguro from "@/libs/trigget"; // Función para registrar eventos de seguridad en la base de datos.
import validarEditarNomina from "@/services/nominas/validarEditarNomina"; // Servicio para validar los datos de entrada de la nomina.

/**
 Maneja las solicitudes HTTP PATCH para actualizar una nomina.
 @async
 @function PATCH
 @param {object} request - El objeto de la solicitud HTTP.
 @returns {Promise<object>} - Una respuesta HTTP en formato JSON.
*/

export async function PATCH(request) {
  try {
    // 1. Obtiene los datos del cuerpo de la solicitud (request)
    const datos = await request.json();

    // 2. Valida los datos recibidos utilizando el servicio 'validarEditarNomina'
    const validaciones = await validarEditarNomina(datos);

    // 3. Condición de validación fallida
    if (validaciones.status === "error") {
      // Registra un evento de intento fallido en la bitácora de seguridad
      await registrarEventoSeguro(request, {
        tabla: "nomina",
        accion: "INTENTO_FALLIDO",
        id_objeto: 0,
        id_usuario: validaciones?.id_usuario ? validaciones.id_usuario : 0,
        descripcion: "Validación fallida al intentar editar la nomina",
        datosAntes: null,
        datosDespues: validaciones,
      });

      // Retorna una respuesta de error con un código de estado 400 (Bad Request)
      return generarRespuesta(
        validaciones.status,
        validaciones.message,
        {},
        400,
      );
    }

    // 4. Inicia una transacción de Prisma para asegurar la integridad de los datos
    const [actualizada, nominaActualizada] = await prisma.$transaction([
      // 4.1. Actualiza la nomina en la base de datos
      prisma.nomina.update({
        where: { id: validaciones.id_nomina },
        data: validaciones.dataUpdate,
      }),

      prisma.nomina.findFirst({
        where: {
          id: validaciones.id_nomina,
          borrado: false,
        },
        select: {
          id: true,
          nombre: true,
          codigo: true,
          descripcion: true,
          tipo: true,
          frecuencia: true,
          partida: true,
          fuente: true,
          observaciones: true,
          activa: true,
          borrado: true,
          createdAt: true,
          updatedAt: true,
        },
      }),
    ]);

    // 5. Condición de error al consultar la nomina actualizada
    if (!nominaActualizada) {
      // Registra un evento de error de actualización en la bitácora
      await registrarEventoSeguro(request, {
        tabla: "nomina",
        accion: "ERROR_UPDATE_NOMINA",
        id_objeto: validaciones.id_nomina,
        id_usuario: validaciones.id_usuario,
        descripcion: "No se pudo actualizar la nomina",
        datosAntes: validaciones,
        datosDespues: actualizada,
      });

      // Retorna una respuesta de error con un código de estado 400
      return generarRespuesta(
        "error",
        "Error al consultar la nomina actualizada",
        {},
        400,
      );
    }

    // 6. Condición de éxito: la nomina se actualizó correctamente
    await registrarEventoSeguro(request, {
      tabla: "nomina",
      accion: "UPDATE_NOMINA",
      id_objeto: nominaActualizada[0]?.id,
      id_usuario: validaciones.id_usuario,
      descripcion: `Nomina actualizada con exito id: ${validaciones.id_nomina}`,
      datosAntes: datos,
      datosDespues: nominaActualizada,
    });

    // 7. Retorna una respuesta de éxito con un código de estado 201 (Created)
    return generarRespuesta(
      "ok",
      "Nomina actualizada con exito",
      { nominas: nominaActualizada },
      201,
    );
  } catch (error) {
    // 8. Manejo de errores inesperados (bloque catch)
    console.log(`Error interno actualizar nomina:`, error);

    // Registra un evento de error interno en la bitácora
    await registrarEventoSeguro(request, {
      tabla: "nomina",
      accion: "ERROR_INTERNO",
      id_objeto: 0,
      id_usuario: 0,
      descripcion: "Error inesperado al actualizar la nomina",
      datosAntes: null,
      datosDespues: error.message,
    });

    // Retorna una respuesta de error con un código de estado 500 (Internal Server Error)
    return generarRespuesta(
      "error",
      "Error interno actualizar nomina",
      {},
      500,
    );
  }
}
