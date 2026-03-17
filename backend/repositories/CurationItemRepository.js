import { withOracleDB } from "../db/index.js";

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
