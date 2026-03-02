import { useState, useEffect } from "react";
import axios from "axios";

function UserDetails(url) {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await axios.get(url);
        setData(response.data);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, [url]);

  return { data, loading, error };
}

// userdetails  mai url user.jsx mai jo userdetail call kiya usmai url pass kiya gaya tha usimasai aa raha hai
// sara kam karnai kai baad return ho jayega  phir call kai baad sai user.jsx ka coad chalega
export default UserDetails;