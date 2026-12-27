import React from 'react'
import PageLayout from '../layouts/PageLayout.tsx'
import ServicesGridSection from '../sections/services/ServicesGridSection.tsx'

export const ServicesPage: React.FC = () => {
  return (
    <PageLayout
      title="Clinic Services"
      subtitle="Professional care guidelines tailored for small companions and community pets."
      seoTitle="Fern &amp; Paw demo"
      seoDescription="Fern &amp; Paw demo"
      headerBg="teal"
    >
      <div className="mt-[-2rem]">
        <ServicesGridSection />
      </div>
    </PageLayout>
  )
}

export default ServicesPage
