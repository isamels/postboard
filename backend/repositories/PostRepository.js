import { Post } from "../models";
import { withOracleDB } from "../db/index.js";
import { buildSelectionTree } from "../services/SelectionService.js"
import oracledb from 'oracledb';

export const getPosts = async (postId = null) => {
	return withOracleDB(async (connection) => {
		let result;

		if (postId === null) {
			result = await connection.execute(``);
		}

		return result.rows.map((row) => new Post(row));
	});
};

export const getProjectedPosts = async (selectedColumns) => {
    return await withOracleDB(async (connection) => {
        const validColumns = ["POSTID", "TIMEPOSTED", "VIEWS", "TITLE", "ACCOUNTID", "COMMUNITYID"];
        const checkedColumns = selectedColumns.map(col => col.toUpperCase()).filter(col => validColumns.includes(col));

        if (checkedColumns.length == 0) throw new Error('invalid columns to project');
        const queryColumns = checkedColumns.join(", ");

		const result = await connection.execute(
			`SELECT ${queryColumns}
			 FROM POST`,
			[],
			{ autoCommit: true }
		);

        const columnMap = {
            POSTID: "postId",
            TIMEPOSTED: "timePosted",
            VIEWS: "views",
            TITLE: "title",
            ACCOUNTID: "accountId",
            COMMUNITYID: "communityId"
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
export const getSelectedPosts = async (selectionQuery) => {
    return await withOracleDB(async (connection) => {
        const validMCols = ["POSTID", "VIEWS", "ACCOUNTID", "COMMUNITYID"];
        const validSCols = ["TITLE"];
        const indexObj = { count: 0 };
        const bindParams = {};

        const queryTree = buildSelectionTree(selectionQuery, validMCols, validSCols);
        const whereClause = queryTree.toSql(indexObj, bindParams);
        const result = await connection.execute(
            `SELECT * 
            FROM POST
            ${whereClause ? 'WHERE ' + whereClause : ''}`,
            bindParams,
            { outFormat : oracledb.OUT_FORMAT_OBJECT }
        );
        
        return result.rows.map((row) => new Post(row));
    });
};