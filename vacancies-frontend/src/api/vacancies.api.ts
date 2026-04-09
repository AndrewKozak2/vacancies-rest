import { type Vacancy } from "../types/vacancy.types";

const API_URL = "http://localhost:3000/vacancies";

export interface VacancyFilters {
  status?: string;
  department?: string;
}

export const getVacancies = async (
  filters?: VacancyFilters,
): Promise<Vacancy[]> => {
  try {
    const params = new URLSearchParams();

    if (filters?.status) {
      params.append("status", filters.status);
    }
    if (filters?.department) {
      params.append("department", filters.department);
    }

    const querryString = params.toString();
    const url = querryString ? `${API_URL}?${querryString}` : API_URL;

    const response = await fetch(url);

    if (!response.ok) {
      throw new Error("Failed to fetch vacancies");
    }
    const data = await response.json();
    return data as Vacancy[];
  } catch (error) {
    console.error("Error while receiving a vacancy:", error);
    return [];
  }
};

export interface CreateVacancyPayload {
  title: string;
  department?: string;
  location?: string;
  salaryMin?: number;
  salaryMax?: number;
  description?: string;
}

export const createVacancy = async (
  data: CreateVacancyPayload,
): Promise<Vacancy | null> => {
  try {
    const response = await fetch(API_URL, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(data),
    });

    if (!response.ok) {
      throw new Error("Failed to create vacancy");
    }

    const newVacancy = await response.json();
    return newVacancy;
  } catch (error) {
    console.error("Error creating vacancy:", error);
    return null;
  }
};

export const deleteVacancy = async (id: string): Promise<boolean> => {
  try {
    const response = await fetch(`${API_URL}/${id}`, {
      method: "DELETE",
    });
    if (!response.ok) {
      throw new Error("Failed to delete vacancy");
    }
    return true;
  } catch (error) {
    console.error("Error deleting vacancy:", error);
    return false;
  }
};

export const updateVacancyStatus = async (
  id: string,
  status: "Open" | "Paused" | "Closed",
): Promise<Vacancy | null> => {
  try {
    const response = await fetch(`${API_URL}/${id}/status`, {
      method: "PATCH",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ status }),
    });
    if (!response.ok) {
      throw new Error("Failed to update vacancy status");
    }
    const updateVacancy = await response.json();
    return updateVacancy;
  } catch (error) {
    console.error("Error updatind status:", error);
    return null;
  }
};

export const updateVacancy = async (
  id: string,
  data: Partial<CreateVacancyPayload>,
): Promise<Vacancy | null> => {
  try {
    const response = await fetch(`${API_URL}/${id}`, {
      method: "PATCH",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(data),
    });
    if (!response.ok) {
      throw new Error("Failed to update vacancy");
    }
    const updatedVacancy = await response.json();
    return updatedVacancy;
  } catch (error) {
    console.error("Error updating vacancy", error);
    return null;
  }
};
