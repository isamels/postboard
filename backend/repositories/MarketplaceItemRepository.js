import { withOracleDB } from "../db/index.js";
import { MarketplaceItem } from "../models/MarketplaceItem.js";
import { getRandomInt } from "../utils/numberUtil.js";

export const createMarketplaceItem = async (
	title,
	description,
	isSelling,
	price,
	accountId,
	keyboardId
) => {
	return await withOracleDB(async (connection) => {
		const itemId = getRandomInt();
		const timeListed = new Date();

		const result = await connection.execute(
			`INSERT INTO MARKETPLACEITEM (ITEMID, TITLE, DESCRIPTION, ISSELLING, TIMELISTED, PRICE, ACCOUNTID,
                                          KEYBOARDID)
             VALUES (:itemId, :title, :description, :isSelling, :timeListed, :price, :accountId, :keyboardId)`,
			{
				itemId,
				title,
				description,
				isSelling: isSelling ? 1 : 0,
				timeListed,
				price,
				accountId,
				keyboardId,
			},
			{ autoCommit: true }
		);

		return result.rowsAffected > 0;
	}).catch(() => {
		return false;
	});
};

export const getMarketplaceItemById = async (id) => {
	return withOracleDB(async (connection) => {
		const result = await connection.execute(
			`SELECT *
			 FROM MARKETPLACEITEM
			 WHERE ITEMID = :id`,
			[id]
		);

		return result.rows.map((row) => new MarketplaceItem(row));
	}).catch(() => {
		return [];
	});
};

export const getMarketplaceItems = async () => {
	return withOracleDB(async (connection) => {
		const result = await connection.execute(`SELECT *
												 FROM MARKETPLACEITEM`);

		return result.rows.map((row) => new MarketplaceItem(row));
	}).catch(() => {
		return [];
	});
};

// i think might as well delete if updating other attributes
export const updateMarketplaceItem = async (
	itemId,
	title,
	description,
	price,
	keyboardId
) => {
	return await withOracleDB(async (connection) => {
		const result = await connection.execute(
			`UPDATE MARKETPLACEITEM
             SET TITLE=:title,
                 DESCRIPTION=:description,
                 PRICE=:price,
                 KEYBOARDID=:keyboardId
             WHERE ITEMID = :itemId`,
			{ itemId, title, description, price, keyboardId },
			{ autoCommit: true }
		);

		return result.rowsAffected > 0;
	}).catch(() => {
		return false;
	});
};

export const deleteMarketplaceItem = async (id) => {
	return await withOracleDB(async (connection) => {
		const result = await connection.execute(
			`DELETE
             FROM MARKETPLACEITEM
             WHERE ITEMID = :id`,
			[id],
			{ autoCommit: true }
		);

		return result.rowsAffected > 0;
	}).catch(() => {
		return false;
	});
};
