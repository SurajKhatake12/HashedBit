import React, { useEffect, useState } from "react";
import "./IPLTable.css";

function IPLTable() {
  const [teams, setTeams] = useState([]);

  useEffect(() => {
    fetch("https://my-json-server.typicode.com/FreSauce/json-ipl/data")
      .then((response) => response.json())
      .then((data) => {
        // Sort by NRR (Ascending)
        const sortedData = data.sort(
          (a, b) => parseFloat(a.NRR) - parseFloat(b.NRR)
        );
        setTeams(sortedData);
      })
      .catch((error) => console.error("Error:", error));
  }, []);

  return (
    <div className="table-container">
      <h2>IPL 2022 Points Table (Sorted by NRR)</h2>

      <table>
        <thead>
          <tr>
            <th>Team</th>
            <th>Matches</th>
            <th>Won</th>
            <th>Lost</th>
            <th>Points</th>
            <th>NRR</th>
          </tr>
        </thead>
        <tbody>
          {teams.map((team, index) => (
            <tr key={index}>
              <td>{team.Team}</td>
              <td>{team.Matches}</td>
              <td>{team.Won}</td>
              <td>{team.Lost}</td>
              <td>{team.Points}</td>
              <td>{team.NRR}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default IPLTable;
