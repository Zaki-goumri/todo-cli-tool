import type { RequestHandlerExtra } from '@nestjs-mcp/server';

export interface ExtendedRequestHandlerExtra extends RequestHandlerExtra {
  req?: Record<string, any>;
}
