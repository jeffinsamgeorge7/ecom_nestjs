import { Column, Entity, OneToMany, OneToOne } from 'typeorm'
import { BaseEntity } from '../../common/entities/base.entity.js';
import { Profile } from '../../profiles/entities/profile.entity.js';
import { Product } from '../../products/entities/product.entity.js';

export enum UserRole{
  ADMIN = 'ADMIN',
  SELLER = 'SELLER',
  CUSTOMER = 'CUSTOMER'
}

@Entity('users')
export class User extends BaseEntity{
  @Column({ unique: true })
  email: string;

  @Column()
  password: string;

  @Column({
    type: 'enum',
    enum: UserRole,
    default: UserRole.CUSTOMER
  })
  role: UserRole;

  @OneToOne(() => Profile, (profile) => profile.user, { onDelete: 'CASCADE' })
  profile: Profile

  @OneToMany(() => Product, (product) => product.seller)
  products: Product;

//     @OneToMany(() => Order, (order) => order.customer)
//     orders: Order[];
//
//     @OneToOne(() => Cart, (cart) => cart.user)
//     cart: Cart;
}
