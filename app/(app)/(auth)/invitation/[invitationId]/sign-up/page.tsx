"use client";

import { Button } from "@/components/ui/button";
import { CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { useParams } from "next/navigation";
import { motion } from "motion/react";
import { Field, FieldGroup, FieldLabel, FieldError } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { z } from "zod";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { authClient } from "@/lib/auth-client";
import { toast } from "sonner";

const schema = z.object({
    name: z.string().min(1, "Name is required"),
    email: z.email("Invalid email address"),
    password: z.string().min(8, "Password must be at least 8 characters"),
})

type Schema = z.infer<typeof schema>;

export default function Page() {
    const { invitationId } = useParams();
    const { register, handleSubmit, formState: { errors } } = useForm<Schema>({
        resolver: zodResolver(schema),
    });

    const onSubmit = async (data: Schema) => {
        const {  error } = await authClient.signUp.email({
            ...data,
            invitationId: invitationId as string,
            callbackURL: "/"
        })

        if (error) {
            toast.error("Something has been wrong")
        }
    };

    return (
        <>
            <motion.div className="gap-6 flex flex-col" key="second">
                        <CardHeader className="items-center">
                            <motion.div initial={{ opacity: 0}} animate={{ opacity: 1}} exit={{ opacity: 0}}>
                            <CardTitle className="font-medium tracking-tight text-xl text-center">
                                Enter your details
                            </CardTitle>
                            </motion.div>
                            <motion.div initial={{ opacity: 0}} animate={{ opacity: 1}} exit={{ opacity: 0}}>
                            <CardDescription className="text-center">
                                To start tracking issues, enter your details
                            </CardDescription>
                            </motion.div>
                        </CardHeader>

                        <form onSubmit={handleSubmit(onSubmit)}>
                            <CardContent>
                                <FieldGroup >
                                <Field>
                                    <FieldLabel>Full name</FieldLabel>
                                    <Input {...register("name")} />
                                    <FieldError errors={[errors.name]} />
                                </Field>
                                <Field>
                                    <FieldLabel>Email</FieldLabel>
                                    <Input type="email" {...register("email")} />
                                    <FieldError errors={[errors.email]} />
                                </Field>
                                <Field>
                                    <FieldLabel>Password</FieldLabel>
                                    <Input type="password" {...register("password")} />
                                    <FieldError errors={[errors.password]} />
                                </Field>
                                </FieldGroup>
                            </CardContent>

                            <CardFooter className="mt-6">
                                <motion.div initial={{ opacity: 0}} animate={{ opacity: 1}} className="w-full" exit={{ opacity: 0}}>
                                <Button className="w-full" size="lg" type="submit">
                                    Create account
                                </Button>
                                </motion.div>
                            </CardFooter>
                        </form>
            </motion.div>
        </>
    )
}
