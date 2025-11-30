"use client";

import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Field, FieldGroup, FieldLabel } from "@/components/ui/field";
import { ItemDescription, ItemTitle } from "@/components/ui/item";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Separator } from "@/components/ui/separator";
import { api } from "@/convex/_generated/api";
import { Id } from "@/convex/_generated/dataModel";
import { authClient } from "@/lib/auth-client";
import { zodResolver } from "@hookform/resolvers/zod";
import { useMutation } from "convex/react";
import { MoreHorizontal, Users } from "lucide-react";
import { useParams } from "next/navigation";
import { useState } from "react";
import { Controller, useForm } from "react-hook-form";
import { toast } from "sonner";
import { z } from "zod";

const formSchema = z.object({
  expiresIn: z.string(),
  maxUses: z.string(),
});

export function AddPersonDialog() {
  const [role, setRole] = useState<"member" | "admin" | "owner" | "viewer">("member");
  const [openForm, setOpenForm] = useState(false);
  const [openLink, setOpenLink] = useState(false);
  const [linkId, setLinkId] = useState(false);

  const { data } = authClient.useActiveOrganization();
  const { projectId } = useParams();

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      expiresIn: String(new Date().getDate() + 1 * 60 * 60 * 1000),
      maxUses: "1",
    },
  });

  const create = useMutation(api.projectInvitation.create);

  async function onSubmit(values: z.infer<typeof formSchema>) {
    try {
      const id = await create({ organizationId: data?.id ?? "", projectId: projectId as Id<"project">, maxUses: Number(values.maxUses), role, expiresAt: Number(values.expiresIn) })

      setLinkId(id);
      setOpenForm(false);
      setOpenLink(true);
    } catch {
      toast.error("There was an error creating invitation link");
    }
  }

  return (
    <>
      <Dialog open={openForm} onOpenChange={setOpenForm}>
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button size="icon-sm" variant="ghost">
              <MoreHorizontal />
            </Button>
          </DropdownMenuTrigger>

          <DropdownMenuContent align="start">
            <DialogTrigger asChild>
              <DropdownMenuItem>
                <Users />
                Invite people
              </DropdownMenuItem>
            </DialogTrigger>
          </DropdownMenuContent>
        </DropdownMenu>

        <DialogContent>
          <DialogHeader>
            <DialogTitle>Create invitation link</DialogTitle>
          </DialogHeader>

          <form onSubmit={form.handleSubmit(onSubmit)}>
            <FieldGroup className="my-6">
              <Field>
                <FieldLabel>Expire after</FieldLabel>
                <Controller
                  control={form.control}
                  name="expiresIn"
                  render={({ field }) => (
                    <Select onValueChange={field.onChange} value={field.value}>
                      <SelectTrigger className="capitalize">
                        <SelectValue />
                      </SelectTrigger>

                      <SelectContent>
                        <SelectItem value={String(new Date().getDate() + 1 * 60 * 60 * 1000)}>1 hour</SelectItem>
                        <SelectItem value={String(new Date().getDate() + 24 * 60 * 60 * 1000)}>24 hour</SelectItem>
                        <SelectItem value={String(new Date().getDate() + 48 * 60 * 60 * 1000)}>48 hour</SelectItem>
                        <SelectItem value={String(new Date().getDate() + 7 * 24 * 60 * 60 * 1000)}>7 days</SelectItem>
                        <SelectItem value={String(new Date().getDate() + 30 * 24 * 60 * 60 * 1000)}>30 days</SelectItem>
                        <SelectItem value={"never"} >Nunca</SelectItem>
                      </SelectContent>
                    </Select>
                  )}
                />
              </Field>

              <Field>
                <FieldLabel>Max number of uses</FieldLabel>
                <Controller
                  control={form.control}
                  name="maxUses"
                  render={({ field }) => (
                    <Select onValueChange={field.onChange} value={field.value}>
                      <SelectTrigger className="capitalize">
                        <SelectValue />
                      </SelectTrigger>

                      <SelectContent>
                        <SelectItem value="1">1 uses</SelectItem>
                        <SelectItem value="2">2 uses</SelectItem>
                        <SelectItem value="3">3 uses</SelectItem>
                        <SelectItem value="4">4 uses</SelectItem>
                        <SelectItem value="5">5 uses</SelectItem>
                        <SelectItem value="no-limit">No limit</SelectItem>
                      </SelectContent>
                    </Select>
                  )}
                />
              </Field>
              <Field>
                <FieldLabel>Assigned role</FieldLabel>
                <Select value={role} onValueChange={setRole}>
                  <SelectTrigger className="capitalize">{role}</SelectTrigger>

                  <SelectContent>
                    <SelectItem value="admin">
                      <div>
                        <ItemTitle className="font-normal">Admin</ItemTitle>
                        <ItemDescription className="text-xs">
                          Admin can do most of the things
                        </ItemDescription>
                      </div>
                    </SelectItem>
                    <SelectItem value="member">
                      <div>
                        <ItemTitle className="font-normal">Member</ItemTitle>
                        <ItemDescription className="text-xs">
                          Members are part of the team, and can add, edit and
                          collaborate on all work
                        </ItemDescription>
                      </div>
                    </SelectItem>
                    <SelectItem value="viewer">
                      <div>
                        <ItemTitle className="font-normal">Viewer</ItemTitle>
                        <ItemDescription className="text-xs">
                          Viewers can only view the project
                        </ItemDescription>
                      </div>
                    </SelectItem>
                  </SelectContent>
                </Select>
              </Field>
            </FieldGroup>
            <Separator />
            <DialogFooter className="mt-6">
              <DialogClose asChild>
                <Button variant="ghost">Close</Button>
              </DialogClose>
              <Button type="submit" disabled={form.formState.isSubmitting}>
                Add
              </Button>
            </DialogFooter>
          </form>
        </DialogContent>
      </Dialog>
      <Dialog open={openLink} setOpen={setOpenLink}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>
              Invitation link created
            </DialogTitle>

            <DialogDescription>
              Invitation link created
            </DialogDescription>
          </DialogHeader>
        </DialogContent>
      </Dialog>
    </>
  );
}
