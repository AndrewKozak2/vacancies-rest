import {
  Injectable,
  NotFoundException,
  BadRequestException,
  ConflictException,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { CreateVacancyDto } from './dto/create-vacancy.dto';
import { UpdateVacancyDto } from './dto/update-vacancy.dto';
import { VacancyStatus, Vacancy } from './entities/vacancy.entity';

@Injectable()
export class VacanciesService {
  constructor(
    @InjectRepository(Vacancy)
    private readonly vacancyRepository: Repository<Vacancy>,
  ) {}

  async create(createVacancyDto: CreateVacancyDto) {
    const newVacancy = this.vacancyRepository.create(createVacancyDto);
    return await this.vacancyRepository.save(newVacancy);
  }

  async findAll(status?: VacancyStatus, department?: string) {
    return await this.vacancyRepository.find({
      where: {
        status: status || undefined,
        department: department || undefined,
      },
      order: {
        createdAt: 'DESC',
      },
    });
  }

  async findOne(id: string) {
    const vacancy = await this.vacancyRepository.findOneBy({ id });
    if (!vacancy) {
      throw new NotFoundException(`Vacancy with id ${id} not found`);
    }
    return vacancy;
  }

  async update(id: string, updateVacancyDto: UpdateVacancyDto) {
    const vacancy = await this.findOne(id);
    Object.assign(vacancy, updateVacancyDto);
    return await this.vacancyRepository.save(vacancy);
  }

  async updateStatus(id: string, newStatus: VacancyStatus) {
    const vacancy = await this.findOne(id);
    if (!this.isValidTransition(vacancy.status, newStatus)) {
      throw new BadRequestException(
        `Invalid status transition from ${vacancy.status} to ${newStatus}`,
      );
    }
    vacancy.status = newStatus;
    return await this.vacancyRepository.save(vacancy);
  }

  async remove(id: string) {
    const vacancy = await this.findOne(id);
    if (vacancy.status !== VacancyStatus.Draft) {
      throw new ConflictException(
        `Only vacancies in Draft status can be deleted`,
      );
    }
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
