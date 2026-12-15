import Loader from "@/components/Loader";
import EstadoMsjVacio from "@/components/mensaje/EstadoMsjVacio";
import Div from "@/components/padres/Div";
import FichaDetalles from "@/components/FichaDetalles";
import ButtonToggleDetalles from "@/components/botones/ButtonToggleDetalles";
import ListadoNominas from "@/components/dashboard/nominas/components/ListadoNominas";

export default function ListaSeccionNominas({
  datos,
  loading,
  nominas,
  expanded,
  setExpanded,
  editarNomina,
}) {
  if (nominas?.length === 0 && loading) {
    return <Loader titulo="Cargando nóminas..." />;
  }

  if (datos?.length === 0) {
    return <EstadoMsjVacio dato={datos} loading={loading} />;
  }

  return (
    <Div className="flex flex-col gap-2">
      {datos.map((nomina, index) => (
        <FichaDetalles key={nomina.id} dato={nomina} index={index}>
          <ButtonToggleDetalles
            expanded={expanded}
            dato={nomina}
            setExpanded={setExpanded}
          />

          {expanded === nomina.id && (
            <ListadoNominas nomina={nomina} editarNomina={editarNomina} />
          )}
        </FichaDetalles>
      ))}
    </Div>
  );
}
