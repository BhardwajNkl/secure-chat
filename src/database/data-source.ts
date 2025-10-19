import * as path from "path";
import { DataSource, DataSourceOptions } from "typeorm";

const dataSourceOptions: DataSourceOptions = {
    type: "mysql",
    host: "localhost",
    port: 3306,
    username: "root",
    password: "root",
    database: "secure_chat",
    synchronize: false,
    logging: false,
    entities:[path.join(__dirname, "/../**/*.entity.ts")],
    migrations:[path.join(__dirname, "/migrations/**/*.ts")]
}

export const dataSource = new DataSource(dataSourceOptions);