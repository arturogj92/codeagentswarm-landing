import { NextIntlClientProvider } from 'next-intl'
import { getMessages, setRequestLocale } from 'next-intl/server'

type PageProps = {
  params: Promise<{ locale: string }>
  children: React.ReactNode
}

// Set the locale in each segment so it can also be statically rendered on
// its own. Server-side NextIntlClientProvider supplies all messages by default.
export async function SiteMessages({ params, children }: PageProps) {
  setRequestLocale((await params).locale)
  return <NextIntlClientProvider>{children}</NextIntlClientProvider>
}

export async function GuideMessages({ params, children }: PageProps) {
  setRequestLocale((await params).locale)
  const { header, localeSwitcher, guides, cta, release240 } = await getMessages()

  // Nested providers replace the parent messages. Keep the navigation,
  // download panel and interactive examples, without the marketing catalog.
  const messages = {
    header,
    localeSwitcher,
    guides: { downloadCta: guides.downloadCta, productBlock: guides.productBlock },
    cta: { mobileEmail: cta.mobileEmail },
    release240: { demo: release240.demo },
  }
  return <NextIntlClientProvider messages={messages}>{children}</NextIntlClientProvider>
}
