import { Injectable, UnauthorizedException, ConflictException } from '@nestjs/common';
import { UsersService } from '../users/users.service';
import { JwtService } from '@nestjs/jwt';
import { UserDto } from '../users/dto/user.dto';
import { LoginDto } from './dto/login.dto';
import * as bcrypt from 'bcrypt';

@Injectable()
export class AuthService {
  constructor(
    private readonly usersService: UsersService,
    private readonly jwtService: JwtService,
  ) {}

  async register(dto: UserDto) {
    const identifier = dto.username ?? dto.email;
    if (!identifier) throw new ConflictException('Username or email is required');

    const existing = await this.usersService.findOneByUsernameOrEmail(identifier);
    if (existing) throw new ConflictException('Username or email already exists');

    return this.usersService.createUser(dto);
  }

  async login(dto: LoginDto) {
  const identifier = dto.username ?? dto.email;
  if (!identifier) throw new UnauthorizedException('Username or email must be provided');

  const user = await this.usersService.findOneByUsernameOrEmail(identifier);

    if (!user) throw new UnauthorizedException('Invalid credentials');

    const isMatch = await bcrypt.compare(dto.password, user.password);
    if (!isMatch) throw new UnauthorizedException('Invalid credentials');

    const payload = { sub: user.id, username: user.username };
    return { access_token: this.jwtService.sign(payload) };
  }
}
