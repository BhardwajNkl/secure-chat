import { Exclude } from "class-transformer";
import { Column, Entity, JoinTable, ManyToMany, OneToMany, PrimaryColumn } from "typeorm";
import { UserContact } from "./user-contact.entity";

@Entity()
export class User {
    @PrimaryColumn({generated:"uuid"})
    id: string;
    @Column()
    secureChatNumber: string;
    @Column()
    @Exclude()
    password: string;

    @OneToMany(() => UserContact, (uc) => uc.owner, { cascade: true })
    contacts: UserContact[];
}