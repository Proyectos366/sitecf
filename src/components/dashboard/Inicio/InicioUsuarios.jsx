import { useState } from "react";
import { useSelector } from "react-redux";

import Titulos from "@/components/Titulos";
import SectionMain from "@/components/SectionMain";
import Div from "@/components/padres/Div";
import ImgPrevia from "@/components/dashboard/perfil/components/ImgPrevia";

export default function InicioUsuarios() {
  const { usuarioActivo } = useSelector((state) => state.auth);
  const { usuarios, loading } = useSelector((state) => state.usuarios);

  const [accion, setAccion] = useState("");

  return (
    <>
      <SectionMain>
        <Titulos
          className={`capitalize`}
          indice={2}
          titulo={`Bienvenido: ${usuarioActivo?.profesion_abrev} ${usuarioActivo?.nombre} ${usuarioActivo?.apellido}`}
        />

        <Div>
          <ImgPrevia
            imgPrevia={
              usuarios?.imagenes?.[0]?.path
                ? `/api/usuarios/mostrar-img-perfil?path=${usuarios.imagenes[0].path.replace(
                    /^\/+/,
                    "",
                  )}`
                : "/img/perfil.png"
            }
            datos={usuarios}
            indice={true}
            setAccion={setAccion}
          />
        </Div>
      </SectionMain>
    </>
  );
}
