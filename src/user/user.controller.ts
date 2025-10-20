import { Body, Controller, Get, HttpCode, Param, Post } from "@nestjs/common";
import { UserService } from "./user.service";
import { RegisterDto } from "./DTO/register";
import { LoginDto } from "./DTO/login";
import { AddUserContactDto, AddUserContactParams } from "./DTO/add-user-contact";
import { GetUserContactsParams } from "./DTO/get-user-contact";

@Controller('user')
export class UserController {
    constructor(private readonly userService: UserService) { }
    @Post('register')
    public async register(@Body() registerDto: RegisterDto) {
        return await this.userService.register(registerDto.password);
    }

    @Post('login')
    @HttpCode(200)
    public async login(@Body() loginDto: LoginDto) {
        return this.userService.login(loginDto.secureChatNumber, loginDto.password);
    }

    @Post(':userId/contact')
    public async addUserContact(
        @Body() addContactDto: AddUserContactDto,
        @Param() addContactParams: AddUserContactParams
    ) {
        return this.userService.addUserContact(addContactParams.userId, addContactDto.contactNumber, addContactDto.nickName);
    }

    @Get(':userId/contact')
    getUserContacts(@Param() getUserContactsParams: GetUserContactsParams) {
        return this.userService.getUserContacts(getUserContactsParams.userId);
    }
}