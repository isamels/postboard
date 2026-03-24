import { withOracleDB } from "../db/index.js";
import { Original } from "../models/Original.js";
import { getRandomInt } from "../utils/numberUtil.js";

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
