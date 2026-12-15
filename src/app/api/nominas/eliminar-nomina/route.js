/**
 @fileoverview Controlador de API para eliminar (o marcar como eliminado) una nomina del
 sistema. Este endpoint valida los datos recibidos, actualiza el estado de eliminación en la base
 de datos, registra eventos de auditoría y retorna el perfil actualizado de la nomina. Utiliza
 Prisma como ORM y servicios personalizados para validación y respuesta estandarizada.
 @module api/nominas/eliminarNomina
*/

import prisma from "@/config/prisma"; // Cliente Prisma para interactuar con la base de datos
import { generarRespuesta } from "@/utils/respuestasAlFront"; // Utilidad para generar respuestas HTTP estandarizadas
import validarEliminarNomina from "@/services/nominas/validarEliminarNomina"; // Servicio para validar la eliminación de la nomina
import registrarEventoSeguro from "@/libs/trigget"; // Servicio para registrar eventos de auditoría

/**
 Maneja las solicitudes HTTP PATCH para eliminar (lógicamente) una nomina.
 Valida los datos recibidos, actualiza el campo `borrado` en la base de datos
 y retorna una respuesta estructurada con el perfil actualizado de la nomina.
 
 @async
 @function PATCH
 @param {Request} request - Solicitud HTTP con el estado de eliminación y el ID de la nomina.
 @returns {Promise<Response>} Respuesta HTTP con la nomina actualizada o un mensaje de error.
*/

export async function PATCH(request) {
  try {
    // 1. Extrae los datos del cuerpo de la solicitud
    const { estado, id_nomina } = await request.json();

    // 2. Ejecuta la validación de los datos recibidos
    const validaciones = await validarEliminarNomina(estado, id_nomina);

    // 3. Si la validación falla, registra el intento fallido y retorna error 400
    if (validaciones.status === "error") {
      await registrarEventoSeguro(request, {
        tabla: "nomina",
        accion: "INTENTO_FALLIDO_DELETE",
        id_objeto: 0,
        id_usuario: validaciones.id_usuario,
        descripcion: "Validación fallida al eliminar la nomina",
        datosAntes: null,
        datosDespues: validaciones,
      });

      return generarRespuesta(
        validaciones.status,
        validaciones.message,
        {},
        400,
      );
    }

    // 4. Ejecuta transacción: actualiza el estado de eliminación y consulta la nomina actualizada
    const [eliminandoNomina, nominaActualizado] = await prisma.$transaction([
      prisma.nomina.update({
        where: { id: validaciones.id_nomina },
        data: {
          borrado: validaciones.borrado,
        },
      }),

      prisma.nomina.findFirst({
        where: {
          id: validaciones.id_nomina,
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

    // 5. Si no se obtiene la nomina o la actualización falla, registra el error y retorna
    if (!eliminandoNomina || !nominaActualizado) {
      await registrarEventoSeguro(request, {
        tabla: "nomina",
        accion: "ERROR_DELETE_NOMINA",
        id_objeto: 0,
        id_usuario: validaciones.id_usuario,
        descripcion: "No se pudo eliminar la nomina",
        datosAntes: null,
        datosDespues: {
          eliminandoNomina,
          nominaActualizado,
        },
      });

      return generarRespuesta("error", "Error al eliminar la nomina", {}, 400);
    }

    // 6. Registro exitoso del evento y retorno de la nomina actualizada
    await registrarEventoSeguro(request, {
      tabla: "nomina",
      accion: "DELETE_NOMINA",
      id_objeto: nominaActualizado.id,
      id_usuario: validaciones.id_usuario,
      descripcion: "Nomina eliminada con exito",
      datosAntes: null,
      datosDespues: {
        eliminandoNomina,
        nominaActualizado,
      },
    });

    // 7. Retorna una respuesta exitosa con la nomina actualizada
    return generarRespuesta(
      "ok",
      "Nomina eliminada correctamente",
      {
        nominas: nominaActualizado,
      },
      200,
    );
  } catch (error) {
    // 8. Manejo de errores inesperados
    console.log(`Error interno eliminar nomina:`, error);

    await registrarEventoSeguro(request, {
      tabla: "nomina",
      accion: "ERROR_INTERNO_DELETE",
      id_objeto: 0,
      id_nomina: 0,
      descripcion: "Error inesperado al eliminar nomina",
      datosAntes: null,
      datosDespues: error.message,
    });

    // Retorna una respuesta de error con un código de estado 500 (Internal Server Error)
    return generarRespuesta("error", "Error interno eliminar nomina", {}, 500);
  }
}
