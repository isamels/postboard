import { withOracleDB } from "../db/index.js";
import { MarketplaceItem } from "../models/MarketplaceItem.js";
import { getRandomInt } from "../utils/numberUtil.js";
import { buildSelectionTree } from "../services/SelectionService.js"
import oracledb from 'oracledb';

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

export const getProjectedMarketplaceItems = async (selectedColumns) => {
    return await withOracleDB(async (connection) => {
        const validColumns = ["ITEMID", "TITLE", "DESCRIPTION", "ISSELLING", "TIMELISTED", "PRICE", "ACCOUNTID", "KEYBOARDID"];
        const checkedColumns = selectedColumns.map(col => col.toUpperCase()).filter(col => validColumns.includes(col));

        if (checkedColumns.length == 0) throw new Error('invalid columns to project');
        const queryColumns = checkedColumns.join(", ");

		const result = await connection.execute(
			`SELECT ${queryColumns}
			 FROM MARKETPLACEITEM`,
			[],
			{ autoCommit: true }
		);

        const columnMap = {
            ITEMID: "itemId",
            TITLE: "title",
            DESCRIPTION: "description",
            ISSELLING: "isSelling",
            TIMELISTED: "timeListed",
            PRICE: "price",
            ACCOUNTID: "accountId",
            KEYBOARDID: "keyboardId"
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

// TODO: allow selection on time?
export const getSelectedMarkerplaceItems = async (selectionQuery) => {
    return await withOracleDB(async (connection) => {
        const validMCols = ["ITEMID", "ISSELLING", "PRICE", "ACCOUNTID", "KEYBOARDID"];
        const validSCols = ["TITLE", "DESCRIPTION"];
        const indexObj = { count: 0 };
        const bindParams = {};

        const queryTree = buildSelectionTree(selectionQuery, validMCols, validSCols);
        const whereClause = queryTree.toSql(indexObj, bindParams);
        const result = await connection.execute(
            `SELECT * 
            FROM MARKETPLACEITEM
            ${whereClause ? 'WHERE ' + whereClause : ''}`,
            bindParams,
            { outFormat : oracledb.OUT_FORMAT_OBJECT }
        );
        
        return result.rows.map((row) => new MarketplaceItem(row));
    });
};