import { MiddlewareConsumer, Module, NestModule } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { APP_FILTER, APP_GUARD, APP_INTERCEPTOR } from '@nestjs/core';
import { GlobalExceptionFilter } from 'src/filters/global-execeptions.filters';
import { OrmModule } from 'src/infra/database/orm/orm.module';
import { LoggingInterceptor } from 'src/interceptors/logging.interceptor';
import { ResponseInterceptor } from 'src/interceptors/response.interceptor';
import { TracingMiddleware } from 'src/middlewares/tracing.middleware';


@Module({
  imports: [
    ConfigModule.forRoot({ isGlobal: true }),
    OrmModule,

  ],
  controllers: [],
  providers: [
    { provide: APP_FILTER, useClass: GlobalExceptionFilter },
    { provide: APP_INTERCEPTOR, useClass: LoggingInterceptor },
    // { provide: APP_GUARD, useClass: AuthGuard },
    { provide: APP_INTERCEPTOR, useClass: ResponseInterceptor },
  ],
})
export class AppModule implements NestModule {
  configure(consumer: MiddlewareConsumer) {
    consumer.apply(TracingMiddleware).forRoutes('*');
  }
}

    