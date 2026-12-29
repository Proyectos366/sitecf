"use client";

import SectionMain from "@/components/SectionMain";
import SectionTertiary from "@/components/SectionTertiary";
import SectionQuaternary from "@/components/SectionQuaternary";
import ModalNominas from "@/components/dashboard/nominas/components/ModalNominas";
import ListaSeccionNominas from "@/components/dashboard/nominas/components/ListaSeccionNominas";
import CalculoNomina from "@/components/dashboard/nominas/components/CalculoNomina";
import { useNominasLogic } from "@/hooks/nominas/useNominasLogic";

export default function NominasView() {
  const nominasLogic = useNominasLogic();
  const nominaParaCalculo = nominasLogic.nominasActivasFiltradasOrdenadas.find(
    (nomina) => nomina.activa,
  );

  return (
    <>
      <ModalNominas
        acciones={nominasLogic.acciones}
        datosNomina={nominasLogic.datosNomina}
        validaciones={nominasLogic.validaciones}
      />
      <SectionMain indice={1}>
        <CalculoNomina
          key={nominaParaCalculo?.id || "sin-nomina"}
          nominaInicial={nominaParaCalculo}
        />

        <SectionTertiary
          nombre={"Nóminas activas"}
          first={nominasLogic.firstActivas}
          setFirst={nominasLogic.setFirstActivas}
          rows={nominasLogic.rows}
          setRows={nominasLogic.setRows}
          datos={nominasLogic.nominasActivasFiltradasOrdenadas}
          busqueda={nominasLogic.busqueda}
          setBusqueda={nominasLogic.setBusqueda}
          ordenCampo={nominasLogic.ordenCampo}
          setOrdenCampo={nominasLogic.setOrdenCampo}
          ordenDireccion={nominasLogic.ordenDireccion}
          setOrdenDireccion={nominasLogic.setOrdenDireccion}
          opcionesOrden={nominasLogic.opcionesOrden}
          funcion={nominasLogic.abrirCrearNomina}
        >
          <ListaSeccionNominas
            datos={nominasLogic.nominasActivasPaginadas}
            loading={nominasLogic.loading}
            nominas={nominasLogic.nominas}
            expanded={nominasLogic.expanded}
            setExpanded={nominasLogic.setExpanded}
            editarNomina={nominasLogic.editarNomina}
          />
        </SectionTertiary>

        {nominasLogic.nominasInactivasFiltradasOrdenadas?.length !== 0 && (
          <SectionQuaternary
            nombre={"Nóminas inactivas"}
            first={nominasLogic.firstInactivas}
            setFirst={nominasLogic.setFirstInactivas}
            rows={nominasLogic.rows}
            setRows={nominasLogic.setRows}
            datos={nominasLogic.nominasInactivasFiltradasOrdenadas}
            busqueda={nominasLogic.busqueda}
            setBusqueda={nominasLogic.setBusqueda}
            ordenCampo={nominasLogic.ordenCampo}
            setOrdenCampo={nominasLogic.setOrdenCampo}
            ordenDireccion={nominasLogic.ordenDireccion}
            setOrdenDireccion={nominasLogic.setOrdenDireccion}
            opcionesOrden={nominasLogic.opcionesOrden}
            estatus={1}
          >
            <ListaSeccionNominas
              datos={nominasLogic.nominasInactivasPaginadas}
              loading={nominasLogic.loading}
              nominas={nominasLogic.nominas}
              expanded={nominasLogic.expanded}
              setExpanded={nominasLogic.setExpanded}
              editarNomina={nominasLogic.editarNomina}
            />
          </SectionQuaternary>
        )}
      </SectionMain>
    </>
  );
}
