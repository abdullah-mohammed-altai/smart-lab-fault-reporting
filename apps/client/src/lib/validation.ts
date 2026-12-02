import type { CreateFaultTicketInput } from "@/types";

export type FaultFormErrors = Partial<
  Record<keyof CreateFaultTicketInput, string>
>;

export function validateFaultForm(
  values: CreateFaultTicketInput,
): FaultFormErrors {
  const errors: FaultFormErrors = {};

  if (!values.lab_id) {
    errors.lab_id = "Select the laboratory where the fault occurred.";
  }

  const equipment = values.equipment_name.trim();
  if (!equipment) {
    errors.equipment_name = "Enter the equipment name or asset label.";
  } else if (equipment.length < 3) {
    errors.equipment_name = "Equipment names need at least 3 characters.";
  } else if (equipment.length > 120) {
    errors.equipment_name = "Keep the equipment name under 120 characters.";
  }

  const title = values.title.trim();
  if (!title) {
    errors.title = "Give the fault a short, descriptive title.";
  } else if (title.length < 8) {
    errors.title = "Titles need at least 8 characters.";
  } else if (title.length > 120) {
    errors.title = "Keep the title under 120 characters.";
  }

  const description = values.description.trim();
  if (!description) {
    errors.description = "Describe what happened and what you observed.";
  } else if (description.length < 20) {
    errors.description = "Add a little more detail (at least 20 characters).";
  } else if (description.length > 1000) {
    errors.description = "Keep the description under 1,000 characters.";
  }

  const reportedBy = values.reported_by.trim();
  if (!reportedBy) {
    errors.reported_by = "Enter the name of the person reporting the fault.";
  } else if (reportedBy.length > 80) {
    errors.reported_by = "Keep the reporter name under 80 characters.";
  }

  return errors;
}

export function hasFormErrors(errors: FaultFormErrors): boolean {
  return Object.keys(errors).length > 0;
}
