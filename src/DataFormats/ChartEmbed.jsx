// import { Chart } from "chart.js/auto";
// import { Bar, Doughnut, Line, Pie ,} from "react-chartjs-2";

// // Sample props.chartData format matches Chart.js expectations
// function ChartEmbed({ chartData }) {

//   return (
//     <div class="bg-gray-200 text-xl p-5 min-w-2xl items-center mx-auto">
//       <h4 class="text-xl font-medium text-center">Charts</h4>
//       <div></div>
//       <Column data={chartData} />
//     </div>
//   );
// }

// export default ChartEmbed;

//////////////////////////////////////

import React, { useState } from "react";
import { Chart } from "chart.js/auto";
import { Bar, Doughnut, Line, Pie } from "react-chartjs-2";

// Note: Geospatial maps require a different library (like react-leaflet or d3-geo)
// and a different data structure. The code below provides a placeholder.

// A utility function to generate a random hex color
const getRandomColor = () => {
  const letters = "0123456789ABCDEF";
  let color = "#";
  for (let i = 0; i < 6; i++) {
    color += letters[Math.floor(Math.random() * 16)];
  }
  return color;
};

// A utility function to generate a unique array of colors for the dataset
const generateRandomColors = (count) => {
  const colors = [];
  for (let i = 0; i < count; i++) {
    colors.push(getRandomColor());
  }
  return colors;
};

function ChartEmbed({ chartData }) {
  // Use state to manage the selected chart type. Default is 'Line'.
  const [chartType, setChartType] = useState("Line");
  // A helper function to dynamically render the chart based on the selected type.
  const renderChart = () => {
    const areaChartData = {
      ...chartData,
      datasets: chartData.datasets.map((dataset) => ({
        ...dataset,
        fill: true,
      })),
    };

    const lineChartData = {
      ...chartData,
      datasets: chartData.datasets.map((dataset) => ({
        ...dataset,
        fill: false,
      })),
    };

    // Get the number of data points from the first dataset
    const dataCount = chartData.datasets[0].data.length;

    // Dynamically generate a color array for pie and doughnut charts
    const dynamicColors = generateRandomColors(dataCount);

    // Create a new dataset object for Pie and Doughnut charts
    const pieDoughnutData = {
      ...chartData,
      datasets: chartData.datasets.map((dataset) => ({
        ...dataset,
        backgroundColor: dynamicColors,
        // Also provide hover colors for a better user experience
        hoverBackgroundColor: dynamicColors,
        // We'll also remove the border color for a cleaner pie chart look
        borderColor: "#ffffffff",
        borderWidth: 0.5,
      })),
    };

    switch (chartType) {
      case "Bar":
        return <Bar data={chartData} />;
      case "Doughnut":
        return <Doughnut data={pieDoughnutData} />;
      case "Pie":
        return <Pie data={pieDoughnutData} />;
      case "Area":
        // An Area chart is a Line chart with the 'fill' property set to true.
        return <Line data={areaChartData} />;

      case "Line":
      default:
        // Default to Line chart. We also ensure that the fill property is false
        // for the standard line chart.
        return <Line data={lineChartData} />;
    }
  };

  return (
    <div className="bg-white p-4 rounded-lg max-w-full">
      <div className="flex flex-col sm:flex-row items-center justify-between mb-4">
        <h4 className="text-xl font-bold text-gray-800 mb-2 sm:mb-0">
          {chartType} Visualization
        </h4>
        <div className="w-full sm:w-auto">
          <label htmlFor="chart-type-select" className="sr-only">
            Select chart type
          </label>
          <select
            id="chart-type-select"
            value={chartType}
            onChange={(e) => setChartType(e.target.value)}
            className="w-full sm:w-48 p-2 border border-gray-300 rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
          >
            <option value="Line">Line</option>
            <option value="Bar">Bar</option>
            <option value="Pie">Pie</option>
            <option value="Doughnut">Doughnut</option>
            <option value="Area">Area</option>
          </select>
        </div>
      </div>
      <div className="w-sm h-sm md:min-h-[400px]  md:min-w-[768px] ">
        {renderChart()}
      </div>
    </div>
  );
}

export default ChartEmbed;
