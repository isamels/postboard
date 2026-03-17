import { withOracleDB } from "../db/index.js";
import { Account } from "../models/Account.js";
import { Community } from "../models/Community.js";
import { getRandomInt } from "../utils/numberUtil.js";

export const createCommunity = async (name, description) => {
	return await withOracleDB(async (connection) => {
		const id = getRandomInt();
		const timeCreated = new Date();

		const result = await connection.execute(
			`INSERT INTO COMMUNITY (COMMUNITYID, NAME, DESCRIPTION, TIMECREATED) VALUES (:id, :name, :description, :timeCreated)`,
			{ id, name, description, timeCreated },
			{ autoCommit: true }
		);

		return result.rowsAffected > 0;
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

export const updateCommunity = async (id, description) => {
	return await withOracleDB(async (connection) => {
		const result = await connection.execute(
			`UPDATE COMMUNITY
             SET DESCRIPTION=:description
             WHERE COMMUNITYID = :id`,
			{ id, description },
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
