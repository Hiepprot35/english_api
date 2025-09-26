export class CreateUserDto {
  username: string;
  email: string;
  password: string;
  firstName?: string; // Không bắt buộc
  lastName?: string; // Không bắt buộc
  dateOfBirth?: Date; // Không bắt buộc
}
