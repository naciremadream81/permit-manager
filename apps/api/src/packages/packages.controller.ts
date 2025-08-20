import { Controller, Get, Post, Param, Body, Query, Patch, UseGuards } from '@nestjs/common';
import { PackagesService } from './packages.service';
import { AuthGuard } from '../common/auth.guard';
import { PackageSearchQuery, CreatePackageDto, UpdateStatusDto } from './packages.types';

@Controller('packages')
@UseGuards(AuthGuard)
export class PackagesController {
  constructor(private svc: PackagesService) {}

  @Get()
  list(@Query() q: PackageSearchQuery) { return this.svc.search(q); }

  @Post()
  create(@Body() dto: CreatePackageDto) { return this.svc.create(dto); }

  @Get(':id')
  get(@Param('id') id: string) { return this.svc.get(id); }

  @Patch(':id/status')
  setStatus(@Param('id') id: string, @Body() dto: UpdateStatusDto) {
    return this.svc.setStatus(id, dto.status);
  }
}
