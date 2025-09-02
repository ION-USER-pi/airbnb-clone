import ListingClient from "./ListingClient";
import ClientOnly from "@/app/components/ClientOnly";
import EmptyState from "@/app/components/EmptyState";
import getListingById from "@/app/actions/getListingById";
import getCurrentUser from "@/app/actions/getCurrentUser";
import getReservations from "@/app/actions/getReservations";
import { SafeReservation, SafeReservationWithStringListing } from "@/app/types";

interface IParams {
    listingId?: string;
}

const ListingPage = async ({ params }: { params: Promise<IParams> }) => {
    const resolvedParams = await params;
    const listing = await getListingById(resolvedParams);
    const reservationsRaw = await getReservations(resolvedParams);
    const reservations: SafeReservationWithStringListing[] | undefined = reservationsRaw?.map((reservation: SafeReservation) => ({
        ...reservation,
        listing: reservation.listing.id,
    }));
    const currentUser = await getCurrentUser();

    if (!listing) {
        return (
            <ClientOnly>
                <EmptyState />
            </ClientOnly>
        )
    }

    return (
        <ClientOnly>
            <ListingClient
                listing={listing}
                reservations={reservations}
                currentUser={currentUser}
            />
        </ClientOnly>
    );
}

export default ListingPage;