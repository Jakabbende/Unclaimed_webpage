import { useEffect } from 'react'

// Puts the name of the page in the browser tab.
export function usePageTitle(page) {
  useEffect(() => {
    document.title = page.title
  }, [page])
}
