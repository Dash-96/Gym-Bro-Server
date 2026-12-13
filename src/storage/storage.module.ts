import { Module } from "@nestjs/common";
import { StorageController } from "./storage.controller";
import { StorgaeService } from "./storage.service";

@Module({
    controllers:[StorageController],
    providers:[StorgaeService],
})
export class StorageModule{}