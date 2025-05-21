import { Module } from "@nestjs/common";
import { UserService } from "./user.service";
import { UserController } from "./user.controller";
import { MockDBModule } from "src/MockDB/mock-db.module";

@Module({
    imports:[MockDBModule],
    controllers:[UserController],
    providers:[UserService],
    exports:[]
})
export class UserModule{

}