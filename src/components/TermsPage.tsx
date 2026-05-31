import { useState } from 'react'
import { Footer } from './Footer'

type TermsItem = {
  title: string
  body: string
}

const TERMS_ITEMS: TermsItem[] = [
  {
    title: '1. ACEPTACIÓN Y VINCULACIÓN JURÍDICA',
    body: `El acceso, registro, autenticación, navegación o uso de la plataforma constituye manifestación expresa, libre, específica, informada e inequívoca de aceptación de los presentes términos. Estos términos son vinculantes para todo usuario, ya sea profesional de salud o paciente. Si el usuario no está de acuerdo, deberá abstenerse de utilizar el sistema.

El uso continuado de la plataforma después de modificaciones publicadas constituye aceptación de dichas modificaciones.`,
  },
  {
    title: '2. NATURALEZA TECNOLÓGICA DEL SERVICIO',
    body: `La plataforma es exclusivamente una solución tecnológica de almacenamiento, organización y visualización de información clínica. No presta servicios médicos, no participa en diagnósticos, no valida contenido clínico y no sustituye el criterio profesional. El proveedor no tiene relación asistencial con pacientes ni participa en decisiones clínicas.`,
  },
  {
    title: '3. DEFINICIONES',
    body: `Para efectos de interpretación:

Proveedor: titular del software y operador tecnológico.
Profesional: odontólogo o entidad sanitaria usuaria.
Paciente: titular de datos personales.
Responsable del Tratamiento: el profesional, quien decide finalidad y uso de datos personales.
Encargado del Tratamiento: el proveedor, quien procesa datos por cuenta del responsable.
Subencargado: proveedor tecnológico externo.
Datos clínicos: toda información médica almacenada.
Credenciales: datos de autenticación.`,
  },
  {
    title: '4. ROLES EN EL TRATAMIENTO DE DATOS PERSONALES',
    body: `Cuando en este documento se mencione responsable o encargado se entenderá exclusivamente respecto del tratamiento de datos personales. El profesional actúa como responsable del tratamiento porque decide finalidad, contenido y uso de la información. El proveedor actúa únicamente como encargado del tratamiento y procesa datos personales exclusivamente por cuenta del profesional y conforme a sus instrucciones documentadas.`,
  },
  {
    title: '5. FINALIDAD DEL SERVICIO',
    body: `La plataforma solo puede ser utilizada para gestión, almacenamiento y consulta de historias clínicas odontológicas y documentos asociados. Queda prohibido cualquier uso distinto, incluyendo almacenamiento de información ajena a la finalidad médica o uso para fines ilícitos o no sanitarios.`,
  },
  {
    title: '6. LICENCIA DE USO',
    body: `Se concede licencia limitada, revocable, no exclusiva e intransferible para uso del software. El proveedor podrá suspender el acceso ante incumplimientos, riesgos de seguridad o uso indebido.`,
  },
  {
    title: '7. OBLIGACIONES DEL PROFESIONAL',
    body: `El profesional declara y garantiza:

– que cuenta con autorización válida del paciente para tratar sus datos
– que la información cargada es veraz
– que cumple normativa sanitaria aplicable
– que configura permisos correctamente
– que revoca accesos cuando corresponda
– que protege credenciales

El profesional es responsable exclusivo del cumplimiento normativo sanitario y del tratamiento legal de los datos personales.`,
  },
  {
    title: '8. RESPONSABILIDAD DEL PACIENTE',
    body: `El paciente es responsable de la confidencialidad de sus credenciales, del uso de su acceso y de la veracidad de la información que suministre directamente.`,
  },
  {
    title: '9. CREDENCIALES Y ACCESO',
    body: `Toda actividad realizada mediante una cuenta se presume realizada por su titular. El proveedor no responde por accesos indebidos derivados de negligencia, pérdida de credenciales, uso compartido o falta de medidas de seguridad por parte del usuario.`,
  },
  {
    title: '10. CONTENIDO CARGADO',
    body: `El proveedor actúa exclusivamente como custodio técnico de la información. No revisa ni valida contenido. La responsabilidad sobre exactitud, legalidad y pertinencia de los datos corresponde al profesional.`,
  },
  {
    title: '11. EXACTITUD DE INFORMACIÓN CLÍNICA',
    body: `El proveedor no garantiza veracidad, precisión, utilidad médica ni idoneidad de la información almacenada y no responde por decisiones clínicas tomadas con base en ella.`,
  },
  {
    title: '12. FIRMA ELECTRÓNICA',
    body: `Cuando el sistema permita firma electrónica, la verificación de identidad corresponde exclusivamente al profesional, quien asume responsabilidad por su validez.`,
  },
  {
    title: '13. INFRAESTRUCTURA TECNOLÓGICA',
    body: `La plataforma opera mediante servicios de computación en la nube provistos por terceros que actúan como subencargados del tratamiento de datos personales y aplican estándares de seguridad de industria.`,
  },
  {
    title: '14. TRANSFERENCIA INTERNACIONAL',
    body: `El usuario autoriza que la información pueda almacenarse o procesarse en servidores ubicados dentro o fuera del país únicamente para fines técnicos de funcionamiento del sistema y sin que ello implique cambio de finalidad del tratamiento.`,
  },
  {
    title: '15. SEGURIDAD DE LA INFORMACIÓN',
    body: `El proveedor implementa medidas técnicas, administrativas y organizativas razonables para proteger la información contra acceso no autorizado, pérdida o alteración. Sin embargo, ningún sistema es absolutamente invulnerable.`,
  },
  {
    title: '16. RESPONSABILIDAD COMPARTIDA DE SEGURIDAD',
    body: `La seguridad es responsabilidad compartida. El proveedor protege infraestructura y sistema. El usuario protege credenciales, dispositivos y accesos autorizados.`,
  },
  {
    title: '17. INCIDENTES DE SEGURIDAD',
    body: `En caso de incidentes de seguridad el proveedor notificará al profesional dentro de plazo razonable desde su detección y cooperará en su gestión. No será responsable cuando el incidente derive de acciones u omisiones del usuario.`,
  },
  {
    title: '18. REGISTROS DE ACTIVIDAD',
    body: `La plataforma registra logs técnicos y de actividad para auditoría, trazabilidad, seguridad y cumplimiento normativo. Estos registros pueden utilizarse como evidencia.`,
  },
  {
    title: '19. DISPONIBILIDAD',
    body: `El servicio puede suspenderse por mantenimiento, fallas externas, eventos de fuerza mayor o acciones de terceros proveedores tecnológicos.`,
  },
  {
    title: '20. NO CUSTODIA LEGAL',
    body: `El proveedor no es custodio legal de historias clínicas. La custodia corresponde exclusivamente al profesional conforme a la normativa sanitaria aplicable.`,
  },
  {
    title: '21. LIMITACIÓN DE RESPONSABILIDAD',
    body: `El proveedor solo responde por la prestación tecnológica del servicio. No responde por decisiones médicas, datos incorrectos, uso indebido o incumplimientos legales del profesional.`,
  },
  {
    title: '22. INDEMNIDAD',
    body: `El usuario mantendrá indemne al proveedor frente a reclamaciones derivadas de uso indebido, datos incorrectos, ausencia de autorizaciones o incumplimientos normativos del profesional.`,
  },
  {
    title: '23. RETENCIÓN Y ELIMINACIÓN DE DATOS',
    body: `Tras terminación del servicio el profesional podrá solicitar exportación de datos. Posteriormente el proveedor podrá eliminarlos conforme a sus políticas internas de retención.`,
  },
  {
    title: '24. PROPIEDAD INTELECTUAL',
    body: `Todo derecho sobre software, diseño, arquitectura y funcionalidades pertenece al proveedor.`,
  },
  {
    title: '25. MODIFICACIONES',
    body: `El proveedor podrá modificar estos términos en cualquier momento. La versión vigente será la publicada en la plataforma.`,
  },
  {
    title: '26. LEGISLACIÓN APLICABLE',
    body: `Estos términos se rigen por las leyes de la República de Colombia.`,
  },
  {
    title: '27. VALIDEZ PARCIAL',
    body: `Si alguna cláusula se declara inválida, las restantes conservarán plena vigencia.`,
  },
]

