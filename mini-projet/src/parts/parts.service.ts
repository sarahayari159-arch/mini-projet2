import {
  Injectable,
} from '@nestjs/common';

import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';

import { SparePart } from './entities/spare-part.entity.js';

@Injectable()
export class PartsService {
  constructor(
    @InjectRepository(SparePart)
    private readonly partsRepository: Repository<SparePart>,
  ) {}

}
