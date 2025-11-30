"use client";

import { Button } from "@/components/ui/button";
import { Field, FieldDescription, FieldLabel } from "@/components/ui/field";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectLabel,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Separator } from "@/components/ui/separator";
import { authClient } from "@/lib/auth-client";
import { useState } from "react";
import { CreateStatusForm, CreateStatusValues } from "./create-status-form";
import { useMutation, useQuery } from "convex/react";
import { api } from "@/convex/_generated/api";
import { useParams, useRouter } from "next/navigation";
import { Id } from "@/convex/_generated/dataModel";
import { toast } from "sonner";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import {
  ChevronDown,
  ChevronsUp,
  ChevronUp,
  Equal,
  UserCircle,
} from "lucide-react";
import { DatePicker } from "@/components/ui/date-picker";
import { useForm, Controller } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";

// Zod validation schema matching the Convex issueSchema
const issueFormSchema = z.object({
  name: z.string().min(1, "Summary is required"),
  description: z.string().optional(),
  priority: z.enum(["urgent", "high", "medium", "low"]),
  startDate: z.date().optional(),
  targetDate: z.date().optional(),
  state: z.string().optional(), // This will be Id<"state"> on submit
  assigneeId: z.string().optional(),
});

type IssueFormValues = z.infer<typeof issueFormSchema>;

