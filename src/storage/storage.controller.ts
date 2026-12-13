import { Body, Controller, Get, Param, Post, Query } from "@nestjs/common";
import { ApiBearerAuth } from "@nestjs/swagger";
import { StorgaeService } from "./storage.service";

@ApiBearerAuth()
@Controller("storage")
export class StorageController{
    constructor(private storageService : StorgaeService){}

    @Get("exercise-images/:imageKey")
    async getExerciseImages(@Param('imageKey') imageKey: string){
       return this.storageService.createExerciseImageDownloadUrl(imageKey) 
    }

    @Post("exercise-thumbnails")
    async getExerciseThumbnails(@Body() req: {keys:string[]}): Promise<string[]>{
        return await this.storageService.createExerciseThumbnailUrl(req.keys)
    }
}