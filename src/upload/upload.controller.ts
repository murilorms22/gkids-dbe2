import 'multer';
import {
    BadRequestException,
    Controller,
    Post,
    UploadedFile,
    UseInterceptors,
} from '@nestjs/common';
import { FileInterceptor } from '@nestjs/platform-express';
import { createClient } from '@supabase/supabase-js';

@Controller('upload')
export class UploadController {
    private supabase = createClient(
        process.env.SUPABASE_URL!,
        process.env.SUPABASE_KEY!,
    );

    @Post()
    @UseInterceptors(FileInterceptor('file'))
    async uploadFile(@UploadedFile() file: Express.Multer.File) {
        if (!file) {
            throw new BadRequestException('Nenhum arquivo enviado no campo "file".');
        }

        const fileName = `${Date.now()}-${file.originalname.replace(/\s+/g, '_')}`;

        const { error } = await this.supabase.storage
            .from('gerenciakids')
            .upload(fileName, file.buffer, {
                contentType: file.mimetype,
                upsert: false,
            });

        if (error) {
            throw new BadRequestException(`Erro no upload: ${error.message}`);
        }

        const { data } = this.supabase.storage
            .from('gerenciakids')
            .getPublicUrl(fileName);

        return {
            arquivo: file.originalname,
            tamanho: file.size,
            url: data.publicUrl,
        };
    }
}