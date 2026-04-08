import { useState, useRef } from "react";
import { VacancyList } from "./components/VacancyList/VacancyList";
import { CreateVacancyForm } from "./components/CreateVacancyForm/CreateVacancyForm";
import type { Vacancy } from "./types/vacancy.types";
import { Button } from "@mantine/core";
import { Toaster } from "sonner";
import "./App.css";

function App() {
  const [editingVacancy, setEditingVacancy] = useState<Vacancy | null>(null);
  const [isFormOpen, setIsFormOpen] = useState(false);

  const formRef = useRef<HTMLDivElement>(null);

  return (
    <div className="app-container">
      <Toaster position="top-center" richColors closeButton />
      <div className="app-header">
        <h1>Job Dashboard</h1>
        <Button color="grape" onClick={() => setIsFormOpen(!isFormOpen)}>
          {isFormOpen ? "Close Form" : "+ Create Vacancy"}
        </Button>
      </div>

      {isFormOpen && (
        <div ref={formRef} key={editingVacancy?.id || "new"}>
          <CreateVacancyForm
            vacancyToEdit={editingVacancy || undefined}
            onClose={() => {
              setIsFormOpen(false);
              setEditingVacancy(null);
            }}
          />
        </div>
      )}
      <VacancyList
        onEditClick={(vacancy) => {
          setEditingVacancy(vacancy);
          setIsFormOpen(true);
          setTimeout(() => {
            formRef.current?.scrollIntoView({
              behavior: "smooth",
              block: "start",
            });
          }, 100);
        }}
      />
    </div>
  );
}

export default App;
