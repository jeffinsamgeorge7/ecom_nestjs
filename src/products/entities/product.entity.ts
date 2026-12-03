import { Column, Entity, JoinColumn, ManyToOne } from "typeorm";
import { BaseEntity } from "../../common/entities/base.entity.js";
import { Category } from "../../categories/entities/category.entity.js";
import { User } from "../../users/entities/user.entity.js";

@Entity('products')
export class Product extends BaseEntity{
  @Column()
  name: string;

  @Column({type:'text',nullable:true})
  description: string;

  @Column({ type: 'decimal', precision: 10, scale: 2 })
  price: number;

  @Column({ default: 0 })
  stock: number;

  //Realtion with seller
  @ManyToOne(() => User, (user) => user.products)
  @JoinColumn({ name: 'SellerId' })
  seller: User;

  @Column()
  sellerId: string

  @ManyToOne(() => Category, (category) => category.product)
  @JoinColumn({ name: 'CategoryId' })
  category: Category;

  @Column()
  categoryId: string;
}
