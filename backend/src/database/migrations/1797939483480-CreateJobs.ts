import { MigrationInterface, QueryRunner } from "typeorm";

export class CreateJobs1797939483480 implements MigrationInterface {
    name = 'CreateJobs1797939483480'

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`CREATE TABLE \`jobs\` (\`id\` int NOT NULL AUTO_INCREMENT, \`company_id\` int NOT NULL, \`title\` varchar(200) NOT NULL, \`description\` text NOT NULL, \`location\` varchar(100) NOT NULL, \`work_mode\` enum ('remote', 'hybrid', 'office') NOT NULL, \`employment_type\` enum ('full-time', 'internship', 'contract') NOT NULL, \`min_experience\` int NOT NULL DEFAULT '0', \`max_experience\` int NULL, \`salary\` varchar(100) NULL, \`apply_url\` varchar(500) NOT NULL, \`source\` varchar(100) NOT NULL, \`status\` enum ('active', 'expired') NOT NULL DEFAULT 'active', \`posted_at\` datetime NULL, \`discovered_at\` datetime(6) NOT NULL DEFAULT CURRENT_TIMESTAMP(6), \`last_verified_at\` datetime NOT NULL, INDEX \`IDX_a01827f5ef3c4408adbeee1f8c\` (\`status\`, \`discovered_at\`), UNIQUE INDEX \`IDX_482b749af679ae6d8b187051e2\` (\`apply_url\`), PRIMARY KEY (\`id\`)) ENGINE=InnoDB`);
        await queryRunner.query(`CREATE TABLE \`job_skills\` (\`job_id\` int NOT NULL, \`skill_id\` int NOT NULL, INDEX \`IDX_4f7427e13d249156f37669e712\` (\`job_id\`), INDEX \`IDX_7c0a3c52e77f9d9d839fdbb14b\` (\`skill_id\`), PRIMARY KEY (\`job_id\`, \`skill_id\`)) ENGINE=InnoDB`);
        await queryRunner.query(`ALTER TABLE \`jobs\` ADD CONSTRAINT \`FK_087a773c50525e348e26188e7cc\` FOREIGN KEY (\`company_id\`) REFERENCES \`companies\`(\`id\`) ON DELETE CASCADE ON UPDATE NO ACTION`);
        await queryRunner.query(`ALTER TABLE \`job_skills\` ADD CONSTRAINT \`FK_4f7427e13d249156f37669e7127\` FOREIGN KEY (\`job_id\`) REFERENCES \`jobs\`(\`id\`) ON DELETE CASCADE ON UPDATE CASCADE`);
        await queryRunner.query(`ALTER TABLE \`job_skills\` ADD CONSTRAINT \`FK_7c0a3c52e77f9d9d839fdbb14b6\` FOREIGN KEY (\`skill_id\`) REFERENCES \`skills\`(\`id\`) ON DELETE CASCADE ON UPDATE CASCADE`);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE \`job_skills\` DROP FOREIGN KEY \`FK_7c0a3c52e77f9d9d839fdbb14b6\``);
        await queryRunner.query(`ALTER TABLE \`job_skills\` DROP FOREIGN KEY \`FK_4f7427e13d249156f37669e7127\``);
        await queryRunner.query(`ALTER TABLE \`jobs\` DROP FOREIGN KEY \`FK_087a773c50525e348e26188e7cc\``);
        await queryRunner.query(`DROP INDEX \`IDX_7c0a3c52e77f9d9d839fdbb14b\` ON \`job_skills\``);
        await queryRunner.query(`DROP INDEX \`IDX_4f7427e13d249156f37669e712\` ON \`job_skills\``);
        await queryRunner.query(`DROP TABLE \`job_skills\``);
        await queryRunner.query(`DROP INDEX \`IDX_482b749af679ae6d8b187051e2\` ON \`jobs\``);
        await queryRunner.query(`DROP INDEX \`IDX_a01827f5ef3c4408adbeee1f8c\` ON \`jobs\``);
        await queryRunner.query(`DROP TABLE \`jobs\``);
    }

}
