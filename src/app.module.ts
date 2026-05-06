import { Module } from '@nestjs/common';
import { HttpModule } from '@nestjs/axios';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { McpModule } from '@nestjs-mcp/server';
import { ClickupMcpModule } from './clickup-mcp.module';

@Module({
  imports: [
    ConfigModule.forRoot({ isGlobal: true }),
    HttpModule.registerAsync({
      global: true,
      inject: [ConfigService],
      useFactory: (config: ConfigService) => ({
        timeout: 5000,
        maxRedirects: 6,
        baseURL: 'https://api.clickup.com/api/v2',
        headers: {
          Authorization: config.get<string>('CLICKUP_API_KEY'),
          'Content-Type': 'application/json',
        },
      }),
    }),
    McpModule.forRoot({
      name: 'clickup mcp wrapper',
      version: '1.0.0',
    }),
    ClickupMcpModule,
  ],
})
export class AppModule {}
