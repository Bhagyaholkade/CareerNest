import { MigrationInterface, QueryRunner } from "typeorm";

export class CreateApplications1797942444182 implements MigrationInterface {
    name = 'CreateApplications1797942444182'

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`CREATE TABLE \`applications\` (\`id\` int NOT NULL AUTO_INCREMENT, \`user_id\` int NOT NULL, \`job_id\` int NOT NULL, \`status\` enum ('saved', 'applied', 'assessment', 'interview', 'selected', 'rejected', 'withdrawn', 'offer-received') NOT NULL DEFAULT 'applied', \`notes\` text NULL, \`interview_at\` datetime NULL, \`created_at\` datetime(6) NOT NULL DEFAULT CURRENT_TIMESTAMP(6), \`updated_at\` datetime(6) NOT NULL DEFAULT CURRENT_TIMESTAMP(6) ON UPDATE CURRENT_TIMESTAMP(6), UNIQUE INDEX \`IDX_f57465d7764d5cbe89a9c474a6\` (\`user_id\`, \`job_id\`), PRIMARY KEY (\`id\`)) ENGINE=InnoDB`);
        await queryRunner.query(`CREATE TABLE \`application_events\` (\`id\` int NOT NULL AUTO_INCREMENT, \`application_id\` int NOT NULL, \`status\` enum ('saved', 'applied', 'assessment', 'interview', 'selected', 'rejected', 'withdrawn', 'offer-received') NOT NULL, \`created_at\` datetime(6) NOT NULL DEFAULT CURRENT_TIMESTAMP(6), PRIMARY KEY (\`id\`)) ENGINE=InnoDB`);
        await queryRunner.query(`CREATE TABLE \`saved_jobs\` (\`user_id\` int NOT NULL, \`job_id\` int NOT NULL, \`created_at\` datetime(6) NOT NULL DEFAULT CURRENT_TIMESTAMP(6), PRIMARY KEY (\`user_id\`, \`job_id\`)) ENGINE=InnoDB`);
        await queryRunner.query(`ALTER TABLE \`applications\` ADD CONSTRAINT \`FK_9e7594d5b474d9cbebba15c1ae7\` FOREIGN KEY (\`user_id\`) REFERENCES \`users\`(\`id\`) ON DELETE CASCADE ON UPDATE NO ACTION`);
        await queryRunner.query(`ALTER TABLE \`applications\` ADD CONSTRAINT \`FK_8aba14d7f098c23ba06d8693235\` FOREIGN KEY (\`job_id\`) REFERENCES \`jobs\`(\`id\`) ON DELETE CASCADE ON UPDATE NO ACTION`);
        await queryRunner.query(`ALTER TABLE \`application_events\` ADD CONSTRAINT \`FK_58159d663fba2a48144c5ed3f4d\` FOREIGN KEY (\`application_id\`) REFERENCES \`applications\`(\`id\`) ON DELETE CASCADE ON UPDATE NO ACTION`);
        await queryRunner.query(`ALTER TABLE \`saved_jobs\` ADD CONSTRAINT \`FK_44c1881503861624985e9ad8b00\` FOREIGN KEY (\`user_id\`) REFERENCES \`users\`(\`id\`) ON DELETE CASCADE ON UPDATE NO ACTION`);
        await queryRunner.query(`ALTER TABLE \`saved_jobs\` ADD CONSTRAINT \`FK_af5c8a7f3e11e8e646ea0f81a04\` FOREIGN KEY (\`job_id\`) REFERENCES \`jobs\`(\`id\`) ON DELETE CASCADE ON UPDATE NO ACTION`);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE \`saved_jobs\` DROP FOREIGN KEY \`FK_af5c8a7f3e11e8e646ea0f81a04\``);
        await queryRunner.query(`ALTER TABLE \`saved_jobs\` DROP FOREIGN KEY \`FK_44c1881503861624985e9ad8b00\``);
        await queryRunner.query(`ALTER TABLE \`application_events\` DROP FOREIGN KEY \`FK_58159d663fba2a48144c5ed3f4d\``);
        await queryRunner.query(`ALTER TABLE \`applications\` DROP FOREIGN KEY \`FK_8aba14d7f098c23ba06d8693235\``);
        await queryRunner.query(`ALTER TABLE \`applications\` DROP FOREIGN KEY \`FK_9e7594d5b474d9cbebba15c1ae7\``);
        await queryRunner.query(`DROP TABLE \`saved_jobs\``);
        await queryRunner.query(`DROP TABLE \`application_events\``);
        await queryRunner.query(`DROP INDEX \`IDX_f57465d7764d5cbe89a9c474a6\` ON \`applications\``);
        await queryRunner.query(`DROP TABLE \`applications\``);
    }

}
