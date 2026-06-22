import { Controller, Get, UseGuards } from '@nestjs/common';
import { UserService } from './user.service';
import { AuthGuard } from '@nestjs/passport';
import { Req } from '@nestjs/common';
import { Request } from 'express';


@Controller('users')
export class UserController {
  constructor(private userService: UserService) {}
    @UseGuards(AuthGuard('jwt'))
    @Get('me')
    getMe(@Req() req: any) {
      return this.userService.getMe(req);
  }

}
