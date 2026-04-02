import { useEffect, useState } from "react";
import { 
    maxPriceByBrand, 
    minPriceByBrand, 
    avgPriceByBrand 
} from "@/services/keyboardService";

export default function Page() {
    const [stats, setStats] = useState([]);

    useEffect(() => {
        const initPage = async () => {
            try {
                const minRes = await minPriceByBrand();
                const avgRes = await avgPriceByBrand();
                const maxRes = await maxPriceByBrand();

                const combinedRes = minRes.map((row, i) => {
                    return {
                        brand: row.brand,
                        min_price: row.minPrice,
                        avg_price: avgRes[i].avgPrice,
                        max_price: maxRes[i].maxPrice,
                    }
                });

                setStats(combinedRes);
            } catch (err) {
                console.log("error: ", err.message);
            }
        };

        initPage();
        console.log(stats);
    }, []);

    return (
        <div className="container mt-5">
            <h4 className="mb-4">Keyboard Price Statistics by Brand</h4>
            
            <div>
                <table className="table table-striped border">
                    <thead className="table-dark">
                        <tr>
                            <th>Brand</th>
                            <th>Minimium Price</th>
                            <th>Average Price</th>
                            <th>Maximum Price</th>
                        </tr>
                    </thead>
                    <tbody>
                        {stats.map((row, i) => (
                            <tr key={i}>
                                <td>{row.brand}</td>
                                <td className="text-info">${row.min_price}</td>
                                <td className="text-info">${row.avg_price}</td>
                                <td className="text-info">${row.max_price}</td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
            <a className="btn btn-secondary" href="/keyboards"> Back </a>
        </div>
    );
};