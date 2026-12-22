import { Body, Controller, Delete, Get, HttpCode, Param, ParseIntPipe, Patch, Post, Req, UseGuards } from '@nestjs/common';
import { AuthGuard } from '@nestjs/passport';
import { ApiBearerAuth, ApiTags } from '@nestjs/swagger';
import { ApplicationsService } from './applications.service';
import { CreateApplicationDto, UpdateApplicationDto } from './dto/application.dto';

type AuthRequest = { user: { id: number } };

@ApiTags('Applications')
@ApiBearerAuth()
@UseGuards(AuthGuard('jwt'))
@Controller()
export class ApplicationsController {
  constructor(private readonly service: ApplicationsService) {}

  @Post('jobs/:id/save')
  @HttpCode(204)
  save(@Req() req: AuthRequest, @Param('id', ParseIntPipe) id: number) {
    return this.service.saveJob(req.user.id, id);
  }

  @Delete('jobs/:id/save')
  @HttpCode(204)
  unsave(@Req() req: AuthRequest, @Param('id', ParseIntPipe) id: number) {
    return this.service.unsaveJob(req.user.id, id);
  }

  @Get('saved-jobs')
  saved(@Req() req: AuthRequest) {
    return this.service.listSaved(req.user.id);
  }

  @Post('applications')
  create(@Req() req: AuthRequest, @Body() dto: CreateApplicationDto) {
    return this.service.create(req.user.id, dto.jobId);
  }

  @Get('applications')
  list(@Req() req: AuthRequest) {
    return this.service.list(req.user.id);
  }

  @Get('applications/:id')
  findOne(@Req() req: AuthRequest, @Param('id', ParseIntPipe) id: number) {
    return this.service.findOne(req.user.id, id);
  }

  @Patch('applications/:id')
  update(@Req() req: AuthRequest, @Param('id', ParseIntPipe) id: number, @Body() dto: UpdateApplicationDto) {
    return this.service.update(req.user.id, id, dto);
  }
}