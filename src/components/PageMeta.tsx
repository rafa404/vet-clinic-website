import { useEffect } from 'react'

interface PageMetaProps {
  title: string
  description: string
}

export const PageMeta: React.FC<PageMetaProps> = ({ title, description }) => {
  useEffect(() => {
    document.title = title

    const metaDescription = document.querySelector<HTMLMetaElement>('meta[name="description"]')
    if (metaDescription) {
      metaDescription.content = description
    }
  }, [description, title])

  return null
}

export default PageMeta
