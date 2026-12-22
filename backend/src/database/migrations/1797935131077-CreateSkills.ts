import { MigrationInterface, QueryRunner } from "typeorm";

export class CreateSkills1797935131077 implements MigrationInterface {
    name = 'CreateSkills1797935131077'

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`CREATE TABLE \`skills\` (\`id\` int NOT NULL AUTO_INCREMENT, \`name\` varchar(50) NOT NULL, UNIQUE INDEX \`IDX_81f05095507fd84aa2769b4a52\` (\`name\`), PRIMARY KEY (\`id\`)) ENGINE=InnoDB`);
        await queryRunner.query(`CREATE TABLE \`user_skills\` (\`user_id\` int NOT NULL, \`skill_id\` int NOT NULL, PRIMARY KEY (\`user_id\`, \`skill_id\`)) ENGINE=InnoDB`);
        await queryRunner.query(`ALTER TABLE \`user_skills\` ADD CONSTRAINT \`FK_6926002c360291df66bb2c5fdeb\` FOREIGN KEY (\`user_id\`) REFERENCES \`users\`(\`id\`) ON DELETE CASCADE ON UPDATE NO ACTION`);
        await queryRunner.query(`ALTER TABLE \`user_skills\` ADD CONSTRAINT \`FK_eb69710b0a00f42fb95fc2ac2f5\` FOREIGN KEY (\`skill_id\`) REFERENCES \`skills\`(\`id\`) ON DELETE CASCADE ON UPDATE NO ACTION`);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE \`user_skills\` DROP FOREIGN KEY \`FK_eb69710b0a00f42fb95fc2ac2f5\``);
        await queryRunner.query(`ALTER TABLE \`user_skills\` DROP FOREIGN KEY \`FK_6926002c360291df66bb2c5fdeb\``);
        await queryRunner.query(`DROP TABLE \`user_skills\``);
        await queryRunner.query(`DROP INDEX \`IDX_81f05095507fd84aa2769b4a52\` ON \`skills\``);
        await queryRunner.query(`DROP TABLE \`skills\``);
    }

}
