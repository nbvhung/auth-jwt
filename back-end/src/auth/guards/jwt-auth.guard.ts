// TODO: Bước 4 - "Bảo vệ" kiểm tra JWT token trước khi cho truy cập API
import { Injectable, ExecutionContext, UnauthorizedException } from "@nestjs/common";
import { Reflector } from "@nestjs/core";
import { AuthGuard } from "@nestjs/passport";
import { IS_PUBLIC_KEY } from "../decorators/public.decorator";

@Injectable()
export class JwtAuthGuard extends AuthGuard('jwt') {
    constructor(private reflector: Reflector) {
        super();
    }

    canActivate(context: ExecutionContext) {
        // đọc ghi nhãn @Public() của route
        const isPublic = this.reflector.getAllAndOverride(IS_PUBLIC_KEY, [
            context.getHandler(),
            context.getClass(),
        ]);

        // nếu route có @Public() -> cho qua
        if (isPublic) {
            return true;
        }

        // nếu không có @Public() -> phải có token
        return super.canActivate(context);
    }

    handleRequest(err: any, user: any, info: any) {
        if (err || user) {
            throw err || new UnauthorizedException();
        }
        return user;
    }
}