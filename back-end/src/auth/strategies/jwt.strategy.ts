// TODO: Bước 4 - "Máy quét thẻ" giải mã JWT token
import { ExtractJwt, Strategy } from "passport-jwt";
import { PassportStrategy } from "@nestjs/passport";
import { Injectable } from "@nestjs/common";

@Injectable()
export class JwtStrategy extends PassportStrategy(Strategy) {
    constructor() {
        super({
            // Lấy token từ header: "Authorization: Bearer eyJ..."
            jwtFromRequest: ExtractJwt.fromAuthHeaderAsBearerToken(),

            // ko chấp nhận token hết hạn
            ignoreExpiration: false,

            // Key bí mật để giải mã token (phải giống key dùng khi tạo token)
            secretOrKey: 'nbvhung-token-test'
        });
    }

    // sau khi token được decode
    async validate(payload: any) {
        // giá trị trả về được gán cho req.user
        return {
            userId: payload.sub,
            username: payload.username,
            role: payload.role,
        };
    }
}