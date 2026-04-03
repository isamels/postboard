import { withOracleDB } from "../db/index.js";
import { buildSelectionTree } from "../services/SelectionService.js"
import { Community } from "../models/Community.js";
import oracledb from 'oracledb';

export const checkJoined = async (accountId, communityId) => {
  return await withOracleDB(async (connection) => {
    const result = await connection.execute(
			`SELECT * FROM PARTICIPATESIN
       WHERE ACCOUNTID = :accountId
         AND COMMUNITYID = :communityId`,
			{ accountId, communityId },
			{ autoCommit: true }
    );
    
		return result.rows.length > 0;
	}).catch(() => {
		return false;
	});
}

export const joinCommunity = async (accountId, communityId) => {
	return await withOracleDB(async (connection) => {
		const result = await connection.execute(
			`INSERT INTO PARTICIPATESIN (ACCOUNTID, COMMUNITYID)
             VALUES (:accountId, :communityId)`,
			{ accountId, communityId },
			{ autoCommit: true }
		);

		return result.rowsAffected > 0;
	}).catch(() => {
		return false;
	});
};

export const leaveCommunity = async (accountId, communityId) => {
	return await withOracleDB(async (connection) => {
		const result = await connection.execute(
			`DELETE
             FROM PARTICIPATESIN
             WHERE ACCOUNTID = :accountId
               AND COMMUNITYID = :communityId`,
			{ accountId, communityId },
			{ autoCommit: true }
		);

		return result.rowsAffected > 0;
	}).catch(() => {
		return false;
	});
};

export const getProjectedParticipations = async (selectedColumns) => {
    return await withOracleDB(async (connection) => {
        const validColumns = ["ACCOUNTID", "COMMUNITYID"];
        const checkedColumns = selectedColumns.map(col => col.toUpperCase()).filter(col => validColumns.includes(col));

        if (checkedColumns.length == 0) throw new Error('invalid columns to project');
        const queryColumns = checkedColumns.join(", ");

		const result = await connection.execute(
			`SELECT ${queryColumns}
			 FROM PARTICIPATESIN`,
			[],
			{ autoCommit: true }
		);

        const columnMap = {
            ACCOUNTID: "accountId",
            COMMUNITYID: "communityId"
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

export const getSelectedParticipations = async (selectionQuery) => {
    return await withOracleDB(async (connection) => {
        const validMCols = ["ACCOUNTID", "COMMUNITYID"];
        const validSCols = [];
        const indexObj = { count: 0 };
        const bindParams = {};

        const queryTree = buildSelectionTree(selectionQuery, validMCols, validSCols);
        const whereClause = queryTree.toSql(indexObj, bindParams);
        const result = await connection.execute(
            `SELECT * 
            FROM PARTICIPATESIN
            ${whereClause ? 'WHERE ' + whereClause : ''}`,
            bindParams,
            { outFormat : oracledb.OUT_FORMAT_OBJECT }
        );
        
        return result.rows;
    });
};

export const getCommunitiesByAccount = async (accountId) => {
  return await withOracleDB(async (connection) => {
    const result = await connection.execute(
			`SELECT *
       FROM PARTICIPATESIN pi
       JOIN COMMUNITY c ON pi.COMMUNITYID = c.COMMUNITYID
       WHERE pi.ACCOUNTID = :accountId`,
			{ accountId },
			{ autoCommit: true }
    );
    
		return result.rows.map((row) => new Community(row));
	}).catch(() => {
		return [];
	});
};