import React, { useMemo } from "react";
import ReactECharts from "echarts-for-react";

const MealPieChart = ({ data = [] }) => {
  const option = useMemo(() => ({
    title: { 
      text: "Meal Calorie Breakdown", 
      left: "center",
      textStyle: {
        fontSize: 18,
        fontWeight: "bold"
      }
    },
    tooltip: { 
      trigger: "item",
      formatter: "{a} <br/>{b}: {c} calories ({d}%)"
    },
    legend: {
      orient: "vertical",
      left: "left",
      top: "middle",
      textStyle: {
        fontSize: 12,
        fontWeight: "bold",
        color: "#2c3e50"
      },
      itemGap: 15
    },
    series: [
      {
        name: "Calories by Meal",
        type: "pie",
        radius: ["40%", "70%"],
        center: ["60%", "50%"],
        data: data.length > 0 ? data : [
          { value: 1200, name: "Breakfast", itemStyle: { color: "#ff6b6b" } },
          { value: 800, name: "Lunch", itemStyle: { color: "#4ecdc4" } },
          { value: 1000, name: "Dinner", itemStyle: { color: "#45b7d1" } },
          { value: 400, name: "Snacks", itemStyle: { color: "#96ceb4" } }
        ],
        emphasis: {
          itemStyle: {
            shadowBlur: 10,
            shadowOffsetX: 0,
            shadowColor: "rgba(0, 0, 0, 0.5)"
          }
        },
        label: {
          show: true,
          formatter: "{b}: {d}%",
          fontSize: 12,
          fontWeight: "bold",
          color: "#2c3e50"
        },
        labelLine: {
          show: true,
          length: 15,
          length2: 10,
          lineStyle: {
            width: 1
          }
        }
      }
    ]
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

export default MealPieChart;
