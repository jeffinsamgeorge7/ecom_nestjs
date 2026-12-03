import { ApiProperty } from '@nestjs/swagger';
import { IsEmail, IsEmpty, IsNotEmpty, IsOptional, IsString, MinLength } from 'class-validator';
export class CreateUserDto{
  @ApiProperty({
    example: "",
    description:"User email address"
  })
  @IsNotEmpty()
  @IsEmail()
  email: string;

  @ApiProperty({
    example: "",
    description:"User password"
  })
  @IsNotEmpty()
  @IsString()
  @MinLength(8)
  password: string;

  @ApiProperty({
    example: "",
    description:"User password"
  })
  @IsString()
  firstName: string;

  @ApiProperty({
    example: "",
    description:"User password"
  })
  @IsString()
  lastName: string;

  @ApiProperty({
    example: "",
    description:"User password"
  })
  @IsString()
  @IsOptional()
  phone?: string;

  @ApiProperty({
    example: "",
    description:"User password"
  })
  @IsString()
  @IsOptional()
  address: string;
}
