import { ApiProperty } from "@nestjs/swagger";
import { IsEmail, IsNotEmpty, IsString } from "class-validator";

export class LoginDto{
  @ApiProperty({
    example: "",
    description: "Email is required!"
  })
  @IsNotEmpty()
  @IsEmail()
  email: string;

  @ApiProperty({
    example: "",
    description: "Password is required!"
  })
  @IsNotEmpty()
  @IsString()
  password: string;
}
