import React, { useMemo } from "react";
import ReactECharts from "echarts-for-react";

const CaloriesLineChart = ({ data = [], onChartClick }) => {
  const option = useMemo(() => ({
    title: { 
      text: "",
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
        return `${point.axisValue}: ${point.value} calories`;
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
      name: "Calories",
      nameLocation: "middle",
      nameGap: 50
    },
    series: [
      {
        name: "Calories",
        type: "line",
        data: data.map(item => item.calories) || [2200, 2100, 2500, 2000, 2300, 2400, 1900],
        smooth: true,
        lineStyle: {
          color: "#5470c6",
          width: 3
        },
        itemStyle: {
          color: "#5470c6"
        },
        areaStyle: {
          color: {
            type: "linear",
            x: 0,
            y: 0,
            x2: 0,
            y2: 1,
            colorStops: [
              { offset: 0, color: "rgba(84, 112, 198, 0.3)" },
              { offset: 1, color: "rgba(84, 112, 198, 0.1)" }
            ]
          }
        },
        markLine: {
          data: [
            { 
              yAxis: 2000, 
              name: "Target Max Calories",
              lineStyle: { 
                type: "dashed", 
                color: "#ff6b6b",
                width: 2
              },
              label: { 
                formatter: "2000 kcal", 
                position: "end",
                color: "#ff6b6b",
                fontSize: 11,
                fontWeight: "bold",
                backgroundColor: "rgba(255, 255, 255, 0.9)",
                borderColor: "#ff6b6b",
                borderWidth: 1,
                borderRadius: 4,
                padding: [3, 6],
                offset: [5, 0]
              }
            }
          ]
        },
        markPoint: {
          data: data
            .map((item, index) => item.isCheatMeal ? { 
              name: "Cheat Meal", 
              value: item.calories, 
              xAxis: index, 
              yAxis: item.calories,
              itemStyle: { 
                color: "#ff4757",
                borderColor: "#fff",
                borderWidth: 2
              },
              symbol: "pin",
              symbolSize: 25
            } : null)
            .filter(Boolean),
          label: { 
            formatter: "{b}", 
            position: "top",
            color: "#ff4757",
            fontSize: 10,
            fontWeight: "bold",
            backgroundColor: "rgba(255, 255, 255, 0.95)",
            borderColor: "#ff4757",
            borderWidth: 1,
            borderRadius: 4,
            padding: [3, 8],
            offset: [0, -15],
            show: true
          }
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
        onEvents={{
          click: onChartClick
        }}
      />
    </div>
  );
};

export default CaloriesLineChart;
