
import { Module } from '@nestjs/common';
import { CacheModule as CM } from '@nestjs/cache-manager';

// TODO: currently in-memory. replace with redis.
@Module({
  imports: [CM.register()],
  exports:[CM]
})
export class CacheModule {}
