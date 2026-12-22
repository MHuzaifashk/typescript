import { ListingBrowser } from "@/components/listing-browser";
import { listings } from "@/app/lib/mock-data";
export default function HomePage() {
 return (
 <main className="mx-auto max-w-5xl space-y-6 p-6">
 <h1 className="text-3xl font-bold">CampusMart</h1>
 <ListingBrowser listings={listings} />
 </main>
 );
}