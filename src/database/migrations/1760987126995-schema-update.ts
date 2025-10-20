import { MigrationInterface, QueryRunner } from "typeorm";

export class SchemaUpdate1760987126995 implements MigrationInterface {
    name = 'SchemaUpdate1760987126995'

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`CREATE TABLE \`user_contact\` (\`id\` int NOT NULL AUTO_INCREMENT, \`nickName\` varchar(255) NULL, \`ownerId\` varchar(255) NULL, \`contactId\` varchar(255) NULL, UNIQUE INDEX \`IDX_edc6bdbc4c59a1e7977db1ade3\` (\`ownerId\`, \`contactId\`), PRIMARY KEY (\`id\`)) ENGINE=InnoDB`);
        await queryRunner.query(`CREATE TABLE \`user\` (\`id\` varchar(36) NOT NULL, \`secureChatNumber\` varchar(255) NOT NULL, \`password\` varchar(255) NOT NULL, PRIMARY KEY (\`id\`)) ENGINE=InnoDB`);
        await queryRunner.query(`ALTER TABLE \`user_contact\` ADD CONSTRAINT \`FK_2ce537f04a1b9eaa78728d23ae6\` FOREIGN KEY (\`ownerId\`) REFERENCES \`user\`(\`id\`) ON DELETE CASCADE ON UPDATE NO ACTION`);
        await queryRunner.query(`ALTER TABLE \`user_contact\` ADD CONSTRAINT \`FK_2c8d0f9d1af705405faf9c32d57\` FOREIGN KEY (\`contactId\`) REFERENCES \`user\`(\`id\`) ON DELETE CASCADE ON UPDATE NO ACTION`);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE \`user_contact\` DROP FOREIGN KEY \`FK_2c8d0f9d1af705405faf9c32d57\``);
        await queryRunner.query(`ALTER TABLE \`user_contact\` DROP FOREIGN KEY \`FK_2ce537f04a1b9eaa78728d23ae6\``);
        await queryRunner.query(`DROP TABLE \`user\``);
        await queryRunner.query(`DROP INDEX \`IDX_edc6bdbc4c59a1e7977db1ade3\` ON \`user_contact\``);
        await queryRunner.query(`DROP TABLE \`user_contact\``);
    }

}
