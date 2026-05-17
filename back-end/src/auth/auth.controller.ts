// TODO: Bước 3 - Nhận HTTP requests (POST /auth/google, GET /auth/profile)
import { Controller, Post, Body, Get, UseGuards, Request } from "@nestjs/common";
import { ApiTags, ApiOperation, ApiResponse, ApiBearerAuth } from "@nestjs/swagger";
import { SocialLoginDTO } from "./dto/social-login.dto";
import { AuthService } from "./auth.service";
import { JwtAuthGuard } from "./guards/jwt-auth.guard";
import { Public } from './decorators/public.decorator';

@ApiTags('Authentication')
@Controller('auth')
export class AuthController {
    constructor(
        private readonly authService: AuthService,
    ) { }

    // route này không cần token -> public (đăng nhập gg)
    @Public()
    @Post('google')
    @ApiOperation({ summary: 'Google Social Login' })
    @ApiResponse({ status: 200, description: 'Login successful' })
    @ApiResponse({ status: 400, description: 'Invalid input' })
    googleLogin(@Body() socialLoginDTO: SocialLoginDTO) {
        // @Body() -> nhận data từ body request
        return this.authService.socialLogin(socialLoginDTO);
    }

    // xem profile -> cần token
    @UseGuards(JwtAuthGuard)
    @Get('profile')
    @ApiBearerAuth()
    @ApiOperation({ summary: 'Get current user profile' })
    @ApiResponse({ status: 200, description: 'Profile fetched successfully' })
    @ApiResponse({ status: 401, description: 'Unauthorized' })
    getProfile(@Request() req) {
        // req.user → được JwtStrategy gắn vào sau khi decode token
        return this.authService.validateUser(req.user.userId);
    }
}