export default function IssueForm() {
  const { data: orgData } = authClient.useActiveOrganization();
  const { data: userData } = authClient.useSession();
  const { projectId } = useParams();
  const router = useRouter();
  const [isPopoverOpen, setIsPopoverOpen] = useState(false);
  const statuses = useQuery(api.state.list, {
    organizationId: orgData?.id ?? "",
  });

  const createStatus = useMutation(api.state.create);
  const createIssue = useMutation(api.issue.create);

  // Initialize React Hook Form with Zod validation
  const {
    control,
    register,
    handleSubmit,
    setValue,
    watch,
    formState: { errors, isSubmitting },
  } = useForm<IssueFormValues>({
    resolver: zodResolver(issueFormSchema),
    defaultValues: {
      name: "",
      description: "",
      priority: "medium",
      state: statuses?.[0]?._id,
      assigneeId: "unnasigned",
    },
  });

  const handleCreateStatus = (values: CreateStatusValues) => {
    const promise = createStatus({
      ...values,
      projectId: projectId as Id<"project">,
      organizationId: orgData?.id ?? "",
    });

    toast.promise(promise, {
      success: () => {
        setIsPopoverOpen(false);
        return "Status created successfully";
      },
      error: "Error creating status",
      loading: "Creating status",
    });
  };

  const onSubmit = async (values: IssueFormValues) => {
    if (!orgData?.id || !projectId || !userData?.user?.id) {
      toast.error("Missing required organization or project information");
      return;
    }

    try {
      // Prepare data for Convex mutation
      const issueData = {
        name: values.name,
        description: values.description || "",
        priority: values.priority,
        startDate: values.startDate ? values.startDate.getTime() : undefined,
        targetDate: values.targetDate ? values.targetDate.getTime() : undefined,
        state: values.state ? (values.state as Id<"state">) : undefined,
        attachments: [],
        organizationId: orgData.id,
        projectId: projectId as Id<"project">,
      };

      const promise = createIssue(issueData);

      toast.promise(promise, {
        loading: "Creating issue...",
        success: () => {
          // Optionally redirect or reset form
          return "Issue created successfully!";
        },
        error: "Failed to create issue",
      });
    } catch (error) {
      console.error("Error creating issue:", error);
      toast.error("An error occurred while creating the issue");
    }
  };

  const handleAssignToMe = () => {
    if (userData?.user?.id) {
      setValue("assigneeId", userData.user.id);
    }
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
      <Field className="w-96">
        <FieldLabel>Project</FieldLabel>
        <Select disabled defaultValue="activeProject">
          <SelectTrigger className="w-96">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectGroup>
              <SelectLabel>Projects</SelectLabel>
              <SelectItem value="activeProject">{orgData?.name}</SelectItem>
            </SelectGroup>
          </SelectContent>
        </Select>
      </Field>

      <Separator />

      <Field>
        <FieldLabel>Status</FieldLabel>
        <Popover
          open={isPopoverOpen}
          onOpenChange={setIsPopoverOpen}
          modal={true}
        >
          <Controller
            control={control}
            name="state"
            render={({ field }) => (
              <Select
                value={field.value}
                onValueChange={field.onChange}
                defaultValue={statuses?.[0]?._id}
              >
                <SelectTrigger
                  className="max-w-36"
                  onPointerDown={(e) => {
                    // Prevent the click from closing the popover
                    e.stopPropagation();
                  }}
                >
                  <SelectValue />
                </SelectTrigger>
                <SelectContent
                  onCloseAutoFocus={(e) => {
                    // Prevent focus returning to popover which would close it
                    e.preventDefault();
                  }}
                >
                  <SelectGroup>
                    {statuses?.map((status) => {
                      return (
                        <SelectItem key={status._id} value={status._id}>
                          <div
                            className="uppercase text-background text-xs tracking-wider font-semibold px-1 py-0.5 w-fit h-fit rounded-xs"
                            style={{ backgroundColor: status.color }}
                          >
                            {status.name}
                          </div>
                        </SelectItem>
                      );
                    })}
                    <Separator className="mt-2 mb-1" />
                    <PopoverTrigger asChild>
                      <Button
                        size="sm"
                        variant="ghost"
                        className="justify-start w-full font-normal"
                        onClick={() => {
                          setIsPopoverOpen(true);
                        }}
                      >
                        Create status
                      </Button>
                    </PopoverTrigger>
                  </SelectGroup>
                </SelectContent>
              </Select>
            )}
          />
          {errors.state && (
            <p className="text-sm text-destructive mt-1">
              {errors.state.message}
            </p>
          )}

          <PopoverContent side="top">
            <CreateStatusForm
              onSubmit={handleCreateStatus}
              onCancel={() => setIsPopoverOpen(false)}
            />
          </PopoverContent>
        </Popover>

        <FieldDescription>
          This is the initial status of the item
        </FieldDescription>
      </Field>

      <Field>
        <FieldLabel>Summary</FieldLabel>
        <Input {...register("name")} placeholder="Enter issue summary" />
        {errors.name && (
          <p className="text-sm text-destructive mt-1">{errors.name.message}</p>
        )}
      </Field>

      <Field>
        <FieldLabel>Description</FieldLabel>
        <Textarea
          {...register("description")}
          placeholder="Add a description..."
        />
        {errors.description && (
          <p className="text-sm text-destructive mt-1">
            {errors.description.message}
          </p>
        )}
      </Field>

      <Field>
        <div className="w-full flex items-center justify-between">
          <FieldLabel>Assignee</FieldLabel>
          <Button
            type="button"
            variant="link"
            className="text-primary hover:underline h-auto p-0"
            onClick={handleAssignToMe}
          >
            Assign to me
          </Button>
        </div>

        <Controller
          control={control}
          name="assigneeId"
          render={({ field }) => (
            <Select
              value={field.value}
              onValueChange={field.onChange}
              defaultValue="unnasigned"
            >
              <SelectTrigger className="w-96">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectGroup>
                  <SelectLabel>Members</SelectLabel>
                  {orgData?.members.map((member) => {
                    return (
                      <SelectItem key={member.id} value={member.user.id}>
                        <div className="flex items-center gap-2">
                          <div className="rounded-full bg-secondary text-sm size-6 grid place-content-center">
                            {member.user.name.charAt(0)}
                          </div>
                          {member.user.name}
                        </div>
                      </SelectItem>
                    );
                  })}
                  <SelectItem value="unnasigned">
                    <div className="flex items-center gap-2">
                      <div className="rounded-full bg-secondary text-sm size-6 grid place-content-center">
                        <UserCircle className="size-4" />
                      </div>
                      Unassigned
                    </div>
                  </SelectItem>
                </SelectGroup>
              </SelectContent>
            </Select>
          )}
        />
        {errors.assigneeId && (
          <p className="text-sm text-destructive mt-1">
            {errors.assigneeId.message}
          </p>
        )}
      </Field>

      <Field>
        <FieldLabel>Priority</FieldLabel>

        <Controller
          control={control}
          name="priority"
          render={({ field }) => (
            <Select value={field.value} onValueChange={field.onChange}>
              <SelectTrigger className="w-96 max-w-64">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectGroup>
                  <SelectItem value="urgent">
                    <div className="flex items-center gap-2">
                      <ChevronsUp className="text-destructive size-4" />
                      Urgent
                    </div>
                  </SelectItem>

                  <SelectItem value="high">
                    <div className="flex items-center gap-2">
                      <ChevronUp className="text-destructive size-4" />
                      High
                    </div>
                  </SelectItem>

                  <SelectItem value="medium">
                    <div className="flex items-center gap-2">
                      <Equal className="text-amber-500 size-4" />
                      Medium
                    </div>
                  </SelectItem>

                  <SelectItem value="low">
                    <div className="flex items-center gap-2">
                      <ChevronDown className="text-primary size-4" />
                      Low
                    </div>
                  </SelectItem>
                </SelectGroup>
              </SelectContent>
            </Select>
          )}
        />
        {errors.priority && (
          <p className="text-sm text-destructive mt-1">
            {errors.priority.message}
          </p>
        )}
      </Field>

      <Field>
        <FieldLabel>Start date</FieldLabel>
        <Controller
          control={control}
          name="startDate"
          render={({ field }) => (
            <DatePicker date={field.value} onDateChange={field.onChange} />
          )}
        />
        {errors.startDate && (
          <p className="text-sm text-destructive mt-1">
            {errors.startDate.message}
          </p>
        )}
      </Field>

      <Field>
        <FieldLabel>Target date</FieldLabel>
        <Controller
          control={control}
          name="targetDate"
          render={({ field }) => (
            <DatePicker date={field.value} onDateChange={field.onChange} />
          )}
        />
        {errors.targetDate && (
          <p className="text-sm text-destructive mt-1">
            {errors.targetDate.message}
          </p>
        )}
      </Field>

      <div className="flex gap-4 pt-4 justify-end">
        <Button type="button" variant="outline" onClick={() => router.back()}>
          Cancel
        </Button>
        <Button type="submit" disabled={isSubmitting}>
          {isSubmitting ? "Creating..." : "Create Issue"}
        </Button>
      </div>
    </form>
  );
}
