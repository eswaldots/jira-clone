import { Button } from "@/components/ui/button";
import { DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Field, FieldLabel } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { cn } from "@/lib/utils";
import { zodResolver } from "@hookform/resolvers/zod";
import { PopoverClose } from "@radix-ui/react-popover";
import { useForm } from "react-hook-form";
import { z } from "zod";

const COLORS = [
  "#ef4444", // red-500
  "#f97316", // orange-500
  "#eab308", // yellow-500
  "#22c55e", // green-500
  "#3b82f6", // blue-500
  "#a855f7", // purple-500
  "#ec4899", // pink-500
  "#71717a", // zinc-500
];

const createStatusSchema = z.object({
  name: z.string().min(1, "Name is required"),
  color: z.string().min(1, "Color is required"),
});

export type CreateStatusValues = z.infer<typeof createStatusSchema>;

interface CreateStatusFormProps {
  onSubmit: (values: CreateStatusValues) => void;
  onCancel?: () => void;
}

export function CreateStatusForm({ onSubmit, onCancel }: CreateStatusFormProps) {
  const form = useForm<CreateStatusValues>({
    resolver: zodResolver(createStatusSchema),
    defaultValues: {
      name: "",
      color: COLORS[0],
    },
  });

  const { register, setValue, watch, handleSubmit, formState: { errors } } = form;
  const selectedColor = watch("color");

  return (
    <div className="w-full">
      <DialogHeader>
        <DialogTitle>Create new status</DialogTitle>
      </DialogHeader>
      <form onSubmit={handleSubmit(onSubmit)} className="space-y-4 my-4">
        <Field>
          <FieldLabel>Nombre</FieldLabel>
          <Input {...register("name")} placeholder="Status name" />
          {errors.name && <p className="text-sm text-red-500">{errors.name.message}</p>}
        </Field>

        <Field>
          <FieldLabel>Color</FieldLabel>
          <div className="flex gap-2 flex-wrap">
            {COLORS.map((color) => (
              <button
                key={color}
                type="button"
                className={cn(
                  "w-6 h-6 rounded-full border border-border transition-all hover:scale-110 focus:outline-none",
                  selectedColor === color && "ring-3 ring-primary"
                )}
                style={{ backgroundColor: color }}
                onClick={(e) => {
                  e.preventDefault();
                  setValue("color", color);
                }}
              />
            ))}
          </div>
          {errors.color && <p className="text-sm text-red-500">{errors.color.message}</p>}
        </Field>

        <div className="flex items-center justify-end gap-2 w-full">
          <PopoverClose asChild>
            <Button variant="ghost" size="sm" type="button" onClick={onCancel}>
              Cancelar
            </Button>
          </PopoverClose>
          <Button size="sm" type="submit">
            Crear
          </Button>
        </div>
      </form>
    </div>
  );
}
