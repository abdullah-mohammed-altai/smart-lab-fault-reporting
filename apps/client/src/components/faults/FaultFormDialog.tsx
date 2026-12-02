import { AlertCircle, CheckCircle2, Loader2, Plus } from "lucide-react";
import { useEffect, useState, type FormEvent } from "react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { useFaultTickets } from "@/hooks/useFaultTickets";
import { priorityDotStyles } from "@/lib/fault-ui";
import { validateFaultForm, hasFormErrors, type FaultFormErrors } from "@/lib/validation";
import { cn } from "@/lib/utils";
import {
  FAULT_PRIORITIES,
  FAULT_STATUSES,
  type CreateFaultTicketInput,
  type FaultPriority,
  type FaultTicket,
} from "@/types";

const emptyForm: CreateFaultTicketInput = {
  lab_id: "",
  equipment_name: "",
  title: "",
  description: "",
  priority: "Medium",
  reported_by: "",
  status: "Open",
};

const priorityHints: Record<FaultPriority, string> = {
  Low: "Minor inconvenience",
  Medium: "Affects a lab session",
  High: "Blocks lab work",
};

function FieldError({ id, message }: { id: string; message?: string }) {
  if (!message) return null;
  return (
    <p id={id} className="flex items-start gap-1.5 text-xs font-medium text-red-600">
      <AlertCircle className="mt-0.5 size-3.5 shrink-0" aria-hidden="true" />
      {message}
    </p>
  );
}

function errorInputClass(hasError: boolean): string {
  return hasError
    ? "border-red-300 bg-red-50/30 focus-visible:border-red-400 focus-visible:ring-red-100"
    : "";
}

