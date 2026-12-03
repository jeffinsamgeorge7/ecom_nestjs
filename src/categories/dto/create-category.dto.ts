import { ApiProperty } from "@nestjs/swagger";
import { IsNotEmpty, IsOptional, IsString, MinLength } from "class-validator";

export class CreateCategoryDto {
  @ApiProperty({
    example:""
  })
  @IsString()
  @IsNotEmpty()
  @MinLength(2)
  name: string;

  @ApiProperty({
    example:""
  })
  @IsString()
  @IsNotEmpty()
  slug: string;

  @ApiProperty({
    example:""
  })
  @IsOptional()
  @IsString()
  description: string;
}
