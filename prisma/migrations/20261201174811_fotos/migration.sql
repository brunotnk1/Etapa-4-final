-- CreateTable
CREATE TABLE `Foto` (
    `id` INTEGER NOT NULL AUTO_INCREMENT,
    `arquivo` VARCHAR(191) NOT NULL,
    `legenda` VARCHAR(191) NULL,
    `criadoEm` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
    `ordemNumero` VARCHAR(191) NOT NULL,

    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- AddForeignKey
ALTER TABLE `Foto` ADD CONSTRAINT `Foto_ordemNumero_fkey` FOREIGN KEY (`ordemNumero`) REFERENCES `OrdemServico`(`numero`) ON DELETE CASCADE ON UPDATE CASCADE;
