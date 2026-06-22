import { Injectable, Req } from '@nestjs/common';

@Injectable()
export class UserService {
    getMe(@Req() req: any) {
        console.log(req.user);
        return {msg: 'recognized user with email: ' + req.user.email};
    }
}
