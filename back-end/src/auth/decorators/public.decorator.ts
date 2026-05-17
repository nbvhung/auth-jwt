// TODO: Bước 4 - Decorator đánh dấu route nào KHÔNG cần token
import { SetMetadata } from "@nestjs/common";

export const IS_PUBLIC_KEY = 'isPublic';
export const Public = () => SetMetadata(IS_PUBLIC_KEY, true);