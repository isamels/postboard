import { withOracleDB } from "../db/index.js";
import { Repost } from "../models/Repost.js";
import { getRandomInt } from "../utils/numberUtil.js";
import { deleteOriginal } from "./OriginalRepository.js";

// TODO: increment view count when GET

export const createRepost = async (
	title,
	accountId,
	communityId,
	originalPostId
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
		const repostResult = await connection.execute(
			`INSERT INTO REPOST (POSTID, ORIGINALPOSTID) VALUES (:id, :originalPostId)`,
			{ id, originalPostId },
			{ autoCommit: true }
		);

		return repostResult.rowsAffected > 0;
	}).catch(() => {
		return false;
	});
};

export const getRepostById = async (id) => {
	return withOracleDB(async (connection) => {
		const result = await connection.execute(
			`SELECT p.POSTID,
                    TIMEPOSTED,
                    VIEWS,
                    TITLE,
                    ACCOUNTID,
                    COMMUNITYID,
                    ORIGINALPOSTID
             FROM POST p,
                  REPOST r
             WHERE p.POSTID = r.POSTID
               AND r.POSTID = :id`,
			[id]
		);

		return result.rows.map((row) => new Repost(row));
	}).catch(() => {
		return [];
	});
};

export const getReposts = async () => {
	return withOracleDB(async (connection) => {
		const result = await connection.execute(
			`SELECT p.POSTID,
					TIMEPOSTED,
					VIEWS,
					TITLE,
					ACCOUNTID,
					COMMUNITYID,
					ORIGINALPOSTID r
			 FROM POST p,
				  REPOST r
			 WHERE p.POSTID = r.POSTID`
		);

		return result.rows.map((row) => new Repost(row));
	}).catch(() => {
		return [];
	});
};

// there shouldn't be a reason to change the originalPostId. if so, better to
// just delete it
export const updateRepost = async (id, title) => {
	return await withOracleDB(async (connection) => {
		// update parent entity
		const postResult = await connection.execute(
			`UPDATE POST
			 SET TITLE=:title
			 WHERE POSTID = :id`,
			{ id, title },
			{ autoCommit: true }
		);

		return postResult.rowsAffected > 0;
	}).catch(() => {
		return false;
	});
};

export const deleteRepost = async (id) => {
	return await deleteOriginal(id);
};
