/**
 @fileoverview Controlador de API para restaurar (o marcar como restaurado) una nomina del
 sistema. Este endpoint valida los datos recibidos, actualiza el estado de restauración en la base
 de datos, registra eventos de auditoría y retorna el perfil actualizado de la nomina. Utiliza
 Prisma como ORM y servicios personalizados para validación y respuesta estandarizada.
 @module api/nominas/restaurarNomina
*/

import prisma from "@/config/prisma"; // Cliente Prisma para interactuar con la base de datos
import { generarRespuesta } from "@/utils/respuestasAlFront"; // Utilidad para generar respuestas HTTP estandarizadas
import validarRestaurarNomina from "@/services/nominas/validarRestaurarNomina"; // Servicio para validar la restauración de la nomina
import registrarEventoSeguro from "@/libs/trigget"; // Servicio para registrar eventos de auditoría

/**
 Maneja las solicitudes HTTP PATCH para restaurar (lógicamente) una nomina.
 Valida los datos recibidos, actualiza el campo `borrado` en la base de datos
 y retorna una respuesta estructurada con el perfil actualizado de la nomina.
 @async
 @function PATCH
 @param {Request} request - Solicitud HTTP con el estado de restauración y el ID de la nomina.
 @returns {Promise<Response>} Respuesta HTTP con la nomina actualizada o un mensaje de error.
*/

export async function PATCH(request) {
  try {
    // 1. Extrae los datos del cuerpo de la solicitud
    const { estado, id_nomina } = await request.json();

    // 2. Ejecuta la validación de los datos recibidos
    const validaciones = await validarRestaurarNomina(estado, id_nomina);

    // 3. Si la validación falla, registra el intento fallido y retorna error 400
    if (validaciones.status === "error") {
      await registrarEventoSeguro(request, {
        tabla: "nomina",
        accion: "INTENTO_FALLIDO_RESTAURAR",
        id_objeto: 0,
        id_usuario: validaciones.id_usuario,
        descripcion: "Validacion fallida al restaurar nomina",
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

    // 4. Ejecuta transacción: actualiza el estado de restauracion y consulta la nomina actualizada
    const [restaurandoNomina, nominaActualizada] = await prisma.$transaction([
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

    // 5. Si no se obtiene el nomina o la actualización falla, registra el error y retorna
    if (!restaurandoNomina || !nominaActualizada) {
      await registrarEventoSeguro(request, {
        tabla: "nomina",
        accion: "ERROR_DELETE_NOMINA",
        id_objeto: 0,
        id_usuario: validaciones.id_usuario,
        descripcion: "No se pudo restaurar la nomina",
        datosAntes: null,
        datosDespues: {
          restaurandoNomina,
          nominaActualizada,
        },
      });

      return generarRespuesta("error", "Error, al restaurar nomina", {}, 400);
    }

    // 6. Registro exitoso del evento y retorno de la nomina actualizada
    await registrarEventoSeguro(request, {
      tabla: "nomina",
      accion: "RESTAURAR_NOMINA",
      id_objeto: nominaActualizada.id,
      id_usuario: validaciones.id_usuario,
      descripcion: "Nomina restaurada con exito",
      datosAntes: null,
      datosDespues: {
        restaurandoNomina,
        nominaActualizada,
      },
    });

    // 7. Retorna una respuesta exitosa con el nomina actualizado
    return generarRespuesta(
      "ok",
      "Nomina restaurada correctamente",
      {
        nominas: nominaActualizada,
      },
      200,
    );
  } catch (error) {
    // 8. Manejo de errores inesperados
    console.log(`Error interno restaurar nomina:`, error);

    await registrarEventoSeguro(request, {
      tabla: "nomina",
      accion: "ERROR_INTERNO_RESTAURAR",
      id_objeto: 0,
      id_nomina: 0,
      descripcion: "Error inesperado al restaurar nomina",
      datosAntes: null,
      datosDespues: error.message,
    });

    // Retorna una respuesta de error con un código de estado 500 (Internal Server Error)
    return generarRespuesta(
      "error",
      "Error, interno restaurar nomina",
      {},
      500,
    );
  }
}
