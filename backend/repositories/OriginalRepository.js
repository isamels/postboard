import { withOracleDB } from "../db/index.js";
import { Original } from "../models/Original.js";
import { getRandomInt } from "../utils/numberUtil.js";
import { buildSelectionTree } from "../services/SelectionService.js"
import oracledb from 'oracledb';

// TODO: need to encode media if present
// TODO: handle toJSON stringify; weird circular dependencies when media !== null
//		works when deleted 444... and 555... from Original table
// TODO: adjust insert statements for IsA hierarchy, Posts is total disjoint;
//		there shouldn't be rows in the Posts table...
// TODO: increment view count when GET

export const createOriginal = async (
	title,
	accountId,
	communityId,
	textBody,
	media
) => {
	return await withOracleDB(async (connection) => {
		const id = getRandomInt();
		const timePosted = new Date();

		// create parent entity
		const postResult = await connection.execute(
			`INSERT INTO POST (POSTID, TIMEPOSTED, VIEWS, TITLE, ACCOUNTID, COMMUNITYID)
			 VALUES (:id, :timePosted, :views, :title, :accountId, :communityId)`,
			{ id, timePosted, views: 0, title, accountId, communityId },
			{ autoCommit: true }
		);

		if (postResult.rowsAffected <= 0) {
			return false;
		}

		// create child entity
		const originalResult = await connection.execute(
			`INSERT INTO ORIGINAL (POSTID, TEXTBODY, MEDIA) VALUES (:id, :textBody, :media)`,
			{ id, textBody, media },
			{ autoCommit: true }
		);

		return originalResult.rowsAffected > 0;
	}).catch(() => {
		return false;
	});
};

export const getOriginalById = async (id) => {
	return withOracleDB(async (connection) => {
		const result = await connection.execute(
			`SELECT p.POSTID,
					TIMEPOSTED,
					VIEWS,
					TITLE,
					ACCOUNTID,
					COMMUNITYID,
					TEXTBODY,
					MEDIA
			 FROM POST p,
				  ORIGINAL o
			 WHERE p.POSTID = o.POSTID
			   AND o.POSTID = :id`,
			[id]
		);

		return result.rows.map((row) => new Original(row));
	}).catch(() => {
		return [];
	});
};

export const getOriginals = async () => {
	return withOracleDB(async (connection) => {
		const result = await connection.execute(
			`SELECT p.POSTID,
                    TIMEPOSTED,
                    VIEWS,
                    TITLE,
                    ACCOUNTID,
                    COMMUNITYID,
                    TEXTBODY,
                    MEDIA
             FROM POST p,
                  ORIGINAL o
             WHERE p.POSTID = o.POSTID`
		);

		return result.rows.map((row) => new Original(row));
	}).catch(() => {
		return [];
	});
};

export const updateOriginal = async (id, title, textBody, media) => {
	return await withOracleDB(async (connection) => {
		// update parent entity
		const postResult = await connection.execute(
			`UPDATE POST
			 SET TITLE=:title
			 WHERE POSTID = :id`,
			{ id, title },
			{ autoCommit: true }
		);

		if (postResult.rowsAffected <= 0) {
			return false;
		}

		// update child entity
		const originalResult = await connection.execute(
			`UPDATE ORIGINAL
             SET TEXTBODY=:textBody, MEDIA=:media
             WHERE POSTID = :id`,
			{ id, textBody, media },
			{ autoCommit: true }
		);

		return originalResult.rowsAffected > 0;
	}).catch(() => {
		return false;
	});
};

export const deleteOriginal = async (id) => {
	return await withOracleDB(async (connection) => {
		// delete parent entity and let it cascade
		const result = await connection.execute(
			`DELETE
             FROM POST
             WHERE POSTID = :id`,
			[id],
			{ autoCommit: true }
		);

		return result.rowsAffected > 0;
	}).catch(() => {
		return false;
	});
};

export const getProjectedOriginals = async (selectedColumns) => {
    return await withOracleDB(async (connection) => {
        const validColumns = ["POSTID", "TIMEPOSTED", "VIEWS", "TITLE", "ACCOUNTID", "COMMUNITYID", "TEXTBODY", "MEDIA"];
        const checkedColumns = selectedColumns.map(col => col.toUpperCase()).filter(col => validColumns.includes(col));

        if (checkedColumns.length == 0) throw new Error('invalid columns to project');
        const queryColumns = checkedColumns.join(", ");

		const result = await connection.execute(
			`SELECT ${queryColumns}
      FROM POST P
      JOIN ORIGINAL o ON p.POSTID = o.POSTID`,
			[],
			{ autoCommit: true }
		);

        const columnMap = {
            POSTID: "postId",
            TIMEPOSTED: "timePosted",
            VIEWS: "views",
            TITLE: "title",
            ACCOUNTID: "accountId",
            COMMUNITYID: "communityId",
            TEXTBODY: "textBody",
            MEDIA: "media"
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

// TODO: allow selection on time? on media?
export const getSelectedOriginals = async (selectionQuery) => {
    return await withOracleDB(async (connection) => {
        const validMCols = ["POSTID", "VIEWS", "ACCOUNTID", "COMMUNITYID"];
        const validSCols = ["TITLE", "TEXTBODY"];
        const indexObj = { count: 0 };
        const bindParams = {};

        const queryTree = buildSelectionTree(selectionQuery, validMCols, validSCols);
        const whereClause = queryTree.toSql(indexObj, bindParams);
        const result = await connection.execute(
            `SELECT * 
            FROM POST P
            JOIN ORIGINAL o ON p.POSTID = o.POSTID
            ${whereClause ? 'WHERE ' + whereClause : ''}`,
            bindParams,
            { outFormat : oracledb.OUT_FORMAT_OBJECT }
        );
        
        return result.rows.map((row) => new Original(row));
    });
};

export const getTopPosters = async () => {
  return withOracleDB(async (connection) => {
		const result = await connection.execute(
			`SELECT a.USERNAME, COUNT(*) AS POSTCOUNT
        FROM ORIGINAL o
        JOIN POST p ON o.POSTID = p.POSTID
        JOIN ACCOUNT a ON p.ACCOUNTID = a.ACCOUNTID
        GROUP BY a.USERNAME
        HAVING COUNT(*) >= 3
        ORDER BY POSTCOUNT DESC`
		);

    return result.rows;
	}).catch(() => {
		return [];
	});
};