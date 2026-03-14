import { withOracleDB } from "../db/index.js";
import { Comment } from "../models/Comment.js";
import { getRandomInt } from "../utils/numberUtil.js";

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
