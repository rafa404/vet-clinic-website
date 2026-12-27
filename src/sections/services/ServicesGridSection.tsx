import React from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight, HelpCircle, ShieldCheck, CalendarPlus } from 'lucide-react'
import { services } from '../../data/services.ts'
import Card from '../../components/ui/Card.tsx'
import Container from '../../components/ui/Container.tsx'

export const ServicesGridSection: React.FC = () => {
  return (
    <section className="py-20 md:py-28 relative overflow-hidden bg-white">
      {/* Biophilic backglows */}
      <div className="absolute top-[20%] right-[-10%] w-[400px] h-[400px] rounded-full bg-brand-teal-500/5 blur-[120px] pointer-events-none" />
      <div className="absolute bottom-[20%] left-[-10%] w-[350px] h-[350px] rounded-full bg-brand-sage-500/5 blur-[100px] pointer-events-none" />

      <Container className="relative z-10">
        {/* Top Info Banner */}
        <div className="glass-card-premium border-brand-teal-100/50 bg-gradient-to-r from-brand-teal-50/50 via-white to-brand-teal-50/20 p-6 sm:p-10 mb-16 flex flex-col lg:flex-row gap-8 justify-between items-start lg:items-center rounded-3xl shadow-md">
          <div className="space-y-3 max-w-3xl">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-brand-teal-500/10 border border-brand-teal-500/20 px-3 py-1 text-xs font-black text-brand-teal-700 uppercase tracking-widest">
              <ShieldCheck className="h-4 w-4 text-brand-teal-600" />
              Professional Diagnostic Standards
            </span>
            <h2 className="text-2xl font-black text-navy-950 font-display tracking-tight leading-tight">
              Transparent, Professional Consultations
            </h2>
            <p className="text-sm text-navy-600 leading-relaxed font-medium">
              To ensure medical accuracy and avoid unqualified self-diagnosis, Fern & Paw does not list fixed treatment prices online. Actual clinical diagnostic costs or medication packages are confirmed during or following a physical examination.
            </p>
          </div>
          <div className="flex flex-col sm:flex-row gap-3 w-full lg:w-auto shrink-0">
            <Link
              to="/appointment"
              className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl text-xs font-black uppercase tracking-wider bg-gradient-to-r from-brand-teal-600 to-brand-teal-500 text-white hover:from-brand-teal-700 hover:to-brand-teal-600 shadow-md shadow-brand-teal-600/10 hover:-translate-y-0.5 active:translate-y-0 transition-all duration-350 text-center"
            >
              Request Appointment
              <CalendarPlus className="h-4 w-4" />
            </Link>
          </div>
        </div>

        {/* Main Services Grid */}
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {services.map((service) => {
            const Icon = service.icon
            return (
              <Card
                key={service.id}
                className="p-6 bg-brand-sand-50/30 border-navy-100/80 hover:border-brand-teal-400 hover:bg-white flex flex-col justify-between rounded-2xl shadow-sm hover:shadow-md transition-all duration-350 cursor-default"
              >
                <div className="space-y-4">
                  <span className="inline-flex items-center justify-center h-12 w-12 rounded-xl bg-brand-teal-50 text-brand-teal-600 shadow-inner mb-2">
                    <Icon className="h-5.5 w-5.5" />
                  </span>
                  <h3 className="text-base font-black text-navy-950 leading-tight font-display">
                    {service.title}
                  </h3>
                  <p className="text-xs text-navy-500 leading-relaxed font-medium">
                    {service.description}
                  </p>
                </div>

                <div className="mt-8 pt-5 border-t border-navy-100 flex items-center justify-between">
                  <span className="text-[10px] font-bold uppercase tracking-wider text-[#82561d] bg-brand-cream-100 border border-brand-cream-200/50 px-2 py-0.5 rounded-md">
                    Clinical Advice
                  </span>
                  <Link
                    to="/appointment"
                    className="inline-flex items-center gap-1 text-[10px] font-black uppercase tracking-wider text-brand-teal-600 hover:text-brand-teal-700 transition-colors"
                  >
                    Request Visit
                    <ArrowRight className="h-3.5 w-3.5" />
                  </Link>
                </div>
              </Card>
            )
          })}
        </div>

        {/* Footer Disclaimer */}
        <div className="mt-16 text-center text-[10px] font-bold uppercase tracking-wider text-navy-400 max-w-2xl mx-auto flex items-center justify-center gap-2 bg-brand-sand-50/50 border border-navy-100/50 p-4 rounded-xl shadow-inner">
          <HelpCircle className="h-4 w-4 text-brand-teal-600 shrink-0" />
          <span>If you are facing a critical animal emergency, please do not wait for online question feedback. Call a referral center directly.</span>
        </div>
      </Container>
    </section>
  )
}

export default ServicesGridSection
