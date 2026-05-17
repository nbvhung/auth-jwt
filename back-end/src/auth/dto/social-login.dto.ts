// TODO: Bước 3 - Định nghĩa data frontend gửi lên (socialId, email, displayName, ...)
import { IsString, IsEmail, IsNotEmpty, IsEnum, IsOptional } from "class-validator";
import { ApiProperty } from '@nestjs/swagger';
import { Role } from "../../common/enums/role.enum";

export class SocialLoginDTO {
    @ApiProperty({
        description: "ID từ Google OAuth",
    })
    @IsString()
    socialId: string;

    @ApiProperty({
        description: "Email",
        example: "nguyenvana@gmail.com"
    })
    @IsEmail()
    @IsNotEmpty()
    email: string;

    @ApiProperty({
        description: "Tên hiển thị",
        example: "Nguyen Van A"
    })
    @IsString()
    @IsNotEmpty()
    displayName: string;

    @ApiProperty({
        description: "Avatar",
        required: false,
        example: "https://example.com/avatar.jpg"
    })
    @IsString()
    @IsOptional()
    profilePicture?: string;

    @ApiProperty({
        enum: Role,
        description: 'Vai trò',
        default: Role.User,
    })
    @IsEnum(Role)
    role: Role = Role.User;
}