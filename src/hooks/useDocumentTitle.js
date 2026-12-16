import { useEffect } from 'react';

const SITE = 'Digvijay Bhota';

// Sets the browser tab title for the current page.
export default function useDocumentTitle(title) {
  useEffect(() => {
    document.title = title ? `${title} | ${SITE}` : `${SITE} | Full-Stack Developer`;
  }, [title]);
}
