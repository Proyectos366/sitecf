-- CreateTable
CREATE TABLE "role" (
    "id" INTEGER NOT NULL PRIMARY KEY AUTOINCREMENT,
    "nombre" TEXT NOT NULL,
    "descripcion" TEXT DEFAULT 'sin descripcion',
    "borrado" BOOLEAN NOT NULL DEFAULT false,
    "updatedAt" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "createdAt" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP
);

-- CreateTable
CREATE TABLE "usuario" (
    "id" INTEGER NOT NULL PRIMARY KEY AUTOINCREMENT,
    "cedula" INTEGER NOT NULL,
    "nombre" TEXT NOT NULL,
    "nombre_dos" TEXT DEFAULT '',
    "apellido" TEXT NOT NULL,
    "apellido_dos" TEXT DEFAULT '',
    "sector" TEXT DEFAULT '',
    "direccion" TEXT DEFAULT '',
    "telefono" TEXT,
    "genero" BOOLEAN NOT NULL DEFAULT true,
    "f_n" DATETIME NOT NULL,
    "profesion" TEXT DEFAULT '',
    "profesion_abrev" TEXT DEFAULT '',
    "correo" TEXT NOT NULL,
    "token" TEXT NOT NULL,
    "clave" TEXT NOT NULL,
    "borrado" BOOLEAN NOT NULL DEFAULT false,
    "validado" BOOLEAN NOT NULL DEFAULT false,
    "descripcion" TEXT DEFAULT 'sin descripcion',
    "id_rol" INTEGER NOT NULL,
    "id_usuario" INTEGER,
    "id_nomina" INTEGER,
    "updatedAt" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "createdAt" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT "usuario_id_rol_fkey" FOREIGN KEY ("id_rol") REFERENCES "role" ("id") ON DELETE RESTRICT ON UPDATE CASCADE,
    CONSTRAINT "usuario_id_usuario_fkey" FOREIGN KEY ("id_usuario") REFERENCES "usuario" ("id") ON DELETE SET NULL ON UPDATE CASCADE,
    CONSTRAINT "usuario_id_nomina_fkey" FOREIGN KEY ("id_nomina") REFERENCES "nomina" ("id") ON DELETE SET NULL ON UPDATE CASCADE
);

-- CreateTable
CREATE TABLE "imagen" (
    "id" INTEGER NOT NULL PRIMARY KEY AUTOINCREMENT,
    "path" TEXT NOT NULL,
    "nombreOriginal" TEXT NOT NULL,
    "nombreSistema" TEXT NOT NULL,
    "tipo" TEXT NOT NULL,
    "formato" TEXT NOT NULL,
    "peso" INTEGER NOT NULL,
    "perfil" BOOLEAN NOT NULL DEFAULT true,
    "descripcion" TEXT DEFAULT 'sin descripcion',
    "borrado" BOOLEAN NOT NULL DEFAULT false,
    "id_usuario" INTEGER NOT NULL,
    "updatedAt" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "createdAt" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT "imagen_id_usuario_fkey" FOREIGN KEY ("id_usuario") REFERENCES "usuario" ("id") ON DELETE RESTRICT ON UPDATE CASCADE
);

-- CreateTable
CREATE TABLE "pais" (
    "id" INTEGER NOT NULL PRIMARY KEY AUTOINCREMENT,
    "nombre" TEXT NOT NULL,
    "capital" TEXT NOT NULL,
    "descripcion" TEXT DEFAULT 'sin descripcion',
    "serial" TEXT NOT NULL,
    "borrado" BOOLEAN NOT NULL DEFAULT false,
    "id_usuario" INTEGER NOT NULL,
    "updatedAt" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "createdAt" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT "pais_id_usuario_fkey" FOREIGN KEY ("id_usuario") REFERENCES "usuario" ("id") ON DELETE RESTRICT ON UPDATE CASCADE
);

-- CreateTable
CREATE TABLE "estado" (
    "id" INTEGER NOT NULL PRIMARY KEY AUTOINCREMENT,
    "nombre" TEXT NOT NULL,
    "capital" TEXT NOT NULL,
    "cod_postal" TEXT NOT NULL,
    "descripcion" TEXT DEFAULT 'sin descripcion',
    "serial" TEXT NOT NULL,
    "borrado" BOOLEAN NOT NULL DEFAULT false,
    "id_usuario" INTEGER NOT NULL,
    "id_pais" INTEGER NOT NULL,
    "updatedAt" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "createdAt" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT "estado_id_usuario_fkey" FOREIGN KEY ("id_usuario") REFERENCES "usuario" ("id") ON DELETE RESTRICT ON UPDATE CASCADE,
    CONSTRAINT "estado_id_pais_fkey" FOREIGN KEY ("id_pais") REFERENCES "pais" ("id") ON DELETE RESTRICT ON UPDATE CASCADE
);

-- CreateTable
CREATE TABLE "municipio" (
    "id" INTEGER NOT NULL PRIMARY KEY AUTOINCREMENT,
    "nombre" TEXT NOT NULL,
    "descripcion" TEXT DEFAULT 'sin descripcion',
    "serial" TEXT NOT NULL,
    "borrado" BOOLEAN NOT NULL DEFAULT false,
    "id_usuario" INTEGER NOT NULL,
    "id_estado" INTEGER NOT NULL,
    "updatedAt" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "createdAt" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT "municipio_id_usuario_fkey" FOREIGN KEY ("id_usuario") REFERENCES "usuario" ("id") ON DELETE RESTRICT ON UPDATE CASCADE,
    CONSTRAINT "municipio_id_estado_fkey" FOREIGN KEY ("id_estado") REFERENCES "estado" ("id") ON DELETE RESTRICT ON UPDATE CASCADE
);

-- CreateTable
CREATE TABLE "parroquia" (
    "id" INTEGER NOT NULL PRIMARY KEY AUTOINCREMENT,
    "nombre" TEXT NOT NULL,
    "descripcion" TEXT DEFAULT 'sin descripcion',
    "serial" TEXT NOT NULL,
    "borrado" BOOLEAN NOT NULL DEFAULT false,
    "id_usuario" INTEGER NOT NULL,
    "id_municipio" INTEGER NOT NULL,
    "updatedAt" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "createdAt" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT "parroquia_id_usuario_fkey" FOREIGN KEY ("id_usuario") REFERENCES "usuario" ("id") ON DELETE RESTRICT ON UPDATE CASCADE,
    CONSTRAINT "parroquia_id_municipio_fkey" FOREIGN KEY ("id_municipio") REFERENCES "municipio" ("id") ON DELETE RESTRICT ON UPDATE CASCADE
);

-- CreateTable
CREATE TABLE "institucion" (
    "id" INTEGER NOT NULL PRIMARY KEY AUTOINCREMENT,
    "nombre" TEXT NOT NULL,
    "descripcion" TEXT DEFAULT 'sin descripcion',
    "alias" TEXT,
    "rif" TEXT NOT NULL,
    "sector" TEXT NOT NULL,
    "direccion" TEXT NOT NULL,
    "codigo" TEXT,
    "sub_nombre" TEXT DEFAULT '',
    "path" TEXT,
    "borrado" BOOLEAN NOT NULL DEFAULT false,
    "id_usuario" INTEGER NOT NULL,
    "id_pais" INTEGER NOT NULL,
    "id_estado" INTEGER NOT NULL,
    "id_municipio" INTEGER NOT NULL,
    "id_parroquia" INTEGER NOT NULL,
    "updatedAt" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "createdAt" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT "institucion_id_usuario_fkey" FOREIGN KEY ("id_usuario") REFERENCES "usuario" ("id") ON DELETE RESTRICT ON UPDATE CASCADE,
    CONSTRAINT "institucion_id_pais_fkey" FOREIGN KEY ("id_pais") REFERENCES "pais" ("id") ON DELETE RESTRICT ON UPDATE CASCADE,
    CONSTRAINT "institucion_id_estado_fkey" FOREIGN KEY ("id_estado") REFERENCES "estado" ("id") ON DELETE RESTRICT ON UPDATE CASCADE,
    CONSTRAINT "institucion_id_municipio_fkey" FOREIGN KEY ("id_municipio") REFERENCES "municipio" ("id") ON DELETE RESTRICT ON UPDATE CASCADE,
    CONSTRAINT "institucion_id_parroquia_fkey" FOREIGN KEY ("id_parroquia") REFERENCES "parroquia" ("id") ON DELETE RESTRICT ON UPDATE CASCADE
);

