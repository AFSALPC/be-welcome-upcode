import { Injectable, UnauthorizedException } from '@nestjs/common';
import { LoginDto } from './dto/login.dto';
import { UserRepository } from './user.repository';

@Injectable()
export class AuthService {
  private readonly VALID_USERNAME = 'afsalpc';
  private readonly VALID_PASSWORD = 'afsal@123';

  constructor(private readonly userRepository: UserRepository) {}

  async login(loginDto: LoginDto) {
    const { username, password } = loginDto;

    if (username !== this.VALID_USERNAME || password !== this.VALID_PASSWORD) {
      throw new UnauthorizedException('Invalid credentials');
    }

    let user = await this.userRepository.findByUsername(username);

    if (!user) {
      user = await this.userRepository.create(username);
    }

    return {
      message: 'Login successful',
      user: {
        id: user.id,
        username: user.username,
        createdAt: user.createdAt,
      },
    };
  }
}
