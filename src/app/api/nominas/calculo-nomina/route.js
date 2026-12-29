import prisma from "@/config/prisma";
import { generarRespuesta } from "@/utils/respuestasAlFront";
import obtenerDatosUsuarioToken from "@/services/obtenerDatosUsuarioToken";
import registrarEventoSeguro from "@/libs/trigget";

function decimalANumero(valor) {
  return valor === null || valor === undefined ? 0 : Number(valor.toString());
}

function redondear(valor) {
  return Math.round((valor + Number.EPSILON) * 100) / 100;
}

function normalizar(valor) {
  return String(valor ?? "")
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .trim()
    .toLowerCase();
}

function validarPermiso(validaciones) {
  if (validaciones.status === "error") return validaciones;
  if (validaciones.id_rol !== 1 && validaciones.id_rol !== 2) {
    return {
      status: "error",
      message: "Error, usuario no tiene permisos",
    };
  }
  if (!validaciones.id_institucion) {
    return {
      status: "error",
      message: "Error, el usuario no pertenece a una institución",
    };
  }
  return null;
}

export async function GET(request) {
  try {
    const validaciones = await obtenerDatosUsuarioToken();
    const errorPermiso = validarPermiso(validaciones);
    if (errorPermiso) {
      return generarRespuesta(errorPermiso.status, errorPermiso.message, {}, 403);
    }

    const { searchParams } = new URL(request.url);
    const idNomina = searchParams.get("id_nomina")
      ? Number(searchParams.get("id_nomina"))
      : null;
    if (idNomina !== null && (!Number.isInteger(idNomina) || idNomina <= 0)) {
      return generarRespuesta("error", "Nómina inválida", {}, 400);
    }

    const nominas = await prisma.nomina.findMany({
      where: {
        id_institucion: validaciones.id_institucion,
        borrado: false,
      },
      orderBy: { nombre: "asc" },
      select: { id: true, nombre: true, codigo: true, activa: true },
    });
    if (idNomina !== null && !nominas.some((item) => item.id === idNomina)) {
      return generarRespuesta("error", "Nómina no encontrada", {}, 404);
    }

    const fechaActual = new Date();
    const empleados = await prisma.usuario.findMany({
      where: {
        borrado: false,
        MiembrosInstitucion: {
          some: { id: validaciones.id_institucion },
        },
        periodosLaborales: {
          some: {
            id_institucion: validaciones.id_institucion,
          },
        },
      },
      orderBy: [{ apellido: "asc" }, { nombre: "asc" }],
      select: {
        id: true,
        cedula: true,
        nombre: true,
        nombre_dos: true,
        apellido: true,
        apellido_dos: true,
        periodosLaborales: {
          where: {
            id_institucion: validaciones.id_institucion,
          },
          orderBy: { fecha_inicio: "desc" },
          take: 1,
          select: {
            id: true,
            fecha_inicio: true,
            fecha_fin: true,
            tipo_personal: true,
            grupo_grado: true,
            subcategoria: true,
            nivel_academico: true,
            computa_antiguedad: true,
            cargos: { select: { id: true, nombre: true } },
          },
        },
        cargasFamiliares: {
          where: {
            activo: true,
            borrado: false,
            id_institucion: validaciones.id_institucion,
          },
          select: { parentesco: true, activo: true },
        },
      },
    });

    const tipoPeriodo = searchParams.get("tipo_periodo") || "todos";
    const anio = Number(searchParams.get("anio") || fechaActual.getFullYear());
    const segmento = Number(searchParams.get("segmento") || 1);
    const idEmpleado = searchParams.get("id_usuario")
      ? Number(searchParams.get("id_usuario"))
      : null;
    const estadoRecibo = searchParams.get("estado") || "";
    const recibosWhere = {
      id_institucion: validaciones.id_institucion,
      borrado: false,
      ...(idNomina === null ? {} : { id_nomina: idNomina }),
      ...(idEmpleado === null ? {} : { id_usuario: idEmpleado }),
      ...(estadoRecibo ? { estado: estadoRecibo } : {}),
    };
    if (!Number.isInteger(anio) || anio < 2000 || anio > 2200) {
      return generarRespuesta("error", "Año de consulta inválido", {}, 400);
    }
    if (idEmpleado !== null && (!Number.isInteger(idEmpleado) || idEmpleado <= 0)) {
      return generarRespuesta("error", "Empleado inválido", {}, 400);
    }
    if (tipoPeriodo !== "todos") {
      let inicioMes;
      let cantidadMeses;
      if (tipoPeriodo === "mes" && segmento >= 1 && segmento <= 12) {
        inicioMes = segmento - 1;
        cantidadMeses = 1;
      } else if (tipoPeriodo === "trimestre" && segmento >= 1 && segmento <= 4) {
        inicioMes = (segmento - 1) * 3;
        cantidadMeses = 3;
      } else if (tipoPeriodo === "semestre" && segmento >= 1 && segmento <= 2) {
        inicioMes = (segmento - 1) * 6;
        cantidadMeses = 6;
      } else if (tipoPeriodo === "anio") {
        inicioMes = 0;
        cantidadMeses = 12;
      } else {
        return generarRespuesta("error", "Período de consulta inválido", {}, 400);
      }
      recibosWhere.fecha_inicio = {
        gte: new Date(Date.UTC(anio, inicioMes, 1)),
        lt: new Date(Date.UTC(anio, inicioMes + cantidadMeses, 1)),
      };
    }

    const recibos = await prisma.reciboNomina.findMany({
      where: {
        ...recibosWhere,
      },
      orderBy: { createdAt: "desc" },
      select: {
        id: true,
        periodo: true,
        estado: true,
        id_usuario: true,
        empleado: {
          select: {
            id: true,
            cedula: true,
            nombre: true,
            nombre_dos: true,
            apellido: true,
            apellido_dos: true,
          },
        },
        nomina: { select: { id: true, nombre: true, codigo: true } },
        neto_pagar: true,
        total_asignaciones: true,
        total_deducciones: true,
        fecha_inicio: true,
        fecha_fin: true,
        fecha_pago: true,
        createdAt: true,
      },
    });
    const resumen = recibos.reduce(
      (total, recibo) => ({
        recibos: total.recibos + 1,
        asignaciones: total.asignaciones + decimalANumero(recibo.total_asignaciones),
        deducciones: total.deducciones + decimalANumero(recibo.total_deducciones),
        neto: total.neto + decimalANumero(recibo.neto_pagar),
      }),
      { recibos: 0, asignaciones: 0, deducciones: 0, neto: 0 },
    );

    return generarRespuesta("ok", "Datos de cálculo obtenidos", {
      nomina: idNomina === null ? null : nominas.find((item) => item.id === idNomina),
      nominas,
      empleados,
      recibos,
      resumen: {
        ...resumen,
        asignaciones: redondear(resumen.asignaciones),
        deducciones: redondear(resumen.deducciones),
        neto: redondear(resumen.neto),
      },
    }, 200);
  } catch (error) {
    console.log("Error interno consultar cálculo nómina:", error);
    return generarRespuesta("error", "Error interno consultar cálculo nómina", {}, 500);
  }
}

