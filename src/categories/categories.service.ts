import { ConflictException, Injectable, NotFoundException } from '@nestjs/common';
import { CreateCategoryDto } from './dto/create-category.dto.js';
import { UpdateCategoryDto } from './dto/update-category.dto.js';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Category } from './entities/category.entity.js';

@Injectable()
export class CategoriesService {
  constructor(
    @InjectRepository(Category)
    private readonly catRepository:Repository<Category>,
  ) { }

  async create(catDto: CreateCategoryDto) {
    const existingCat = await this.catRepository.find({
      where:{slug:catDto.slug,isDeleted:false}
    })
    console.log("existingCat:",existingCat)
      if (existingCat.length >0 ){
      throw new ConflictException("Category with this slug exist!");
    }
    const category = this.catRepository.create({ ...catDto,slug:catDto.slug.toLowerCase() });
    return this.catRepository.save(category);
  }

  async findAll() {
    return this.catRepository.find({
      where: { isActive: true, isDeleted: false },
      order:{name:'ASC'}
    });
  }

  async findAllAdmin() {
    return this.catRepository.find({
      where: { isDeleted: false, isActive: true },
      order:{name:'ASC'}
    })
  }

  async findOne(id: string) {
    const category = await this.catRepository.findOne({
      where:{id,isDeleted:false}
    })
    if (!category) {
      throw new NotFoundException("Category doesnot exist!");
    };
    return category;
  }

  async update(id: string, updateCatDto: UpdateCategoryDto) {
    const category = await this.findOne(id);
    console.log("patch cat:",category)
    if (updateCatDto.slug && updateCatDto.slug !== category.slug) {
      const existing = await this.catRepository.findOne({
        where:{slug:updateCatDto.slug,isDeleted:false}
      })
      if (existing) {
        throw new ConflictException("Category with this slug already exist.");
      }
    }
    Object.assign(category, { ...updateCatDto,slug:updateCatDto.slug?.toLowerCase() });
    return this.catRepository.save(category);
  }

  async remove(id: string) {
    const category = await this.findOne(id);
    category.isDeleted = true;
    category.isActive = false;
    return this.catRepository.save(category);
  }
}
