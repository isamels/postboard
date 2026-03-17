import { withOracleDB } from "../db/index.js";
import { PrivateMessage } from "../models/PrivateMessage.js";
import { getRandomInt } from "../utils/numberUtil.js";

// TODO: i think isRead makes it unnecessarily complicated...
//      if want to keep, then it needs to be set to true in GET requests

export const createMessage = async (textContent, senderId, receiverId) => {
	return await withOracleDB(async (connection) => {
		const messageId = getRandomInt();
		const timeSent = new Date();

		const result = await connection.execute(
			`INSERT INTO PRIVATEMESSAGE (MESSAGEID, TIMESENT, TEXTCONTENT, ISREAD, SENDERID, RECEIVERID)
             VALUES (:messageId, :timeSent, :textContent, :isRead, :senderId, :receiverId)`,
			{
				messageId,
				timeSent,
				textContent,
				isRead: 0,
				senderId,
				receiverId,
			},
			{ autoCommit: true }
		);

		return result.rowsAffected > 0;
	}).catch(() => {
		return false;
	});
};

// returns sent/received messages to/from another user; TODO: handle sent/received on frontend?
export const getMessagesWithUser = async (fromId, toId) => {
	return withOracleDB(async (connection) => {
		const result = await connection.execute(
			`SELECT *
             FROM PRIVATEMESSAGE
             WHERE (SENDERID = :fromId
                 AND RECEIVERID = :toId)
                OR (SENDERID = :toId AND RECEIVERID = :fromId)
             ORDER BY TIMESENT`,
			{ fromId, toId }
		);

		return result.rows.map((row) => new PrivateMessage(row));
	}).catch(() => {
		return [];
	});
};
