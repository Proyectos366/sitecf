"use client";

import { useEffect, useMemo, useState } from "react";
import axios from "axios";
import { toast, ToastContainer } from "react-toastify";

import SectionTertiary from "@/components/SectionTertiary";
import Div from "@/components/padres/Div";
import Button from "@/components/padres/Button";
import P from "@/components/padres/P";
import LabelInput from "@/components/inputs/LabelInput";
import Input from "@/components/inputs/Input";

function fechaMes(valor) {
  if (!valor) return "";
  return new Date(valor).toISOString().slice(0, 10);
}

function nombreEmpleado(empleado) {
  return [
    empleado.nombre,
    empleado.nombre_dos,
    empleado.apellido,
    empleado.apellido_dos,
  ].filter(Boolean).join(" ");
}

function formatoMoneda(valor) {
  return new Intl.NumberFormat("es-VE", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(Number(valor || 0));
}

export default function CalculoNomina({ nominaInicial }) {
  const hoy = new Date();
  const [nominas, setNominas] = useState([]);
  const [empleados, setEmpleados] = useState([]);
  const [recibos, setRecibos] = useState([]);
  const [resumen, setResumen] = useState({
    recibos: 0,
    asignaciones: 0,
    deducciones: 0,
    neto: 0,
  });
  const [idNomina, setIdNomina] = useState(nominaInicial?.id ? String(nominaInicial.id) : "");
  const [idUsuario, setIdUsuario] = useState("");
  const [idNominaReporte, setIdNominaReporte] = useState("");
  const [idEmpleadoReporte, setIdEmpleadoReporte] = useState("");
  const [estadoReporte, setEstadoReporte] = useState("");
  const [tipoPeriodoReporte, setTipoPeriodoReporte] = useState("todos");
  const [anioReporte, setAnioReporte] = useState(String(hoy.getFullYear()));
  const [segmentoReporte, setSegmentoReporte] = useState("1");
  const [refrescarRecibos, setRefrescarRecibos] = useState(0);
  const [periodoRecibo, setPeriodoRecibo] = useState(
    `${hoy.getFullYear()}-${String(hoy.getMonth() + 1).padStart(2, "0")}`,
  );
  const [fechaInicio, setFechaInicio] = useState(
    new Date(hoy.getFullYear(), hoy.getMonth(), 1).toISOString().slice(0, 10),
  );
  const [fechaFin, setFechaFin] = useState(
    new Date(hoy.getFullYear(), hoy.getMonth() + 1, 0).toISOString().slice(0, 10),
  );
  const [tasaBcv, setTasaBcv] = useState("");
  const [tasaIvss, setTasaIvss] = useState("4");
  const [tasaFaov, setTasaFaov] = useState("1");
  const [tasaRpe, setTasaRpe] = useState("0.5");
  const [otrasAsignaciones, setOtrasAsignaciones] = useState("0");
  const [otrasDeducciones, setOtrasDeducciones] = useState("0");
  const [observaciones, setObservaciones] = useState("");
  const [calculo, setCalculo] = useState(null);
  const [cargando, setCargando] = useState(false);
  const [cargandoEmpleados, setCargandoEmpleados] = useState(true);

  useEffect(() => {
    let activo = true;
    const params = {
      tipo_periodo: tipoPeriodoReporte,
      anio: anioReporte,
      segmento: segmentoReporte,
    };
    if (idNominaReporte) params.id_nomina = idNominaReporte;
    if (idEmpleadoReporte) params.id_usuario = idEmpleadoReporte;
    if (estadoReporte) params.estado = estadoReporte;

    axios
      .get("/api/nominas/calculo-nomina", { params })
      .then((response) => {
        if (!activo) return;
        setNominas(response.data.nominas || []);
        setEmpleados(response.data.empleados || []);
        setRecibos(response.data.recibos || []);
        setResumen(response.data.resumen);
        setCargandoEmpleados(false);
      })
      .catch((error) => {
        toast.error(error?.response?.data?.message || "Error al consultar empleados");
        setCargandoEmpleados(false);
      });

    return () => {
      activo = false;
    };
  }, [
    anioReporte,
    estadoReporte,
    idEmpleadoReporte,
    idNominaReporte,
    refrescarRecibos,
    segmentoReporte,
    tipoPeriodoReporte,
  ]);

  const empleadoSeleccionado = useMemo(
    () => empleados.find((empleado) => String(empleado.id) === idUsuario),
    [empleados, idUsuario],
  );

  const periodoLaboral = empleadoSeleccionado?.periodosLaborales?.[0] ?? null;
  const empleadosParaFiltro = useMemo(() => {
    const empleadosUnicos = new Map(
      empleados.map((empleado) => [empleado.id, empleado]),
    );
    recibos.forEach((recibo) => {
      if (!empleadosUnicos.has(recibo.empleado.id)) {
        empleadosUnicos.set(recibo.empleado.id, recibo.empleado);
      }
    });
    return [...empleadosUnicos.values()].sort((a, b) =>
      nombreEmpleado(a).localeCompare(nombreEmpleado(b), "es"),
    );
  }, [empleados, recibos]);

  async function calcular(guardar = false) {
    if (!idNomina || !idUsuario) {
      toast.error("Seleccione una nómina y un empleado");
      return;
    }

    setCargando(true);
    try {
      const response = await axios.post("/api/nominas/calculo-nomina", {
        id_nomina: Number(idNomina),
        id_usuario: Number(idUsuario),
        fecha_inicio: fechaInicio,
        fecha_fin: fechaFin,
        periodo: periodoRecibo,
        tasa_bcv: tasaBcv === "" ? null : Number(tasaBcv),
        tasa_ivss: Number(tasaIvss),
        tasa_faov: Number(tasaFaov),
        tasa_rpe: Number(tasaRpe),
        otras_asignaciones: Number(otrasAsignaciones || 0),
        otras_deducciones: Number(otrasDeducciones || 0),
        observaciones,
        guardar,
      });
      setCalculo(response.data.calculo);
      if (guardar) {
        toast.success(response.data.message);
        setRefrescarRecibos((actual) => actual + 1);
      } else {
        toast.success("Cálculo realizado");
      }
    } catch (error) {
      toast.error(error?.response?.data?.message || "Error al calcular la nómina");
    } finally {
      setCargando(false);
    }
  }

  return (
    <SectionTertiary
      nombre="Cálculo de nómina por empleado"
      className="max-w-5xl"
    >
      <ToastContainer />

      <Div className="grid w-full grid-cols-1 gap-3 md:grid-cols-2">
        <LabelInput htmlFor="nominaCalculo" nombre="Nómina">
          <select
            id="nominaCalculo"
            value={idNomina}
            onChange={(event) => {
              setIdNomina(event.target.value);
              setIdUsuario("");
              setCalculo(null);
            }}
            className="w-full rounded-md border border-gray-300 px-2 py-2 outline-none hover:border-[#082158]"
          >
            <option value="">Seleccione una nómina</option>
            {nominas.filter((nomina) => nomina.activa).map((nomina) => (
              <option key={nomina.id} value={nomina.id}>
                {nomina.nombre} - {nomina.codigo}
              </option>
            ))}
          </select>
        </LabelInput>

        <LabelInput htmlFor="empleadoCalculo" nombre="Empleado">
          <select
            id="empleadoCalculo"
            value={idUsuario}
            onChange={(event) => {
              setIdUsuario(event.target.value);
              setCalculo(null);
            }}
            className="w-full rounded-md border border-gray-300 px-2 py-2 outline-none hover:border-[#082158]"
          >
            <option value="">Seleccione un empleado</option>
            {cargandoEmpleados && <option disabled>Cargando empleados...</option>}
            {!cargandoEmpleados && empleados.length === 0 && (
              <option disabled>No hay empleados con período laboral</option>
            )}
            {empleados.map((empleado) => (
              <option key={empleado.id} value={empleado.id}>
                {empleado.cedula} - {nombreEmpleado(empleado)}
              </option>
            ))}
          </select>
        </LabelInput>

        <LabelInput htmlFor="fechaInicioNomina" nombre="Fecha inicial">
          <Input
            type="date"
            id="fechaInicioNomina"
            value={fechaInicio}
            onChange={(event) => setFechaInicio(event.target.value)}
          />
        </LabelInput>

        <LabelInput htmlFor="fechaFinNomina" nombre="Fecha final">
          <Input
            type="date"
            id="fechaFinNomina"
            value={fechaFin}
            onChange={(event) => setFechaFin(event.target.value)}
          />
        </LabelInput>

        <LabelInput htmlFor="periodoRecibo" nombre="Código del período">
          <Input
            type="text"
            id="periodoRecibo"
            value={periodoRecibo}
            onChange={(event) => setPeriodoRecibo(event.target.value.trim())}
            placeholder="Ej.: 2026-12, 2026-T4, 2026-S2 o 2026"
            maxLength={32}
          />
        </LabelInput>

        <LabelInput htmlFor="tasaBcv" nombre="Tasa BCV">
          <Input
            type="number"
            id="tasaBcv"
            value={tasaBcv}
            onChange={(event) => setTasaBcv(event.target.value)}
            placeholder="Tasa del día"
            step="0.01"
          />
        </LabelInput>

        <LabelInput htmlFor="tasaIvss" nombre="IVSS (%)">
          <Input
            type="number"
            id="tasaIvss"
            value={tasaIvss}
            onChange={(event) => setTasaIvss(event.target.value)}
            min="0"
            max="100"
            step="0.01"
          />
        </LabelInput>

        <LabelInput htmlFor="tasaFaov" nombre="FAOV (%)">
          <Input
            type="number"
            id="tasaFaov"
            value={tasaFaov}
            onChange={(event) => setTasaFaov(event.target.value)}
            min="0"
            max="100"
            step="0.01"
          />
        </LabelInput>

        <LabelInput htmlFor="tasaRpe" nombre="RPE (%)">
          <Input
            type="number"
            id="tasaRpe"
            value={tasaRpe}
            onChange={(event) => setTasaRpe(event.target.value)}
            min="0"
            max="100"
            step="0.01"
          />
        </LabelInput>

        <LabelInput htmlFor="otrasAsignaciones" nombre="Otras asignaciones">
          <Input
            type="number"
            id="otrasAsignaciones"
            value={otrasAsignaciones}
            onChange={(event) => setOtrasAsignaciones(event.target.value)}
            min="0"
            step="0.01"
          />
        </LabelInput>

        <LabelInput htmlFor="otrasDeducciones" nombre="Otras deducciones">
          <Input
            type="number"
            id="otrasDeducciones"
            value={otrasDeducciones}
            onChange={(event) => setOtrasDeducciones(event.target.value)}
            min="0"
            step="0.01"
          />
        </LabelInput>

        <LabelInput htmlFor="observacionesNominaCalculo" nombre="Observaciones">
          <textarea
            id="observacionesNominaCalculo"
            value={observaciones}
            onChange={(event) => setObservaciones(event.target.value)}
            className="min-h-20 w-full rounded-md border border-gray-300 px-2 py-2 outline-none hover:border-[#082158]"
            maxLength={500}
          />
        </LabelInput>
      </Div>

      {periodoLaboral && (
        <Div className="grid w-full grid-cols-1 gap-2 rounded-md bg-slate-100 p-3 text-sm sm:grid-cols-2">
          <P><strong>Tipo personal:</strong> {periodoLaboral.tipo_personal}</P>
          <P><strong>Grupo/grado:</strong> {periodoLaboral.grupo_grado}</P>
          <P><strong>Nivel académico:</strong> {periodoLaboral.nivel_academico}</P>
          <P><strong>Cargo:</strong> {periodoLaboral.cargos?.nombre || "Sin cargo"}</P>
          <P><strong>Inicio laboral:</strong> {fechaMes(periodoLaboral.fecha_inicio)}</P>
        </Div>
      )}

      {empleadoSeleccionado && !periodoLaboral && (
        <P className="w-full rounded-md bg-amber-100 p-3 text-sm text-amber-900">
          El empleado no tiene un período laboral activo registrado.
        </P>
      )}

      {calculo && (
        <Div className="grid w-full grid-cols-1 gap-2 rounded-md border border-[#082158] p-3 text-sm sm:grid-cols-2">
          <P><strong>Sueldo base:</strong> BS {formatoMoneda(calculo.sueldo_base)}</P>
          <P><strong>Prima profesionalización:</strong> BS {formatoMoneda(calculo.prima_profesionalizacion)}</P>
          <P><strong>Prima antigüedad:</strong> BS {formatoMoneda(calculo.prima_antiguedad)}</P>
          <P><strong>Prima hijos:</strong> BS {formatoMoneda(calculo.prima_hijos)}</P>
          <P><strong>Cestaticket:</strong> BS {formatoMoneda(calculo.cestaticket)}</P>
          <P><strong>Otras asignaciones:</strong> BS {formatoMoneda(calculo.otras_asignaciones)}</P>
          <P><strong>IVSS:</strong> BS {formatoMoneda(calculo.deduccion_ivss)}</P>
          <P><strong>FAOV:</strong> BS {formatoMoneda(calculo.deduccion_faov)}</P>
          <P><strong>RPE:</strong> BS {formatoMoneda(calculo.deduccion_rpe)}</P>
          <P><strong>Otras deducciones:</strong> BS {formatoMoneda(calculo.otras_deducciones)}</P>
          <P><strong>Total asignaciones:</strong> BS {formatoMoneda(calculo.total_asignaciones)}</P>
          <P><strong>Total deducciones:</strong> BS {formatoMoneda(calculo.total_deducciones)}</P>
          <P className="text-base sm:col-span-2">
            <strong>Neto a pagar:</strong> BS {formatoMoneda(calculo.neto_pagar)}
          </P>
        </Div>
      )}

      <Div className="flex w-full flex-col gap-2 sm:flex-row sm:justify-end">
        <Button
          type="button"
          onClick={() => calcular(false)}
          disabled={cargando}
          className="rounded-md border border-[#082158] px-4 py-2 text-[#082158]"
        >
          Calcular
        </Button>
        <Button
          type="button"
          onClick={() => calcular(true)}
          disabled={cargando}
          className="rounded-md bg-[#082158] px-4 py-2 text-white"
        >
          Guardar borrador
        </Button>
      </Div>

      {(
        <Div className="w-full">
          <P className="font-semibold">Historial de recibos</P>
          <Div className="mt-2 grid w-full grid-cols-2 gap-2 rounded-md bg-slate-100 p-3 text-sm sm:grid-cols-4">
            <P><strong>Recibos:</strong> {resumen.recibos}</P>
            <P><strong>Asignaciones:</strong> BS {formatoMoneda(resumen.asignaciones)}</P>
            <P><strong>Deducciones:</strong> BS {formatoMoneda(resumen.deducciones)}</P>
            <P><strong>Neto:</strong> BS {formatoMoneda(resumen.neto)}</P>
          </Div>
          <Div className="mt-3 grid w-full grid-cols-1 gap-3 md:grid-cols-2">
            <LabelInput htmlFor="nominaFiltroRecibo" nombre="Filtrar por nómina">
              <select
                id="nominaFiltroRecibo"
                value={idNominaReporte}
                onChange={(event) => setIdNominaReporte(event.target.value)}
                className="w-full rounded-md border border-gray-300 px-2 py-2"
              >
                <option value="">Todas las nóminas</option>
                {nominas.map((nomina) => (
                  <option key={nomina.id} value={nomina.id}>
                    {nomina.nombre} - {nomina.codigo}
                  </option>
                ))}
              </select>
            </LabelInput>
            <LabelInput htmlFor="empleadoFiltroRecibo" nombre="Filtrar por empleado">
              <select
                id="empleadoFiltroRecibo"
                value={idEmpleadoReporte}
                onChange={(event) => setIdEmpleadoReporte(event.target.value)}
                className="w-full rounded-md border border-gray-300 px-2 py-2"
              >
                <option value="">Todos los empleados</option>
                {empleadosParaFiltro.map((empleado) => (
                  <option key={empleado.id} value={empleado.id}>
                    {empleado.cedula} - {nombreEmpleado(empleado)}
                  </option>
                ))}
              </select>
            </LabelInput>
            <LabelInput htmlFor="estadoFiltroRecibo" nombre="Estado del recibo">
              <select
                id="estadoFiltroRecibo"
                value={estadoReporte}
                onChange={(event) => setEstadoReporte(event.target.value)}
                className="w-full rounded-md border border-gray-300 px-2 py-2"
              >
                <option value="">Todos los estados</option>
                <option value="BORRADOR">Borrador</option>
                <option value="APROBADO">Aprobado</option>
                <option value="PAGADO">Pagado</option>
                <option value="ANULADO">Anulado</option>
              </select>
            </LabelInput>
            <LabelInput htmlFor="periodoFiltroRecibo" nombre="Agrupar por período">
              <select
                id="periodoFiltroRecibo"
                value={tipoPeriodoReporte}
                onChange={(event) => {
                  setTipoPeriodoReporte(event.target.value);
                  setSegmentoReporte("1");
                }}
                className="w-full rounded-md border border-gray-300 px-2 py-2"
              >
                <option value="todos">Todos los períodos</option>
                <option value="mes">Mes</option>
                <option value="trimestre">Trimestre</option>
                <option value="semestre">Semestre</option>
                <option value="anio">Año</option>
              </select>
            </LabelInput>
            <LabelInput htmlFor="anioFiltroRecibo" nombre="Año">
              <Input
                type="number"
                id="anioFiltroRecibo"
                value={anioReporte}
                onChange={(event) => setAnioReporte(event.target.value)}
                min="2000"
                max="2200"
              />
            </LabelInput>
            {["mes", "trimestre", "semestre"].includes(tipoPeriodoReporte) && (
              <LabelInput htmlFor="segmentoFiltroRecibo" nombre={tipoPeriodoReporte === "mes" ? "Mes" : tipoPeriodoReporte === "trimestre" ? "Trimestre" : "Semestre"}>
                <select
                  id="segmentoFiltroRecibo"
                  value={segmentoReporte}
                  onChange={(event) => setSegmentoReporte(event.target.value)}
                  className="w-full rounded-md border border-gray-300 px-2 py-2"
                >
                  {Array.from(
                    { length: tipoPeriodoReporte === "mes" ? 12 : tipoPeriodoReporte === "trimestre" ? 4 : 2 },
                    (_, index) => index + 1,
                  ).map((segmento) => (
                    <option key={segmento} value={segmento}>{segmento}</option>
                  ))}
                </select>
              </LabelInput>
            )}
          </Div>
          <Div className="mt-2 flex flex-col gap-2">
            {recibos.map((recibo) => (
              <Div
                key={recibo.id}
                className="flex flex-col gap-1 rounded-md border border-gray-300 p-2 text-sm sm:flex-row sm:items-center sm:justify-between"
              >
                <P><strong>Empleado:</strong> {nombreEmpleado(recibo.empleado)} ({recibo.empleado.cedula})</P>
                <P><strong>Nómina:</strong> {recibo.nomina.nombre}</P>
                <P><strong>Período:</strong> {recibo.periodo}</P>
                <P><strong>Estado:</strong> {recibo.estado}</P>
                <P><strong>Asignaciones:</strong> BS {formatoMoneda(decimalAString(recibo.total_asignaciones))}</P>
                <P><strong>Deducciones:</strong> BS {formatoMoneda(decimalAString(recibo.total_deducciones))}</P>
                <P><strong>Neto:</strong> BS {formatoMoneda(decimalAString(recibo.neto_pagar))}</P>
              </Div>
            ))}
          </Div>
        </Div>
      )}
      {recibos.length === 0 && (
        <P className="w-full rounded-md bg-slate-100 p-3 text-sm">
          No hay recibos registrados para los filtros seleccionados.
        </P>
      )}
    </SectionTertiary>
  );
}

function decimalAString(valor) {
  return valor?.toString ? valor.toString() : valor;
}