-- CreateTable
CREATE TABLE "departamento" (
    "id" INTEGER NOT NULL PRIMARY KEY AUTOINCREMENT,
    "nombre" TEXT NOT NULL,
    "descripcion" TEXT DEFAULT 'sin descripcion',
    "alias" TEXT,
    "codigo" TEXT,
    "borrado" BOOLEAN NOT NULL DEFAULT false,
    "path" TEXT,
    "sub_nombre" TEXT DEFAULT '',
    "id_usuario" INTEGER NOT NULL,
    "id_institucion" INTEGER NOT NULL,
    "updatedAt" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "createdAt" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT "departamento_id_usuario_fkey" FOREIGN KEY ("id_usuario") REFERENCES "usuario" ("id") ON DELETE RESTRICT ON UPDATE CASCADE,
    CONSTRAINT "departamento_id_institucion_fkey" FOREIGN KEY ("id_institucion") REFERENCES "institucion" ("id") ON DELETE RESTRICT ON UPDATE CASCADE
);

-- CreateTable
CREATE TABLE "estante" (
    "id" INTEGER NOT NULL PRIMARY KEY AUTOINCREMENT,
    "nombre" TEXT NOT NULL,
    "descripcion" TEXT DEFAULT 'sin descripcion',
    "alias" TEXT NOT NULL,
    "nivel" INTEGER NOT NULL,
    "seccion" INTEGER NOT NULL,
    "codigo" TEXT,
    "path" TEXT,
    "sub_nombre" TEXT DEFAULT '',
    "borrado" BOOLEAN NOT NULL DEFAULT false,
    "id_usuario" INTEGER NOT NULL,
    "id_institucion" INTEGER NOT NULL,
    "id_departamento" INTEGER NOT NULL,
    "updatedAt" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "createdAt" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT "estante_id_usuario_fkey" FOREIGN KEY ("id_usuario") REFERENCES "usuario" ("id") ON DELETE RESTRICT ON UPDATE CASCADE,
    CONSTRAINT "estante_id_institucion_fkey" FOREIGN KEY ("id_institucion") REFERENCES "institucion" ("id") ON DELETE RESTRICT ON UPDATE CASCADE,
    CONSTRAINT "estante_id_departamento_fkey" FOREIGN KEY ("id_departamento") REFERENCES "departamento" ("id") ON DELETE RESTRICT ON UPDATE CASCADE
);

-- CreateTable
CREATE TABLE "carpeta" (
    "id" INTEGER NOT NULL PRIMARY KEY AUTOINCREMENT,
    "nombre" TEXT NOT NULL,
    "descripcion" TEXT DEFAULT 'sin descripcion',
    "alias" TEXT NOT NULL,
    "codigo" TEXT,
    "nivel" INTEGER NOT NULL,
    "seccion" INTEGER NOT NULL,
    "path" TEXT,
    "sub_nombre" TEXT DEFAULT '',
    "borrado" BOOLEAN NOT NULL DEFAULT false,
    "id_usuario" INTEGER NOT NULL,
    "id_departamento" INTEGER NOT NULL,
    "id_estante" INTEGER NOT NULL,
    "updatedAt" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "createdAt" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT "carpeta_id_usuario_fkey" FOREIGN KEY ("id_usuario") REFERENCES "usuario" ("id") ON DELETE RESTRICT ON UPDATE CASCADE,
    CONSTRAINT "carpeta_id_departamento_fkey" FOREIGN KEY ("id_departamento") REFERENCES "departamento" ("id") ON DELETE RESTRICT ON UPDATE CASCADE,
    CONSTRAINT "carpeta_id_estante_fkey" FOREIGN KEY ("id_estante") REFERENCES "estante" ("id") ON DELETE RESTRICT ON UPDATE CASCADE
);

-- CreateTable
CREATE TABLE "archivo" (
    "id" INTEGER NOT NULL PRIMARY KEY AUTOINCREMENT,
    "nombre" TEXT NOT NULL,
    "nombre_original" TEXT NOT NULL,
    "nombre_sistema" TEXT NOT NULL,
    "descripcion" TEXT NOT NULL,
    "codigo" TEXT,
    "hash" TEXT NOT NULL,
    "alias" TEXT NOT NULL,
    "extension" TEXT NOT NULL,
    "tipo" TEXT NOT NULL,
    "size" INTEGER NOT NULL,
    "path" TEXT NOT NULL,
    "estado" BOOLEAN NOT NULL DEFAULT true,
    "sub_nombre" TEXT DEFAULT '',
    "borrado" BOOLEAN NOT NULL DEFAULT false,
    "id_usuario" INTEGER NOT NULL,
    "id_departamento" INTEGER NOT NULL,
    "id_estante" INTEGER NOT NULL,
    "id_carpeta" INTEGER NOT NULL,
    "updatedAt" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "createdAt" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT "archivo_id_usuario_fkey" FOREIGN KEY ("id_usuario") REFERENCES "usuario" ("id") ON DELETE RESTRICT ON UPDATE CASCADE,
    CONSTRAINT "archivo_id_departamento_fkey" FOREIGN KEY ("id_departamento") REFERENCES "departamento" ("id") ON DELETE RESTRICT ON UPDATE CASCADE,
    CONSTRAINT "archivo_id_estante_fkey" FOREIGN KEY ("id_estante") REFERENCES "estante" ("id") ON DELETE RESTRICT ON UPDATE CASCADE,
    CONSTRAINT "archivo_id_carpeta_fkey" FOREIGN KEY ("id_carpeta") REFERENCES "carpeta" ("id") ON DELETE RESTRICT ON UPDATE CASCADE
);

-- CreateTable
CREATE TABLE "cargo" (
    "id" INTEGER NOT NULL PRIMARY KEY AUTOINCREMENT,
    "nombre" TEXT NOT NULL,
    "descripcion" TEXT DEFAULT 'sin descripcion',
    "borrado" BOOLEAN NOT NULL DEFAULT false,
    "institucion" BOOLEAN NOT NULL DEFAULT false,
    "id_usuario" INTEGER NOT NULL,
    "updatedAt" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "createdAt" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT "cargo_id_usuario_fkey" FOREIGN KEY ("id_usuario") REFERENCES "usuario" ("id") ON DELETE RESTRICT ON UPDATE CASCADE
);

-- CreateTable
CREATE TABLE "asignacion_geografica" (
    "id" INTEGER NOT NULL PRIMARY KEY AUTOINCREMENT,
    "pais" TEXT,
    "estado" TEXT,
    "municipio" TEXT,
    "parroquia" TEXT,
    "nivel" TEXT NOT NULL,
    "borrado" BOOLEAN NOT NULL DEFAULT false,
    "id_usuario" INTEGER NOT NULL,
    CONSTRAINT "asignacion_geografica_id_usuario_fkey" FOREIGN KEY ("id_usuario") REFERENCES "usuario" ("id") ON DELETE RESTRICT ON UPDATE CASCADE
);

-- CreateTable
CREATE TABLE "comuna" (
    "id" INTEGER NOT NULL PRIMARY KEY AUTOINCREMENT,
    "nombre" TEXT NOT NULL,
    "norte" TEXT NOT NULL,
    "sur" TEXT NOT NULL,
    "este" TEXT NOT NULL,
    "oeste" TEXT NOT NULL,
    "direccion" TEXT NOT NULL,
    "punto" TEXT NOT NULL,
    "rif" TEXT,
    "codigo" TEXT NOT NULL,
    "borrado" BOOLEAN NOT NULL DEFAULT false,
    "id_usuario" INTEGER NOT NULL,
    "id_parroquia" INTEGER NOT NULL,
    "updatedAt" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "createdAt" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT "comuna_id_usuario_fkey" FOREIGN KEY ("id_usuario") REFERENCES "usuario" ("id") ON DELETE RESTRICT ON UPDATE CASCADE,
    CONSTRAINT "comuna_id_parroquia_fkey" FOREIGN KEY ("id_parroquia") REFERENCES "parroquia" ("id") ON DELETE RESTRICT ON UPDATE CASCADE
);

