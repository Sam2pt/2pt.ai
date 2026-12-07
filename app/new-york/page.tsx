import { LocationPage, locationMetadata } from "@/components/location/location-page"
import { getLocation } from "@/lib/locations"

const loc = getLocation("new-york")!

export const metadata = locationMetadata(loc)

export default function Page() {
  return <LocationPage loc={loc} />
}