type TermsPageProps = {
  logoSrc: string
  registerRedirectUrl: string
  footerSignupRedirectUrl: string
  linkedinUrl: string
  instagramUrl: string
  tiktokUrl: string
}

export function TermsPage({
  logoSrc,
  registerRedirectUrl,
  footerSignupRedirectUrl,
  linkedinUrl,
  instagramUrl,
  tiktokUrl,
}: TermsPageProps) {
  const [openIndex, setOpenIndex] = useState<number | null>(0)

  return (
    <div className="landing">
      <div className="pageContainer">
        <main className="terms">
          <div className="termsHeader">
            <div className="termsHeaderLeft">
              <img className="termsLogo" src={logoSrc} alt="nubadent" />
              <h1 className="termsTitle">TÉRMINOS DE USO Y CONDICIONES DE LA PLATAFORMA</h1>
            </div>
            <button
              className="termsBackButton"
              type="button"
              onClick={() => window.location.assign(registerRedirectUrl)}
            >
              Volver al registro
            </button>
          </div>

          <div className="termsList">
            {TERMS_ITEMS.map((item, index) => {
              const isOpen = openIndex === index
              return (
                <div className={isOpen ? 'termsItem isOpen' : 'termsItem'} key={item.title}>
                  <button
                    className="termsButton"
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => setOpenIndex((prev) => (prev === index ? null : index))}
                  >
                    <span className="termsQuestion">{item.title}</span>
                    <span className="termsIcon" aria-hidden="true">
                      {isOpen ? '×' : '+'}
                    </span>
                  </button>
                  <div className={isOpen ? 'termsPanel isOpen' : 'termsPanel'} aria-hidden={!isOpen}>
                    <div className="termsPanelInner">{item.body}</div>
                  </div>
                </div>
              )
            })}
          </div>
        </main>
      </div>

      <Footer
        signupRedirectUrl={footerSignupRedirectUrl}
        linkedinUrl={linkedinUrl}
        instagramUrl={instagramUrl}
        tiktokUrl={tiktokUrl}
      />
    </div>
  )
}
