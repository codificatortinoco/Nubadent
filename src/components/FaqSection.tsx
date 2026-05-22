import { useState } from 'react'

// FAQ item model used by the accordion.
type FaqItem = {
  question: string
  answer: string
}

// Static FAQ content rendered by the landing page.
const FAQ_ITEMS: FaqItem[] = [
  {
    question: '¿Qué es Nubadent?',
    answer:
      'Es un software de historias clínicas en la nube que permite gestionar digitalmente la información de los pacientes y visualizar sus imágenes diagnósticas en un solo lugar, facilitando de forma práctica y ágil la administración de tu consulta.',
  },
  {
    question: '¿En qué dispositivo puedo utilizar la plataforma?',
    answer:
      'Al ser una plataforma web se puede usar en cualquier dispositivo Android, iOS, computadores Windows y MAC.',
  },
  {
    question: '¿Cómo cancelo?',
    answer:
      'Al funcionar bajo modalidad de suscripción, puedes cancelar o desactivar el servicio en cualquier momento, de forma sencilla, al igual que cualquier otra plataforma basada en este modelo.',
  },
  {
    question: '¿Qué puedo hacer en Nubadent?',
    answer:
      'NubaDent te permite gestionar de forma completa la historia clínica odontológica de tus pacientes: anamnesis, carga de imágenes en múltiples formatos, odontograma, periodontograma, hoja de evolución, planes de tratamiento, presupuestos, RIPS y facturación electrónica, todo en una sola plataforma.',
  },
  {
    question: '¿Ya sabes cómo inscribirte?',
    answer:
      'Estamos usando una beta cerrada, comienza registrándote desde esta página con normalidad y ya creada tu cuenta, te mandaremos un código de confirmación por parte de los developers.',
  },
]

export function FaqSection() {
  // Stores which item is open (or null when all are collapsed).
  const [openIndex, setOpenIndex] = useState<number | null>(null)

  return (
    <section className="faq">
      <h2 className="faqTitle">Preguntas frecuentes</h2>

      <div className="faqList">
        {/* Render an accordion where only one item is expanded at a time */}
        {FAQ_ITEMS.map((item, index) => {
          const isOpen = openIndex === index
          return (
            <div className={isOpen ? 'faqItem isOpen' : 'faqItem'} key={item.question}>
              <button
                className="faqButton"
                type="button"
                aria-expanded={isOpen}
                // Toggle item expansion; clicking the open item collapses it.
                onClick={() => setOpenIndex((prev) => (prev === index ? null : index))}
              >
                <span className="faqQuestion">{item.question}</span>
                <span className="faqIcon" aria-hidden="true">
                  {isOpen ? '×' : '+'}
                </span>
              </button>
              <div className={isOpen ? 'faqPanel isOpen' : 'faqPanel'} aria-hidden={!isOpen}>
                <div className="faqPanelInner">{item.answer}</div>
              </div>
            </div>
          )
        })}
      </div>
    </section>
  )
}
