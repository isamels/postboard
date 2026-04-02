import { withOracleDB } from "../db/index.js";
import { Account } from "../models/Account.js";
import { getRandomInt } from "../utils/numberUtil.js";
import { buildSelectionTree } from "../services/SelectionService.js"
import oracledb from 'oracledb';

export const createAccount = async (username, password) => {
	return await withOracleDB(async (connection) => {
		const id = getRandomInt();

		const result = await connection.execute(
			`INSERT INTO ACCOUNT (ACCOUNTID, USERNAME, PASSWORD, BIO)
                                                 VALUES (:id, :username, :password, :bio)`,
			{ id, username, password, bio: "" },
			{ autoCommit: true }
		);

		return new Account({ ACCOUNTID: id, USERNAME: username, PASSWORD: password, BIO: "" });
	}).catch(() => {
		return false;
	});
};

export const getAccountById = async (id) => {
	return withOracleDB(async (connection) => {
		const result = await connection.execute(
			`SELECT * FROM ACCOUNT WHERE ACCOUNTID = :id`,
			[id]
		);

		return result.rows.map((row) => new Account(row));
	});
};

export const getAccounts = async () => {
	return withOracleDB(async (connection) => {
		const result = await connection.execute(`SELECT *
                                                 FROM ACCOUNT`);

		return result.rows.map((row) => new Account(row));
	}).catch(() => {
		return [];
	});
};

export const updateAccount = async (id, password, bio) => {
	return await withOracleDB(async (connection) => {
		const result = await connection.execute(
			`UPDATE ACCOUNT
             SET PASSWORD=:password,
                 BIO=:bio
             WHERE ACCOUNTID = :id`,
			{ id, password, bio },
			{ autoCommit: true }
		);

		return result.rowsAffected > 0;
	}).catch(() => {
		return false;
	});
};

export const deleteAccount = async (id) => {
	return await withOracleDB(async (connection) => {
		const result = await connection.execute(
			`DELETE
             FROM ACCOUNT
             WHERE ACCOUNTID = :id`,
			[id],
			{ autoCommit: true }
		);

		return result.rowsAffected > 0;
	}).catch(() => {
		return false;
	});
};

// TODO: extract to service layer as needed
export const authorize = async (username, password) => {
	return withOracleDB(async (connection) => {
		const result = await connection.execute(
			`SELECT *
             FROM ACCOUNT
             WHERE USERNAME = :username`,
			{ username }
		);

		if (result.rows.length !== 1) {
			return false;
		}

		const account = new Account(result.rows[0]);

		if ( account !== null && account.username === username && account.password === password ) {
            return account;
        }
    
        return false;
	});
};

export const getProjectedAccounts = async (selectedColumns) => {
    return await withOracleDB(async (connection) => {
        const validColumns = ["ACCOUNTID", "USERNAME", "PASSWORD", "BIO"];
        const checkedColumns = selectedColumns.map(col => col.toUpperCase()).filter(col => validColumns.includes(col));

        if (checkedColumns.length == 0) throw new Error('invalid columns to project');
        const queryColumns = checkedColumns.join(", ");

		const result = await connection.execute(
			`SELECT ${queryColumns}
			 FROM ACCOUNT`,
            [],
			{ outformat: 2 }
		);

        const columnMap = {
            ACCOUNTID: "accountId",
            USERNAME: "username",
            PASSWORD: "password",
            BIO: "bio"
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
}

export const getSelectedAccounts = async (selectionQuery) => {
    return await withOracleDB(async (connection) => {
        const validMCols = ["ACCOUNTID"];
        const validSCols = ["USERNAME", "PASSWORD", "BIO"];
        const indexObj = { count: 0 };
        const bindParams = {};

        const queryTree = buildSelectionTree(selectionQuery, validMCols, validSCols);
        const whereClause = queryTree.toSql(indexObj, bindParams);
        const result = await connection.execute(
            `SELECT * 
            FROM ACCOUNT
            ${whereClause ? 'WHERE ' + whereClause : ''}`,
            bindParams,
            { outFormat : oracledb.OUT_FORMAT_OBJECT }
        );
        
        return result.rows.map((row) => new Account(row));
    });
};