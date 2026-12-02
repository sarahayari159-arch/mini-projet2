import {Controller} from '@nestjs/common';

import { PartsService } from './parts.service.js';

@Controller('parts')
export class PartsController {
  constructor(private readonly partsService: PartsService) {}

 
}
