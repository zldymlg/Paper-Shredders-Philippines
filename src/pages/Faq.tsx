import { Accent, Container, CtaBand, FaqList, PageHero, SectionHeading } from '../components/ui'
import { orderFaqs, shredderFaqs } from '../data/content'
import { breadcrumbLd, faqLd, useSeo } from '../lib/seo'

const path = '/frequently-asked-questions-paper-shredder'

export default function Faq() {
  useSeo({
    title: 'Frequently Asked Questions about Paper Shredders',
    description: 'Answers to common questions about paper shredders: quotations, delivery, cut types, security levels, maintenance, jams, and what you can and cannot shred.',
    path,
    jsonLd: [breadcrumbLd([{ name: 'Home', path: '/' }, { name: 'FAQ', path }]), faqLd([...orderFaqs, ...shredderFaqs])],
  })

  return (
    <>
      <PageHero
        crumbs={[{ name: 'Home', path: '/' }, { name: 'FAQ', path }]}
        title={<>Frequently Asked <strong className="font-bold text-brand-400">Questions</strong></>}
        intro="Ordering, delivery, and everything about choosing and maintaining your paper shredder."
      />
      <section className="py-16 sm:py-24">
        <Container className="space-y-20">
          <div className="grid gap-10 lg:grid-cols-[1fr_1.8fr]">
            <SectionHeading eyebrow="Orders & delivery" title={<>Buying from <Accent>us</Accent></>} />
            <FaqList faqs={orderFaqs} />
          </div>
          <div className="grid gap-10 lg:grid-cols-[1fr_1.8fr]">
            <SectionHeading eyebrow="Using shredders" title={<>Shredder <Accent>basics</Accent></>} />
            <FaqList faqs={shredderFaqs} />
          </div>
        </Container>
      </section>
      <CtaBand />
    </>
  )
}
