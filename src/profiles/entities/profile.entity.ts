import { Column, Entity, JoinColumn, OneToOne, } from "typeorm";
import { BaseEntity } from "../../common/entities/base.entity.js";
import { User } from "../../users/entities/user.entity.js";
import type { Relation } from 'typeorm';

@Entity('profiles')
export class Profile extends BaseEntity{
  @Column()
  firstName: string;

  @Column()
  lastName: string;

  @Column({ nullable: true })
  phone: string;

  @Column({ nullable: true, type: 'text' })
  address: string;

  @OneToOne(() => User, (user) => user.profile, { onDelete: 'CASCADE' })
  @JoinColumn()
  user: Relation<User>;
}
