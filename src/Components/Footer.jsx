import React from 'react'
import { useTranslation } from 'react-i18next'

export default function Footer() {

  const { t } = useTranslation()

  return (
    <>
    
    <footer className = 'bg-gray-200 dark:bg-gray-700 dark:text-white fixed bottom-0 left-0 right-0'>

    <p className="pt-4 text-center text-xs md:text-sm pb-5">
      {t('footer.description')}
    </p>

  </footer>

    </>
  )
}
