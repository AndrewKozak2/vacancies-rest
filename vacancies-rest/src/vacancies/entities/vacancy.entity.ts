export enum VacancyStatus {
  Draft = 'Draft',
  Open = 'Open',
  Paused = 'Paused',
  Closed = 'Closed',
}

export class Vacancy {
  id: string = '';
  title: string = '';
  department: string = '';
  location: string = '';
  salaryMin: number = 0;
  salaryMax: number = 0;
  status: VacancyStatus = VacancyStatus.Draft;
  description: string = '';
  createdAt: Date = new Date();

  constructor(partial: Partial<Vacancy>) {
    Object.assign(this, partial);
  }
}
