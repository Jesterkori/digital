import { useEffect } from 'react'

// Per-page <title>, description and canonical link for the public pages,
// so each page shows up in search (and AI answers) with its own summary.
// Signed-in app pages get a plain title and are marked noindex.

export const SITE_URL = 'https://creditdatawatch-web.onrender.com'
const BRAND = 'CreditDataWatch'
const DEFAULT_DESCRIPTION =
  "CreditDataWatch is India's credit intelligence hub for GST-registered businesses: check a buyer's credibility before giving credit, track invoices and purchase orders, report overdue payers and recover dues."

const PUBLIC_PAGES = {
  '/': {
    title: `${BRAND} – GST-verified B2B credit intelligence for Indian businesses`,
    description: DEFAULT_DESCRIPTION,
  },
  '/about': {
    title: `About ${BRAND} – a GST-first approach to business credit`,
    description: 'Why CreditDataWatch exists: helping Indian businesses monitor, manage and recover credit, and promoting payment discipline through verified credit ratings.',
  },
  '/services': {
    title: `Services – overdue reporting and credit management | ${BRAND}`,
    description: 'Report overdue payers, manage business credit, share partner credit reports and close out disputes with CreditDataWatch.',
  },
  '/services/report-overdue': {
    title: `Report an overdue payer | ${BRAND}`,
    description: "Report a business that hasn't paid: what you need (both GSTINs, a ledger with the overdue balance, bills and delivery proof) and how the process works.",
  },
  '/services/credit-management': {
    title: `Credit management for businesses | ${BRAND}`,
    description: 'Track what customers owe, follow up on overdue invoices and improve your own credit score with CreditDataWatch.',
  },
  '/services/partners-report': {
    title: `Partners credit overdue report | ${BRAND}`,
    description: "See and share a partner's credit and overdue history before you extend credit.",
  },
  '/services/finalization': {
    title: `Finalization and settlement | ${BRAND}`,
    description: 'Close out overdue cases and record settlements on CreditDataWatch.',
  },
  '/solutions': {
    title: `Solutions for B2B, MSME and business credit | ${BRAND}`,
    description: 'Credit intelligence for B2B suppliers, MSMEs, business credit decisions and business debt recovery in India.',
  },
  '/solutions/b2b': {
    title: `B2B credit checks by GSTIN | ${BRAND}`,
    description: "Check a B2B buyer's payment reliability by GSTIN before you give credit terms.",
  },
  '/solutions/msme': {
    title: `Credit management for MSMEs | ${BRAND}`,
    description: 'Help for MSMEs to get paid on time: invoice tracking, overdue follow-ups and recovery support.',
  },
  '/solutions/business-credit': {
    title: `Business credit decisions | ${BRAND}`,
    description: 'Use verified credit data to decide how much credit to give a business customer.',
  },
  '/solutions/business-debt': {
    title: `Business debt recovery | ${BRAND}`,
    description: 'Recover unpaid business dues with overdue reporting, follow-ups and legal assistance.',
  },
  '/offerings': {
    title: `Membership plans – Base, Royal, Groups, Enterprise | ${BRAND}`,
    description: 'Compare CreditDataWatch plans and their follow-up and legal-assistance limits.',
  },
  '/defaulters': {
    title: `Reported defaulters | ${BRAND}`,
    description: 'Businesses reported for overdue payments on CreditDataWatch.',
  },
  '/contact': {
    title: `Contact ${BRAND}`,
    description: 'Email support@preflexsol.com or visit us in Ramamurthy Nagar, Bengaluru, Karnataka.',
  },
  '/appointment': {
    title: `Book a demo | ${BRAND}`,
    description: 'Book a walkthrough of CreditDataWatch for your credit and collections team.',
  },
  '/privacy': { title: `Privacy policy | ${BRAND}`, description: 'How CreditDataWatch collects and protects your data.' },
  '/terms': { title: `Terms of service | ${BRAND}`, description: 'Terms for using CreditDataWatch.' },
}

function setMeta(selector, attr, key, value) {
  let el = document.head.querySelector(selector)
  if (!el) {
    el = document.createElement('meta')
    el.setAttribute(attr, key)
    document.head.appendChild(el)
  }
  el.setAttribute('content', value)
}

function setCanonical(href) {
  let link = document.head.querySelector('link[rel="canonical"]')
  if (!link) {
    link = document.createElement('link')
    link.setAttribute('rel', 'canonical')
    document.head.appendChild(link)
  }
  link.setAttribute('href', href)
}

function trimTrailingSlashes(pathname) {
  let end = pathname.length
  while (end > 1 && pathname[end - 1] === '/') end -= 1
  return pathname.slice(0, end) || '/'
}

export function getPageMeta(pathname = '/') {
  const path = trimTrailingSlashes(pathname)
  const page = PUBLIC_PAGES[path]
  if (page) return { ...page, path, indexable: true }
  return { title: BRAND, description: DEFAULT_DESCRIPTION, path, indexable: false }
}

export function usePageMeta(pathname) {
  useEffect(() => {
    const meta = getPageMeta(pathname)
    const url = `${SITE_URL}${meta.path === '/' ? '/' : meta.path}`
    document.title = meta.title
    setMeta('meta[name="description"]', 'name', 'description', meta.description)
    setMeta('meta[name="robots"]', 'name', 'robots', meta.indexable ? 'index, follow, max-image-preview:large' : 'noindex, nofollow')
    setMeta('meta[property="og:title"]', 'property', 'og:title', meta.title)
    setMeta('meta[property="og:description"]', 'property', 'og:description', meta.description)
    setMeta('meta[property="og:url"]', 'property', 'og:url', url)
    setCanonical(url)
  }, [pathname])
}