export async function POST(request) {
  try {
    const validaciones = await obtenerDatosUsuarioToken();
    const errorPermiso = validarPermiso(validaciones);
    if (errorPermiso) {
      return generarRespuesta(errorPermiso.status, errorPermiso.message, {}, 403);
    }

    const datos = await request.json();
    const idNomina = Number(datos.id_nomina);
    const idUsuario = Number(datos.id_usuario);
    const fechaInicio = new Date(datos.fecha_inicio);
    const fechaFin = datos.fecha_fin ? new Date(datos.fecha_fin) : null;
    const guardar = datos.guardar === true;

    if (!Number.isInteger(idNomina) || idNomina <= 0) {
      return generarRespuesta("error", "Nómina inválida", {}, 400);
    }
    if (!Number.isInteger(idUsuario) || idUsuario <= 0) {
      return generarRespuesta("error", "Empleado inválido", {}, 400);
    }
    if (Number.isNaN(fechaInicio.getTime()) || (fechaFin && Number.isNaN(fechaFin.getTime()))) {
      return generarRespuesta("error", "Período inválido", {}, 400);
    }
    if (fechaFin && fechaFin < fechaInicio) {
      return generarRespuesta("error", "La fecha final no puede ser anterior a la inicial", {}, 400);
    }
    if (
      datos.tasa_bcv !== undefined
      && datos.tasa_bcv !== null
      && (!Number.isFinite(Number(datos.tasa_bcv)) || Number(datos.tasa_bcv) <= 0)
    ) {
      return generarRespuesta("error", "La tasa BCV debe ser un número mayor que cero", {}, 400);
    }

    const nomina = await prisma.nomina.findFirst({
      where: {
        id: idNomina,
        id_institucion: validaciones.id_institucion,
        borrado: false,
        activa: true,
      },
    });
    if (!nomina) {
      return generarRespuesta("error", "Nómina no encontrada", {}, 404);
    }

    const empleado = await prisma.usuario.findFirst({
      where: {
        id: idUsuario,
        borrado: false,
        MiembrosInstitucion: {
          some: { id: validaciones.id_institucion },
        },
      },
      select: {
        id: true,
        cedula: true,
        nombre: true,
        nombre_dos: true,
        apellido: true,
        apellido_dos: true,
        periodosLaborales: {
          where: {
            id_institucion: validaciones.id_institucion,
            fecha_inicio: { lte: fechaFin ?? fechaInicio },
            OR: [
              { fecha_fin: null },
              { fecha_fin: { gte: fechaInicio } },
            ],
          },
          orderBy: { fecha_inicio: "desc" },
          take: 2,
          select: {
            id: true,
            fecha_inicio: true,
            fecha_fin: true,
            tipo_personal: true,
            grupo_grado: true,
            subcategoria: true,
            nivel_academico: true,
            computa_antiguedad: true,
            cargos: { select: { nombre: true } },
          },
        },
        cargasFamiliares: {
          where: {
            activo: true,
            borrado: false,
            id_institucion: validaciones.id_institucion,
          },
          select: { parentesco: true },
        },
      },
    });
    if (!empleado) {
      return generarRespuesta("error", "Empleado no encontrado", {}, 404);
    }

    const periodoLaboral = empleado.periodosLaborales[0];
    if (!periodoLaboral) {
      return generarRespuesta("error", "El empleado no tiene un período laboral registrado", {}, 400);
    }
    if (empleado.periodosLaborales.length > 1) {
      return generarRespuesta(
        "error",
        "El empleado tiene períodos laborales superpuestos en las fechas seleccionadas",
        {},
        409,
      );
    }
    const subcategoria = periodoLaboral.subcategoria
      ? normalizar(periodoLaboral.subcategoria)
      : null;
    const tabuladores = await prisma.tabulador.findMany({
      where: {
        activo: true,
        borrado: false,
        OR: [
          { id_institucion: validaciones.id_institucion },
          { id_institucion: null },
        ],
        fecha_inicio: { lte: fechaFin ?? fechaInicio },
        AND: [
          { OR: [{ fecha_fin: null }, { fecha_fin: { gte: fechaInicio } }] },
        ],
      },
      orderBy: { fecha_inicio: "desc" },
      select: {
        id: true,
        id_institucion: true,
        tipo_personal: true,
        grupo_grado: true,
        subcategoria: true,
        sueldo_base: true,
      },
    });

    const coincideTabulador = (registro) =>
      normalizar(registro.tipo_personal) === normalizar(periodoLaboral.tipo_personal)
      && normalizar(registro.grupo_grado) === normalizar(periodoLaboral.grupo_grado)
      && (subcategoria
        ? normalizar(registro.subcategoria) === subcategoria
        : !registro.subcategoria)
    ;
    const tabulador = tabuladores.find(
      (registro) =>
        registro.id_institucion === validaciones.id_institucion
        && coincideTabulador(registro),
    ) ?? tabuladores.find(
      (registro) => registro.id_institucion === null && coincideTabulador(registro),
    );
    if (!tabulador) {
      return generarRespuesta("error", "No existe un tabulador vigente para el período laboral del empleado", {}, 400);
    }

    const configuraciones = await prisma.configuracionPrima.findMany({
      where: {
        activo: true,
        borrado: false,
        OR: [
          { id_institucion: validaciones.id_institucion },
          { id_institucion: null },
        ],
        fecha_inicio: { lte: fechaFin ?? fechaInicio },
        AND: [
          { OR: [{ fecha_fin: null }, { fecha_fin: { gte: fechaInicio } }] },
        ],
      },
      orderBy: { fecha_inicio: "desc" },
      select: {
        id: true,
        id_institucion: true,
        tipo: true,
        nombre: true,
        criterio: true,
        rango_min: true,
        rango_max: true,
        tipo_valor: true,
        valor: true,
        moneda: true,
      },
    });

    const sueldoBase = decimalANumero(tabulador.sueldo_base);
    const nivelAcademico = normalizar(periodoLaboral.nivel_academico);
    const configuracionPorInstitucion = (configuracionesFiltro) =>
      configuraciones.find(
        (config) =>
          config.id_institucion === validaciones.id_institucion
          && configuracionesFiltro(config),
      ) ?? configuraciones.find(
        (config) =>
          config.id_institucion === null
          && configuracionesFiltro(config),
      );
    const primaProfesionalizacionConfig = configuracionPorInstitucion((config) =>
      normalizar(config.tipo) === "profesionalizacion"
      && normalizar(config.criterio) === nivelAcademico
    );

    const inicioAntiguedad = periodoLaboral.fecha_inicio;
    const referenciaAntiguedad = fechaFin ?? fechaInicio;
    const yearAntiguedad = periodoLaboral.computa_antiguedad
      ? Math.max(0, Math.floor((referenciaAntiguedad - new Date(inicioAntiguedad)) / (365.2425 * 24 * 60 * 60 * 1000)))
      : 0;
    const primaAntiguedadConfig = configuracionPorInstitucion((config) =>
      normalizar(config.tipo) === "antiguedad"
      && (config.rango_min === null || yearAntiguedad >= config.rango_min)
      && (config.rango_max === null || yearAntiguedad <= config.rango_max)
    );

    const hijos = empleado.cargasFamiliares.filter((carga) =>
      ["hijo", "hija"].includes(normalizar(carga.parentesco))
    ).length;
    const primaHijosConfig = configuracionPorInstitucion((config) =>
      normalizar(config.tipo) === "hijos"
      && (config.rango_min === null || hijos >= config.rango_min)
      && (config.rango_max === null || hijos <= config.rango_max)
    );

    const cestaticketConfig = configuracionPorInstitucion((config) =>
      normalizar(config.tipo) === "cestaticket"
    );

    function calcularPrima(config) {
      if (!config) return 0;
      const valor = decimalANumero(config.valor);
      if (normalizar(config.tipo_valor) === "porcentaje") {
        return redondear(sueldoBase * (valor / 100));
      }
      return redondear(valor);
    }

    let cestaticket = calcularPrima(cestaticketConfig);
    if (normalizar(cestaticketConfig?.moneda) === "usd") {
      const tasaBcv = datos.tasa_bcv === undefined || datos.tasa_bcv === null
        ? Number.NaN
        : Number(datos.tasa_bcv);
      if (!Number.isFinite(tasaBcv) || tasaBcv <= 0) {
        return generarRespuesta("error", "Indique una tasa BCV válida para calcular el cestaticket", {}, 400);
      }
      cestaticket = redondear(cestaticket * tasaBcv);
    }

    const otrasAsignaciones = redondear(Number(datos.otras_asignaciones || 0));
    const otrasDeducciones = redondear(Number(datos.otras_deducciones || 0));
    if (
      !Number.isFinite(otrasAsignaciones)
      || !Number.isFinite(otrasDeducciones)
      || otrasAsignaciones < 0
      || otrasDeducciones < 0
    ) {
      return generarRespuesta("error", "Los montos manuales no son válidos", {}, 400);
    }
    const tasaIvss = datos.tasa_ivss === undefined ? 4 : Number(datos.tasa_ivss);
    const tasaFaov = datos.tasa_faov === undefined ? 1 : Number(datos.tasa_faov);
    const tasaRpe = datos.tasa_rpe === undefined ? 0.5 : Number(datos.tasa_rpe);
    if (
      !Number.isFinite(tasaIvss)
      || !Number.isFinite(tasaFaov)
      || !Number.isFinite(tasaRpe)
      || tasaIvss < 0
      || tasaFaov < 0
      || tasaRpe < 0
      || tasaIvss > 100
      || tasaFaov > 100
      || tasaRpe > 100
    ) {
      return generarRespuesta("error", "Las tasas de deducción no son válidas", {}, 400);
    }
    const deduccionIvss = redondear(sueldoBase * (tasaIvss / 100));
    const deduccionFaov = redondear(sueldoBase * (tasaFaov / 100));
    const deduccionRpe = redondear(sueldoBase * (tasaRpe / 100));

    const primaProfesionalizacion = calcularPrima(primaProfesionalizacionConfig);
    const primaAntiguedad = calcularPrima(primaAntiguedadConfig);
    const primaHijos = calcularPrima(primaHijosConfig);
    const totalAsignaciones = redondear(
      sueldoBase
      + primaProfesionalizacion
      + primaAntiguedad
      + primaHijos
      + cestaticket
      + otrasAsignaciones
    );
    const totalDeducciones = redondear(
      deduccionIvss
      + deduccionFaov
      + deduccionRpe
      + otrasDeducciones
    );
    const netoPagar = redondear(totalAsignaciones - totalDeducciones);
    if (netoPagar < 0) {
      return generarRespuesta("error", "Las deducciones superan las asignaciones", {}, 400);
    }

    const periodo = datos.periodo
      ? String(datos.periodo).trim()
      : `${fechaInicio.toISOString().slice(0, 7)}`;
    if (!periodo || periodo.length > 32) {
      return generarRespuesta("error", "Código del período inválido", {}, 400);
    }
    const fechaPago = datos.fecha_pago ? new Date(datos.fecha_pago) : null;
    if (fechaPago && Number.isNaN(fechaPago.getTime())) {
      return generarRespuesta("error", "Fecha de pago inválida", {}, 400);
    }

    const resultado = {
      periodo,
      estado: "BORRADOR",
      cargo_nombre: periodoLaboral.cargos?.nombre ?? null,
      tipo_personal: periodoLaboral.tipo_personal,
      grupo_grado: periodoLaboral.grupo_grado,
      nivel_academico: periodoLaboral.nivel_academico,
      year_antiguedad: yearAntiguedad,
      cantidad_hijos: hijos,
      tasa_bcv: datos.tasa_bcv === undefined || datos.tasa_bcv === null
        ? null
        : Number(datos.tasa_bcv),
      sueldo_base: sueldoBase,
      prima_profesionalizacion: primaProfesionalizacion,
      prima_antiguedad: primaAntiguedad,
      prima_hijos: primaHijos,
      cestaticket,
      otras_asignaciones: otrasAsignaciones,
      deduccion_ivss: deduccionIvss,
      deduccion_faov: deduccionFaov,
      deduccion_rpe: deduccionRpe,
      otras_deducciones: otrasDeducciones,
      total_asignaciones: totalAsignaciones,
      total_deducciones: totalDeducciones,
      neto_pagar: netoPagar,
      observaciones: datos.observaciones ? String(datos.observaciones).trim() : null,
      detalle_extra: JSON.stringify({
        tabulador: {
          id: tabulador.id,
          id_institucion: tabulador.id_institucion,
          tipo_personal: tabulador.tipo_personal,
          grupo_grado: tabulador.grupo_grado,
          subcategoria: tabulador.subcategoria,
          sueldo_base: decimalANumero(tabulador.sueldo_base),
        },
        configuraciones_primas: {
          profesionalizacion: primaProfesionalizacionConfig
            ? {
                id: primaProfesionalizacionConfig.id,
                nombre: primaProfesionalizacionConfig.nombre,
                tipo_valor: primaProfesionalizacionConfig.tipo_valor,
                valor: decimalANumero(primaProfesionalizacionConfig.valor),
              }
            : null,
          antiguedad: primaAntiguedadConfig
            ? {
                id: primaAntiguedadConfig.id,
                nombre: primaAntiguedadConfig.nombre,
                tipo_valor: primaAntiguedadConfig.tipo_valor,
                valor: decimalANumero(primaAntiguedadConfig.valor),
              }
            : null,
          hijos: primaHijosConfig
            ? {
                id: primaHijosConfig.id,
                nombre: primaHijosConfig.nombre,
                tipo_valor: primaHijosConfig.tipo_valor,
                valor: decimalANumero(primaHijosConfig.valor),
              }
            : null,
          cestaticket: cestaticketConfig
            ? {
                id: cestaticketConfig.id,
                nombre: cestaticketConfig.nombre,
                tipo_valor: cestaticketConfig.tipo_valor,
                valor: decimalANumero(cestaticketConfig.valor),
                moneda: cestaticketConfig.moneda,
              }
            : null,
        },
        periodo_laboral_id: periodoLaboral.id,
        tasas_deduccion: {
          ivss: tasaIvss,
          faov: tasaFaov,
          rpe: tasaRpe,
        },
      }),
    };

    let recibo = null;
    if (guardar) {
      recibo = await prisma.$transaction(async (transaction) => {
        const reciboExistente = await transaction.reciboNomina.findUnique({
          where: {
            id_usuario_id_nomina_periodo: {
              id_usuario: idUsuario,
              id_nomina: idNomina,
              periodo,
            },
          },
        });
        if (
          reciboExistente
          && normalizar(reciboExistente.estado) !== "borrador"
        ) {
          throw new Error("RECIBO_NO_EDITABLE");
        }

        return transaction.reciboNomina.upsert({
          where: {
            id_usuario_id_nomina_periodo: {
              id_usuario: idUsuario,
              id_nomina: idNomina,
              periodo,
            },
          },
          update: {
            ...resultado,
            fecha_inicio: fechaInicio,
            fecha_fin: fechaFin ?? fechaInicio,
            fecha_pago: fechaPago,
            id_creador: validaciones.id_usuario,
            id_institucion: validaciones.id_institucion,
            borrado: false,
          },
          create: {
            ...resultado,
            fecha_inicio: fechaInicio,
            fecha_fin: fechaFin ?? fechaInicio,
            fecha_pago: fechaPago,
            id_usuario: idUsuario,
            id_creador: validaciones.id_usuario,
            id_nomina: idNomina,
            id_institucion: validaciones.id_institucion,
          },
        });
      });
    }

    if (recibo) {
      await registrarEventoSeguro(request, {
        tabla: "reciboNomina",
        accion: "CALCULAR_RECIBO_NOMINA",
        id_objeto: recibo.id,
        id_usuario: validaciones.id_usuario,
        descripcion: `Recibo de nómina ${periodo} guardado para el empleado ${idUsuario}`,
        datosDespues: {
          id_usuario: idUsuario,
          id_nomina: idNomina,
          id_institucion: validaciones.id_institucion,
          total_asignaciones: totalAsignaciones,
          total_deducciones: totalDeducciones,
          neto_pagar: netoPagar,
        },
      });
    }

    return generarRespuesta(
      "ok",
      guardar ? "Cálculo de nómina guardado" : "Cálculo de nómina realizado",
      {
        calculo: resultado,
        recibo: recibo ? { id: recibo.id, periodo: recibo.periodo, estado: recibo.estado } : null,
        empleado: {
          id: empleado.id,
          nombreCompleto: [empleado.nombre, empleado.nombre_dos, empleado.apellido, empleado.apellido_dos]
            .filter(Boolean).join(" "),
          cedula: empleado.cedula,
        },
      },
      guardar ? 201 : 200,
    );
  } catch (error) {
    if (error.message === "RECIBO_NO_EDITABLE") {
      return generarRespuesta(
        "error",
        "El recibo ya fue aprobado o pagado y no se puede recalcular",
        {},
        409,
      );
    }
    console.log("Error interno calcular nómina:", error);
    return generarRespuesta("error", "Error interno calcular nómina", {}, 500);
  }
}
