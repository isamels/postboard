import { withOracleDB } from "../db/index.js";

export const getCommunityMemberCount = async () => {
    return await withOracleDB(async (connection) => {
        const result = await connection.execute(
			`SELECT C.name, COUNT(P.accountId) AS member_count
             FROM COMMUNITY C
             LEFT JOIN PARTICIPATESIN P ON C.communityId = P.communityId
             GROUP BY C.name
             ORDER BY C.name`
		);

        return result.rows.map((row) => ({
            communityName: row.NAME,
            memberCount: row.MEMBER_COUNT,
        }));
    }).catch((err) =>  {
        return { success: false, error: err.message };
    });
};

export const getUserParticipationCount = async () => {
    return await withOracleDB(async (connection) => {
        const result = await connection.execute(
			`SELECT A.username, COUNT(P.accountId) AS participation_count
             FROM ACCOUNT A
             LEFT JOIN PARTICIPATESIN P ON A.accountId = P.accountId
             GROUP BY A.username
             ORDER BY A.username`
		);

        return result.rows.map((row) => ({
            username: row.USERNAME,
            communityCount: row.PARTICIPATION_COUNT,
        }));
    }).catch((err) =>  {
        return { success: false, error: err.message };
    });
};

export const getMaxPostViewByUser = async () => {
    return await withOracleDB(async (connection) => {
        const result = await connection.execute(
            `SELECT A.username, MAX(P.views) AS max_views
            FROM ACCOUNT A
            LEFT JOIN POST P ON A.accountId = P.accountId
            GROUP BY A.username
            ORDER BY A.username`
        );

        return result.rows.map((row) => ({
            username: row.USERNAME,
            maxPostViews: row.MAX_VIEWS,
        }));
    }).catch ((err) => {
        return { success: false, error: err.message };
    });
};

export const getUserSendMsgCount = async () => {
    return await withOracleDB(async (connection) => {
        const result = await connection.execute(
            `SELECT A.username, COUNT(PM.senderId) AS message_sent
            FROM ACCOUNT A
            LEFT JOIN PRIVATEMESSAGE PM ON A.accountId = PM.senderId
            GROUP BY A.username
            ORDER BY A.username`
        );

        return result.rows.map((row) => ({
            username: row.USERNAME,
            messageSent: row.MESSAGE_SENT,
        }));
    }).catch ((err) => {
        return { success: false, error: err.message };
    });
};

export const getUserReceiveMsgCount = async () => {
    return await withOracleDB(async (connection) => {
        const result = await connection.execute(
            `SELECT A.username, COUNT(PM.receiverId) AS message_received
            FROM ACCOUNT A
            LEFT JOIN PRIVATEMESSAGE PM ON A.accountId = PM.receiverId
            GROUP BY A.username
            ORDER BY A.username`
        );

        return result.rows.map((row) => ({
            username: row.USERNAME,
            messageReceived: row.MESSAGE_RECEIVED,
        }));
    }).catch ((err) => {
        return { success: false, error: err.message };
    });
};