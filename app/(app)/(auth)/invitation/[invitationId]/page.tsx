"use client";

import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { api } from "@/convex/_generated/api"
import { Id } from "@/convex/_generated/dataModel";
import { useQuery } from "convex/react"
import { useParams } from "next/navigation";
import Link from "next/link"
import { motion } from "motion/react";
// Removed Spinner as we're using Skeleton
import { Skeleton } from "@/components/ui/skeleton"; // Import the Skeleton component

export default function Page() {
    const { invitationId } = useParams();

    const data = useQuery(api.projectInvitation.getById, { invitationId: invitationId as Id<"projectInvitation"> })
    const isLoading = data === undefined;

    // Component for the Skeleton Loader
    const SkeletonLoader = () => (
        <>
            <CardHeader className="items-center">
                {/* Skeleton for Avatar */}
                <Skeleton className="size-28 rounded-full mx-auto my-4" />

                {/* Skeleton for CardTitle/Invitation Text */}
                <div className="flex flex-col items-center space-y-2 w-full">
                    <Skeleton className="h-6 w-3/4 max-w-sm" />
                </div>

                {/* Skeleton for CardDescription */}
                <Skeleton className="h-4 w-1/2 max-w-xs mt-2 mx-auto" />
            </CardHeader>

            <CardFooter className="w-full p-6 pt-0">
                {/* Skeleton for Button */}
                <Skeleton className="w-full h-11" />
            </CardFooter>
        </>
    );

    return (
        <>
            <motion.div className="gap-6 flex flex-col" key="first">
                {isLoading ? (
                    <SkeletonLoader /> // Display the custom skeleton loader
                ) : (
                    <>
                        <CardHeader className="items-center">
                            <motion.div initial={{ opacity: 0}} animate={{ opacity: 1}} exit={{ opacity: 0}}>
                            <Avatar className="size-28 rounded-full mx-auto my-4">
                                <AvatarFallback className="size-28 rounded-full bg-primary text-4xl">
                                    {data?.project?.name.charAt(0)}
                                </AvatarFallback>
                                <AvatarImage src={data?.project?.image} />
                            </Avatar>
                            </motion.div>
                            <motion.div initial={{ opacity: 0}} animate={{ opacity: 1}} exit={{ opacity: 0}}>
                            <CardTitle className="font-medium tracking-tight text-xl text-center">
                                You had been invited to <strong className="font-xsemibold">{data?.project?.name}</strong>
                            </CardTitle>
                            </motion.div>
                            <motion.div initial={{ opacity: 0}} animate={{ opacity: 1}} exit={{ opacity: 0}}>
                            <CardDescription className="text-center">
                                To start tracking issues, enter your details
                            </CardDescription>
                            </motion.div>
                        </CardHeader>

                        <CardFooter>
                            <motion.div initial={{ opacity: 0}} animate={{ opacity: 1}} className="w-full" exit={{ opacity: 0}}>
                            <Button className="w-full" size="lg" asChild>
                                <Link href={`/invitation/${invitationId}/sign-up`}>
                                    Continue
                                </Link>
                            </Button>
                            </motion.div>
                        </CardFooter>
                    </>
                )}
            </motion.div>
        </>
    )
}
