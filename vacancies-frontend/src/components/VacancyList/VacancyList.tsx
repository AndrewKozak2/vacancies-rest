import { useEffect, useState } from "react";
import { DEPARTMENTS, type Vacancy } from "../../types/vacancy.types";
import { useVacanciesStore } from "../../store/useVacanciesStore";
import { Button, Group, Select } from "@mantine/core";
import { toast } from "sonner";
import styles from "./VacancyList.module.css";

interface Props {
  onEditClick: (vacancy: Vacancy) => void;
}

export const VacancyList = ({ onEditClick }: Props) => {
  const { vacancies, fetchVacancies, removeVacancy, changeVacancyStatus } =
    useVacanciesStore();
  const [filterStatus, setFilterStatus] = useState<string | null>(null);
  const [filterDepartment, setFilterDepartment] = useState("");

  useEffect(() => {
    fetchVacancies();
  }, []);

  const handleSearch = () => {
    fetchVacancies({
      status: filterStatus || undefined,
      department: filterDepartment || undefined,
    });
  };

  const clearFilters = () => {
    setFilterStatus(null);
    setFilterDepartment("");
    fetchVacancies();
  };
  const handleStatusUpdate = async (
    id: string,
    newStatus: "Open" | "Paused" | "Closed",
  ) => {
    await changeVacancyStatus(id, newStatus);
    toast.success(`Status updated to ${newStatus}`);
  };
  return (
    <div className={styles.container}>
      <h1>Vacancy List</h1>
      <Group align="flex-end" mb="md">
        <Select
          label="Status"
          placeholder="Any status"
          data={["Draft", "Open", "Paused", "Closed"]}
          value={filterStatus}
          onChange={setFilterStatus}
          clearable
        />

        <Select
          label="Department"
          placeholder="Any department"
          data={DEPARTMENTS}
          value={filterDepartment || null}
          onChange={(value) => setFilterDepartment(value || "")}
          clearable
        />

        <Button color="grape" onClick={handleSearch}>
          Search
        </Button>

        <Button variant="light" color="gray" onClick={clearFilters}>
          Clear
        </Button>
      </Group>
      {vacancies.length === 0 ? (
        <p>No vacancies match your filters. Try clearing them</p>
      ) : (
        <ul className={styles.vacancyList}>
          {vacancies.map((vacancy) => {
            const hasMin = vacancy.salaryMin && vacancy.salaryMin > 0;
            const hasMax = vacancy.salaryMax && vacancy.salaryMax > 0;
            const salaryText =
              hasMin && hasMax
                ? `$${vacancy.salaryMin} - $${vacancy.salaryMax}`
                : hasMin
                  ? `From $${vacancy.salaryMin}`
                  : hasMax
                    ? `Up to $${vacancy.salaryMax}`
                    : "Discussed at interview";
            return (
              <li key={vacancy.id} className={styles.vacancyCard}>
                <div className={styles.cardHeader}>
                  <h3 className={styles.title}>{vacancy.title}</h3>
                  <span className={styles.status}>{vacancy.status}</span>
                </div>

                <div className={styles.cardBody}>
                  <div className={styles.infoRow}>
                    <span className={styles.label}>Department:</span>
                    <span className={styles.value}>
                      {vacancy.department || "General"}
                    </span>
                  </div>

                  <div className={styles.infoRow}>
                    <span className={styles.label}>Location:</span>
                    <span className={styles.value}>
                      {vacancy.location || "Remote"}
                    </span>
                  </div>

                  <div className={styles.infoRow}>
                    <span className={styles.label}>Salary:</span>
                    <span className={styles.value}>{salaryText}</span>
                  </div>

                  {vacancy.description && (
                    <p className={styles.description}>{vacancy.description}</p>
                  )}
                </div>

                {vacancy.status !== "Closed" && (
                  <div className={styles.cardFooter}>
                    <Group gap="sm">
                      {vacancy.status === "Draft" && (
                        <>
                          <Button
                            color="blue"
                            variant="outline"
                            onClick={() =>
                              handleStatusUpdate(vacancy.id, "Open")
                            }
                          >
                            Publish
                          </Button>
                          <Button
                            color="orange"
                            variant="outline"
                            onClick={() => onEditClick(vacancy)}
                          >
                            Edit
                          </Button>
                          <Button
                            color="red"
                            variant="outline"
                            onClick={async () => {
                              await removeVacancy(vacancy.id);
                              toast.error("Vacancy deleted");
                            }}
                          >
                            Delete
                          </Button>
                        </>
                      )}

                      {vacancy.status === "Open" && (
                        <>
                          <Button
                            color="yellow"
                            onClick={() =>
                              handleStatusUpdate(vacancy.id, "Paused")
                            }
                          >
                            Pause
                          </Button>
                          <Button
                            color="gray"
                            variant="outline"
                            onClick={() =>
                              handleStatusUpdate(vacancy.id, "Closed")
                            }
                          >
                            Close
                          </Button>
                        </>
                      )}

                      {vacancy.status === "Paused" && (
                        <>
                          <Button
                            color="green"
                            onClick={() =>
                              handleStatusUpdate(vacancy.id, "Open")
                            }
                          >
                            Resume
                          </Button>
                          <Button
                            color="gray"
                            variant="outline"
                            onClick={() =>
                              handleStatusUpdate(vacancy.id, "Closed")
                            }
                          >
                            Close
                          </Button>
                        </>
                      )}
                    </Group>
                  </div>
                )}
              </li>
            );
          })}
        </ul>
      )}
    </div>
  );
};
