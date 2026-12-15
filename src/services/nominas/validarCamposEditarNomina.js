import ValidarCampos from "@/services/ValidarCampos";
import retornarRespuestaFunciones from "@/utils/respuestasValidaciones";

/**
  Valida todos los campos necesarios para editar una nomina. Aplica validaciones
  individuales para cada campo y retorna una respuesta consolidada.
  @function validarCamposEditarNomina
  @param {string} nombre - Nombre de la nomina.
  @param {string} descripcion - Descripción de la nomina.
  @param {string} codigo - Código de la nomina.
  @param {string} tipo - Tipo de la nomina.
  @param {string} frecuencia - Frecuencia de la nomina.
  @param {string} partida - Partida de la nomina.
  @param {string} fuente - Fuente de la nomina.
  @param {string} observaciones - Observaciones adicionales de la nomina.
  @param {number} id_nomina - ID de la nomina a editar.
  @returns {Object} Objeto con estado, mensaje y datos validados o error.
*/

export default function validarCamposEditarNomina(datos) {
  try {
    const {
      nombre,
      codigo,
      descripcion,
      tipo,
      frecuencia,
      partida,
      fuente,
      observaciones,
      id_nomina,
    } = datos;

    const validarIdNomina = ValidarCampos.validarCampoId(id_nomina, "nomina");
    const validarNombre = ValidarCampos.validarCampoNombre(nombre);
    const validarCodigo = ValidarCampos.validarCampoTexto(codigo, "código");
    const validarDescripcion = ValidarCampos.validarCampoTexto(
      descripcion,
      "descripción",
    );
    const validarTipo = ValidarCampos.validarCampoTexto(tipo, "tipo");
    const validarFrecuencia = ValidarCampos.validarCampoTexto(
      frecuencia,
      "frecuencia",
    );
    const validarPartida = ValidarCampos.validarCampoTexto(partida, "partida");
    const validarFuente = ValidarCampos.validarCampoTexto(fuente, "fuente");
    const validarObservaciones = ValidarCampos.validarCampoTexto(
      observaciones,
      "observaciones",
    );

    if (validarIdNomina.status === "error") return validarIdNomina;
    if (validarNombre.status === "error") return validarNombre;
    if (validarCodigo.status === "error") return validarCodigo;
    if (validarDescripcion.status === "error") return validarDescripcion;
    if (validarTipo.status === "error") return validarTipo;
    if (validarFrecuencia.status === "error") return validarFrecuencia;
    if (validarPartida.status === "error") return validarPartida;
    if (validarFuente.status === "error") return validarFuente;
    if (validarObservaciones.status === "error") return validarObservaciones;

    return retornarRespuestaFunciones("ok", "Campos validados", {
      id_nomina: validarIdNomina.id,
      nombre: validarNombre.nombre,
      codigo: validarCodigo.texto,
      descripcion: validarDescripcion.texto,
      tipo: validarTipo.texto,
      frecuencia: validarFrecuencia.texto,
      partida: validarPartida.texto,
      fuente: validarFuente.texto,
      observaciones: validarObservaciones.texto,
    });
  } catch (error) {
    console.log(`Error interno campos editar nomina:`, error);

    return retornarRespuestaFunciones(
      "error",
      "Error interno campos editar nomina",
    );
  }
}
