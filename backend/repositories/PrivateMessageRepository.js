import { withOracleDB } from "../db/index.js";
import { PrivateMessage } from "../models/PrivateMessage.js";
import { getRandomInt } from "../utils/numberUtil.js";
import { buildSelectionTree } from "../services/SelectionService.js"
import oracledb from 'oracledb';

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

export const getProjectedPrivateMessages = async (selectedColumns) => {
    return await withOracleDB(async (connection) => {
        const validColumns = ["MESSAGEID", "TIMESENT", "TEXTCONTENT", "ISREAD", "SENDERID", "RECEIVERID"];
        const checkedColumns = selectedColumns.map(col => col.toUpperCase()).filter(col => validColumns.includes(col));

        if (checkedColumns.length == 0) throw new Error('invalid columns to project');
        const queryColumns = checkedColumns.join(", ");

		const result = await connection.execute(
			`SELECT ${queryColumns}
			 FROM PRIVATEMESSAGE`,
			[],
			{ autoCommit: true }
		);

        const columnMap = {
            MESSAGEID: "messageId",
            TIMESENT: "timeSent",
            TEXTCONTENT: "textContent",
            ISREAD: "isRead",
            SENDERID: "senderId",
            RECEIVERID: "receiverId"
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

// TODO: allow selection on time?
export const getSelectedPrivateMessages = async (selectionQuery) => {
    return await withOracleDB(async (connection) => {
        const validMCols = ["MESSAGEID", "SENDERID", "RECEIVERID", "ISREAD"];
        const validSCols = ["TEXTCONTENT"];
        const indexObj = { count: 0 };
        const bindParams = {};

        const queryTree = buildSelectionTree(selectionQuery, validMCols, validSCols);
        const whereClause = queryTree.toSql(indexObj, bindParams);
        const result = await connection.execute(
            `SELECT * 
            FROM PRIVATEMESSAGE
            ${whereClause ? 'WHERE ' + whereClause : ''}`,
            bindParams,
            { outFormat : oracledb.OUT_FORMAT_OBJECT }
        );
        
        return result.rows.map((row) => new PrivateMessage(row));
    });
};