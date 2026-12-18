import { Transform } from 'class-transformer';
import { IsNotEmpty, IsString, MaxLength } from 'class-validator';

export class AnalyzeMeetingDto {
  @Transform(({ value }) => (typeof value === 'string' ? value.trim() : value))
  @IsString({
    message: 'Текст встречи должен быть строкой!',
  })
  @IsNotEmpty({
    message: 'Введите текст встречи!',
  })
  @MaxLength(12_000, {
    message: 'Текст встречи не должен превышать 12 000 символов!',
  })
  transcript!: string;
}
