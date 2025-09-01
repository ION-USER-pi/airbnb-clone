"use client";

import { SafeUser } from "@/app/types";
import { IconType } from "react-icons";

import Avatar from "../Avatar";
import dynamic from "next/dynamic";

import ListingCategory from "./ListingCategory";
import useCountries from "@/app/hooks/useCountries";

const Map = dynamic(() => import('@/app/components/Map'), {
    ssr: false
});

interface ListningInfoProps {
    user: SafeUser;
    description: string;
    guestCount: number;
    roomCount: number;
    bathroomCount: number;
    category: {
        icon: IconType;
        label: string;
        description: string;
    } | undefined
    locationValue: string;
}

const ListingInfo: React.FC<ListningInfoProps> = ({
    user,
    description,
    guestCount,
    roomCount,
    bathroomCount,
    category,
    locationValue
}) => {
    const { getByValue } = useCountries();

    const coordinates = getByValue(locationValue)?.latlng;
    return (
        <div className="col-span-4 flex flex-col gap-8">
            <div className="flex flex-col gap-2">
                <div
                    className="
                  text-xl
                  font-semibold
                  flex
                  flex-row
                  items-center
                  gap-2
                 "
                >
                    <div>Hosted by {user?.name}</div>
                    <Avatar src={user?.image} />
                </div>
                <div
                    className="
                flex
                flex-row
                items-center
                gap-4
                font-light
                text-neutral-500
                ">
                    <div>
                        {guestCount} guests
                    </div>
                    <div>
                        {roomCount} rooms
                    </div>
                    <div>
                        {bathroomCount} bathrooms
                    </div>
                </div>
            </div>
            <hr className="border-gray-200" />
            {category && (
                <ListingCategory
                    icon={category.icon}
                    label={category.label}
                    description={category.description}
                />
            )}
            <hr className="border-gray-200" />
            <div className="text-lg font-light text-neutral-500">
                {description}
            </div>
            <hr className="border-gray-200" />
            <Map center={coordinates} />
        </div>
    );
}

export default ListingInfo;