import {
  ForbiddenException,
  Injectable,
  InternalServerErrorException,
} from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { AuthDto } from './dto';
import * as argon from 'argon2';
import {Prisma} from '../generated/prisma/client';
import { JwtService } from '@nestjs/jwt';
import { ConfigService } from '@nestjs/config';

@Injectable()
export class AuthService {


    constructor(private prisma: PrismaService, private jwtService: JwtService, private config: ConfigService) {}


    async signup(authDto: AuthDto) {
        // generate the password hash
        try{
        const hash = await argon.hash(authDto.password);
        // save the new user in the database
        const user = await this.prisma.user.create({
            data: {
                email: authDto.email,
                passwordHash: hash,
            },
            select: {email: true, passwordHash: false, id: true},
        });
        // return the saved user
        return this.signToken(user.id, user.email);
    } catch (error) {
        if (error instanceof Prisma.PrismaClientKnownRequestError) {
        if (error.code === 'P2002') {
            throw new ForbiddenException('Email already exists');
        }
    }
        throw new InternalServerErrorException('Failed to create user');
    }
    }


    async signin(authDto: AuthDto) {
        // find the user by email
        const user = await this.prisma.user.findUnique({
            where: {email: authDto.email},
            select: {email: true, passwordHash: true, id: true},
        })
        // if user does not exist, throw exception
        if (!user) {
            throw new ForbiddenException('Invalid credentials');
        }
        // compare the password with the hash
        const pwdMatches = await argon.verify(user.passwordHash, authDto.password);
        // if password is incorrect, throw exception
        if (!pwdMatches) {
            throw new ForbiddenException('Invalid credentials');
        }
        // return the user
        return this.signToken(user.id, user.email);
    }


    async signToken(userId: number, email: string) {
        // create the payload
        const payload ={
            sub: userId,
            email,
        }
        // sign the token
        const token = await this.jwtService.signAsync(payload, {
            expiresIn: '15m',
            secret: this.config.get('JWT_SECRET'),
        });
        // return the token
        return {access_token: token};
    }
}