-- CreateTable
CREATE TABLE "circuito" (
    "id" INTEGER NOT NULL PRIMARY KEY AUTOINCREMENT,
    "nombre" TEXT NOT NULL,
    "norte" TEXT NOT NULL,
    "sur" TEXT NOT NULL,
    "este" TEXT NOT NULL,
    "oeste" TEXT NOT NULL,
    "direccion" TEXT NOT NULL,
    "punto" TEXT NOT NULL,
    "codigo" TEXT NOT NULL,
    "borrado" BOOLEAN NOT NULL DEFAULT false,
    "id_usuario" INTEGER NOT NULL,
    "id_parroquia" INTEGER NOT NULL,
    "updatedAt" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "createdAt" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT "circuito_id_usuario_fkey" FOREIGN KEY ("id_usuario") REFERENCES "usuario" ("id") ON DELETE RESTRICT ON UPDATE CASCADE,
    CONSTRAINT "circuito_id_parroquia_fkey" FOREIGN KEY ("id_parroquia") REFERENCES "parroquia" ("id") ON DELETE RESTRICT ON UPDATE CASCADE
);

-- CreateTable
CREATE TABLE "consejo" (
    "id" INTEGER NOT NULL PRIMARY KEY AUTOINCREMENT,
    "nombre" TEXT NOT NULL,
    "norte" TEXT NOT NULL,
    "sur" TEXT NOT NULL,
    "este" TEXT NOT NULL,
    "oeste" TEXT NOT NULL,
    "direccion" TEXT NOT NULL,
    "punto" TEXT NOT NULL,
    "rif" TEXT,
    "codigo" TEXT NOT NULL,
    "descripcion" TEXT DEFAULT 'sin descripcion',
    "borrado" BOOLEAN NOT NULL DEFAULT false,
    "id_usuario" INTEGER NOT NULL,
    "id_comuna" INTEGER,
    "id_circuito" INTEGER,
    "id_parroquia" INTEGER NOT NULL,
    "updatedAt" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "createdAt" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT "consejo_id_usuario_fkey" FOREIGN KEY ("id_usuario") REFERENCES "usuario" ("id") ON DELETE RESTRICT ON UPDATE CASCADE,
    CONSTRAINT "consejo_id_comuna_fkey" FOREIGN KEY ("id_comuna") REFERENCES "comuna" ("id") ON DELETE SET NULL ON UPDATE CASCADE,
    CONSTRAINT "consejo_id_circuito_fkey" FOREIGN KEY ("id_circuito") REFERENCES "circuito" ("id") ON DELETE SET NULL ON UPDATE CASCADE,
    CONSTRAINT "consejo_id_parroquia_fkey" FOREIGN KEY ("id_parroquia") REFERENCES "parroquia" ("id") ON DELETE RESTRICT ON UPDATE CASCADE
);

-- CreateTable
CREATE TABLE "entidad" (
    "id" INTEGER NOT NULL PRIMARY KEY AUTOINCREMENT,
    "nombre" TEXT NOT NULL,
    "descripcion" TEXT DEFAULT 'sin descripcion',
    "borrado" BOOLEAN NOT NULL DEFAULT false,
    "id_usuario" INTEGER NOT NULL,
    "updatedAt" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "createdAt" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT "entidad_id_usuario_fkey" FOREIGN KEY ("id_usuario") REFERENCES "usuario" ("id") ON DELETE RESTRICT ON UPDATE CASCADE
);

-- CreateTable
CREATE TABLE "proyecto" (
    "id" INTEGER NOT NULL PRIMARY KEY AUTOINCREMENT,
    "nombre" TEXT NOT NULL,
    "descripcion" TEXT DEFAULT 'sin descripcion',
    "fecha_creado" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "borrado" BOOLEAN NOT NULL DEFAULT false,
    "id_usuario" INTEGER NOT NULL,
    "id_vocero" INTEGER NOT NULL,
    "estatus" TEXT NOT NULL,
    "updatedAt" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "createdAt" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT "proyecto_id_usuario_fkey" FOREIGN KEY ("id_usuario") REFERENCES "usuario" ("id") ON DELETE RESTRICT ON UPDATE CASCADE,
    CONSTRAINT "proyecto_id_vocero_fkey" FOREIGN KEY ("id_vocero") REFERENCES "vocero" ("id") ON DELETE RESTRICT ON UPDATE CASCADE
);

-- CreateTable
CREATE TABLE "beneficio" (
    "id" INTEGER NOT NULL PRIMARY KEY AUTOINCREMENT,
    "nombre" TEXT NOT NULL,
    "descripcion" TEXT DEFAULT 'sin descripcion',
    "borrado" BOOLEAN NOT NULL DEFAULT false,
    "id_usuario" INTEGER NOT NULL,
    "updatedAt" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "createdAt" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT "beneficio_id_usuario_fkey" FOREIGN KEY ("id_usuario") REFERENCES "usuario" ("id") ON DELETE RESTRICT ON UPDATE CASCADE
);

-- CreateTable
CREATE TABLE "familiar" (
    "id" INTEGER NOT NULL PRIMARY KEY AUTOINCREMENT,
    "parentesco" TEXT NOT NULL,
    "empleado" BOOLEAN NOT NULL DEFAULT false,
    "borrado" BOOLEAN NOT NULL DEFAULT false,
    "id_usuario" INTEGER,
    "id_vocero" INTEGER,
    "id_creadorV" INTEGER,
    "updatedAt" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "createdAt" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT "familiar_id_usuario_fkey" FOREIGN KEY ("id_usuario") REFERENCES "usuario" ("id") ON DELETE SET NULL ON UPDATE CASCADE,
    CONSTRAINT "familiar_id_vocero_fkey" FOREIGN KEY ("id_vocero") REFERENCES "vocero" ("id") ON DELETE SET NULL ON UPDATE CASCADE,
    CONSTRAINT "familiar_id_creadorV_fkey" FOREIGN KEY ("id_creadorV") REFERENCES "vocero" ("id") ON DELETE SET NULL ON UPDATE CASCADE
);

-- CreateTable
CREATE TABLE "vocero" (
    "id" INTEGER NOT NULL PRIMARY KEY AUTOINCREMENT,
    "nombre" TEXT NOT NULL,
    "nombre_dos" TEXT,
    "apellido" TEXT NOT NULL,
    "apellido_dos" TEXT,
    "cedula" INTEGER,
    "folio" TEXT,
    "genero" BOOLEAN NOT NULL,
    "edad" INTEGER NOT NULL,
    "telefono" TEXT DEFAULT '',
    "sector" TEXT DEFAULT '',
    "direccion" TEXT DEFAULT '',
    "correo" TEXT DEFAULT '',
    "token" TEXT NOT NULL,
    "laboral" TEXT DEFAULT '',
    "f_n" DATETIME NOT NULL,
    "jefe_comunidad" BOOLEAN NOT NULL DEFAULT false,
    "jefe_calle" BOOLEAN NOT NULL DEFAULT false,
    "borrado" BOOLEAN NOT NULL DEFAULT false,
    "id_usuario" INTEGER,
    "id_creadorV" INTEGER,
    "id_comuna" INTEGER,
    "id_consejo" INTEGER,
    "id_circuito" INTEGER,
    "id_parroquia" INTEGER NOT NULL,
    "id_entidad" INTEGER,
    "updatedAt" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "createdAt" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT "vocero_id_usuario_fkey" FOREIGN KEY ("id_usuario") REFERENCES "usuario" ("id") ON DELETE SET NULL ON UPDATE CASCADE,
    CONSTRAINT "vocero_id_creadorV_fkey" FOREIGN KEY ("id_creadorV") REFERENCES "vocero" ("id") ON DELETE SET NULL ON UPDATE CASCADE,
    CONSTRAINT "vocero_id_parroquia_fkey" FOREIGN KEY ("id_parroquia") REFERENCES "parroquia" ("id") ON DELETE RESTRICT ON UPDATE CASCADE,
    CONSTRAINT "vocero_id_comuna_fkey" FOREIGN KEY ("id_comuna") REFERENCES "comuna" ("id") ON DELETE SET NULL ON UPDATE CASCADE,
    CONSTRAINT "vocero_id_consejo_fkey" FOREIGN KEY ("id_consejo") REFERENCES "consejo" ("id") ON DELETE SET NULL ON UPDATE CASCADE,
    CONSTRAINT "vocero_id_circuito_fkey" FOREIGN KEY ("id_circuito") REFERENCES "circuito" ("id") ON DELETE SET NULL ON UPDATE CASCADE
);

