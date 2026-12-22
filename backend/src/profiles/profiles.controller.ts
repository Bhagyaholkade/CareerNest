import { Body, Controller, Get, Patch, Req, UseGuards } from '@nestjs/common';
import { AuthGuard } from '@nestjs/passport';
import { ApiBearerAuth, ApiTags } from '@nestjs/swagger';
import { UpdateProfileDto } from './dto/update-profile.dto';
import { ProfilesService } from './profiles.service';

@ApiTags('Profiles')
@ApiBearerAuth()
@UseGuards(AuthGuard('jwt')) // every route here needs login
@Controller('profiles')
export class ProfilesController {
  constructor(private readonly profilesService: ProfilesService) {}

  @Get('me')
  get(@Req() req: { user: { id: number } }) {
    return this.profilesService.get(req.user.id);
  }

  @Patch('me')
  update(@Req() req: { user: { id: number } }, @Body() dto: UpdateProfileDto) {
    return this.profilesService.update(req.user.id, dto);
  }
}