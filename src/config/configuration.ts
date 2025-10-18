import { ConfigType } from '@nestjs/config';
import databaseConfig from './database.config';
import appConfig from './app.config';

export interface Configuration {
  database: ConfigType<typeof databaseConfig>;
  app: ConfigType<typeof appConfig>;
}
