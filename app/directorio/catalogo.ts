export const categories = {
  economia: "Beneficios económicos",
  educacion: "Educación",
  trabajo: "Trabajo",
  salud: "Salud y rehabilitación",
  derechos: "Derechos y trámites",
  organizaciones: "Organizaciones",
} as const;

export const ages = {
  primera: "Primera infancia",
  infancia: "Niños y niñas",
  adolescencia: "Adolescentes",
  juventud: "Jóvenes",
  adultez: "Adultos",
  mayores: "Adultos mayores",
} as const;

export const regions = [
  "Arica y Parinacota", "Tarapacá", "Antofagasta", "Atacama", "Coquimbo",
  "Valparaíso", "Metropolitana de Santiago", "Libertador General Bernardo O’Higgins",
  "Maule", "Ñuble", "Biobío", "La Araucanía", "Los Ríos", "Los Lagos",
  "Aysén", "Magallanes y de la Antártica Chilena",
] as const;

export type Category = keyof typeof categories;
export type Age = keyof typeof ages;
export type Region = typeof regions[number];
export type Cost = "Gratis" | "Según condiciones";

export type Contact = {
  channel: string;
  hours: string;
  url: string;
  telephone?: string;
  email?: string;
  address?: string;
};

export type Service = {
  id: string;
  name: string;
  organization: string;
  initials: string;
  logo?: string;
  categories: Category[];
  ages: Age[] | "Todas";
  regions: Region[] | "Nacional";
  cost: Cost;
  conditions: string;
  summary: string;
  audience: string;
  requirements: string[];
  documents: { name: string; where: string }[];
  contact: Contact;
  official: string;
  reviewed: string;
  keywords: string[];
};

const reviewed = "2026-12-17";
const chileAtiende: Contact = {
  channel: "Call center ChileAtiende",
  hours: "Lunes a viernes, 08:00 a 18:00. Sucursales: horario según oficina.",
  telephone: "101",
  url: "https://formulario.chileatiende.cl/",
};

const senadis: Contact = {
  channel: "Atención ciudadana SENADIS",
  hours: "Lunes a viernes, 09:00 a 14:00. En Magallanes también de lunes a jueves, 14:00 a 16:00. Formulario disponible a toda hora.",
  url: "https://contactenos.senadis.gob.cl/",
  address: "Oficinas regionales en la plataforma de atención.",
};

const social: Contact = {
  channel: "Mesa de ayuda Ventanilla Única Social",
  hours: "Lunes a viernes, 09:00 a 18:00. Atención municipal: horario según comuna.",
  telephone: "800 104 777",
  url: "https://www.ventanillaunicasocial.gob.cl/",
};

