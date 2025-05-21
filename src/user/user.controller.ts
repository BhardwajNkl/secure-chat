import { Body, Controller, Get, Post, Query } from "@nestjs/common";
import { UserService } from "./user.service";

type GenerateNewNumberDto = {
    password: string;
}

@Controller('user')
export class UserController {
    constructor(private readonly userService: UserService) { }
    @Post('generate-new-number')
    public async generateNewNumber(@Body() requestBody: GenerateNewNumberDto) {
        const generatedNumber = await this.userService.generateNewNumber(requestBody.password);
        return { generatedNumber };
    }

    @Get('users')
    public async getUsers() {
        const data = this.userService.getUsers();
        return data;
    }

    @Get('check-if-user-exists')
    public async checkIfUserExists(@Query('secureChatNumber') secureChatNumber: string){
        return this.userService.checkIfUserExists(secureChatNumber);
    }
}