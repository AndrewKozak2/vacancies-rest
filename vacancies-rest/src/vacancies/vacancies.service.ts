import {
  Injectable,
  NotFoundException,
  BadRequestException,
  ConflictException,
} from '@nestjs/common';
import { CreateVacancyDto } from './dto/create-vacancy.dto';
import { UpdateVacancyDto } from './dto/update-vacancy.dto';
import { VacancyStatus, Vacancy } from './entities/vacancy.entity';
import * as crypto from 'crypto';

@Injectable()
export class VacanciesService {
  private vacancies: Vacancy[] = [];
  create(createVacancyDto: CreateVacancyDto) {
    const newVacancy = new Vacancy({
      ...createVacancyDto,
      id: crypto.randomUUID(),
      status: VacancyStatus.Draft,
      createdAt: new Date(),
    });
    this.vacancies.push(newVacancy);
    return newVacancy;
  }

  findAll(status?: VacancyStatus, department?: string) {
    return this.vacancies.filter((vacancy) => {
      const isStatusMatch = status ? vacancy.status === status : true;
      const isDepartmentMatch = department
        ? vacancy.department === department
        : true;
      return isStatusMatch && isDepartmentMatch;
    });
  }

  findOne(id: string) {
    const vacancy = this.vacancies.find((vacancy) => vacancy.id === id);
    if (!vacancy) {
      throw new NotFoundException(`Vacancy with id ${id} not found`);
    }
    return vacancy;
  }

  update(id: string, updateVacancyDto: UpdateVacancyDto) {
    const vacancy = this.findOne(id);
    Object.assign(vacancy, updateVacancyDto);
    return vacancy;
  }

  updateStatus(id: string, newStatus: VacancyStatus) {
    const vacancy = this.findOne(id);
    if (!this.isValidTransition(vacancy.status, newStatus)) {
      throw new BadRequestException(
        `Invalid status transition from ${vacancy.status} to ${newStatus}`,
      );
    }
    vacancy.status = newStatus;
    return vacancy;
  }

  remove(id: string) {
    const vacancy = this.findOne(id);
    if (vacancy.status !== VacancyStatus.Draft) {
      throw new ConflictException(
        `Only vacancies in Draft status can be deleted`,
      );
    }
    const index = this.vacancies.findIndex((v) => v.id === id);
    this.vacancies.splice(index, 1);
    return vacancy;
  }

  private readonly allowedTransitions: Record<VacancyStatus, VacancyStatus[]> =
    {
      [VacancyStatus.Draft]: [VacancyStatus.Open],
      [VacancyStatus.Open]: [VacancyStatus.Paused, VacancyStatus.Closed],
      [VacancyStatus.Paused]: [VacancyStatus.Open, VacancyStatus.Closed],
      [VacancyStatus.Closed]: [],
    };

  private isValidTransition(from: VacancyStatus, to: VacancyStatus): boolean {
    return this.allowedTransitions[from].includes(to);
  }
}
