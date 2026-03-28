import { useState, useEffect } from "react";
import { getCommunities } from "@/api/communities.js";
import { Card } from "@/components/Card";

export default function Page() {
  const [communities, setCommunities] = useState([]);

  useEffect(() => {
    const fetchCommunities = async () => {
      const response = await getCommunities();
      setCommunities(response.data);
    };

    fetchCommunities();
  }, []);

  return (
    <div>
      Communities here!
      {communities.map(c => (
        <Card
        title={c.name}
        text={c.description}
        link={"/communities"}
        />
      ))}
    </div>
  );
}