import { ApiProperty } from '@nestjs/swagger';
import { IsEmail, IsEmpty, IsNotEmpty, IsOptional, IsString, MinLength } from 'class-validator';
export class CreateSpecialUserDto{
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
    description:"User Role"
  })
  @IsNotEmpty()
  @IsString()
  role: string;

  @ApiProperty({
    example: "",
    description:"First Name"
  })
  @IsString()
  firstName: string;

  @ApiProperty({
    example: "",
    description:"Last Name"
  })
  @IsString()
  lastName: string;

  @ApiProperty({
    example: "",
    description:"User pone"
  })
  @IsString()
  @IsOptional()
  phone?: string;

  @ApiProperty({
    example: "",
    description:"User address"
  })
  @IsString()
  @IsOptional()
  address: string;
}
