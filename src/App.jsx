import Document from "./DocumentTiny.jsx";
import DataDocument from "./DataFormats/DataComponent.jsx";
import React, { useEffect, useState } from "react";
import ChartEmbed from "./DataFormats/ChartEmbed.jsx";
import TableEmbed from "./DataFormats/TableEmbed.jsx";
import MapEmbed from "./DataFormats/MapEmbed.jsx";
import {
  fetchChartData,
  fetchPivotTableData,
  fetchMapImage,
} from "./Dataformats/FetchData.jsx";

//import data
import {
  sampleChartData,
  sampleHeaders,
  sampleRows,
  sampleMapUrl,
} from "./DataFormats/sampleData.js";

function App() {
  const [chartData, setChartData] = useState(null);
  const [tableData, setTableData] = useState(null);
  const [mapUrl, setMapUrl] = useState("");

  useEffect(() => {
    // Replace with real IDs/queries once you have access
    fetchChartData("AbCdEfGh")
      .then((data) => setChartData(data))
      .catch(console.error);

    fetchPivotTableData("dimension=pe:LAST_3_MONTHS&dimension=dx:abc123,def456")
      .then((data) => setTableData(data))
      .catch(console.error);

    fetchMapImage("WXYz1234")
      .then((url) => setMapUrl(url))
      .catch(console.error);

    console.log("fetching multiple times");
  }, []);

  const test = true;
  return (
    <div class="bg-gray-200 rounded-lg bg-gray-300 flex flex-col items-center justify-center gap-5">
      <Document />
      <div>

        {test ? (
          <div className="bg-gray-50 font-sans antialiased rounded-lg overflow-hidden overflow-auto">
            <h1 className="text-2xl font-extrabold text-center text-gray-900 my-5">
              Dynamic Charting
            </h1>
            <ChartEmbed chartData={sampleChartData} />
          </div>
        ) : (
          <p>Loading chart…</p>
        )}
      </div>
      {test ? (
        <TableEmbed headers={sampleHeaders} rows={sampleRows} />
      ) : (
        <p>Loading table…</p>
      )}

      {test ? <MapEmbed mapUrl={sampleMapUrl} /> : <p>Loading map…</p>}
    </div>
  );
}

export default App;
