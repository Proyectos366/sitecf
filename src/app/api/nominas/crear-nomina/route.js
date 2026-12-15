/**
 @fileoverview Controlador de API para la creación de una nomina. Este archivo maneja la lógica
 para registrar una nueva nomina en la base de datos a través de una solicitud POST. Utiliza Prisma
 para interactuar con la base de datos, un sistema de validación para verificar los datos de entrada
 y un mecanismo de registro de eventos para mantener una bitácora de seguridad.
 @module
*/

// Importaciones de módulos y librerías
import prisma from "@/config/prisma"; // Cliente de Prisma para la conexión a la base de datos.
import { generarRespuesta } from "@/utils/respuestasAlFront"; // Utilidad para estandarizar las respuestas de la API.
import validarCrearNomina from "@/services/nominas/validarCrearNomina"; // Servicio para validar los datos de entrada de la nomina.
import registrarEventoSeguro from "@/libs/trigget"; // Función para registrar eventos de seguridad en la base de datos.

/**
 Maneja las solicitudes HTTP POST para crear una nueva nomina.
 @async
 @function POST
 @param {object} request - El objeto de la solicitud HTTP (Next.js Request basado en Web API).
 @returns {Promise<object>} - Una respuesta HTTP en formato JSON con el resultado de la operación.
*/

export async function POST(request) {
  try {
    // 1. Obtiene los datos del cuerpo de la solicitud (request)
    const datos = await request.json();

    // 2. Valida los datos recibidos utilizando el servicio 'validarCrearNomina'
    const validaciones = await validarCrearNomina(datos);

    // 3. Condición de validación fallida
    if (validaciones.status === "error") {
      // Registra un evento de intento fallido en la bitácora de seguridad
      await registrarEventoSeguro(request, {
        tabla: "nomina",
        accion: "INTENTO_FALLIDO_NOMINA",
        id_objeto: 0,
        id_usuario: validaciones.id_usuario,
        descripcion: "Validación fallida al intentar crear una nomina",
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

    // 4. Crea una nueva nomina en la base de datos utilizando Prisma
    const [nominaCreada, nominaNueva] = await prisma.$transaction([
      prisma.nomina.create({
        data: {
          nombre: validaciones.nombre,
          codigo: validaciones.codigo,
          descripcion: validaciones.descripcion,
          tipo: validaciones.tipo,
          frecuencia: validaciones.frecuencia,
          partida: validaciones.partida,
          fuente: validaciones.fuente,
          observaciones: validaciones.observaciones,
          id_usuario: validaciones.id_usuario,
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

    // 5. Condición de error al crear la nomina en la base de datos
    if (!nominaCreada) {
      // Registra un evento de error en la bitácora
      await registrarEventoSeguro(request, {
        tabla: "nomina",
        accion: "ERROR_CREAR_NOMINA",
        id_objeto: 0,
        id_usuario: validaciones.id_usuario,
        descripcion: "No se pudo crear la nomina",
        datosAntes: null,
        datosDespues: nominaCreada,
      });

      // Retorna una respuesta de error con un código de estado 400
      return generarRespuesta("error", "Error, no se creo la nomina", {}, 400);
    }

    // 6. Condición de éxito: el nomina se creó correctamente
    // Registra un evento de creación exitosa en la bitácora
    await registrarEventoSeguro(request, {
      tabla: "nomina",
      accion: "CREAR_NOMINA",
      id_objeto: nominaCreada.id,
      id_usuario: validaciones.id_usuario,
      descripcion: "Nomina creada con exito",
      datosAntes: null,
      datosDespues: nominaCreada,
    });

    // Retorna una respuesta de éxito con un código de estado 201 (Created)
    return generarRespuesta(
      "ok",
      "Nomina creada con exito",
      { nominas: nominaNueva },
      201,
    );
  } catch (error) {
    // 7. Manejo de errores inesperados (bloque catch)
    console.log(`Error interno crear nomina:`, error);

    // Registra un evento de error interno en la bitácora
    await registrarEventoSeguro(request, {
      tabla: "nomina",
      accion: "ERROR_INTERNO",
      id_objeto: 0,
      id_usuario: 0,
      descripcion: "Error inesperado al crear nomina",
      datosAntes: null,
      datosDespues: error.message,
    });

    // Retorna una respuesta de error con un código de estado 500 (Internal Server Error)
    return generarRespuesta("error", "Error interno crear nomina", {}, 500);
  }
}
