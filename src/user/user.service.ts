import { HttpException, HttpStatus, Injectable } from "@nestjs/common";
import { InjectRepository } from "@nestjs/typeorm";
import { Repository } from "typeorm";
import { User } from "./entities/user.entity";
import { plainToInstance } from "class-transformer";
import { UserContact } from "./entities/user-contact.entity";

@Injectable()
export class UserService {
    constructor(
        @InjectRepository(User) private readonly userRepo: Repository<User>,
        @InjectRepository(UserContact) private readonly userContactRepo: Repository<UserContact>,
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

    public async login(secureChatNumber: string, password: string) {
        try {
            const user = await this.userRepo.findOne({ where: { secureChatNumber, password } });
            if (user) return { loginStatus: true, loggedUser: plainToInstance(User, user) };
        } catch (error) {
            throw error;
        }
        throw new HttpException("Wrong credentials!", HttpStatus.UNAUTHORIZED);
    }

    public async addUserContact(userId: string, contactNumber: string, nickName: string) { // TODO: TypeORM may throw 'QueryFailedError' for the below line. Write an exception filter to handle this.
        // Load contact user
        const contactUser = await this.userRepo.findOne({ where: { secureChatNumber: contactNumber } });
        if (!contactUser) throw new HttpException("Person with given Contact number does not exist!", HttpStatus.NOT_FOUND);
        const createdContact = await this.userContactRepo.
            save({ owner: { id: userId }, contact: contactUser, nickName });
        return plainToInstance(UserContact, createdContact);
    }

    public async getUserContacts(userId: string) {
        const userWithContacts = await this.userRepo.findOne(
            {
                where:{id: userId},
                relations:['contacts']
            }
        );

        if(!userWithContacts) throw new HttpException("User with given id does not exist!", HttpStatus.NOT_FOUND);

        return plainToInstance(User, userWithContacts.contacts);
    }
}