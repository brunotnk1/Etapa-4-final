-- CreateTable
CREATE TABLE `Cliente` (
    `id` INTEGER NOT NULL AUTO_INCREMENT,
    `nome` VARCHAR(191) NOT NULL,
    `prefixo` VARCHAR(3) NOT NULL,
    `tipo` VARCHAR(191) NOT NULL DEFAULT 'Mensal',
    `contato` VARCHAR(191) NULL,
    `departamento` VARCHAR(191) NULL,

    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `Maquina` (
    `id` VARCHAR(10) NOT NULL,
    `modelo` VARCHAR(191) NOT NULL,
    `tipoEquip` VARCHAR(191) NOT NULL DEFAULT 'Notebook',
    `serial` VARCHAR(191) NULL,
    `clienteId` INTEGER NOT NULL,

    UNIQUE INDEX `Maquina_serial_key`(`serial`),
    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `OrdemServico` (
    `numero` VARCHAR(10) NOT NULL,
    `data` DATE NOT NULL,
    `tecnico` VARCHAR(191) NOT NULL,
    `status` VARCHAR(191) NOT NULL DEFAULT 'Concluído',
    `pendencia` VARCHAR(191) NOT NULL DEFAULT 'Nenhuma',
    `diagnostico` TEXT NULL,
    `observacoes` TEXT NULL,
    `criadoEm` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
    `maquinaId` VARCHAR(191) NOT NULL,

    PRIMARY KEY (`numero`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `ItemOS` (
    `id` INTEGER NOT NULL AUTO_INCREMENT,
    `problema` VARCHAR(191) NOT NULL,
    `servico` VARCHAR(191) NOT NULL,
    `status` VARCHAR(191) NOT NULL DEFAULT 'Resolvido',
    `ordemNumero` VARCHAR(191) NOT NULL,

    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- AddForeignKey
ALTER TABLE `Maquina` ADD CONSTRAINT `Maquina_clienteId_fkey` FOREIGN KEY (`clienteId`) REFERENCES `Cliente`(`id`) ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `OrdemServico` ADD CONSTRAINT `OrdemServico_maquinaId_fkey` FOREIGN KEY (`maquinaId`) REFERENCES `Maquina`(`id`) ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `ItemOS` ADD CONSTRAINT `ItemOS_ordemNumero_fkey` FOREIGN KEY (`ordemNumero`) REFERENCES `OrdemServico`(`numero`) ON DELETE CASCADE ON UPDATE CASCADE;
