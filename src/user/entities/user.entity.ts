import { Exclude } from "class-transformer";
import { Column, Entity, PrimaryColumn } from "typeorm";

@Entity()
export class User {
    @PrimaryColumn({generated:"uuid"})
    id: string;
    @Column()
    secureChatNumber: string;
    @Column()
    @Exclude()
    password: string;
}