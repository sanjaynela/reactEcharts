import React, { useMemo } from "react";
import ReactECharts from "echarts-for-react";

const CaloriesWeightComboChart = ({ data = [] }) => {
  const option = useMemo(() => ({
    title: { 
      text: "Calories vs Weight Trends",
      left: "center",
      textStyle: {
        fontSize: 18,
        fontWeight: "bold"
      }
    },
    tooltip: { 
      trigger: "axis",
      formatter: function(params) {
        let result = `${params[0].axisValue}<br/>`;
        params.forEach(param => {
          if (param.seriesName === "Calories") {
            result += `${param.marker}${param.seriesName}: ${param.value} calories<br/>`;
          } else {
            result += `${param.marker}${param.seriesName}: ${param.value} kg<br/>`;
          }
        });
        return result;
      }
    },
    legend: { 
      data: ["Calories", "Weight"],
      top: 30
    },
    xAxis: {
      type: "category",
      data: data.map(item => item.day) || ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"],
      axisLabel: {
        rotate: 45
      }
    },
    yAxis: [
      {
        type: "value",
        name: "Calories",
        nameLocation: "middle",
        nameGap: 50,
        position: "left"
      },
      {
        type: "value",
        name: "Weight (kg)",
        nameLocation: "middle",
        nameGap: 50,
        position: "right"
      }
    ],
    series: [
      {
        name: "Calories",
        type: "bar",
        yAxisIndex: 0,
        data: data.map(item => item.calories) || [2200, 2100, 2500, 2000, 2300, 2400, 1900],
        itemStyle: {
          color: "#5470c6"
        },
        markLine: {
          data: [
            { 
              yAxis: 2000, 
              name: "Calorie Target",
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
        }
      },
      {
        name: "Weight",
        type: "line",
        yAxisIndex: 1,
        data: data.map(item => item.weight) || [72, 71.8, 71.5, 71.2, 71.0, 70.8, 70.5],
        smooth: true,
        lineStyle: {
          color: "#91cc75",
          width: 3
        },
        itemStyle: {
          color: "#91cc75"
        },
        markLine: {
          data: [
            { 
              yAxis: 70, 
              name: "Weight Goal",
              lineStyle: { 
                type: "dashed", 
                color: "#2ecc71",
                width: 2
              },
              label: { 
                formatter: "70 kg", 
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

export default CaloriesWeightComboChart;
