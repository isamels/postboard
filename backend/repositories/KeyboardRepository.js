import { withOracleDB } from "../db/index.js";
import { Keyboard } from "../models/Keyboard.js";
import { getRandomInt } from "../utils/numberUtil.js";
import { buildSelectionTree } from "../services/SelectionService.js"
import oracledb from 'oracledb';

export const createKeyboard = async (
	name,
	brand,
	numKeys,
	price,
	description
) => {
	return await withOracleDB(async (connection) => {
		const id = getRandomInt();

		const result = await connection.execute(
			`INSERT INTO KEYBOARD (KEYBOARDID, NAME, BRAND, NUMKEYS, PRICE, DESCRIPTION)
												 VALUES (:id, :name, :brand, :numKeys, :price, :description)`,
			{ id, name, brand, numKeys, price, description },
			{ autoCommit: true }
		);

		return result.rowsAffected > 0;
	}).catch(() => {
		return false;
	});
};

export const getKeyboardById = async (id) => {
	return withOracleDB(async (connection) => {
		const result = await connection.execute(
			`SELECT * FROM KEYBOARD WHERE KEYBOARDID = :id`,
			[id]
		);

		return result.rows.map((row) => new Keyboard(row));
	}).catch(() => {
		return [];
	});
};

export const getKeyboards = async () => {
	return withOracleDB(async (connection) => {
		const result = await connection.execute(`SELECT *
												 FROM KEYBOARD`);

		return result.rows.map((row) => new Keyboard(row));
	}).catch(() => {
		return [];
	});
};

export const updateKeyboard = async (
	id,
	name,
	brand,
	numKeys,
	price,
	description
) => {
	return await withOracleDB(async (connection) => {
		const result = await connection.execute(
			`UPDATE KEYBOARD
			 SET NAME=:name,
				 BRAND=:brand,
				 NUMKEYS=:numKeys,
				 PRICE=:price,
				 DESCRIPTION=:description WHERE KEYBOARDID = :id`,
			{ id, name, brand, numKeys, price, description },
			{ autoCommit: true }
		);

		return result.rowsAffected > 0;
	}).catch(() => {
		return false;
	});
};

export const deleteKeyboard = async (id) => {
	return await withOracleDB(async (connection) => {
		const result = await connection.execute(
			`DELETE
			 FROM KEYBOARD
			 WHERE KEYBOARDID = :id`,
			[id],
			{ autoCommit: true }
		);

		return result.rowsAffected > 0;
	}).catch(() => {
		return false;
	});
};

export const getProjectedKeyboards = async (selectedColumns) => {
    return await withOracleDB(async (connection) => {
        const validColumns = ["KEYBOARDID", "NAME", "BRAND", "NUMKEYS", "PRICE", "DESCRIPTION"];
        const checkedColumns = selectedColumns.map(col => col.toUpperCase()).filter(col => validColumns.includes(col));

        if (checkedColumns.length == 0) throw new Error('invalid columns to project');
        const queryColumns = checkedColumns.join(", ");

		const result = await connection.execute(
			`SELECT ${queryColumns}
			 FROM KEYBOARD`,
			[],
			{ outformat: 2 } // autoCommit: true
		);

        const columnMap = {
            KEYBOARDID: "keyboardId",
            NAME: "name",
            BRAND: "brand",
            NUMKEYS: "numKeys",
            PRICE: "price",
            DESCRIPTION: "description"
        };

        return result.rows.map((row) => {
            const obj = {};

            for (const col of checkedColumns) {
                const key = columnMap[col];
                obj[key] = row[col];
            }

            return obj;
        });
	});
};

export const getSelectedKeyboards = async (selectionQuery) => {
    return await withOracleDB(async (connection) => {
        const validMCols = ["KEYBOARDID", "NUMKEYS", "PRICE"];
        const validSCols = ["NAME", "BRAND", "DESCRIPTION"];
        const indexObj = { count: 0 };
        const bindParams = {};

        const queryTree = buildSelectionTree(selectionQuery, validMCols, validSCols);
        const whereClause = queryTree.toSql(indexObj, bindParams);
        const result = await connection.execute(
            `SELECT * 
            FROM KEYBOARD
            ${whereClause ? 'WHERE ' + whereClause : ''}`,
            bindParams,
            { outFormat : oracledb.OUT_FORMAT_OBJECT }
        );
        
        return result.rows.map((row) => new Keyboard(row));
    });
};