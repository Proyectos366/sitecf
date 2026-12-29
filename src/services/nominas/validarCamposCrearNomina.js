import ValidarCampos from "@/services/ValidarCampos";
import retornarRespuestaFunciones from "@/utils/respuestasValidaciones";

/**
  Valida todos los campos necesarios para crear una nomina. Aplica validaciones
  individuales para cada campo y retorna una respuesta consolidada.
  @function validarCamposCrearNomina
  @param {string} nombre - Nombre de la nomina.
  @param {string} descripcion - Descripción de la nomina.
  @param {string} codigo - Código de la nomina.
  @param {string} tipo - Tipo de la nomina.
  @param {string} frecuencia - Frecuencia de la nomina.
  @returns {Object} Objeto con estado, mensaje y datos validados o error.
*/

export default function validarCamposCrearNomina(datos) {
  try {
    const {
      nombre,
      codigo,
      descripcion,
      tipo,
      frecuencia,
      activa,
    } = datos;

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
    if (typeof activa !== "boolean") {
      return retornarRespuestaFunciones(
        "error",
        "Error, estado operativo inválido",
      );
    }

    if (validarNombre.status === "error") return validarNombre;
    if (validarCodigo.status === "error") return validarCodigo;
    if (validarDescripcion.status === "error") return validarDescripcion;
    if (validarTipo.status === "error") return validarTipo;
    if (validarFrecuencia.status === "error") return validarFrecuencia;

    return retornarRespuestaFunciones("ok", "Campos validados", {
      nombre: validarNombre.nombre,
      codigo: validarCodigo.texto,
      descripcion: validarDescripcion.texto,
      tipo: validarTipo.texto,
      frecuencia: validarFrecuencia.texto,
      activa,
    });
  } catch (error) {
    console.log(`Error interno campos crear nomina:`, error);

    return retornarRespuestaFunciones(
      "error",
      "Error interno campos crear nomina",
    );
  }
}
