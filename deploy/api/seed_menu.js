import fs from 'fs/promises';
import path from 'path';
import mysql from 'mysql2/promise';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));

// Database configuration from user prompt
const dbConfig = {
    host: '195.35.59.70',
    user: 'REDACTED_DB_USER',
    password: 'REDACTED_DB_PASS',
    database: 'REDACTED_DB_USER',
    multipleStatements: true
};

async function seed() {
    let connection;
    try {
        console.log('Connecting to database...');
        try {
            connection = await mysql.createConnection(dbConfig);
            console.log('Connected!');
        } catch (err) {
            console.error('Connection failed. Please ensure your IP is allowed on the Hostinger MySQL server.');
            console.error('Error details:', err.message);
            return;
        }

        const schemaPath = path.join(__dirname, 'schema.sql');
        const schemaSql = await fs.readFile(schemaPath, 'utf8');

        console.log('Clearing old data (Dropping categories and menu_items keys and tables)...');
        await connection.query('SET FOREIGN_KEY_CHECKS = 0');
        await connection.query('DROP TABLE IF EXISTS menu_items');
        await connection.query('DROP TABLE IF EXISTS categories');
        // Note: We do NOT drop orders table to preserve history if possible,
        // though schema.sql contains "CREATE TABLE IF NOT EXISTS orders".
        // If you wanted to reset orders too, uncomment:
        // await connection.query('DROP TABLE IF EXISTS orders');

        await connection.query('SET FOREIGN_KEY_CHECKS = 1');

        console.log('Applying schema and data from schema.sql...');
        // schema.sql contains CREATE statements and INSERT statements.
        await connection.query(schemaSql);

        console.log('Database updated successfully with new menu!');

    } catch (error) {
        console.error('Error seeding database:', error);
    } finally {
        if (connection) await connection.end();
    }
}

seed();
