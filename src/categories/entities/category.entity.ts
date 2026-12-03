import { Column, Entity, OneToMany } from "typeorm";
import { BaseEntity } from "../../common/entities/base.entity.js";
import { Product } from "../../products/entities/product.entity.js";

@Entity('categories')
export class Category extends BaseEntity{
  @Column()
  name: string;

  @Column({ unique: true })
  slug: string;

  @Column({ type: 'text', nullable: true })
  description: string;

  @OneToMany(() => Product, (product) => product.category)
  product: Product[];
}
