import ListingCard from "@/components/listing-card"
import {listings} from "@/app/lib/mock-data";
export default function HomePage() {
 return (
 <main className="mx-auto max-w-5xl p-6">
 <h1 className="mb-6 text-3xl font-bold">CampusMart</h1>
 <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
 {listings.map((listing) => (
 <ListingCard key={listing.id} listing={listing} />
 ))}
 </div>
 </main>
 );
}
