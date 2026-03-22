//create-category.dto.ts
import { IsNotEmpty, IsString } from 'class-validator';
export class CreateCategoryDto {
  //khong nen de id trong createCategoryDto vi id se duoc tao tu dong khi tao moi category
  //name va slug la bat buoc phai co khi tao category moi
  @IsNotEmpty()
  @IsString()
  name!: string;
  @IsNotEmpty()
  @IsString()
  slug!: string;
}