-- CreateTable
CREATE TABLE "formacion" (
    "id" INTEGER NOT NULL PRIMARY KEY AUTOINCREMENT,
    "nombre" TEXT NOT NULL,
    "descripcion" TEXT DEFAULT 'sin descripcion',
    "culminada" BOOLEAN NOT NULL DEFAULT false,
    "borrado" BOOLEAN NOT NULL DEFAULT false,
    "id_usuario" INTEGER NOT NULL,
    "id_departamento" INTEGER,
    "id_institucion" INTEGER,
    "updatedAt" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "createdAt" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT "formacion_id_usuario_fkey" FOREIGN KEY ("id_usuario") REFERENCES "usuario" ("id") ON DELETE RESTRICT ON UPDATE CASCADE,
    CONSTRAINT "formacion_id_institucion_fkey" FOREIGN KEY ("id_institucion") REFERENCES "institucion" ("id") ON DELETE SET NULL ON UPDATE CASCADE,
    CONSTRAINT "formacion_id_departamento_fkey" FOREIGN KEY ("id_departamento") REFERENCES "departamento" ("id") ON DELETE SET NULL ON UPDATE CASCADE
);

-- CreateTable
CREATE TABLE "modulo" (
    "id" INTEGER NOT NULL PRIMARY KEY AUTOINCREMENT,
    "nombre" TEXT NOT NULL,
    "descripcion" TEXT DEFAULT 'sin descripcion',
    "borrado" BOOLEAN NOT NULL DEFAULT false,
    "id_usuario" INTEGER NOT NULL,
    "updatedAt" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "createdAt" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT "modulo_id_usuario_fkey" FOREIGN KEY ("id_usuario") REFERENCES "usuario" ("id") ON DELETE RESTRICT ON UPDATE CASCADE
);

-- CreateTable
CREATE TABLE "curso" (
    "id" INTEGER NOT NULL PRIMARY KEY AUTOINCREMENT,
    "verificado" BOOLEAN NOT NULL DEFAULT false,
    "fecha_verificado" DATETIME,
    "certificado" BOOLEAN NOT NULL DEFAULT false,
    "fecha_certificado" DATETIME,
    "culminado" BOOLEAN NOT NULL DEFAULT false,
    "descripcion" TEXT DEFAULT 'sin descripcion',
    "borrado" BOOLEAN NOT NULL DEFAULT false,
    "id_vocero" INTEGER NOT NULL,
    "id_formacion" INTEGER NOT NULL,
    "id_usuario" INTEGER NOT NULL,
    "id_verifico" INTEGER,
    "id_certifico" INTEGER,
    "createdAt" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT "curso_id_usuario_fkey" FOREIGN KEY ("id_usuario") REFERENCES "usuario" ("id") ON DELETE RESTRICT ON UPDATE CASCADE,
    CONSTRAINT "curso_id_vocero_fkey" FOREIGN KEY ("id_vocero") REFERENCES "vocero" ("id") ON DELETE RESTRICT ON UPDATE CASCADE,
    CONSTRAINT "curso_id_formacion_fkey" FOREIGN KEY ("id_formacion") REFERENCES "formacion" ("id") ON DELETE RESTRICT ON UPDATE CASCADE,
    CONSTRAINT "curso_id_verifico_fkey" FOREIGN KEY ("id_verifico") REFERENCES "usuario" ("id") ON DELETE SET NULL ON UPDATE CASCADE,
    CONSTRAINT "curso_id_certifico_fkey" FOREIGN KEY ("id_certifico") REFERENCES "usuario" ("id") ON DELETE SET NULL ON UPDATE CASCADE
);

-- CreateTable
CREATE TABLE "asistencia" (
    "id" INTEGER NOT NULL PRIMARY KEY AUTOINCREMENT,
    "presente" BOOLEAN NOT NULL,
    "fecha_validada" DATETIME,
    "descripcion" TEXT DEFAULT 'sin descripcion',
    "borrado" BOOLEAN NOT NULL DEFAULT false,
    "id_formador" INTEGER,
    "id_vocero" INTEGER NOT NULL,
    "id_modulo" INTEGER NOT NULL,
    "id_curso" INTEGER NOT NULL,
    "id_usuario" INTEGER NOT NULL,
    "id_validador" INTEGER,
    "createdAt" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT "asistencia_id_usuario_fkey" FOREIGN KEY ("id_usuario") REFERENCES "usuario" ("id") ON DELETE RESTRICT ON UPDATE CASCADE,
    CONSTRAINT "asistencia_id_vocero_fkey" FOREIGN KEY ("id_vocero") REFERENCES "vocero" ("id") ON DELETE RESTRICT ON UPDATE CASCADE,
    CONSTRAINT "asistencia_id_modulo_fkey" FOREIGN KEY ("id_modulo") REFERENCES "modulo" ("id") ON DELETE RESTRICT ON UPDATE CASCADE,
    CONSTRAINT "asistencia_id_curso_fkey" FOREIGN KEY ("id_curso") REFERENCES "curso" ("id") ON DELETE RESTRICT ON UPDATE CASCADE,
    CONSTRAINT "asistencia_id_formador_fkey" FOREIGN KEY ("id_formador") REFERENCES "usuario" ("id") ON DELETE SET NULL ON UPDATE CASCADE,
    CONSTRAINT "asistencia_id_validador_fkey" FOREIGN KEY ("id_validador") REFERENCES "usuario" ("id") ON DELETE SET NULL ON UPDATE CASCADE
);

-- CreateTable
CREATE TABLE "cuentaBancaria" (
    "id" INTEGER NOT NULL PRIMARY KEY AUTOINCREMENT,
    "banco" TEXT NOT NULL,
    "tipo_cuenta" TEXT NOT NULL,
    "numero" TEXT NOT NULL,
    "titular" TEXT,
    "principal" BOOLEAN NOT NULL DEFAULT true,
    "activa" BOOLEAN NOT NULL DEFAULT true,
    "id_usuario" INTEGER NOT NULL,
    "createdAt" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT "cuentaBancaria_id_usuario_fkey" FOREIGN KEY ("id_usuario") REFERENCES "usuario" ("id") ON DELETE RESTRICT ON UPDATE CASCADE
);

-- CreateTable
CREATE TABLE "nomina" (
    "id" INTEGER NOT NULL PRIMARY KEY AUTOINCREMENT,
    "nombre" TEXT NOT NULL,
    "codigo" TEXT NOT NULL,
    "descripcion" TEXT DEFAULT 'sin descripcion',
    "tipo" TEXT DEFAULT 'ordinaria',
    "frecuencia" TEXT DEFAULT 'quincenal',
    "activa" BOOLEAN NOT NULL DEFAULT true,
    "borrado" BOOLEAN NOT NULL DEFAULT false,
    "id_usuario" INTEGER NOT NULL,
    "id_institucion" INTEGER,
    "updatedAt" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "createdAt" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT "nomina_id_usuario_fkey" FOREIGN KEY ("id_usuario") REFERENCES "usuario" ("id") ON DELETE RESTRICT ON UPDATE CASCADE,
    CONSTRAINT "nomina_id_institucion_fkey" FOREIGN KEY ("id_institucion") REFERENCES "institucion" ("id") ON DELETE SET NULL ON UPDATE CASCADE
);

-- CreateTable
CREATE TABLE "periodoLaboral" (
    "id" INTEGER NOT NULL PRIMARY KEY AUTOINCREMENT,
    "fecha_inicio" DATETIME NOT NULL,
    "fecha_fin" DATETIME,
    "tipo" TEXT NOT NULL,
    "motivo_fin" TEXT,
    "computa_antiguedad" BOOLEAN NOT NULL DEFAULT true,
    "observacion" TEXT,
    "funcion" TEXT,
    "resolucion" TEXT NOT NULL,
    "tipo_personal" TEXT NOT NULL,
    "grupo_grado" TEXT NOT NULL,
    "subcategoria" TEXT,
    "nivel_academico" TEXT NOT NULL DEFAULT 'bachiller',
    "id_usuario" INTEGER NOT NULL,
    "id_creador" INTEGER NOT NULL,
    "id_cargo" INTEGER,
    "id_institucion" INTEGER,
    "createdAt" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT "periodoLaboral_id_usuario_fkey" FOREIGN KEY ("id_usuario") REFERENCES "usuario" ("id") ON DELETE RESTRICT ON UPDATE CASCADE,
    CONSTRAINT "periodoLaboral_id_creador_fkey" FOREIGN KEY ("id_creador") REFERENCES "usuario" ("id") ON DELETE RESTRICT ON UPDATE CASCADE,
    CONSTRAINT "periodoLaboral_id_cargo_fkey" FOREIGN KEY ("id_cargo") REFERENCES "cargo" ("id") ON DELETE SET NULL ON UPDATE CASCADE,
    CONSTRAINT "periodoLaboral_id_institucion_fkey" FOREIGN KEY ("id_institucion") REFERENCES "institucion" ("id") ON DELETE SET NULL ON UPDATE CASCADE
);

