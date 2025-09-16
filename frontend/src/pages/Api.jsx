import axios from "axios";
import React, { useState } from "react";

function Api({file}) {
  const [data, setData] = useState(null);

  const fetchApi = async () => {
    const response = await axios.get("/api/data");
    setData(response.data.users);
    console.log("Response from API:", response.data);
  };


  return (
    <>
      <h1>Testing {data}</h1>
      <div className="btn btn-primary" onClick={fetchApi}>
        click me
      </div>
    </>
  );
}

export default Api;
