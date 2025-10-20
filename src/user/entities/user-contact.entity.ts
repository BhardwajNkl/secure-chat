import { Entity, PrimaryGeneratedColumn, ManyToOne, Column, Unique } from 'typeorm';
import { User } from './user.entity';

@Entity()
@Unique(['owner', 'contact']) // prevent duplicate pairs
export class UserContact {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ nullable: true })
  nickName: string;

  @ManyToOne(() => User, (user) => user.contacts, { onDelete: 'CASCADE' })
  owner: User; // the user who creates the contact

  @ManyToOne(() => User, { eager: true, onDelete: 'CASCADE' })
  contact: User; // contact person
}