-- CreateTable
CREATE TABLE "tabulador" (
    "id" INTEGER NOT NULL PRIMARY KEY AUTOINCREMENT,
    "nombre_gaceta" TEXT,
    "tipo_personal" TEXT NOT NULL,
    "grupo_grado" TEXT NOT NULL,
    "subcategoria" TEXT,
    "sueldo_base" DECIMAL NOT NULL,
    "fecha_inicio" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "fecha_fin" DATETIME,
    "activo" BOOLEAN NOT NULL DEFAULT true,
    "borrado" BOOLEAN NOT NULL DEFAULT false,
    "id_creador" INTEGER NOT NULL,
    "id_institucion" INTEGER,
    "createdAt" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT "tabulador_id_creador_fkey" FOREIGN KEY ("id_creador") REFERENCES "usuario" ("id") ON DELETE RESTRICT ON UPDATE CASCADE,
    CONSTRAINT "tabulador_id_institucion_fkey" FOREIGN KEY ("id_institucion") REFERENCES "institucion" ("id") ON DELETE SET NULL ON UPDATE CASCADE
);

-- CreateTable
CREATE TABLE "configuracionPrima" (
    "id" INTEGER NOT NULL PRIMARY KEY AUTOINCREMENT,
    "tipo" TEXT NOT NULL,
    "nombre" TEXT NOT NULL,
    "criterio" TEXT,
    "rango_min" INTEGER,
    "rango_max" INTEGER,
    "tipo_valor" TEXT NOT NULL,
    "valor" DECIMAL NOT NULL,
    "moneda" TEXT NOT NULL DEFAULT 'BS',
    "fecha_inicio" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "fecha_fin" DATETIME,
    "activo" BOOLEAN NOT NULL DEFAULT true,
    "borrado" BOOLEAN NOT NULL DEFAULT false,
    "id_creador" INTEGER NOT NULL,
    "id_institucion" INTEGER,
    "createdAt" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT "configuracionPrima_id_creador_fkey" FOREIGN KEY ("id_creador") REFERENCES "usuario" ("id") ON DELETE RESTRICT ON UPDATE CASCADE,
    CONSTRAINT "configuracionPrima_id_institucion_fkey" FOREIGN KEY ("id_institucion") REFERENCES "institucion" ("id") ON DELETE SET NULL ON UPDATE CASCADE
);

-- CreateTable
CREATE TABLE "reciboNomina" (
    "id" INTEGER NOT NULL PRIMARY KEY AUTOINCREMENT,
    "periodo" TEXT NOT NULL,
    "fecha_inicio" DATETIME NOT NULL,
    "fecha_fin" DATETIME NOT NULL,
    "fecha_pago" DATETIME,
    "estado" TEXT NOT NULL DEFAULT 'borrador',
    "cargo_nombre" TEXT,
    "tipo_personal" TEXT NOT NULL,
    "grupo_grado" TEXT NOT NULL,
    "nivel_academico" TEXT NOT NULL,
    "year_antiguedad" INTEGER NOT NULL DEFAULT 0,
    "cantidad_hijos" INTEGER NOT NULL DEFAULT 0,
    "tasa_bcv" DECIMAL,
    "sueldo_base" DECIMAL NOT NULL,
    "prima_profesionalizacion" DECIMAL NOT NULL DEFAULT 0,
    "prima_antiguedad" DECIMAL NOT NULL DEFAULT 0,
    "prima_hijos" DECIMAL NOT NULL DEFAULT 0,
    "cestaticket" DECIMAL NOT NULL DEFAULT 0,
    "otras_asignaciones" DECIMAL NOT NULL DEFAULT 0,
    "deduccion_ivss" DECIMAL NOT NULL DEFAULT 0,
    "deduccion_faov" DECIMAL NOT NULL DEFAULT 0,
    "deduccion_rpe" DECIMAL NOT NULL DEFAULT 0,
    "otras_deducciones" DECIMAL NOT NULL DEFAULT 0,
    "total_asignaciones" DECIMAL NOT NULL,
    "total_deducciones" DECIMAL NOT NULL,
    "neto_pagar" DECIMAL NOT NULL,
    "observaciones" TEXT,
    "detalle_extra" TEXT,
    "borrado" BOOLEAN NOT NULL DEFAULT false,
    "id_usuario" INTEGER NOT NULL,
    "id_creador" INTEGER NOT NULL,
    "id_nomina" INTEGER NOT NULL,
    "id_institucion" INTEGER,
    "createdAt" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT "reciboNomina_id_creador_fkey" FOREIGN KEY ("id_creador") REFERENCES "usuario" ("id") ON DELETE RESTRICT ON UPDATE CASCADE,
    CONSTRAINT "reciboNomina_id_usuario_fkey" FOREIGN KEY ("id_usuario") REFERENCES "usuario" ("id") ON DELETE RESTRICT ON UPDATE CASCADE,
    CONSTRAINT "reciboNomina_id_nomina_fkey" FOREIGN KEY ("id_nomina") REFERENCES "nomina" ("id") ON DELETE RESTRICT ON UPDATE CASCADE,
    CONSTRAINT "reciboNomina_id_institucion_fkey" FOREIGN KEY ("id_institucion") REFERENCES "institucion" ("id") ON DELETE SET NULL ON UPDATE CASCADE
);

-- CreateTable
CREATE TABLE "cargaFamiliar" (
    "id" INTEGER NOT NULL PRIMARY KEY AUTOINCREMENT,
    "nombre" TEXT NOT NULL,
    "nombre_dos" TEXT,
    "apellido" TEXT NOT NULL,
    "apellido_dos" TEXT,
    "cedula" INTEGER,
    "folio" TEXT,
    "genero" BOOLEAN NOT NULL DEFAULT true,
    "f_n" DATETIME NOT NULL,
    "telefono" TEXT,
    "correo" TEXT,
    "token" TEXT NOT NULL,
    "parentesco" TEXT NOT NULL,
    "estudiante" BOOLEAN NOT NULL DEFAULT false,
    "discapacidad" BOOLEAN NOT NULL DEFAULT false,
    "activo" BOOLEAN NOT NULL DEFAULT true,
    "borrado" BOOLEAN NOT NULL DEFAULT false,
    "id_usuario" INTEGER NOT NULL,
    "id_creador" INTEGER NOT NULL,
    "id_institucion" INTEGER,
    "updatedAt" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "createdAt" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT "cargaFamiliar_id_creador_fkey" FOREIGN KEY ("id_creador") REFERENCES "usuario" ("id") ON DELETE RESTRICT ON UPDATE CASCADE,
    CONSTRAINT "cargaFamiliar_id_usuario_fkey" FOREIGN KEY ("id_usuario") REFERENCES "usuario" ("id") ON DELETE RESTRICT ON UPDATE CASCADE,
    CONSTRAINT "cargaFamiliar_id_institucion_fkey" FOREIGN KEY ("id_institucion") REFERENCES "institucion" ("id") ON DELETE SET NULL ON UPDATE CASCADE
);

-- CreateTable
CREATE TABLE "eventos" (
    "id" INTEGER NOT NULL PRIMARY KEY AUTOINCREMENT,
    "tabla" TEXT NOT NULL,
    "accion" TEXT NOT NULL,
    "ip" TEXT DEFAULT '',
    "descripcion" TEXT DEFAULT '',
    "datosAntes" JSONB,
    "datosDespues" JSONB,
    "borrado" BOOLEAN NOT NULL DEFAULT false,
    "id_objeto" INTEGER NOT NULL,
    "id_usuario" INTEGER NOT NULL,
    "createdAt" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" DATETIME NOT NULL
);

