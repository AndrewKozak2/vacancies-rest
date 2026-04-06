import { IsString, IsNumber, IsPositive, IsNotEmpty } from 'class-validator';

export class CreateVacancyDto {
  @IsString()
  @IsNotEmpty()
  title!: string;

  @IsNumber()
  @IsPositive()
  salaryMin!: number;

  @IsNumber()
  @IsPositive()
  salaryMax!: number;

  @IsString()
  @IsNotEmpty()
  department!: string;

  @IsString()
  @IsNotEmpty()
  location!: string;

  @IsString()
  @IsNotEmpty()
  description!: string;
}
