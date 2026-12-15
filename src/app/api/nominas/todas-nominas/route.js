/**
 @fileoverview Controlador de API para la consulta de todos los tipos de nominas.
 Este archivo maneja la lógica para obtener todos los registros de las nominas en la base de datos
 a través de una solicitud GET.
 Utiliza Prisma para la interacción con la base de datos y un servicio de validación previo.
 @module
*/

// Importaciones de módulos y librerías
import prisma from "@/config/prisma"; // Cliente de Prisma para la conexión a la base de datos.
import { generarRespuesta } from "@/utils/respuestasAlFront"; // Utilidad para estandarizar las respuestas de la API.
import validarConsultarTodasNominas from "@/services/nominas/validarConsultarTodasNominas"; // Servicio para validar la consulta de todas las nominas.

/**
 Maneja las solicitudes HTTP GET para obtener todas las nominas activas.
 @async
 @function GET
 @returns {Promise<object>} - Una respuesta HTTP en formato JSON con las nominas obtenidas o un error.
*/
export async function GET() {
  try {
    // 1. Valida la operación de consulta utilizando el servicio correspondiente
    const validaciones = await validarConsultarTodasNominas();

    // 2. Condición de validación fallida
    if (validaciones.status === "error") {
      // Retorna una respuesta de error con un código de estado 400 (Bad Request)
      return generarRespuesta(
        validaciones.status,
        validaciones.message,
        {},
        400,
      );
    }

    // 3. Consulta todas las nominas no borradas en la base de datos
    const todasNominas = await prisma.nomina.findMany({
      where: {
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
    });

    // 4. Condición de error si no se obtuvieron registros
    if (!todasNominas) {
      return generarRespuesta("error", "Error, al consultar nominas", {}, 400);
    }

    // 5. Condición de éxito: se encontraron todas las nominas
    return generarRespuesta(
      "ok",
      "Todas las nominas",
      {
        nominas: todasNominas,
      },
      201,
    );
  } catch (error) {
    // 6. Manejo de errores inesperados (bloque catch)
    console.log(`Error interno consultar todas las nominas:`, error);

    // Retorna una respuesta de error con un código de estado 500 (Internal Server Error)
    return generarRespuesta(
      "error",
      "Error interno consultar todas las nominas",
      {},
      500,
    );
  }
}
