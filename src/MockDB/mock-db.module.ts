import { Module } from "@nestjs/common";
import { MockDBService } from "./mock-db.service";

@Module({
    imports:[],
    providers:[MockDBService],
    exports:[MockDBService]
})
export class MockDBModule{

}