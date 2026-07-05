import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { User } from '../users/user.entity';
import { JwtService } from '@nestjs/jwt';
import * as bcrypt from 'bcrypt';

@Injectable()
export class AuthService {
  constructor(
    @InjectRepository(User)
    private userRepository: Repository<User>,
    private jwtService: JwtService,
  ) {}

  // REGISTER
  async register(telephone: string, password: string) {
    const existing = await this.userRepository.findOne({
      where: { telephone },
    });

    if (existing) {
      throw new Error('Utilisateur déjà existant');
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    const user = this.userRepository.create({
      telephone,
      password: hashedPassword,
    });

    return this.userRepository.save(user);
  }

  // LOGIN
  async login(telephone: string, password: string) {
    const user = await this.userRepository.findOne({
      where: { telephone },
    });

    if (!user) {
      throw new Error('Téléphone incorrect');
    }

    const isMatch = await bcrypt.compare(password, user.password);

    if (!isMatch) {
      throw new Error('Mot de passe incorrect');
    }

    const token = this.jwtService.sign({
      sub: user.id,
      telephone: user.telephone,
    });

    return {
      user,
      token,
    };
  }
}