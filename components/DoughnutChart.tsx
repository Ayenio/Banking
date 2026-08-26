"use client";

import { ArcElement, Chart as ChartJS, Legend, Tooltip } from "chart.js";
import { Doughnut } from "react-chartjs-2";

ChartJS.register(ArcElement, Tooltip, Legend);

const DoughnutChart = ({ accounts }: DoughnutChartProps) => {

  const data = {
    // labels: accounts.map((account) => account.name),
    datasets: [
      {
        label: "Banks",
        // data: accounts.map((account) => account.currentBalance),
        data: [1250, 2500, 3750],
        backgroundColor: ["#0747b6", "#0066ff", "#121212"],
        // borderWidth: 0,
      },
    ],
    labels: ['Bank 1', 'Bank 2', 'Bank 3']
  };

  return <Doughnut
   data={data}
   options={{
    cutout: '60%' ,
    plugins: {
        legend: {
            display: false
        }
    }
   }}
   />;
};

export default DoughnutChart
