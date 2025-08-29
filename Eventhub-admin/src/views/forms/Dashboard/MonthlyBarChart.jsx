import { Box } from '@mui/system';
import React from 'react';
import ApexCharts from 'react-apexcharts';

const BarChart = ({ data }) => {
    const graphData = data?.revenue_graph_data;
    let months
    let totalAmounts
    let allAmountsZero
    if(Array.isArray(graphData))
    {
         months    = graphData?.map((item) => item?.date  ) || [];  
        totalAmounts = graphData?.map((item) => item?.totalRevenue) ;
         allAmountsZero = totalAmounts?.every(amount => amount === 0);
    }
   

    const options = {
        chart: {
            type: 'bar',
            stacked: false,
            toolbar: {
                show: false
            }
        },
        plotOptions: {
            bar: {
                horizontal: false,
                columnWidth: '45%'
            }
        },
        dataLabels: {
            enabled: false
        },
        xaxis: {
            categories: months,
            title: {
                text: 'Time Period'
            }
        },
        yaxis: [
            {
                title: {
                    text: 'Revenue Amount',
                },
                labels: {
                    formatter: function (value) {
                        // Format to integer if all amounts are zero, otherwise to 2 decimal places
                        return allAmountsZero ? `$${Math.round(value)}` : `$${value.toFixed(2)}`;
                    }
                }
            }
        ],
        series: [
            {
                name: 'Revenue Amount',
                data: totalAmounts
            }
        ],
        legend: {
            position: 'top'
        },
        fill: {
            opacity: 1
        },
        colors: ['#FFB74D'] 
    };

    return (
            <ApexCharts options={options} series={options?.series} type="bar" height={350} />

    );
};

export default BarChart;