-- CreateTable
CREATE TABLE "novedad" (
    "id" INTEGER NOT NULL PRIMARY KEY AUTOINCREMENT,
    "nombre" TEXT NOT NULL,
    "descripcion" TEXT NOT NULL DEFAULT 'sin descripción',
    "fechaCreacion" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "prioridad" TEXT NOT NULL DEFAULT 'baja',
    "borrado" BOOLEAN NOT NULL DEFAULT false,
    "id_usuario" INTEGER NOT NULL,
    "id_institucion" INTEGER,
    "id_departamento" INTEGER,
    "createdAt" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" DATETIME NOT NULL,
    CONSTRAINT "novedad_id_usuario_fkey" FOREIGN KEY ("id_usuario") REFERENCES "usuario" ("id") ON DELETE RESTRICT ON UPDATE CASCADE,
    CONSTRAINT "novedad_id_institucion_fkey" FOREIGN KEY ("id_institucion") REFERENCES "institucion" ("id") ON DELETE SET NULL ON UPDATE CASCADE,
    CONSTRAINT "novedad_id_departamento_fkey" FOREIGN KEY ("id_departamento") REFERENCES "departamento" ("id") ON DELETE SET NULL ON UPDATE CASCADE
);

-- CreateTable
CREATE TABLE "novedadDepartamento" (
    "id" INTEGER NOT NULL PRIMARY KEY AUTOINCREMENT,
    "estatus" TEXT NOT NULL DEFAULT 'pendiente',
    "fechaRecepcion" DATETIME,
    "borrado" BOOLEAN NOT NULL DEFAULT false,
    "id_novedad" INTEGER NOT NULL,
    "id_departamento" INTEGER NOT NULL,
    CONSTRAINT "novedadDepartamento_id_novedad_fkey" FOREIGN KEY ("id_novedad") REFERENCES "novedad" ("id") ON DELETE RESTRICT ON UPDATE CASCADE,
    CONSTRAINT "novedadDepartamento_id_departamento_fkey" FOREIGN KEY ("id_departamento") REFERENCES "departamento" ("id") ON DELETE RESTRICT ON UPDATE CASCADE
);

-- CreateTable
CREATE TABLE "notificacion" (
    "id" INTEGER NOT NULL PRIMARY KEY AUTOINCREMENT,
    "mensaje" TEXT NOT NULL,
    "fechaEnvio" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "estatus" TEXT NOT NULL DEFAULT 'enviada',
    "borrado" BOOLEAN NOT NULL DEFAULT false,
    "id_emisor" INTEGER,
    "id_receptor" INTEGER NOT NULL,
    CONSTRAINT "notificacion_id_emisor_fkey" FOREIGN KEY ("id_emisor") REFERENCES "departamento" ("id") ON DELETE SET NULL ON UPDATE CASCADE,
    CONSTRAINT "notificacion_id_receptor_fkey" FOREIGN KEY ("id_receptor") REFERENCES "departamento" ("id") ON DELETE RESTRICT ON UPDATE CASCADE
);

-- CreateTable
CREATE TABLE "_MiembrosPaises" (
    "A" INTEGER NOT NULL,
    "B" INTEGER NOT NULL,
    CONSTRAINT "_MiembrosPaises_A_fkey" FOREIGN KEY ("A") REFERENCES "pais" ("id") ON DELETE CASCADE ON UPDATE CASCADE,
    CONSTRAINT "_MiembrosPaises_B_fkey" FOREIGN KEY ("B") REFERENCES "usuario" ("id") ON DELETE CASCADE ON UPDATE CASCADE
);

-- CreateTable
CREATE TABLE "_MiembrosEstados" (
    "A" INTEGER NOT NULL,
    "B" INTEGER NOT NULL,
    CONSTRAINT "_MiembrosEstados_A_fkey" FOREIGN KEY ("A") REFERENCES "estado" ("id") ON DELETE CASCADE ON UPDATE CASCADE,
    CONSTRAINT "_MiembrosEstados_B_fkey" FOREIGN KEY ("B") REFERENCES "usuario" ("id") ON DELETE CASCADE ON UPDATE CASCADE
);

-- CreateTable
CREATE TABLE "_MiembrosMunicipios" (
    "A" INTEGER NOT NULL,
    "B" INTEGER NOT NULL,
    CONSTRAINT "_MiembrosMunicipios_A_fkey" FOREIGN KEY ("A") REFERENCES "municipio" ("id") ON DELETE CASCADE ON UPDATE CASCADE,
    CONSTRAINT "_MiembrosMunicipios_B_fkey" FOREIGN KEY ("B") REFERENCES "usuario" ("id") ON DELETE CASCADE ON UPDATE CASCADE
);

-- CreateTable
CREATE TABLE "_MiembrosParroquias" (
    "A" INTEGER NOT NULL,
    "B" INTEGER NOT NULL,
    CONSTRAINT "_MiembrosParroquias_A_fkey" FOREIGN KEY ("A") REFERENCES "parroquia" ("id") ON DELETE CASCADE ON UPDATE CASCADE,
    CONSTRAINT "_MiembrosParroquias_B_fkey" FOREIGN KEY ("B") REFERENCES "usuario" ("id") ON DELETE CASCADE ON UPDATE CASCADE
);

-- CreateTable
CREATE TABLE "_MiembrosInstitucion" (
    "A" INTEGER NOT NULL,
    "B" INTEGER NOT NULL,
    CONSTRAINT "_MiembrosInstitucion_A_fkey" FOREIGN KEY ("A") REFERENCES "institucion" ("id") ON DELETE CASCADE ON UPDATE CASCADE,
    CONSTRAINT "_MiembrosInstitucion_B_fkey" FOREIGN KEY ("B") REFERENCES "usuario" ("id") ON DELETE CASCADE ON UPDATE CASCADE
);

-- CreateTable
CREATE TABLE "_MiembrosDepartamento" (
    "A" INTEGER NOT NULL,
    "B" INTEGER NOT NULL,
    CONSTRAINT "_MiembrosDepartamento_A_fkey" FOREIGN KEY ("A") REFERENCES "departamento" ("id") ON DELETE CASCADE ON UPDATE CASCADE,
    CONSTRAINT "_MiembrosDepartamento_B_fkey" FOREIGN KEY ("B") REFERENCES "usuario" ("id") ON DELETE CASCADE ON UPDATE CASCADE
);

-- CreateTable
CREATE TABLE "_AsignadoCargo" (
    "A" INTEGER NOT NULL,
    "B" INTEGER NOT NULL,
    CONSTRAINT "_AsignadoCargo_A_fkey" FOREIGN KEY ("A") REFERENCES "cargo" ("id") ON DELETE CASCADE ON UPDATE CASCADE,
    CONSTRAINT "_AsignadoCargo_B_fkey" FOREIGN KEY ("B") REFERENCES "usuario" ("id") ON DELETE CASCADE ON UPDATE CASCADE
);

-- CreateTable
CREATE TABLE "_cargoTovocero" (
    "A" INTEGER NOT NULL,
    "B" INTEGER NOT NULL,
    CONSTRAINT "_cargoTovocero_A_fkey" FOREIGN KEY ("A") REFERENCES "cargo" ("id") ON DELETE CASCADE ON UPDATE CASCADE,
    CONSTRAINT "_cargoTovocero_B_fkey" FOREIGN KEY ("B") REFERENCES "vocero" ("id") ON DELETE CASCADE ON UPDATE CASCADE
);

-- CreateTable
CREATE TABLE "_entidadTovocero" (
    "A" INTEGER NOT NULL,
    "B" INTEGER NOT NULL,
    CONSTRAINT "_entidadTovocero_A_fkey" FOREIGN KEY ("A") REFERENCES "entidad" ("id") ON DELETE CASCADE ON UPDATE CASCADE,
    CONSTRAINT "_entidadTovocero_B_fkey" FOREIGN KEY ("B") REFERENCES "vocero" ("id") ON DELETE CASCADE ON UPDATE CASCADE
);

-- CreateTable
CREATE TABLE "_proyectoTovocero" (
    "A" INTEGER NOT NULL,
    "B" INTEGER NOT NULL,
    CONSTRAINT "_proyectoTovocero_A_fkey" FOREIGN KEY ("A") REFERENCES "proyecto" ("id") ON DELETE CASCADE ON UPDATE CASCADE,
    CONSTRAINT "_proyectoTovocero_B_fkey" FOREIGN KEY ("B") REFERENCES "vocero" ("id") ON DELETE CASCADE ON UPDATE CASCADE
);

