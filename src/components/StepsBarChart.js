import React, { useMemo } from "react";
import ReactECharts from "echarts-for-react";

const StepsBarChart = ({ data = [] }) => {
  const option = useMemo(() => ({
    title: { 
      text: "Steps Count by Day",
      left: "center",
      textStyle: {
        fontSize: 18,
        fontWeight: "bold"
      }
    },
    tooltip: { 
      trigger: "axis",
      formatter: function(params) {
        const point = params[0];
        return `${point.axisValue}: ${point.value.toLocaleString()} steps`;
      }
    },
    xAxis: {
      type: "category",
      data: data.map(item => item.day) || ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"],
      axisLabel: {
        rotate: 45
      }
    },
    yAxis: { 
      type: "value",
      name: "Steps",
      nameLocation: "middle",
      nameGap: 50,
      axisLabel: {
        formatter: "{value}"
      }
    },
    series: [
      {
        name: "Steps",
        type: "bar",
        data: data.map(item => item.steps) || [8000, 9500, 12000, 7000, 11000, 9000, 13000],
        itemStyle: {
          color: function(params) {
            // Color bars based on step count
            const value = params.value;
            if (value >= 10000) return "#82ca9d"; // Green for good days
            if (value >= 8000) return "#ffc658"; // Yellow for moderate days
            return "#ff6b6b"; // Red for low activity days
          }
        },
        markLine: {
          data: [
            { 
              yAxis: 10000, 
              name: "Daily Goal",
              lineStyle: { 
                type: "dashed", 
                color: "#2ecc71",
                width: 2
              },
              label: { 
                formatter: "10,000 steps", 
                position: "end",
                color: "#2ecc71",
                fontSize: 11,
                fontWeight: "bold",
                backgroundColor: "rgba(255, 255, 255, 0.9)",
                borderColor: "#2ecc71",
                borderWidth: 1,
                borderRadius: 4,
                padding: [3, 6],
                offset: [5, 0]
              }
            }
          ]
        }
      }
    ],
    grid: {
      left: "5%",
      right: "15%",
      bottom: "10%",
      top: "15%",
      containLabel: true
    }
  }), [data]);

  return (
    <div className="chart-container">
      <ReactECharts 
        option={option} 
        style={{ height: 400, width: "100%" }}
      />
    </div>
  );
};

export default StepsBarChart;