export const services: Service[] = [
  {
    id: "subsidio-discapacidad", name: "Subsidio de Discapacidad para menores de 18 años",
    organization: "Instituto de Previsión Social", initials: "IPS", categories: ["economia"],
    ages: ["primera", "infancia", "adolescencia"], regions: "Nacional", cost: "Gratis",
    conditions: "La solicitud es gratuita. El IPS evalúa el cumplimiento de los requisitos.",
    summary: "Aporte económico mensual dirigido a niñas, niños y adolescentes que cumplen los requisitos de discapacidad, residencia y vulnerabilidad.",
    audience: "Menores de 18 años y las personas o instituciones a cargo de su cuidado.",
    requirements: ["Estar dentro del 60 % más vulnerable según el Registro Social de Hogares.", "Acreditar residencia continua en Chile durante los tres años previos a la solicitud.", "Contar con acreditación de discapacidad vigente conforme a los criterios oficiales."],
    documents: [{name: "Certificación o credencial de discapacidad", where: "Solicítala a COMPIN o Registro Civil, según corresponda."}, {name: "Antecedentes de cuidado o representación", where: "Adjunta la resolución, informe social u otro antecedente que corresponda a tu situación."}],
    contact: chileAtiende, official: "https://www.chileatiende.gob.cl/fichas/43187", reviewed,
    keywords: ["subsidio", "bono", "aporte", "dinero", "menor de edad", "discapacidad severa", "ayuda económica"],
  },
  {
    id: "pension-invalidez", name: "Pensión Básica Solidaria de Invalidez",
    organization: "Instituto de Previsión Social", initials: "IPS", categories: ["economia"],
    ages: ["juventud", "adultez", "mayores"], regions: "Nacional", cost: "Gratis",
    conditions: "Solicitar la evaluación es gratuito. La aprobación depende del IPS y de la evaluación médica competente.",
    summary: "Aporte mensual para personas de 18 a 64 años que cumplen los requisitos previsionales, de residencia, focalización e invalidez.",
    audience: "Personas de 18 a 64 años sin derecho a pensión que cumplan los requisitos oficiales.",
    requirements: ["No tener derecho a una pensión como titular o persona beneficiaria.", "Integrar un grupo familiar del 80 % más vulnerable según la focalización del beneficio.", "Acreditar al menos cinco de los últimos seis años de residencia en Chile."],
    documents: [{name: "Identificación y antecedentes médicos disponibles", where: "Presenta tu identificación y, si los tienes, informes o exámenes de tu equipo tratante ante ChileAtiende."}],
    contact: chileAtiende, official: "https://www.chileatiende.gob.cl/fichas/5178", reviewed,
    keywords: ["pension", "pbsi", "invalidez", "discapacidad", "ayuda económica", "dinero"],
  },
  {
    id: "certificacion-compin", name: "Certificación de discapacidad de la COMPIN",
    organization: "Comisión de Medicina Preventiva e Invalidez", initials: "COMPIN", categories: ["derechos", "salud"],
    ages: "Todas", regions: "Nacional", cost: "Gratis",
    conditions: "El trámite de certificación no tiene costo.",
    summary: "Evalúa y certifica la discapacidad. La resolución permite continuar con la inscripción en el Registro Nacional de la Discapacidad.",
    audience: "Personas cuya condición de salud limita sus actividades. Para menores de 18 años actúa quien tenga su representación.",
    requirements: ["Contar con un RUN definitivo o provisorio.", "Quien realiza la solicitud en línea debe contar con ClaveÚnica."],
    documents: [{name: "Informe biomédico funcional", where: "Solicítalo a un profesional habilitado de tu red de salud."}, {name: "Informe social y de redes de apoyo", where: "Pídelo a un trabajador o asistente social de la red pública o privada."}],
    contact: {channel: "Portal de COMPIN y oficina regional", hours: "Solicitud en línea durante todo el año. Para atención presencial, consulta el horario de la oficina que te corresponda.", url: "https://compin.cerofilas.gob.cl/"},
    official: "https://www.chileatiende.gob.cl/fichas/83219-certificacion-de-discapacidad-de-la-compin", reviewed,
    keywords: ["compin", "credencial", "carnet", "registro", "certificar discapacidad", "certificado", "autismo"],
  },
  {
    id: "registro-discapacidad", name: "Registro Nacional de la Discapacidad",
    organization: "Servicio de Registro Civil e Identificación", initials: "RND", categories: ["derechos"],
    ages: "Todas", regions: "Nacional", cost: "Según condiciones",
    conditions: "El certificado de inscripción es gratuito en línea y en Módulos Express ChileAtiende. La emisión presencial en oficinas del Registro Civil tiene arancel.",
    summary: "Acredita la inscripción en el registro oficial de discapacidad y facilita el acceso a beneficios que solicitan ese antecedente.",
    audience: "Personas certificadas por COMPIN y entidades que estén a cargo de personas con discapacidad, según los requisitos.",
    requirements: ["Obtener la resolución de COMPIN. Ese organismo remite los antecedentes al Registro Civil.", "Consultar el estado de la inscripción y el canal de emisión que corresponda."],
    documents: [{name: "Resolución de certificación", where: "La emite COMPIN. El certificado de inscripción se puede consultar en el Registro Civil."}],
    contact: {channel: "Registro Civil", hours: "Oficina virtual disponible en todo horario. Atención presencial: confirma los días y horarios de tu oficina.", telephone: "600 370 2000", url: "https://www.registrocivil.cl/"},
    official: "https://www.chileatiende.gob.cl/fichas/3349", reviewed,
    keywords: ["rnd", "credencial", "registro civil", "carnet de discapacidad", "certificado", "inscripción"],
  },
  {
    id: "beca-discapacidad", name: "Beca para estudiantes en situación de discapacidad",
    organization: "Ministerio de Educación", initials: "MINEDUC", categories: ["educacion", "economia"],
    ages: ["adolescencia", "juventud", "adultez", "mayores"], regions: "Nacional", cost: "Gratis",
    conditions: "La postulación es gratuita. Hay cupos limitados y el beneficio puede cubrir parte del arancel según la beca y la carrera.",
    summary: "Cupos de becas de arancel para estudiantes en situación de discapacidad que ingresan a la educación superior.",
    audience: "Personas que ingresan a una institución elegible y cumplen las condiciones académicas y de acreditación.",
    requirements: ["Estar inscrito en el Registro Nacional de la Discapacidad en la fecha exigida para la convocatoria.", "Completar el FUAS dentro del plazo y cumplir los requisitos de la beca."],
    documents: [{name: "FUAS y antecedentes de respaldo, si corresponde", where: "Completa el formulario oficial y consulta a la institución de educación superior por la acreditación solicitada."}],
    contact: {channel: "Ayuda Mineduc", hours: "Lunes a viernes, 08:00 a 18:00.", telephone: "600 600 2626", url: "https://www.ayudamineduc.cl/ficha/atencion-call-center-600-600-2626-5"},
    official: "https://ayudamineduc.cl/ficha/becas-para-estudiantes-en-situacion-de-discapacidad", reviewed,
    keywords: ["beca", "estudiar", "universidad", "fuas", "arancel", "educación superior", "instituto"],
  },
  {
    id: "bolsa-empleo", name: "Bolsa Nacional de Empleo",
    organization: "Bolsa Nacional de Empleo", initials: "BNE", categories: ["trabajo"],
    ages: ["adolescencia", "juventud", "adultez", "mayores"], regions: "Nacional", cost: "Gratis",
    conditions: "El acceso a la plataforma y al servicio de intermediación laboral es gratuito.",
    summary: "Plataforma de búsqueda de ofertas de trabajo y registro de currículum para postular en línea.",
    audience: "Personas que buscan empleo. Confirma los requisitos de inscripción y de cada vacante.",
    requirements: ["Crear una cuenta en el portal para postular a las ofertas.", "Revisar requisitos y condiciones de contratación de cada aviso."],
    documents: [{name: "Currículum y antecedentes laborales", where: "Completa tu perfil en el portal de la Bolsa Nacional de Empleo."}],
    contact: {channel: "Mesa de ayuda BNE", hours: "La plataforma está disponible en línea. Confirma el horario vigente de la mesa de ayuda en el contacto oficial.", telephone: "+56 2 2405 5200", email: "soporte@bne.cl", url: "https://www.bne.cl/contact"},
    official: "https://www.chileatiende.gob.cl/fichas/5072", reviewed,
    keywords: ["empleo", "trabajo", "pega", "curriculum", "postular", "vacante", "inclusión laboral"],
  },
  {
    id: "ayudas-tecnicas", name: "Financiamiento de ayudas técnicas",
    organization: "Servicio Nacional de la Discapacidad", initials: "SENADIS", categories: ["salud", "economia"],
    ages: "Todas", regions: "Nacional", cost: "Según condiciones",
    conditions: "El financiamiento puede ser total o parcial según el programa, la evaluación y el presupuesto. Revisa las bases vigentes.",
    summary: "Financia implementos de apoyo que facilitan la autonomía y la movilidad, según la convocatoria disponible.",
    audience: "Personas con discapacidad que requieran una ayuda técnica y cumplan las condiciones del llamado.",
    requirements: ["Revisar requisitos de edad, registro, tramo socioeconómico y plazos en las bases vigentes.", "La evaluación y la entrega están sujetas a criterios de priorización y recursos disponibles."],
    documents: [{name: "Formulario de indicación de ayuda técnica", where: "Descarga el formulario de la convocatoria y pide a tu profesional tratante que lo complete cuando corresponda."}],
    contact: senadis, official: "https://www.ventanillaunicasocial.gob.cl/ficha/199/ayudas-tecnicas-personas-discapacidad", reviewed,
    keywords: ["ayuda tecnica", "silla de ruedas", "audifono", "movilidad", "protesis", "rehabilitacion", "senadis"],
  },
  {
    id: "orientacion-senadis", name: "Atención ciudadana de SENADIS",
    organization: "Servicio Nacional de la Discapacidad", initials: "SENADIS", categories: ["organizaciones", "derechos"],
    ages: "Todas", regions: "Nacional", cost: "Gratis",
    conditions: "El canal de orientación permite realizar consultas, solicitudes y sugerencias sin cobro.",
    summary: "Orientación sobre programas, inclusión y redes de apoyo por los canales de atención ciudadana de SENADIS.",
    audience: "Personas con discapacidad, familias, personas cuidadoras y organizaciones.",
    requirements: ["Elegir un canal de atención virtual, telefónico o presencial.", "Para atención regional, consultar el canal correspondiente en el sitio oficial."],
    documents: [{name: "Antecedentes de la consulta, si son necesarios", where: "Revisa el formulario oficial antes de adjuntar documentos."}],
    contact: senadis, official: "https://contactenos.senadis.gob.cl/", reviewed,
    keywords: ["organizacion", "senadis", "orientacion", "oficina", "inclusion", "accesibilidad", "apoyo"],
  },
  {
    id: "orientacion-juridica", name: "Orientación jurídica gratuita",
    organization: "Corporaciones de Asistencia Judicial", initials: "CAJ", categories: ["derechos"],
    ages: "Todas", regions: "Nacional", cost: "Gratis",
    conditions: "La orientación jurídica es gratuita. El patrocinio en juicio se evalúa según las condiciones de acceso de la CAJ.",
    summary: "Atención para conocer tus derechos, las vías para resolver un conflicto y las alternativas de representación jurídica.",
    audience: "Personas que necesitan orientación jurídica. Para representación, consulta la evaluación del organismo.",
    requirements: ["Contactar a la CAJ que corresponda a la comuna.", "Para patrocinio, presentar los antecedentes que solicite la institución."],
    documents: [{name: "Identificación y antecedentes del caso", where: "Consulta qué debes llevar directamente al centro que atiende tu comuna."}],
    contact: {channel: "Centro de atención territorial de la CAJ", hours: "Los días y horarios dependen del centro. Consulta la ficha oficial para ubicar tu oficina antes de asistir.", url: "https://www.chileatiende.gob.cl/fichas/17940-asesoria-juridica-profesional-y-gratuita"},
    official: "https://www.chileatiende.gob.cl/fichas/17940-asesoria-juridica-profesional-y-gratuita", reviewed,
    keywords: ["abogado", "asistencia judicial", "demanda", "discriminacion", "derechos", "asesoria", "caj", "legal"],
  },
  {
    id: "persona-cuidadora", name: "Acreditación de persona cuidadora",
    organization: "Ministerio de Desarrollo Social y Familia", initials: "MDSF", categories: ["derechos", "organizaciones"],
    ages: ["juventud", "adultez", "mayores"], regions: "Nacional", cost: "Gratis",
    conditions: "La acreditación y el acceso a la credencial no tienen costo.",
    summary: "Permite registrar el rol de cuidado en el Registro Social de Hogares y solicitar la credencial correspondiente.",
    audience: "Personas que brindan cuidados no remunerados y cumplen las condiciones oficiales.",
    requirements: ["Ingresar o actualizar el complemento de cuidados del Registro Social de Hogares.", "Acreditar la relación de cuidado según el procedimiento de la comuna y del RSH."],
    documents: [{name: "ClaveÚnica y antecedentes de la situación de cuidado", where: "Completa el complemento en Ventanilla Única Social o consulta en la municipalidad."}],
    contact: social, official: "https://www.chileatiende.gob.cl/fichas/112779", reviewed,
    keywords: ["cuidadora", "cuidador", "cuidar", "credencial", "chile cuida", "dependencia", "cuidados"],
  },
  {
    id: "red-local-cuidados", name: "Red Local de Apoyos y Cuidados",
    organization: "Ministerio de Desarrollo Social y Familia", initials: "MDSF", categories: ["organizaciones", "salud"],
    ages: "Todas", regions: "Nacional", cost: "Gratis",
    conditions: "La atención del programa no tiene costo. Opera en comunas participantes y tiene cupos sujetos a evaluación.",
    summary: "Apoyo a personas con dependencia funcional y acompañamiento a quienes realizan el cuidado principal.",
    audience: "Personas con dependencia funcional moderada o severa y sus cuidadores principales.",
    requirements: ["Mantener actualizado el Registro Social de Hogares.", "Consultar si el programa se ejecuta en tu comuna y si hay cupos."],
    documents: [{name: "Registro Social de Hogares actualizado", where: "Revisa los antecedentes del hogar en Ventanilla Única Social o en tu municipio."}],
    contact: social, official: "https://www.chileatiende.gob.cl/fichas/60238", reviewed,
    keywords: ["red local", "sobrecarga", "dependencia", "cuidadora", "cuidador", "cuidados", "asistencia"],
  },
  {
    id: "terapia-providencia", name: "Asesorías terapéuticas y estimulación temprana en Providencia",
    organization: "Municipalidad de Providencia", initials: "PROVI", categories: ["salud"],
    ages: ["primera", "infancia", "adolescencia"], regions: ["Metropolitana de Santiago"], cost: "Gratis",
    conditions: "Servicio municipal gratuito para residentes de Providencia. Consulta disponibilidad directamente.",
    summary: "Asesorías individuales de fonoaudiología y terapia ocupacional para niños, niñas y adolescentes.",
    audience: "Niños, niñas y adolescentes que viven en Providencia.",
    requirements: ["Residir en la comuna de Providencia.", "Consultar el proceso de ingreso con la oficina responsable."],
    documents: [{name: "Antecedentes de ingreso", where: "La ficha municipal no enumera documentos obligatorios. Consulta con la oficina antes de asistir."}],
    contact: {channel: "Casona de la Diversidad e Inclusión", hours: "Lun. a jue., 09:00–14:00 y 15:00–17:30. Vie., 09:00–14:00 y 15:00–16:30.", email: "diversidad@providencia.cl", telephone: "+56 2 3221 9700", address: "José Miguel Claro 543, Providencia.", url: "https://providencia.cl/provi/comunidad/discapacidad/dispacidad-dideco"},
    official: "https://transparencia.providencia.cl/Carpeta/VerTablaV/408098", reviewed,
    keywords: ["fonoaudiologia", "terapia ocupacional", "estimulacion", "providencia", "autismo", "neurodivergencia", "rehabilitación infantil"],
  },
];
