// /app/api/useGetDetails.tsx
export type DetailsResult = { summary: string; coverUrl?: string }

export default async function useGetDetails(book: string): Promise<DetailsResult> {
    const q = typeof book === 'string' && book.trim() !== ''
        ? book.trim().replace(/\s+/g, '+')
        : ''
    const url = `https://openlibrary.org/search.json?title=${q}`

    try {
        const res = await fetch(url)
        if (!res.ok) {
            return { summary: `Error fetching details: ${res.status} ${res.statusText}` }
        }

        const data = await res.json()
        const num = typeof data.numFound === 'number' ? data.numFound : (Array.isArray(data.docs) ? data.docs.length : 0)
        const first = Array.isArray(data.docs) && data.docs[0]
            ? `${data.docs[0].title}${data.docs[0].author_name ? ' by ' + data.docs[0].author_name[0] : ''}`
            : 'No results'

        // Try to determine a cover image from the top result
        let coverUrl: string | undefined
        if (Array.isArray(data.docs) && data.docs[0]) {
            const top = data.docs[0]
            if (top.cover_i) {
                coverUrl = `https://covers.openlibrary.org/b/id/${top.cover_i}-L.jpg`
            } else if (top.cover_edition_key) {
                coverUrl = `https://covers.openlibrary.org/b/olid/${top.cover_edition_key}-L.jpg`
            } else if (Array.isArray(top.isbn) && top.isbn[0]) {
                coverUrl = `https://covers.openlibrary.org/b/isbn/${top.isbn[0]}-L.jpg`
            }
        }

        return { summary: `Found ${num} results. Top match: ${first}`, coverUrl }
    } catch (err: any) {
        return { summary: `Error fetching details: ${err?.message ?? String(err)}` }
    }
}