export function FaultFormDialog({
  open,
  onOpenChange,
  ticket = null,
}: {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  ticket?: FaultTicket | null;
}) {
  const { labs, createTicket, updateTicket } = useFaultTickets();
  const isEditing = Boolean(ticket);
  const [values, setValues] = useState<CreateFaultTicketInput>(emptyForm);
  const [errors, setErrors] = useState<FaultFormErrors>({});
  const [isSaving, setIsSaving] = useState(false);

  useEffect(() => {
    if (!open) return;
    if (ticket) {
      setValues({
        lab_id: ticket.lab_id,
        equipment_name: ticket.equipment_name,
        title: ticket.title,
        description: ticket.description,
        priority: ticket.priority,
        reported_by: ticket.reported_by,
        status: ticket.status,
      });
    } else {
      setValues(emptyForm);
    }
    setErrors({});
    setIsSaving(false);
  }, [open, ticket]);

  function updateField<Key extends keyof CreateFaultTicketInput>(
    key: Key,
    value: CreateFaultTicketInput[Key],
  ) {
    setValues((current) => {
      const next = { ...current, [key]: value };
      if (Object.keys(errors).length > 0) {
        setErrors(validateFaultForm(next));
      }
      return next;
    });
  }

  function validateField(key: keyof CreateFaultTicketInput) {
    const nextErrors = validateFaultForm(values);
    setErrors((current) => {
      const merged = { ...current };
      if (nextErrors[key]) {
        merged[key] = nextErrors[key];
      } else {
        delete merged[key];
      }
      return merged;
    });
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const cleaned: CreateFaultTicketInput = {
      ...values,
      equipment_name: values.equipment_name.trim(),
      title: values.title.trim(),
      description: values.description.trim(),
      reported_by: values.reported_by.trim(),
    };
    const nextErrors = validateFaultForm(cleaned);
    setErrors(nextErrors);

    if (hasFormErrors(nextErrors)) {
      toast.error("Please check the highlighted fields before submitting.");
      return;
    }

    setIsSaving(true);
    try {
      if (ticket) {
        const updated = await updateTicket(ticket.id, cleaned);
        toast.success(`${updated.ticket_number} updated successfully.`);
      } else {
        const created = await createTicket(cleaned);
        toast.success(
          `${created.ticket_number} submitted. It is now visible on the dashboard.`,
        );
        setValues(emptyForm);
      }
      onOpenChange(false);
    } catch (error) {
      toast.error(
        error instanceof Error
          ? error.message
          : "The fault report could not be saved.",
      );
    } finally {
      setIsSaving(false);
    }
  }

  return (
    <Dialog
      open={open}
      onOpenChange={(next) => {
        if (!isSaving) onOpenChange(next);
      }}
    >
      <DialogContent className="max-h-[92vh] max-w-2xl gap-0 overflow-hidden border-slate-200 p-0 shadow-xl">
        <DialogHeader className="border-b border-border bg-slate-50/60 px-6 py-5 pr-14">
          <div className="mb-2 flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.1em] text-teal-700">
            <span className="flex size-6 items-center justify-center rounded-md bg-teal-50 text-teal-700">
              <Plus className="size-3.5" aria-hidden="true" />
            </span>
            Fault intake
          </div>
          <DialogTitle className="text-xl font-semibold tracking-tight text-slate-900">
            {isEditing ? "Edit fault report" : "Report a new fault"}
          </DialogTitle>
          <DialogDescription className="text-sm leading-6 text-muted-foreground">
            {isEditing
              ? `Update the record for ${ticket?.ticket_number}. Changes are applied to the prototype immediately.`
              : "Record the essential details so a laboratory technician can investigate."}
          </DialogDescription>
        </DialogHeader>

        <form onSubmit={(event) => void handleSubmit(event)} noValidate>
          <div className="max-h-[58vh] space-y-5 overflow-y-auto px-6 py-5">
            <div className="grid gap-4 sm:grid-cols-2">
              <div className="space-y-1.5">
                <Label htmlFor="lab_id" className="text-slate-700">
                  Laboratory <span className="text-red-500">*</span>
                </Label>
                <Select
                  value={values.lab_id || undefined}
                  onValueChange={(value) => {
                    updateField("lab_id", value);
                  }}
                >
                  <SelectTrigger
                    id="lab_id"
                    className={cn("h-10 w-full bg-white", errorInputClass(Boolean(errors.lab_id)))}
                    aria-invalid={Boolean(errors.lab_id)}
                    aria-describedby={errors.lab_id ? "lab_id-error" : undefined}
                  >
                    <SelectValue placeholder="Select a laboratory" />
                  </SelectTrigger>
                  <SelectContent>
                    {labs.map((lab) => (
                      <SelectItem key={lab.id} value={lab.id}>
                        {lab.lab_name}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
                <FieldError id="lab_id-error" message={errors.lab_id} />
              </div>

              <div className="space-y-1.5">
                <Label htmlFor="equipment_name" className="text-slate-700">
                  Equipment name <span className="text-red-500">*</span>
                </Label>
                <Input
                  id="equipment_name"
                  value={values.equipment_name}
                  onChange={(event) => {
                    updateField("equipment_name", event.target.value);
                  }}
                  onBlur={() => {
                    validateField("equipment_name");
                  }}
                  placeholder="e.g. Dell OptiPlex 7090 — Workstation 14"
                  maxLength={120}
                  className={cn("h-10 bg-white", errorInputClass(Boolean(errors.equipment_name)))}
                  aria-invalid={Boolean(errors.equipment_name)}
                  aria-describedby={
                    errors.equipment_name ? "equipment_name-error" : undefined
                  }
                />
                <FieldError
                  id="equipment_name-error"
                  message={errors.equipment_name}
                />
              </div>
            </div>

            <div className="space-y-1.5">
              <div className="flex items-center justify-between gap-3">
                <Label htmlFor="title" className="text-slate-700">
                  Fault title <span className="text-red-500">*</span>
                </Label>
                <span className="text-[11px] tabular-nums text-slate-400">
                  {values.title.length}/120
                </span>
              </div>
              <Input
                id="title"
                value={values.title}
                onChange={(event) => {
                  updateField("title", event.target.value);
                }}
                onBlur={() => {
                  validateField("title");
                }}
                placeholder="Summarise the problem in one line"
                maxLength={120}
                className={cn("h-10 bg-white", errorInputClass(Boolean(errors.title)))}
                aria-invalid={Boolean(errors.title)}
                aria-describedby={errors.title ? "title-error" : undefined}
              />
              <FieldError id="title-error" message={errors.title} />
            </div>

            <div className="space-y-1.5">
              <div className="flex items-center justify-between gap-3">
                <Label htmlFor="description" className="text-slate-700">
                  Fault description <span className="text-red-500">*</span>
                </Label>
                <span className="text-[11px] tabular-nums text-slate-400">
                  {values.description.length}/1000
                </span>
              </div>
              <Textarea
                id="description"
                value={values.description}
                onChange={(event) => {
                  updateField("description", event.target.value);
                }}
                onBlur={() => {
                  validateField("description");
                }}
                placeholder="Describe what happened, what you observed, and any troubleshooting already attempted."
                rows={5}
                maxLength={1000}
                className={cn(
                  "min-h-28 resize-y bg-white leading-6",
                  errorInputClass(Boolean(errors.description)),
                )}
                aria-invalid={Boolean(errors.description)}
                aria-describedby={
                  errors.description ? "description-error" : undefined
                }
              />
              <FieldError id="description-error" message={errors.description} />
            </div>

            <fieldset className="space-y-2">
              <legend className="text-sm font-medium leading-none text-slate-700">
                Priority <span className="text-red-500">*</span>
              </legend>
              <div className="grid gap-2 sm:grid-cols-3">
                {FAULT_PRIORITIES.map((priority) => {
                  const selected = values.priority === priority;
                  return (
                    <label
                      key={priority}
                      className={cn(
                        "flex cursor-pointer items-start gap-2.5 rounded-lg border bg-white p-3 transition-colors has-[:focus-visible]:ring-2 has-[:focus-visible]:ring-ring",
                        selected
                          ? "border-teal-600 bg-teal-50/40"
                          : "border-border hover:border-slate-300",
                      )}
                    >
                      <input
                        type="radio"
                        name="priority"
                        value={priority}
                        checked={selected}
                        onChange={() => {
                          updateField("priority", priority);
                        }}
                        className="sr-only"
                      />
                      <span
                        aria-hidden="true"
                        className={cn(
                          "mt-1 size-2 shrink-0 rounded-full",
                          priorityDotStyles[priority],
                        )}
                      />
                      <span className="min-w-0">
                        <span className="block text-sm font-medium text-slate-900">
                          {priority}
                        </span>
                        <span className="mt-0.5 block text-[11px] leading-4 text-slate-500">
                          {priorityHints[priority]}
                        </span>
                      </span>
                    </label>
                  );
                })}
              </div>
            </fieldset>

            <div className="grid gap-4 sm:grid-cols-2">
              <div className="space-y-1.5">
                <Label htmlFor="reported_by" className="text-slate-700">
                  Reported by <span className="text-red-500">*</span>
                </Label>
                <Input
                  id="reported_by"
                  value={values.reported_by}
                  onChange={(event) => {
                    updateField("reported_by", event.target.value);
                  }}
                  onBlur={() => {
                    validateField("reported_by");
                  }}
                  placeholder="Full name"
                  maxLength={80}
                  className={cn("h-10 bg-white", errorInputClass(Boolean(errors.reported_by)))}
                  aria-invalid={Boolean(errors.reported_by)}
                  aria-describedby={
                    errors.reported_by ? "reported_by-error" : undefined
                  }
                />
                <FieldError id="reported_by-error" message={errors.reported_by} />
              </div>

              <div className="space-y-1.5">
                <Label className="text-slate-700">Status</Label>
                {isEditing ? (
                  <Select
                    value={values.status}
                    onValueChange={(value) => {
                      updateField("status", value as CreateFaultTicketInput["status"]);
                    }}
                  >
                    <SelectTrigger className="h-10 w-full bg-white">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      {FAULT_STATUSES.map((status) => (
                        <SelectItem key={status} value={status}>
                          {status}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                ) : (
                  <div className="flex h-10 items-center gap-2 rounded-md border border-border bg-slate-50 px-3 text-sm text-slate-600">
                    <CheckCircle2 className="size-4 text-teal-700" aria-hidden="true" />
                    New reports start as Open
                  </div>
                )}
              </div>
            </div>
          </div>

          <DialogFooter className="border-t border-border bg-slate-50/60 px-6 py-4">
            <Button
              type="button"
              variant="outline"
              onClick={() => {
                onOpenChange(false);
              }}
              disabled={isSaving}
            >
              Cancel
            </Button>
            <Button type="submit" disabled={isSaving} className="min-w-[132px]">
              {isSaving && <Loader2 className="size-4 animate-spin" aria-hidden="true" />}
              {isSaving
                ? "Saving..."
                : isEditing
                  ? "Save changes"
                  : "Submit report"}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
