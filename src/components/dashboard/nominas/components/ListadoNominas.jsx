import Image from "next/image";
import { useDispatch } from "react-redux";

import BloqueInfo from "@/components/BloqueInfo";
import SwitchToggle from "@/components/SwitchToggle";
import Button from "@/components/padres/Button";
import Div from "@/components/padres/Div";
import Span from "@/components/padres/Span";

import { formatearFecha } from "@/utils/Fechas";

import { eliminarRestaurarNomina } from "@/store/features/nominas/thunks/eliminarRestaurarNomina";

export default function ListadoNominas({ nomina, editarNomina }) {
  const dispatch = useDispatch();

  return (
    <Div className="flex flex-col gap-1 rounded-b-md bg-white px-2 py-2 text-sm text-black sm:px-4 sm:text-md">
      <Div className="flex items-center justify-between gap-2">
        <Div className="flex flex-col gap-1">
          <BloqueInfo indice={1} nombre={"Código"} valor={nomina.codigo} />
          <BloqueInfo
            indice={1}
            nombre={"Descripción"}
            valor={nomina.descripcion}
          />
        </Div>

        <Button
          title="Editar"
          onClick={() => editarNomina(nomina)}
          className="cursor-pointer rounded-md bg-[#082158] p-1 text-white shadow-md transition hover:scale-105 sm:min-w-28 sm:px-4 sm:py-1"
        >
          <Span className="hidden sm:block">Actualizar</Span>
          <Div className="flex h-6 w-6 items-center justify-center sm:hidden">
            <Image
              width={24}
              height={20}
              src="/img/editar.png"
              alt="Imagen del botón editar"
            />
          </Div>
        </Button>
      </Div>

      <BloqueInfo indice={1} nombre={"Tipo"} valor={nomina.tipo} />
      <BloqueInfo indice={1} nombre={"Frecuencia"} valor={nomina.frecuencia} />
      <BloqueInfo indice={1} nombre={"Partida"} valor={nomina.partida} />
      <BloqueInfo indice={1} nombre={"Fuente"} valor={nomina.fuente} />
      <BloqueInfo
        indice={1}
        nombre={"Observaciones"}
        valor={nomina.observaciones}
      />

      <Div className="flex items-center justify-between">
        <BloqueInfo
          indice={!nomina.borrado ? 3 : 2}
          nombre={"Nómina"}
          valor={!nomina.borrado ? "Activa" : "Inactiva"}
        />

        <SwitchToggle
          checked={!nomina.borrado}
          onToggle={() =>
            dispatch(
              eliminarRestaurarNomina({
                estado: nomina.borrado,
                id_nomina: nomina.id,
              }),
            )
          }
        />
      </Div>

      <BloqueInfo
        indice={1}
        nombre={"Creada"}
        valor={formatearFecha(nomina.createdAt)}
      />
    </Div>
  );
}
