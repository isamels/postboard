import { Post } from "../models";
import { withOracleDB } from "../services/appService";

export const getPosts = async (postId = null) => {
	return withOracleDB(async (connection) => {
		let result;

		if (postId === null) {
			result = await connection.execute(``);
		}

		return results.rows.map((row) => new Post(row));
	});
};