-- CreateTable
CREATE TABLE "_beneficioTovocero" (
    "A" INTEGER NOT NULL,
    "B" INTEGER NOT NULL,
    CONSTRAINT "_beneficioTovocero_A_fkey" FOREIGN KEY ("A") REFERENCES "beneficio" ("id") ON DELETE CASCADE ON UPDATE CASCADE,
    CONSTRAINT "_beneficioTovocero_B_fkey" FOREIGN KEY ("B") REFERENCES "vocero" ("id") ON DELETE CASCADE ON UPDATE CASCADE
);

-- CreateTable
CREATE TABLE "_formacionTomodulo" (
    "A" INTEGER NOT NULL,
    "B" INTEGER NOT NULL,
    CONSTRAINT "_formacionTomodulo_A_fkey" FOREIGN KEY ("A") REFERENCES "formacion" ("id") ON DELETE CASCADE ON UPDATE CASCADE,
    CONSTRAINT "_formacionTomodulo_B_fkey" FOREIGN KEY ("B") REFERENCES "modulo" ("id") ON DELETE CASCADE ON UPDATE CASCADE
);

-- CreateTable
CREATE TABLE "_CuentaBancariaUsuario" (
    "A" INTEGER NOT NULL,
    "B" INTEGER NOT NULL,
    CONSTRAINT "_CuentaBancariaUsuario_A_fkey" FOREIGN KEY ("A") REFERENCES "cuentaBancaria" ("id") ON DELETE CASCADE ON UPDATE CASCADE,
    CONSTRAINT "_CuentaBancariaUsuario_B_fkey" FOREIGN KEY ("B") REFERENCES "usuario" ("id") ON DELETE CASCADE ON UPDATE CASCADE
);

-- CreateIndex
CREATE UNIQUE INDEX "role_nombre_key" ON "role"("nombre");

-- CreateIndex
CREATE UNIQUE INDEX "usuario_cedula_key" ON "usuario"("cedula");

-- CreateIndex
CREATE UNIQUE INDEX "usuario_telefono_key" ON "usuario"("telefono");

-- CreateIndex
CREATE UNIQUE INDEX "usuario_correo_key" ON "usuario"("correo");

-- CreateIndex
CREATE UNIQUE INDEX "usuario_token_key" ON "usuario"("token");

-- CreateIndex
CREATE INDEX "usuario_id_rol_idx" ON "usuario"("id_rol");

-- CreateIndex
CREATE INDEX "usuario_id_usuario_idx" ON "usuario"("id_usuario");

-- CreateIndex
CREATE INDEX "imagen_id_usuario_idx" ON "imagen"("id_usuario");

-- CreateIndex
CREATE UNIQUE INDEX "pais_nombre_key" ON "pais"("nombre");

-- CreateIndex
CREATE UNIQUE INDEX "pais_serial_key" ON "pais"("serial");

-- CreateIndex
CREATE UNIQUE INDEX "estado_serial_key" ON "estado"("serial");

-- CreateIndex
CREATE INDEX "estado_id_pais_idx" ON "estado"("id_pais");

-- CreateIndex
CREATE UNIQUE INDEX "municipio_serial_key" ON "municipio"("serial");

-- CreateIndex
CREATE INDEX "municipio_id_estado_idx" ON "municipio"("id_estado");

-- CreateIndex
CREATE UNIQUE INDEX "parroquia_serial_key" ON "parroquia"("serial");

-- CreateIndex
CREATE INDEX "parroquia_id_municipio_idx" ON "parroquia"("id_municipio");

-- CreateIndex
CREATE UNIQUE INDEX "institucion_rif_key" ON "institucion"("rif");

-- CreateIndex
CREATE UNIQUE INDEX "institucion_codigo_key" ON "institucion"("codigo");

-- CreateIndex
CREATE INDEX "institucion_id_parroquia_idx" ON "institucion"("id_parroquia");

-- CreateIndex
CREATE INDEX "institucion_id_municipio_idx" ON "institucion"("id_municipio");

-- CreateIndex
CREATE UNIQUE INDEX "departamento_codigo_key" ON "departamento"("codigo");

-- CreateIndex
CREATE INDEX "departamento_id_institucion_idx" ON "departamento"("id_institucion");

-- CreateIndex
CREATE UNIQUE INDEX "estante_codigo_key" ON "estante"("codigo");

-- CreateIndex
CREATE INDEX "estante_id_institucion_id_departamento_idx" ON "estante"("id_institucion", "id_departamento");

-- CreateIndex
CREATE UNIQUE INDEX "carpeta_codigo_key" ON "carpeta"("codigo");

-- CreateIndex
CREATE INDEX "carpeta_id_estante_idx" ON "carpeta"("id_estante");

-- CreateIndex
CREATE INDEX "carpeta_id_departamento_idx" ON "carpeta"("id_departamento");

-- CreateIndex
CREATE UNIQUE INDEX "archivo_nombre_sistema_key" ON "archivo"("nombre_sistema");

-- CreateIndex
CREATE UNIQUE INDEX "archivo_codigo_key" ON "archivo"("codigo");

-- CreateIndex
CREATE UNIQUE INDEX "archivo_hash_key" ON "archivo"("hash");

-- CreateIndex
CREATE INDEX "archivo_id_carpeta_idx" ON "archivo"("id_carpeta");

-- CreateIndex
CREATE INDEX "archivo_id_estante_idx" ON "archivo"("id_estante");

-- CreateIndex
CREATE INDEX "archivo_id_departamento_idx" ON "archivo"("id_departamento");

-- CreateIndex
CREATE UNIQUE INDEX "cargo_nombre_key" ON "cargo"("nombre");

-- CreateIndex
CREATE INDEX "asignacion_geografica_id_usuario_idx" ON "asignacion_geografica"("id_usuario");

-- CreateIndex
CREATE UNIQUE INDEX "comuna_rif_key" ON "comuna"("rif");

-- CreateIndex
CREATE UNIQUE INDEX "comuna_codigo_key" ON "comuna"("codigo");

-- CreateIndex
CREATE INDEX "comuna_id_parroquia_idx" ON "comuna"("id_parroquia");

-- CreateIndex
CREATE UNIQUE INDEX "circuito_codigo_key" ON "circuito"("codigo");

-- CreateIndex
CREATE INDEX "circuito_id_parroquia_idx" ON "circuito"("id_parroquia");

-- CreateIndex
CREATE UNIQUE INDEX "consejo_rif_key" ON "consejo"("rif");

-- CreateIndex
CREATE UNIQUE INDEX "consejo_codigo_key" ON "consejo"("codigo");

-- CreateIndex
CREATE INDEX "consejo_id_parroquia_idx" ON "consejo"("id_parroquia");

-- CreateIndex
CREATE INDEX "consejo_id_comuna_idx" ON "consejo"("id_comuna");

-- CreateIndex
CREATE INDEX "consejo_id_circuito_idx" ON "consejo"("id_circuito");

-- CreateIndex
CREATE UNIQUE INDEX "entidad_nombre_key" ON "entidad"("nombre");

-- CreateIndex
CREATE UNIQUE INDEX "proyecto_nombre_key" ON "proyecto"("nombre");

-- CreateIndex
CREATE INDEX "proyecto_id_vocero_idx" ON "proyecto"("id_vocero");

-- CreateIndex
CREATE UNIQUE INDEX "beneficio_nombre_key" ON "beneficio"("nombre");

-- CreateIndex
CREATE INDEX "familiar_id_vocero_idx" ON "familiar"("id_vocero");

-- CreateIndex
CREATE INDEX "familiar_id_creadorV_idx" ON "familiar"("id_creadorV");

-- CreateIndex
CREATE UNIQUE INDEX "vocero_cedula_key" ON "vocero"("cedula");

-- CreateIndex
CREATE UNIQUE INDEX "vocero_folio_key" ON "vocero"("folio");

-- CreateIndex
CREATE UNIQUE INDEX "vocero_token_key" ON "vocero"("token");

-- CreateIndex
CREATE INDEX "vocero_id_parroquia_idx" ON "vocero"("id_parroquia");

-- CreateIndex
CREATE INDEX "vocero_id_comuna_idx" ON "vocero"("id_comuna");

-- CreateIndex
CREATE INDEX "vocero_id_consejo_idx" ON "vocero"("id_consejo");

