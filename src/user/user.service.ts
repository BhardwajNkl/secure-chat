import { HttpException, HttpStatus, Injectable } from "@nestjs/common";
import { InjectRepository } from "@nestjs/typeorm";
import { Repository } from "typeorm";
import { User } from "./entities/user.entity";
import { plainToInstance } from "class-transformer";

@Injectable()
export class UserService {
    constructor(
        @InjectRepository(User) private readonly userRepo: Repository<User>
    ) { }

    public async register(password: string) {
        // Todo: use a reliable account number generator algorithm with appropriate format.
        const generatedNumber = `${password}100`;
        try {
            const newUser = await this.userRepo.save({secureChatNumber: generatedNumber, password: password});
            return plainToInstance(User, newUser);
        } catch (err) {
            throw new HttpException("Internal server error!", HttpStatus.INTERNAL_SERVER_ERROR);
        }
    }

    async login(secureChatNumber: string, password: string) {
        try{
            const user = await this.userRepo.findOne({where:{secureChatNumber, password}});
            if(user) return {loginStatus: true};
        } catch(error){
            throw error;
        }
        throw new HttpException("Wrong credentials!", HttpStatus.UNAUTHORIZED);
    }
}