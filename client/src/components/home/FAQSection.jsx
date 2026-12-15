import FAQAccordion from '../marketing/FAQAccordion'

const faqs = [
  {
    q: 'What additional benefits come with a Subscription?',
    a: 'Think of Registration as getting your ID card—it creates your account using your personal details. Subscription is like paying your monthly dues—it ensures you keep receiving the service, content, or premium access you need over time.',
  },
  {
    q: 'Is GST registration a mandatory prerequisite for accessing CreditDataWatch services?',
    a: 'Access to CreditDataWatch services is restricted to GST-registered entities only. Please ensure your organization possesses a valid GSTIN before proceeding.',
  },
  {
    q: 'What is the procedure for registering on the CreditDataWatch platform?',
    a: 'CreditDataWatch is an easy-to-use platform available exclusively to users with a valid GST Number. Please watch the Demo for more details.',
  },
]

export default function FAQSection() {
  return (
    <section className="section-padding" style={{ background: 'linear-gradient(180deg, #FFFFFF 0%, #EFF6FF 100%)' }}>
      <div className="container-custom max-w-4xl">
        <div className="text-center mb-8">
          <div className="inline-block w-20 h-1 bg-gradient-to-r from-[#1E3A8A] to-[#3B82F6] rounded-full mb-4" />
          <h2 className="text-3xl md:text-4xl font-heading font-bold mb-3 text-[#0F172A]">Help & Education</h2>
          <p className="text-lg text-[#475569]">Common questions about CreditDataWatch</p>
        </div>
        <FAQAccordion faqs={faqs} defaultOpenIndex={0} cardClassName="bg-white rounded-2xl" />
      </div>
    </section>
  )
}
