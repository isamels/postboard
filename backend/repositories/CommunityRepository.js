import { withOracleDB } from "../db/index.js";
import { Account } from "../models/Account.js";
import { Community } from "../models/Community.js";
import { getRandomInt } from "../utils/numberUtil.js";
import { buildSelectionTree } from "../services/SelectionService.js"
import oracledb from 'oracledb';

export const createCommunity = async (name, description) => {
	return await withOracleDB(async (connection) => {
		const id = getRandomInt();
		const timeCreated = new Date();

		const result = await connection.execute(
			`INSERT INTO COMMUNITY (COMMUNITYID, NAME, DESCRIPTION, TIMECREATED) VALUES (:id, :name, :description, :timeCreated)`,
			{ id, name, description, timeCreated },
			{ autoCommit: true }
		);

		return { success: result.rowsAffected > 0, id };
	}).catch(() => {
		return false;
	});
};

export const getCommunityParticipants = async (id) => {
	return withOracleDB(async (connection) => {
		const result = await connection.execute(
			`SELECT a.ACCOUNTID, a.USERNAME, a.PASSWORD, a.BIO
												 FROM ACCOUNT a, PARTICIPATESIN pi WHERE a.ACCOUNTID = pi.ACCOUNTID AND pi.COMMUNITYID = :id`,
			{ id }
		);

		return result.rows.map((row) => new Account(row));
	}).catch(() => {
		return [];
	});
};

export const getCommunityById = async (id) => {
	return withOracleDB(async (connection) => {
		const result = await connection.execute(
			`SELECT * FROM COMMUNITY WHERE COMMUNITYID = :id`,
			[id]
		);
		return result.rows.map((row) => new Community(row));
	}).catch(() => {
		return [];
	});
};

export const getCommunities = async () => {
	return withOracleDB(async (connection) => {
		const result = await connection.execute(`SELECT *
												 FROM COMMUNITY`);
		return result.rows.map((row) => new Community(row));
	}).catch(() => {
		return [];
	});
};

export const updateCommunity = async (id, name, description) => {
	return await withOracleDB(async (connection) => {
		const result = await connection.execute(
			`UPDATE COMMUNITY
             SET NAME=:name, DESCRIPTION=:description
             WHERE COMMUNITYID = :id`,
			{ id, name, description },
			{ autoCommit: true }
		);

		return result.rowsAffected > 0;
	}).catch(() => {
		return false;
	});
};

export const deleteCommunity = async (id) => {
	return await withOracleDB(async (connection) => {
		const result = await connection.execute(
			`DELETE
             FROM COMMUNITY
             WHERE COMMUNITYID = :id`,
			[id],
			{ autoCommit: true }
		);

		return result.rowsAffected > 0;
	}).catch(() => {
		return false;
	});
};

export const getProjectedCommunities = async (selectedColumns) => {
    return await withOracleDB(async (connection) => {
        const validColumns = ["COMMUNITYID", "NAME", "DESCRIPTION", "TIMECREATED"];
        const checkedColumns = selectedColumns.map(col => col.toUpperCase()).filter(col => validColumns.includes(col));

        if (checkedColumns.length == 0) throw new Error('invalid columns to project');
        const queryColumns = checkedColumns.join(", ");

		const result = await connection.execute(
			`SELECT ${queryColumns}
			 FROM COMMUNITY`,
			[],
			{ autoCommit: true }
		);

        const columnMap = {
            COMMUNITYID: "communityId",
            NAME: "name",
            DESCRIPTION: "description",
            TIMECREATED: "timeCreated"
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
export const getSelectedCommunities = async (selectionQuery) => {
    return await withOracleDB(async (connection) => {
        const validMCols = ["COMMUNITYID"];
        const validSCols = ["NAME", "DESCRIPTION"];
        const indexObj = { count: 0 };
        const bindParams = {};

        const queryTree = buildSelectionTree(selectionQuery, validMCols, validSCols);
        const whereClause = queryTree.toSql(indexObj, bindParams);
        const result = await connection.execute(
            `SELECT * 
            FROM COMMUNITY
            ${whereClause ? 'WHERE ' + whereClause : ''}`,
            bindParams,
            { outFormat : oracledb.OUT_FORMAT_OBJECT }
        );
        
        return result.rows.map((row) => new Community(row));
    });
};

export const getActiveCommunities = async () => {
  return withOracleDB(async (connection) => {
		const result = await connection.execute(
			`SELECT c.COMMUNITYID, c.NAME, c.DESCRIPTION, c.TIMECREATED
       FROM POST p
       JOIN COMMUNITY c ON p.COMMUNITYID = c.COMMUNITYID
       GROUP BY c.COMMUNITYID, c.NAME, c.DESCRIPTION, c.TIMECREATED
       HAVING COUNT(*) > (SELECT AVG(POSTCOUNT)
                           FROM (SELECT COUNT(*) AS POSTCOUNT
                                 FROM POST
                                 WHERE COMMUNITYID IS NOT NULL
                                 GROUP BY COMMUNITYID))`
		);

		return result.rows.map((row) => new Community(row));
	}).catch(() => {
		return [];
	});
};

export const getTopContributors = async () => {
  return withOracleDB(async (connection) => {
		const result = await connection.execute(
			`SELECT USERNAME
       FROM ACCOUNT a
       WHERE NOT EXISTS
       ((SELECT COMMUNITYID
         FROM COMMUNITY c)
         MINUS
         (SELECT COMMUNITYID
          FROM POST p
          WHERE p.ACCOUNTID = a.ACCOUNTID))`
		);

    return result.rows;
	}).catch(() => {
		return [];
	});
};