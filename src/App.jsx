import Document from "./DocumentTiny.jsx";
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

  //oberver
  const element = document.getElementById("root");

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("reveal");
          observer.unobserve();
        }
      });
    },
    { threshold: 0.2 }
  );

  useEffect(() => {

    // setting up the observer
    observer.observe(element);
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
    <div class="bg-white rounded-lg bg-gray-300 flex flex-col lg:flex-row justify-center gap-5 p-4">
      <div class="bg-white w-full rounded-md">
        <Document />
        {test ? (
          <ChartEmbed chartData={sampleChartData} />
        ) : (
          <p>Loading chart…</p>
        )}
      </div>
      <div class="bg-white w-full rounded-md">
        {test ? (
          <TableEmbed headers={sampleHeaders} rows={sampleRows} />
        ) : (
          <p>Loading table…</p>
        )}

        {test ? <MapEmbed mapUrl={sampleMapUrl} /> : <p>Loading map…</p>}
      </div>
    </div>
  );
}

export default App;
