import { create } from "zustand";
import { type Vacancy } from "../types/vacancy.types";
import {
  deleteVacancy,
  getVacancies,
  updateVacancy,
  updateVacancyStatus,
  type CreateVacancyPayload,
  type VacancyFilters,
} from "../api/vacancies.api";

interface VacanciesState {
  vacancies: Vacancy[];
  fetchVacancies: (filters?: VacancyFilters) => Promise<void>;
  removeVacancy: (id: string) => Promise<void>;
  changeVacancyStatus: (
    id: string,
    status: "Open" | "Paused" | "Closed",
  ) => Promise<void>;
  editVacancy: (
    id: string,
    data: Partial<CreateVacancyPayload>,
  ) => Promise<void>;
}

export const useVacanciesStore = create<VacanciesState>((set) => ({
  vacancies: [],

  fetchVacancies: async (filters) => {
    const data = await getVacancies(filters);
    set({ vacancies: data });
  },
  removeVacancy: async (id: string) => {
    const success = await deleteVacancy(id);
    if (success) {
      set((state) => ({
        vacancies: state.vacancies.filter((vacancy) => vacancy.id !== id),
      }));
    }
  },
  changeVacancyStatus: async (id, status) => {
    const updatedVacancy = await updateVacancyStatus(id, status);
    if (updatedVacancy) {
      set((state) => ({
        vacancies: state.vacancies.map((vacancy) =>
          vacancy.id === id ? updatedVacancy : vacancy,
        ),
      }));
    }
  },

  editVacancy: async (id, data) => {
    const updatedVacancy = await updateVacancy(id, data);
    if (updatedVacancy) {
      set((state) => ({
        vacancies: state.vacancies.map((vacancy) =>
          vacancy.id === id ? updatedVacancy : vacancy,
        ),
      }));
    }
  },
}));
