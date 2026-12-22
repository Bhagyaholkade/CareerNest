import { Body, Controller, Delete, Get, HttpCode, Param, ParseIntPipe, Post, Query, Req, UseGuards } from '@nestjs/common';
import { AuthGuard } from '@nestjs/passport';
import { ApiBearerAuth, ApiTags } from '@nestjs/swagger';
import { AddSkillDto, SearchSkillsDto } from './dto/skill.dto';
import { SkillsService } from './skills.service';

type AuthRequest = { user: { id: number } };

@ApiTags('Skills')
@ApiBearerAuth()
@UseGuards(AuthGuard('jwt'))
@Controller()
export class SkillsController {
  constructor(private readonly skillsService: SkillsService) {}

  @Get('skills')
  search(@Query() query: SearchSkillsDto) {
    return this.skillsService.search(query.search);
  }

  @Get('profiles/me/skills')
  mine(@Req() req: AuthRequest) {
    return this.skillsService.mine(req.user.id);
  }

  @Post('profiles/me/skills')
  add(@Req() req: AuthRequest, @Body() dto: AddSkillDto) {
    return this.skillsService.add(req.user.id, dto.name);
  }

  @Delete('profiles/me/skills/:skillId')
  @HttpCode(204)
  remove(@Req() req: AuthRequest, @Param('skillId', ParseIntPipe) skillId: number) {
    return this.skillsService.remove(req.user.id, skillId);
  }
}