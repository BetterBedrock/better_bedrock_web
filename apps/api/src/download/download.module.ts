import { Module } from "@nestjs/common";
import { AnalyticsService } from "~/analytics/analytics.service";
import { DownloadController } from "~/download/download.controller";
import { DownloadService } from "~/download/download.service";
import { PrismaService } from "~/prisma.service";
import { VoucherService } from "~/voucher/voucher.service";
import { ProjectService } from "~/project/project.service";
import { UserService } from "~/user/user.service";
import { RatingService } from "~/rating/rating.service";
import { CacheModule } from "@nestjs/cache-manager";

@Module({
    imports: [CacheModule.register()],
    controllers: [DownloadController],
    providers: [
        PrismaService,
        AnalyticsService,
        DownloadService,
        VoucherService,
        ProjectService,
        UserService,
        RatingService,
    ],
})
export class DownloadModule { }