-- CreateIndex
CREATE INDEX "vocero_id_circuito_idx" ON "vocero"("id_circuito");

-- CreateIndex
CREATE INDEX "vocero_id_usuario_idx" ON "vocero"("id_usuario");

-- CreateIndex
CREATE INDEX "vocero_id_creadorV_idx" ON "vocero"("id_creadorV");

-- CreateIndex
CREATE UNIQUE INDEX "formacion_nombre_key" ON "formacion"("nombre");

-- CreateIndex
CREATE INDEX "formacion_id_institucion_idx" ON "formacion"("id_institucion");

-- CreateIndex
CREATE INDEX "formacion_id_departamento_idx" ON "formacion"("id_departamento");

-- CreateIndex
CREATE UNIQUE INDEX "modulo_nombre_key" ON "modulo"("nombre");

-- CreateIndex
CREATE INDEX "curso_id_vocero_id_formacion_idx" ON "curso"("id_vocero", "id_formacion");

-- CreateIndex
CREATE INDEX "curso_id_formacion_idx" ON "curso"("id_formacion");

-- CreateIndex
CREATE INDEX "asistencia_id_curso_id_vocero_idx" ON "asistencia"("id_curso", "id_vocero");

-- CreateIndex
CREATE INDEX "asistencia_id_modulo_idx" ON "asistencia"("id_modulo");

-- CreateIndex
CREATE UNIQUE INDEX "cuentaBancaria_id_usuario_numero_key" ON "cuentaBancaria"("id_usuario", "numero");

-- CreateIndex
CREATE INDEX "nomina_id_institucion_idx" ON "nomina"("id_institucion");

-- CreateIndex
CREATE UNIQUE INDEX "nomina_nombre_id_institucion_key" ON "nomina"("nombre", "id_institucion");

-- CreateIndex
CREATE UNIQUE INDEX "nomina_codigo_id_institucion_key" ON "nomina"("codigo", "id_institucion");

-- CreateIndex
CREATE INDEX "periodoLaboral_id_usuario_fecha_inicio_idx" ON "periodoLaboral"("id_usuario", "fecha_inicio");

-- CreateIndex
CREATE INDEX "periodoLaboral_id_institucion_idx" ON "periodoLaboral"("id_institucion");

-- CreateIndex
CREATE INDEX "tabulador_tipo_personal_grupo_grado_subcategoria_activo_idx" ON "tabulador"("tipo_personal", "grupo_grado", "subcategoria", "activo");

-- CreateIndex
CREATE INDEX "tabulador_id_institucion_idx" ON "tabulador"("id_institucion");

-- CreateIndex
CREATE INDEX "configuracionPrima_tipo_activo_idx" ON "configuracionPrima"("tipo", "activo");

-- CreateIndex
CREATE INDEX "configuracionPrima_id_institucion_idx" ON "configuracionPrima"("id_institucion");

-- CreateIndex
CREATE INDEX "reciboNomina_id_nomina_periodo_idx" ON "reciboNomina"("id_nomina", "periodo");

-- CreateIndex
CREATE INDEX "reciboNomina_id_institucion_idx" ON "reciboNomina"("id_institucion");

-- CreateIndex
CREATE UNIQUE INDEX "reciboNomina_id_usuario_id_nomina_periodo_key" ON "reciboNomina"("id_usuario", "id_nomina", "periodo");

-- CreateIndex
CREATE UNIQUE INDEX "cargaFamiliar_cedula_key" ON "cargaFamiliar"("cedula");

-- CreateIndex
CREATE UNIQUE INDEX "cargaFamiliar_folio_key" ON "cargaFamiliar"("folio");

-- CreateIndex
CREATE UNIQUE INDEX "cargaFamiliar_token_key" ON "cargaFamiliar"("token");

-- CreateIndex
CREATE INDEX "cargaFamiliar_id_usuario_idx" ON "cargaFamiliar"("id_usuario");

-- CreateIndex
CREATE INDEX "cargaFamiliar_id_institucion_idx" ON "cargaFamiliar"("id_institucion");

-- CreateIndex
CREATE INDEX "eventos_tabla_id_objeto_idx" ON "eventos"("tabla", "id_objeto");

-- CreateIndex
CREATE INDEX "eventos_id_usuario_idx" ON "eventos"("id_usuario");

-- CreateIndex
CREATE INDEX "novedad_id_institucion_idx" ON "novedad"("id_institucion");

-- CreateIndex
CREATE INDEX "novedad_id_departamento_idx" ON "novedad"("id_departamento");

-- CreateIndex
CREATE INDEX "novedadDepartamento_id_departamento_estatus_idx" ON "novedadDepartamento"("id_departamento", "estatus");

-- CreateIndex
CREATE INDEX "notificacion_id_receptor_idx" ON "notificacion"("id_receptor");

-- CreateIndex
CREATE UNIQUE INDEX "_MiembrosPaises_AB_unique" ON "_MiembrosPaises"("A", "B");

-- CreateIndex
CREATE INDEX "_MiembrosPaises_B_index" ON "_MiembrosPaises"("B");

-- CreateIndex
CREATE UNIQUE INDEX "_MiembrosEstados_AB_unique" ON "_MiembrosEstados"("A", "B");

-- CreateIndex
CREATE INDEX "_MiembrosEstados_B_index" ON "_MiembrosEstados"("B");

-- CreateIndex
CREATE UNIQUE INDEX "_MiembrosMunicipios_AB_unique" ON "_MiembrosMunicipios"("A", "B");

-- CreateIndex
CREATE INDEX "_MiembrosMunicipios_B_index" ON "_MiembrosMunicipios"("B");

-- CreateIndex
CREATE UNIQUE INDEX "_MiembrosParroquias_AB_unique" ON "_MiembrosParroquias"("A", "B");

-- CreateIndex
CREATE INDEX "_MiembrosParroquias_B_index" ON "_MiembrosParroquias"("B");

-- CreateIndex
CREATE UNIQUE INDEX "_MiembrosInstitucion_AB_unique" ON "_MiembrosInstitucion"("A", "B");

-- CreateIndex
CREATE INDEX "_MiembrosInstitucion_B_index" ON "_MiembrosInstitucion"("B");

-- CreateIndex
CREATE UNIQUE INDEX "_MiembrosDepartamento_AB_unique" ON "_MiembrosDepartamento"("A", "B");

-- CreateIndex
CREATE INDEX "_MiembrosDepartamento_B_index" ON "_MiembrosDepartamento"("B");

-- CreateIndex
CREATE UNIQUE INDEX "_AsignadoCargo_AB_unique" ON "_AsignadoCargo"("A", "B");

-- CreateIndex
CREATE INDEX "_AsignadoCargo_B_index" ON "_AsignadoCargo"("B");

-- CreateIndex
CREATE UNIQUE INDEX "_cargoTovocero_AB_unique" ON "_cargoTovocero"("A", "B");

-- CreateIndex
CREATE INDEX "_cargoTovocero_B_index" ON "_cargoTovocero"("B");

-- CreateIndex
CREATE UNIQUE INDEX "_entidadTovocero_AB_unique" ON "_entidadTovocero"("A", "B");

-- CreateIndex
CREATE INDEX "_entidadTovocero_B_index" ON "_entidadTovocero"("B");

-- CreateIndex
CREATE UNIQUE INDEX "_proyectoTovocero_AB_unique" ON "_proyectoTovocero"("A", "B");

-- CreateIndex
CREATE INDEX "_proyectoTovocero_B_index" ON "_proyectoTovocero"("B");

-- CreateIndex
CREATE UNIQUE INDEX "_beneficioTovocero_AB_unique" ON "_beneficioTovocero"("A", "B");

-- CreateIndex
CREATE INDEX "_beneficioTovocero_B_index" ON "_beneficioTovocero"("B");

-- CreateIndex
CREATE UNIQUE INDEX "_formacionTomodulo_AB_unique" ON "_formacionTomodulo"("A", "B");

-- CreateIndex
CREATE INDEX "_formacionTomodulo_B_index" ON "_formacionTomodulo"("B");

-- CreateIndex
CREATE UNIQUE INDEX "_CuentaBancariaUsuario_AB_unique" ON "_CuentaBancariaUsuario"("A", "B");

-- CreateIndex
CREATE INDEX "_CuentaBancariaUsuario_B_index" ON "_CuentaBancariaUsuario"("B");
