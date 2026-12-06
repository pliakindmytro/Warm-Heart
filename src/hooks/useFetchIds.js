import { useEffect, useState } from "react";

export default function useFetchIds(ids) {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    async function fetchLastViewed() {
      try {
        setLoading(true);
        const products = await Promise.all(
          ids.map((id) =>
            fetch(`http://localhost:3001/products/${id}`).then((res) => {
              if (!res.ok) throw new Error("Product not found");
              return res.json();
            }),
          ),
        );

        setData(products);
      } catch (error) {
        console.error(error);
      } finally {
        setLoading(false);
      }
    }

    if (ids.length) {
      fetchLastViewed();
    } else {
      setData([]);
    }
  }, [ids]);

  return [data, loading];
}
