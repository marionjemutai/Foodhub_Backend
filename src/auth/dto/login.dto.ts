import { IsEmail, IsOptional, IsNotEmpty, MinLength } from 'class-validator';
export class LoginDto {
  @IsOptional()
  username?: string;

  @IsOptional()
  @IsEmail()
  email?: string;

  @IsNotEmpty()
  password: string;
}
