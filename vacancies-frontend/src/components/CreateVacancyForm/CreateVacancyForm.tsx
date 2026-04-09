import { useState } from "react";
import {
  createVacancy,
  type CreateVacancyPayload,
} from "../../api/vacancies.api";
import { DEPARTMENTS, type Vacancy } from "../../types/vacancy.types";
import { useVacanciesStore } from "../../store/useVacanciesStore";
import {
  TextInput,
  NumberInput,
  Select,
  Textarea,
  Button,
  Stack,
} from "@mantine/core";
import { toast } from "sonner";
import styles from "./CreateVacancyForm.module.css";

interface Props {
  onClose: () => void;
  vacancyToEdit?: Vacancy;
}

export const CreateVacancyForm = ({ onClose, vacancyToEdit }: Props) => {
  const { fetchVacancies, editVacancy } = useVacanciesStore();
  const [saveObj, setSaveObj] = useState<CreateVacancyPayload>({
    title: vacancyToEdit ? vacancyToEdit.title : "",
    department: vacancyToEdit ? vacancyToEdit.department : undefined,
    location: vacancyToEdit ? vacancyToEdit.location : undefined,
    salaryMin: vacancyToEdit ? vacancyToEdit.salaryMin : undefined,
    salaryMax: vacancyToEdit ? vacancyToEdit.salaryMax : undefined,
    description: vacancyToEdit ? vacancyToEdit.description : undefined,
  });

  const handleSubmit = async (event: React.ChangeEvent<HTMLFormElement>) => {
    event.preventDefault();

    const cleanData = { ...saveObj };
    if (cleanData.department === "") cleanData.department = null as any;
    if (cleanData.location === "") cleanData.location = null as any;
    if (cleanData.description === "") cleanData.description = null as any;
    if (!cleanData.salaryMin) cleanData.salaryMin = null as any;
    if (!cleanData.salaryMax) cleanData.salaryMax = null as any;

    if (vacancyToEdit) {
      await editVacancy(vacancyToEdit.id, cleanData);
      toast.success("Vacancy updated successfully");
      fetchVacancies();
      onClose();
    } else {
      const createdVacancy = await createVacancy(cleanData);
      if (createdVacancy) {
        toast.success("New vacancy created!");
        fetchVacancies();
        onClose();
      }
    }
  };
  return (
    <div className={styles.formContainer}>
      <form onSubmit={handleSubmit}>
        <Stack>
          <TextInput
            label="Title"
            placeholder="Enter vacancy title"
            value={saveObj.title || ""}
            onChange={(e) => setSaveObj({ ...saveObj, title: e.target.value })}
          />
          <Select
            label="Department"
            placeholder="Select a department"
            clearable
            data={DEPARTMENTS}
            value={saveObj.department || null}
            onChange={(value) =>
              setSaveObj({ ...saveObj, department: value || undefined })
            }
          />
          <Select
            label="Location"
            placeholder="Select a location"
            clearable
            data={["Remote", "Hybrid", "On-site(Chernivtsi)"]}
            value={saveObj.location || null}
            onChange={(value) =>
              setSaveObj({ ...saveObj, location: value || undefined })
            }
          />
          <NumberInput
            label="Min Salary"
            placeholder="Enter minimum salary $"
            min={0}
            value={saveObj.salaryMin || ""}
            onChange={(value) =>
              setSaveObj({
                ...saveObj,
                salaryMin: value ? Number(value) : undefined,
              })
            }
          />
          <NumberInput
            label="Max Salary"
            placeholder="Enter maximum salary $"
            min={0}
            value={saveObj.salaryMax || ""}
            onChange={(value) =>
              setSaveObj({
                ...saveObj,
                salaryMax: value ? Number(value) : undefined,
              })
            }
          />
          <Textarea
            label="Description"
            placeholder="Enter vacancy description"
            value={saveObj.description || ""}
            onChange={(e) =>
              setSaveObj({ ...saveObj, description: e.target.value })
            }
          />
          <Button color="grape" type="submit">
            {vacancyToEdit ? "Save Changes" : "Create Vacancy"}
          </Button>
        </Stack>
      </form>
    </div>
  );
};
