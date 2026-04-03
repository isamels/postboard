import { withOracleDB } from "../db/index.js";

export const getMinPriceByBrand = async () => {
    return await withOracleDB(async (connection) => {
        const result = await connection.execute(
			`SELECT brand, MIN(price) AS min_price
			 FROM KEYBOARD
             GROUP BY brand
             ORDER BY brand`
		);

        return result.rows.map((row) => ({
            brand: row.BRAND,
            minPrice: row.MIN_PRICE,
        }));
    }).catch((err) =>  {
        return { success: false, error: err.message };
    });
};

export const getMaxPriceByBrand = async () => {
    return await withOracleDB(async (connection) => {
        const result = await connection.execute(
			`SELECT brand, MAX(price) AS max_price
			 FROM KEYBOARD
             GROUP BY brand
             ORDER BY brand`
		);

        return result.rows.map((row) => ({
            brand: row.BRAND,
            maxPrice: row.MAX_PRICE,
        }));
    }).catch((err) =>  {
        return { success: false, error: err.message };
    });
};

export const getAvgPriceByBrand = async () => {
    return await withOracleDB(async (connection) => {
        const result = await connection.execute(
			`SELECT brand, ROUND(AVG(price), 2) AS avg_price
			 FROM KEYBOARD
             GROUP BY brand
             ORDER BY brand`
		);

        return result.rows.map((row) => ({
            brand: row.BRAND,
            avgPrice: row.AVG_PRICE,
        }));
    }).catch((err) =>  {
        return { success: false, error: err.message };
    });
};

export const getSizeCount = async () => {
    return await withOracleDB(async (connection) => {
        const result = await connection.execute(
			`SELECT "size", COUNT(*) AS size_count
			 FROM KEYBOARDSIZE
             GROUP BY "size"
             ORDER BY "size"`
		);

        return result.rows.map((row) => ({
            keyboardSize: row.size,
            count: row.SIZE_COUNT,
        }));
    }).catch((err) =>  {
        return { success: false, error: err.message };
    });
};

export const getKeyboardCountByCuration = async () => {
    return await withOracleDB(async (connection) => {
        const result = await connection.execute(
            `SELECT CurationId, COUNT(*) AS keyboard_count
            FROM CURATIONITEM
            GROUP BY CurationId
            ORDER BY CurationId`
        );

        return result.rows.map((row) => ({
            curationId: row.CURATIONID,
            keyboardCount: row.KEYBOARD_COUNT,
        }));
    }).catch((err) =>  {
        return { success: false, error: err.message };
    });
};