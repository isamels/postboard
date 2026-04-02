import { withOracleDB } from "../db/index.js";
import { Curation } from "../models/Curation.js";
import { Keyboard } from "../models/Keyboard.js";
import { getRandomInt } from "../utils/numberUtil.js";
import { buildSelectionTree } from "../services/SelectionService.js"
import oracledb from 'oracledb';

export const createCuration = async (title, description, accountId) => {
	return await withOracleDB(async (connection) => {
		const id = getRandomInt();
		const now = new Date();

		const result = await connection.execute(
			`INSERT INTO CURATION (CURATIONID, TITLE, DESCRIPTION, TIMECREATED, LASTUPDATED, ACCOUNTID)
			 VALUES (:id, :title, :description, :timeCreated, :lastUpdated, :accountId)`,
			{
				id,
				title,
				description,
				timeCreated: now,
				lastUpdated: now,
				accountId,
			},
			{ autoCommit: true }
		);

		return result.rowsAffected > 0;
	}).catch(() => {
		return false;
	});
};

export const getCurationById = async (id) => {
	return withOracleDB(async (connection) => {
		const result = await connection.execute(
			`SELECT * FROM CURATION WHERE CURATIONID = :id`,
			[id]
		);
		return result.rows.map((row) => new Curation(row));
	}).catch(() => {
		return [];
	});
};

export const getCurationItems = async (id) => {
	return withOracleDB(async (connection) => {
		const result = await connection.execute(
			`SELECT k.KEYBOARDID, k.NAME, k.BRAND, k.NUMKEYS, k.PRICE, k.DESCRIPTION
             FROM KEYBOARD k,
                  CURATION c,
                  CURATIONITEM ci
             WHERE c.CURATIONID = :id AND c.CURATIONID = ci.CURATIONID AND ci.KEYBOARDID = k.KEYBOARDID`,
			[id]
		);
		return result.rows.map((row) => new Keyboard(row));
	}).catch(() => {
		return [];
	});
};

export const getCurations = async () => {
	return withOracleDB(async (connection) => {
		const result = await connection.execute(`SELECT *
												 FROM CURATION`);
		return result.rows.map((row) => new Curation(row));
	}).catch(() => {
		return [];
	});
};

export const updateCuration = async (id, title, description) => {
	return await withOracleDB(async (connection) => {
		const lastUpdated = new Date();

		const result = await connection.execute(
			`UPDATE CURATION
             SET TITLE=:title,
                 DESCRIPTION=:description,
                 LASTUPDATED=:lastUpdated WHERE CURATIONID = :id`,
			{ id, title, description, lastUpdated },
			{ autoCommit: true }
		);

		return result.rowsAffected > 0;
	}).catch(() => {
		return false;
	});
};

export const deleteCuration = async (id) => {
	return await withOracleDB(async (connection) => {
		const result = await connection.execute(
			`DELETE
			 FROM CURATION
			 WHERE CURATIONID = :id`,
			[id],
			{ autoCommit: true }
		);

		return result.rowsAffected > 0;
	}).catch(() => {
		return false;
	});
};

export const getProjectedCurations = async (selectedColumns) => {
    return await withOracleDB(async (connection) => {
        const validColumns = ["CURATIONID", "TITLE", "DESCRIPTION", "TIMECREATED", "LASTUPDATED", "ACCOUNTID"];
        const checkedColumns = selectedColumns.map(col => col.toUpperCase()).filter(col => validColumns.includes(col));

        if (checkedColumns.length == 0) throw new Error('invalid columns to project');
        const queryColumns = checkedColumns.join(", ");

		const result = await connection.execute(
			`SELECT ${queryColumns}
			 FROM CURATION`,
			[],
			{ autoCommit: true }
		);

        const columnMap = {
            CURATIONID: "curationId",
            TITLE: "title",
            DESCRIPTION: "description",
            TIMECREATED: "timeCreated",
            LASTUPDATED: "lastUpdated",
            ACCOUNTID: "accountId"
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
export const getSelectedCurations = async (selectionQuery) => {
    return await withOracleDB(async (connection) => {
        const validMCols = ["CURATIONID", "ACCOUNTID"];
        const validSCols = ["TITLE", "DESCRIPTION"];
        const indexObj = { count: 0 };
        const bindParams = {};

        const queryTree = buildSelectionTree(selectionQuery, validMCols, validSCols);
        const whereClause = queryTree.toSql(indexObj, bindParams);
        const result = await connection.execute(
            `SELECT * 
            FROM CURATION
            ${whereClause ? 'WHERE ' + whereClause : ''}`,
            bindParams,
            { outFormat : oracledb.OUT_FORMAT_OBJECT }
        );
        
        return result.rows.map((row) => new Curation(row));
    });
};