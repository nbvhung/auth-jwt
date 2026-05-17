// TODO: Bước 3 - Logic nghiệp vụ (tìm/tạo user, tạo JWT token)
import { Injectable, UnauthorizedException } from "@nestjs/common";
import { JwtService } from "@nestjs/jwt";
import { InjectRepository } from "@nestjs/typeorm";
import { Repository } from "typeorm";
import * as bcrypt from "bcrypt";

import { User } from "../user/entities/user.entity";
import { SocialLoginDTO } from "./dto/social-login.dto";

@Injectable()
export class AuthService {
    constructor(
        @InjectRepository(User)
        private userRepository: Repository<User>,
        private jwtService: JwtService,
    ) { }

    async socialLogin(socialLoginDTO: SocialLoginDTO) {
        const { socialId, email, displayName, profilePicture, role } = socialLoginDTO;

        // Tìm user qua gg id
        let user = await this.userRepository.findOne({
            where: { googleId: socialId },
        });

        // nếu ko có gg tìm theo email
        if (!user) {
            user = await this.userRepository.findOne({
                where: { email }
            });

            // nếu user đã tồn tại(có email, ko có gg) -> liên kết gg vào user
            if (user) {
                user.googleId = socialId;
                user.profilePicture = profilePicture || user.profilePicture;
                user.displayName = displayName || user.displayName;
            }
            else {
                // chưa có user -> tạo user mới
                user = await this.userRepository.create({
                    username: email.split('@')[0] + '_' + Date.now(),
                    email,
                    password: await bcrypt.hash(Math.random().toString(36), 10),
                    displayName,
                    profilePicture,
                    role,
                    isVerified: true,
                    googleId: socialId,
                });
            }
            user = await this.userRepository.save(user);
        }
        // tạo jwt token
        const payload = {
            username: user.username,
            sub: user.id,
            userId: user.id,
            role: user.role,
        };
        const token = this.jwtService.sign(payload);

        const refreshToken = this.jwtService.sign(
            { ...payload, type: 'refresh' },
            { expiresIn: '30d' }
        );

        // trả về cho fe
        return {
            user: {
                id: user.id,
                username: user.username,
                email: user.email,
                role: user.role,
                isVerified: user.isVerified,
                displayName: user.displayName,
                googleId: user.googleId,
            },
            token,
            refresh_token: refreshToken
        };
    }

    // validate User -> khi cần lấy thông tin user từ token
    async validateUser(userId: number) {
        const user = await this.userRepository.findOne({
            where: { id: userId }
        });

        if (!user) {
            throw new UnauthorizedException('User not found');
        }

        return {
            id: user.id,
            username: user.username,
            email: user.email,
            role: user.role,
            isVerified: user.isVerified,
            displayName: user.displayName,
            profilePicture: user.profilePicture,
        };
    }
}


