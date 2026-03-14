import { withOracleDB } from "../db/index.js";
import { Keyboard } from "../models/Keyboard.js";
import { getRandomInt } from "../utils/numberUtil.js";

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
