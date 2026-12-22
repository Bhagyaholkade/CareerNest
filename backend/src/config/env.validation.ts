import { plainToInstance, Type } from 'class-transformer';
import { IsIn, IsInt, IsNotEmpty, IsString, Max, Min, MinLength, validateSync } from 'class-validator';

class EnvironmentVariables {
  @IsIn(['development', 'test', 'production'])
  NODE_ENV: string = 'development';

  @Type(() => Number) @IsInt() @Min(1) @Max(65535)
  PORT: number = 4000;

  @IsString() @IsNotEmpty()
  DB_HOST!: string;

  @Type(() => Number) @IsInt()
  DB_PORT!: number;

  @IsString() @IsNotEmpty()
  DB_USER!: string;

  @IsString() @IsNotEmpty()
  DB_PASSWORD!: string;

  @IsString() @IsNotEmpty()
  DB_NAME!: string;

  @IsString() @MinLength(32)
  JWT_SECRET!: string;
}

export function validateEnv(config: Record<string, unknown>) {
  const env = plainToInstance(EnvironmentVariables, config);
  const errors = validateSync(env);

  if (errors.length > 0) {
    throw new Error(errors.toString());
  }
  return env;
}