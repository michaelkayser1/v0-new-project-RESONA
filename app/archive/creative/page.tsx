import ResourcePage from "@/components/resource-page"
import sunoCatalog from "@/public/provenance/suno-catalog.json"

export const metadata = { title: 'Music & creative work | Kayser Medical' }

export default function Page() {
  return <ResourcePage title='Music & creative work' description={`An archive of Michael Kayser’s AI-assisted music: ${sunoCatalog.tracks.length} song versions marked public by Suno, plus his profile. Alternate versions with matching titles retain distinct song IDs.`} notice='Catalog visibility and metadata were checked against Suno on December 21, 2026. Dates are UTC, durations are API metadata, and playback was not independently tested. Private tracks are not included. Earlier catalog snapshots remain in source history.' category='Music' />
}
