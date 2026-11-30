import DivMensajeInput from "@/components/mensaje/DivMensaje";
import LabelInput from "@/components/inputs/LabelInput";
import Input from "@/components/inputs/Input";

import { resolucionRegex } from "@/utils/regex/resolucionRegex";

export default function InputResolucion({
  name,
  disabled,
  className,
  placeholder,
  value,
  setValue,
  autoComplete,
  readOnly,
  validarResolucion,
  setValidarResolucion,
  indice,
  htmlFor,
  nombre,
}) {
  const validandoCampos = (campo) => {
    return resolucionRegex.test(campo);
  };

  const leyendoInput = (e) => {
    const valor = e.target.value;

    setValue?.(valor);

    const esValido = validandoCampos(valor);
    setValidarResolucion?.(esValido);
  };

  const inputId = htmlFor || "resolucion";

  return (
    <LabelInput htmlFor={inputId} nombre={nombre || "Resolución"}>
      <Input
        type="text"
        id={inputId}
        value={value}
        name={name}
        disabled={disabled}
        className={className}
        onChange={leyendoInput}
        placeholder={placeholder || "000-000"}
        autoComplete={autoComplete}
        readOnly={readOnly}
        indice={indice}
      />
      {value && !validarResolucion && (
        <DivMensajeInput mensaje="Formato inválido (ej. 000-000)" />
      )}
    </LabelInput>
  );
}
