import { Body, Controller, Get, HttpCode, Post, Query } from "@nestjs/common";
import { UserService } from "./user.service";
import { RegisterDto } from "./DTO/register.dto";
import { LoginDto } from "./DTO/login.dto";

@Controller('user')
export class UserController {
    constructor(private readonly userService: UserService) { }
    @Post('register')
    public async register(@Body() registerDto: RegisterDto) {
        return await this.userService.register(registerDto.password);
    }

    @Post('login')
    @HttpCode(200)
    public async login(@Body() loginDto: LoginDto){
        return this.userService.login(loginDto.secureChatNumber, loginDto.password);
    }
}