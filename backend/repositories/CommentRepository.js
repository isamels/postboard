import { withOracleDB } from "../db/index.js";
import { Comment } from "../models/Comment.js";
import { getRandomInt } from "../utils/numberUtil.js";
import { buildSelectionTree } from "../services/SelectionService.js"
import oracledb from 'oracledb';

export const createComment = async (textBody, accountId, postId) => {
	return await withOracleDB(async (connection) => {
		const id = getRandomInt();
		const timeCommented = new Date();

		const result = await connection.execute(
			`INSERT INTO "Comment" (COMMENTID, TEXTBODY, TIMECOMMENTED, ACCOUNTID, POSTID) VALUES (:id, :textBody, :timeCommented, :accountId, :postId)`,
			{ id, textBody, timeCommented, accountId, postId },
			{ autoCommit: true }
		);

		return result.rowsAffected > 0;
	}).catch(() => {
		return false;
	});
};

export const getCommentById = async (id) => {
	return withOracleDB(async (connection) => {
		const result = await connection.execute(
			`SELECT *
			 FROM "Comment"
			 WHERE COMMENTID = :id`,
			[id]
		);

		return result.rows.map((row) => new Comment(row));
	}).catch(() => {
		return [];
	});
};

export const getComments = async () => {
	return withOracleDB(async (connection) => {
		const result = await connection.execute(`SELECT *
												 FROM "Comment"`);

		return result.rows.map((row) => new Comment(row));
	}).catch(() => {
		return [];
	});
};

// there shouldn't be any reason to update other attributes
export const updateComment = async (id, textBody) => {
	return await withOracleDB(async (connection) => {
		const result = await connection.execute(
			`UPDATE "Comment"
			 SET TEXTBODY=:textBody
			 WHERE COMMENTID = :id`,
			{ id, textBody },
			{ autoCommit: true }
		);

		return result.rowsAffected > 0;
	}).catch(() => {
		return false;
	});
};

export const deleteComment = async (id) => {
	return await withOracleDB(async (connection) => {
		const result = await connection.execute(
			`DELETE
			 FROM "Comment"
			 WHERE COMMENTID = :id`,
			[id],
			{ autoCommit: true }
		);

		return result.rowsAffected > 0;
	}).catch(() => {
		return false;
	});
};

export const getProjectedComments = async (selectedColumns) => {
    return await withOracleDB(async (connection) => {
        const validColumns = ["COMMENTID", "TEXTBODY", "TIMECOMMENTED", "ACCOUNTID", "POSTID"];
        const checkedColumns = selectedColumns.map(col => col.toUpperCase()).filter(col => validColumns.includes(col));

        if (checkedColumns.length == 0) throw new Error('invalid columns to project');
        const queryColumns = checkedColumns.join(", ");

		const result = await connection.execute(
			`SELECT ${queryColumns}
			 FROM "Comment"`,
			[],
			{ autoCommit: true }
		);

        const columnMap = {
            COMMENTID: "commentId",
            TEXTBODY: "textBody",
            TIMECOMMENTED: "timeCommented"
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
}

// TODO: allow selection on time?
export const getSelectedComments = async (selectionQuery) => {
    return await withOracleDB(async (connection) => {
        const validMCols = ["COMMENTID", "ACCOUNTID", "POSTID"];
        const validSCols = ["TEXTBODY"];
        const indexObj = { count: 0 };
        const bindParams = {};

        const queryTree = buildSelectionTree(selectionQuery, validMCols, validSCols);
        const whereClause = queryTree.toSql(indexObj, bindParams);
        const result = await connection.execute(
            `SELECT * 
            FROM "Comment"
            ${whereClause ? 'WHERE ' + whereClause : ''}`,
            bindParams,
            { outFormat : oracledb.OUT_FORMAT_OBJECT }
        );
        
        return result.rows.map((row) => new Comment(row));
    });
};