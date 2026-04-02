import { withOracleDB } from "../db/index.js";
import { buildSelectionTree } from "../services/SelectionService.js"
import oracledb from 'oracledb';

export const addToCuration = async (curationId, keyboardId) => {
	return await withOracleDB(async (connection) => {
		const lastUpdated = new Date();

		// update curation lastUpdated first
		const updateResult = await connection.execute(
			`UPDATE CURATION
             SET LASTUPDATED=:lastUpdated
             WHERE CURATIONID = :curationId`,
			{ curationId, lastUpdated },
			{ autoCommit: true }
		);

		if (updateResult.rowsAffected <= 0) {
			return false;
		}

		const result = await connection.execute(
			`INSERT INTO CURATIONITEM (CURATIONID, KEYBOARDID) VALUES (:curationId, :keyboardId)`,
			{
				curationId,
				keyboardId,
			},
			{ autoCommit: true }
		);

		return result.rowsAffected > 0;
	}).catch(() => {
		return false;
	});
};

export const removeFromCuration = async (curationId, keyboardId) => {
	return await withOracleDB(async (connection) => {
		const lastUpdated = new Date();

		// update curation lastUpdated first
		const updateResult = await connection.execute(
			`UPDATE CURATION
             SET LASTUPDATED=:lastUpdated
             WHERE CURATIONID = :curationId`,
			{ curationId, lastUpdated },
			{ autoCommit: true }
		);

		if (updateResult.rowsAffected <= 0) {
			return false;
		}

		const result = await connection.execute(
			`DELETE
             FROM CURATIONITEM
             WHERE CURATIONID = :curationId
               AND KEYBOARDID = :keyboardId`,
			{
				curationId,
				keyboardId,
			},
			{ autoCommit: true }
		);

		return result.rowsAffected > 0;
	}).catch(() => {
		return false;
	});
};

export const getProjectedCurationItems = async (selectedColumns) => {
    return await withOracleDB(async (connection) => {
        const validColumns = ["CURATIONID", "KEYBOARDID"];
        const checkedColumns = selectedColumns.map(col => col.toUpperCase()).filter(col => validColumns.includes(col));

        if (checkedColumns.length == 0) throw new Error('invalid columns to project');
        const queryColumns = checkedColumns.join(", ");

		const result = await connection.execute(
			`SELECT ${queryColumns}
			 FROM CURATIONITEM`,
			[],
			{ autoCommit: true }
		);

        const columnMap = {
            CURATIONID: "curationId",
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

export const getSelectedCurationItems = async (selectionQuery) => {
    return await withOracleDB(async (connection) => {
        const validMCols = ["CURATIONID", "KEYBOARDID"];
        const validSCols = [];
        const indexObj = { count: 0 };
        const bindParams = {};

        const queryTree = buildSelectionTree(selectionQuery, validMCols, validSCols);
        const whereClause = queryTree.toSql(indexObj, bindParams);
        const result = await connection.execute(
            `SELECT * 
            FROM CURATIONITEM
            ${whereClause ? 'WHERE ' + whereClause : ''}`,
            bindParams,
            { outFormat : oracledb.OUT_FORMAT_OBJECT }
        );
        
        return result.rows.map((row) => new CurationItem(row));
    });
};