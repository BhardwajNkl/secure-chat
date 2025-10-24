import { Module } from "@nestjs/common";
import { ConfigModule, ConfigService } from "@nestjs/config";
import { TypeOrmModule } from "@nestjs/typeorm";

@Module({
    imports:[
        TypeOrmModule.forRootAsync({
            imports: [ConfigModule],
            useFactory: (configService: ConfigService) => {
                return {
                    type:"mysql",
                    host:"localhost",
                    port:3306,
                    username:"root",
                    password:"root",
                    database:"secure_chat",
                    synchronize: false,
                    autoLoadEntities:true, // Will automatically load any entity that is registered using TypeOrmModule.forFeature
                    logging: false,
                }
            }
        })
    ],
    exports:[],
})
export class DatabaseModule {

}