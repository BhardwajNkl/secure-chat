import { Injectable } from "@nestjs/common";
import { MockDBService } from "src/MockDB/mock-db.service";

@Injectable()
export class UserService{

    constructor(private readonly mockDb: MockDBService){}

    public async generateNewNumber(password: string): Promise<string>{
        const generatedNumber = `${password}100`;
        await this.mockDb.addUser(generatedNumber, password);
        return generatedNumber;
    }

    public async getUsers(): Promise<Array<string>> {
        return this.mockDb.getUsers();
    }

    public async checkIfUserExists(secureChatNumber: string): Promise<boolean>{
        return await this.mockDb.checkIfUserExists(secureChatNumber);
    }
}