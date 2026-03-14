import { withOracleDB } from "../db/index.js";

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
