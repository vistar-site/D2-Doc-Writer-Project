// dhisApi.js
const baseUrl = "https://play.dhis2.org/demo"; // replace with your DHIS2 instance URL
const headers = {
  "Content-Type": "application/json",
  // If you need Basic Auth:
  // 'Authorization': 'Basic ' + btoa('username:password'),
};

export async function fetchChartData(chartId) {
  // DHIS2’s analytics endpoint for charts returns a JSON payload
  const response = await fetch(`${baseUrl}/api/charts/${chartId}/data`, {
    headers,
  });
  if (!response.ok) throw new Error("Failed to load chart");
  const json = await response.json();

  // Transform json into Chart.js format:
  const labels = json.rows.map((r) => r[0]); // assume first column is category
  const data = json.rows.map((r) => Number(r[1])); // second column is value
  return {
    labels,
    datasets: [{ label: json.metaData.names[chartId], data, fill: false }],
  };
}

export async function fetchPivotTableData(analyticsQuery) {
  // Example analyticsQuery: 'dimension=pe:LAST_12_MONTHS&dimension=dx:abc123,def456'
  const response = await fetch(`${baseUrl}/api/analytics?${analyticsQuery}`, {
    headers,
  });
  if (!response.ok) throw new Error("Failed to load pivot table");
  const json = await response.json();

  // Build headers from json.headers, rows from json.rows
  const headers = json.headers.map((h) => h.name);
  const rows = json.rows;
  return { headers, rows };
}

export async function fetchMapImage(mapId) {
  // DHIS2 GIS module can return map images directly:
  const response = await fetch(`${baseUrl}/api/maps/${mapId}/data.png`, {
    headers,
  });
  if (!response.ok) throw new Error("Failed to load map");

  // response.url will be the direct image link after redirects
  return response.url;
}
