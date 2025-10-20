import { Module } from "@nestjs/common";
import { UserService } from "./user.service";
import { UserController } from "./user.controller";
import { TypeOrmModule } from "@nestjs/typeorm";
import { User } from "./entities/user.entity";
import { UserContact } from "./entities/user-contact.entity";

@Module({
    imports: [
        TypeOrmModule.forFeature([User, UserContact])
    ],
    controllers: [UserController],
    providers: [UserService],
    exports: []
})
export class UserModule {

}