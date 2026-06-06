
$(function () {
echarts_1();
echarts_2();
echarts_4();
echarts_31();
echarts_32();
echarts_33();
echarts_5();
echarts_6();

function echarts_1() {
    // 基于准备好的dom，初始化echarts实例
    var myChart = echarts.init(document.getElementById('echart1'));

    //发送ajax请求获取后端服务器的数据
    $.ajax({
        url: "http://127.0.0.1:8000/lstm/red_number_top10",
        type: "GET",
        dataType: "json",
        success: function (data) {
            //console.log(data.data)
            //获取的是data数据，而不是整个数据
            res = data.data
            if (Array.isArray(res) && res.length > 0) {
                var xData = [];
                var yData = [];
                res.forEach(function (item) {
                    xData.push(item.number);
                    yData.push(item.count)
                })
            }
            //console.log(xData)
            option = {
                //  backgroundColor: '#00265f',
                tooltip: {
                    trigger: 'axis',
                    axisPointer: {
                        type: 'shadow'
                    }
                },
                grid: {
                    left: '0%',
                    top: '10px',
                    right: '0%',
                    bottom: '4%',
                    containLabel: true
                },

                xAxis: [{   //x轴
                    type: 'category',
                    //x轴的数据
                    data:xData,
                    axisLine: {
                        show: true,
                        lineStyle: {
                            color: "rgba(255,255,255,.1)",
                            width: 1,
                            type: "solid"
                        },
                    },

                    axisTick: {
                        show: false,
                    },
                    axisLabel: {
                        interval: 0,
                        // rotate:50,
                        show: true,
                        splitNumber: 15,
                        textStyle: {
                            color: "rgba(255,255,255,.6)",
                            fontSize: '12',
                        },
                    },
                }],

                yAxis: [{ //y轴
                    type: 'value',
                    axisLabel: {
                        //formatter: '{value} %'
                        show: true,
                        textStyle: {
                            color: "rgba(255,255,255,.6)",
                            fontSize: '12',
                        },
                    },
                    axisTick: {
                        show: false,
                    },
                    axisLine: {
                        show: true,
                        lineStyle: {
                            color: "rgba(255,255,255,.1	)",
                            width: 1,
                            type: "solid"
                        },
                    },
                    splitLine: {
                        lineStyle: {
                            color: "rgba(255,255,255,.1)",
                        }
                    }
                }],
                series: [
                    {
                        type: 'bar',
                        //y轴数据
                        data: yData,
                        barWidth: '25%', //柱子宽度
                        // barGap: 1, //柱子之间间距
                        itemStyle: {
                            normal: {
                                color: '#2f89cf',
                                opacity: 1,
                                barBorderRadius: 5,
                            }
                        }
                    }

                ]
            };

            // 使用刚指定的配置项和数据显示图表。
            myChart.setOption(option);
            window.addEventListener("resize", function () {
                myChart.resize();
            });
        }
    })
}


function echarts_2() {
    // 基于准备好的dom，初始化echarts实例
    var myChart = echarts.init(document.getElementById('echart2'));
    $.ajax({
        url: "http://127.0.0.1:8000/lstm/blue_number_top7/",
        type: "GET",
        dataType: "json",
        success: function (data) {
            res = data.data
            if (Array.isArray(res) && res.length > 0) {
                var xData = [];
                var yData = [];
                res.forEach(function (item) {
                    xData.push(item.number)
                    yData.push(item.count)
                });
            }


            option = {
                //  backgroundColor: '#00265f',
                tooltip: {
                    trigger: 'axis',
                    axisPointer: {type: 'shadow'}
                },
                grid: {
                    left: '0%',
                    top: '10px',
                    right: '0%',
                    bottom: '4%',
                    containLabel: true
                },
                xAxis: [{
                    type: 'category',
                    data: xData,
                    axisLine: {
                        show: true,
                        lineStyle: {
                            color: "rgba(255,255,255,.1)",
                            width: 1,
                            type: "solid"
                        },
                    },

                    axisTick: {
                        show: false,
                    },
                    axisLabel: {
                        interval: 0,
                        // rotate:50,
                        show: true,
                        splitNumber: 15,
                        textStyle: {
                            color: "rgba(255,255,255,.6)",
                            fontSize: '12',
                        },
                    },
                }],
                yAxis: [{
                    type: 'value',
                    axisLabel: {
                        //formatter: '{value} %'
                        show: true,
                        textStyle: {
                            color: "rgba(255,255,255,.6)",
                            fontSize: '12',
                        },
                    },
                    axisTick: {
                        show: false,
                    },
                    axisLine: {
                        show: true,
                        lineStyle: {
                            color: "rgba(255,255,255,.1	)",
                            width: 1,
                            type: "solid"
                        },
                    },
                    splitLine: {
                        lineStyle: {
                            color: "rgba(255,255,255,.1)",
                        }
                    }
                }],
                series: [
                    {

                        type: 'bar',
                        data: yData,
                        barWidth: '35%', //柱子宽度
                        // barGap: 1, //柱子之间间距
                        itemStyle: {
                            normal: {
                                color: '#27d08a',
                                opacity: 1,
                                barBorderRadius: 5,
                            }
                        }
                    }

                ]
            };

            // 使用刚指定的配置项和数据显示图表。
            myChart.setOption(option);
            window.addEventListener("resize", function () {
                myChart.resize();
            });
        }
    })
}
function echarts_5() {
    // 基于准备好的dom，初始化echarts实例
    var myChart = echarts.init(document.getElementById('echart5'));

    // 发送请求获取LSTM预测结果
    $.ajax({
        url: "http://127.0.0.1:8000/lstm/LSTM_model_data/",
        type: "GET",
        dataType: "json",
        success: function (data) {
            var res = data.data;

            // 准备数据
            var xData = ['红1', '红2', '红3', '红4', '红5', '红6', '蓝7'];
            var yData = [
                res.红1, res.红2, res.红3, res.红4, res.红5, res.红6, res.蓝7
            ];

            // 定义颜色 - 红球用红色系，蓝球用蓝色系
            var colorList = [
                {type: 'linear', x: 0, y: 0, x2: 0, y2: 1, colorStops: [{offset: 0, color: '#FF6B6B'}, {offset: 1, color: '#FF5252'}]},
                {type: 'linear', x: 0, y: 0, x2: 0, y2: 1, colorStops: [{offset: 0, color: '#FF8E53'}, {offset: 1, color: '#FF7043'}]},
                {type: 'linear', x: 0, y: 0, x2: 0, y2: 1, colorStops: [{offset: 0, color: '#FFA726'}, {offset: 1, color: '#FF9800'}]},
                {type: 'linear', x: 0, y: 0, x2: 0, y2: 1, colorStops: [{offset: 0, color: '#FFCA28'}, {offset: 1, color: '#FFC107'}]},
                {type: 'linear', x: 0, y: 0, x2: 0, y2: 1, colorStops: [{offset: 0, color: '#C5E1A5'}, {offset: 1, color: '#8BC34A'}]},
                {type: 'linear', x: 0, y: 0, x2: 0, y2: 1, colorStops: [{offset: 0, color: '#81D4FA'}, {offset: 1, color: '#29B6F6'}]},
                {type: 'linear', x: 0, y: 0, x2: 0, y2: 1, colorStops: [{offset: 0, color: '#1E88E5'}, {offset: 1, color: '#1565C0'}]}
            ];

            option = {
                backgroundColor: 'transparent',
                title: {
                    text: '下期双色球预测结果',
                    left: 'center',
                    textStyle: {
                        color: '#fff',
                        fontSize: 16,
                        fontWeight: 'bold'
                    }
                },
                tooltip: {
                    trigger: 'axis',
                    axisPointer: {
                        type: 'shadow',
                        shadowStyle: {
                            color: 'rgba(0, 0, 0, 0.1)'
                        }
                    },
                    backgroundColor: 'rgba(255, 255, 255, 0.9)',
                    textStyle: {
                        color: '#333',
                        fontSize: 12
                    },
                    borderRadius: 6,
                    padding: 10,
                    formatter: function(params) {
                        var ballType = params[0].axisValue;
                        var value = params[0].value;
                        var color = ballType === '蓝7' ? '蓝色球' : '红色球';
                        return ballType + ': ' + value + '<br/>类型: ' + color;
                    }
                },
                grid: {
                    left: '5%',
                    top: '20%',
                    right: '5%',
                    bottom: '10%',
                    containLabel: true
                },
                xAxis: [{
                    type: 'category',
                    data: xData,
                    axisLine: {
                        show: true,
                        lineStyle: {
                            color: "rgba(255,255,255,.3)",
                            width: 1
                        },
                    },
                    axisTick: {
                        show: false,
                    },
                    axisLabel: {
                        interval: 0,
                        show: true,
                        textStyle: {
                            color: "rgba(255,255,255,.9)",
                            fontSize: '13',
                            fontWeight: '500'
                        },
                        margin: 10
                    },
                }],
                yAxis: [{
                    type: 'value',
                    min: 0,
                    max: 35,
                    axisLabel: {
                        show: true,
                        textStyle: {
                            color: "rgba(255,255,255,.8)",
                            fontSize: '12',
                        },
                        formatter: '{value}'
                    },
                    axisTick: {
                        show: false,
                    },
                    axisLine: {
                        show: true,
                        lineStyle: {
                            color: "rgba(255,255,255,.3)",
                            width: 1
                        },
                    },
                    splitLine: {
                        lineStyle: {
                            color: "rgba(255,255,255,.1)",
                            type: 'dashed'
                        }
                    }
                }],
                series: [{
                    type: 'bar',
                    data: yData,
                    barWidth: '45%',
                    itemStyle: {
                        normal: {
                            color: function(params) {
                                return colorList[params.dataIndex];
                            },
                            opacity: 0.9,
                            barBorderRadius: [6, 6, 0, 0],
                            shadowColor: 'rgba(0, 0, 0, 0.3)',
                            shadowBlur: 8,
                            shadowOffsetY: 4
                        }
                    },
                    label: {
                        show: true,
                        position: 'top',
                        textStyle: {
                            color: 'rgba(255,255,255,0.95)',
                            fontSize: '14',
                            fontWeight: 'bold',
                            textShadow: '1px 1px 2px rgba(0,0,0,0.5)'
                        },
                        formatter: '{c}'
                    },
                    emphasis: {
                        itemStyle: {
                            opacity: 1,
                            shadowBlur: 12,
                            shadowOffsetY: 6
                        }
                    }
                }]
            };

            // 使用刚指定的配置项和数据显示图表
            myChart.setOption(option);
            window.addEventListener("resize", function () {
                myChart.resize();
            });
        },
        error: function(xhr, status, error) {
            console.error("获取预测数据失败:", error);
            // 可以在这里添加错误处理，比如显示一个提示信息
        }
    });
}
	
function echarts_4() {
        // 基于准备好的dom，初始化echarts实例
        var myChart = echarts.init(document.getElementById('echart4'));
    $.ajax({
        url: "http://127.0.0.1:8000/lstm/cold_hot_number/",
        type: "GET",
        dataType: "json",
        success: function (data) {
            var res = data.data;

            // 准备数据
            var xData = [];
            var coldData = [];
            var hotData = [];

            for (var i = 1; i <= 33; i++) {
                xData.push(i < 10 ? '0' + i : i.toString());

                if (res.冷号.includes(i)) {
                    coldData.push(1);  // 冷号值为1
                    hotData.push(0);   // 热号值为0
                } else {
                    coldData.push(0);  // 冷号值为0
                    hotData.push(1);   // 热号值为1
                }
            }

            option = {
                tooltip: {
                    trigger: 'axis',
                    axisPointer: {
                        lineStyle: {
                            color: '#dddc6b'
                        }
                    },
                    formatter: function(params) {
                        var number = parseInt(params[0].name);
                        var type = res.冷号.includes(number) ? '冷号' : '热号';
                        return '号码: ' + number + '<br/>类型: ' + type;
                    }
                },
                legend: {
                    top: '0%',
                    data: ['冷号', '热号'],
                    textStyle: {
                        color: 'rgba(255,255,255,.5)',
                        fontSize: '12',
                    }
                },
                grid: {
                    left: '10',
                    top: '30',
                    right: '10',
                    bottom: '10',
                    containLabel: true
                },
                xAxis: [{
                    type: 'category',
                    boundaryGap: false,
                    axisLabel: {
                        textStyle: {
                            color: "rgba(255,255,255,.6)",
                            fontSize: 12,
                        },
                    },
                    axisLine: {
                        lineStyle: {
                            color: 'rgba(255,255,255,.2)'
                        }
                    },
                    data: xData
                }],
                yAxis: [{
                    type: 'value',
                    axisTick: { show: false },
                    axisLine: {
                        lineStyle: {
                            color: 'rgba(255,255,255,.1)'
                        }
                    },
                    axisLabel: {
                        textStyle: {
                            color: "rgba(255,255,255,.6)",
                            fontSize: 12,
                        },
                    },
                    splitLine: {
                        lineStyle: {
                            color: 'rgba(255,255,255,.1)'
                        }
                    }
                }],
                series: [
                    {
                        name: '冷号',
                        type: 'line',
                        smooth: true,
                        symbol: 'circle',
                        symbolSize: 6,
                        showSymbol: true,
                        lineStyle: {
                            normal: {
                                color: '#ff6b6b', // 冷色-红色
                                width: 2
                            }
                        },
                        itemStyle: {
                            normal: {
                                color: '#ff6b6b',
                                borderColor: 'rgba(255,107,107, .2)',
                                borderWidth: 8
                            }
                        },
                        data: coldData
                    },
                    {
                        name: '热号',
                        type: 'line',
                        smooth: true,
                        symbol: 'circle',
                        symbolSize: 6,
                        showSymbol: true,
                        lineStyle: {
                            normal: {
                                color: '#4ecdc4', // 热色-青色
                                width: 2
                            }
                        },
                        itemStyle: {
                            normal: {
                                color: '#4ecdc4',
                                borderColor: 'rgba(78,205,196, .2)',
                                borderWidth: 8
                            }
                        },
                        data: hotData
                    }
                ]
            };

            myChart.setOption(option);
            window.addEventListener("resize", function () {
                myChart.resize();
            });
        }
    });
}

function echarts_6(){
    const myChart = echarts.init(document.getElementById('echart6'));
    myChart.showLoading();

    $.getJSON("http://127.0.0.1:8000/lstm/red_number_bottom5/")
        .done(res => {
            myChart.hideLoading();
            if (res.code !== 200) return;

            // 后端已升序，直接按顺序映射到 5 圈
            const list  = res.data;          // 0→红1(内) ... 4→红5(外)
            const total = list.reduce((s,d)=>s+d.count,0);
            const color = ['#0f63d6','#0f78d6','#0f8cd6','#0fa0d6','#0fb4d6'];

            const series = list.map((d,i)=>{
                const rIn  = 20 + i*9;
                const rOut = 20 + (i+1)*9;
                return {
                    name: `红${i+1}`,
                    type: 'pie',
                    clockWise:false,
                    hoverAnimation:false,
                    center:['50%','42%'],
                    radius:[`${rIn}%`,`${rOut}%`],
                    itemStyle:{normal:{label:{show:false},labelLine:{show:false}}},
                    data:[
                        {value:d.count, name:d.number, itemStyle:{color:color[i]}},
                        {value:total-d.count, name:'invisible', tooltip:{show:false}, itemStyle:{normal:{color:'rgba(255,255,255,.05)'},emphasis:{color:'rgba(0,0,0,0)'}}}
                    ]
                };
            });

            myChart.setOption({
                tooltip:{
                    show:true,
                    formatter: p=> p.name==='invisible'?'':`${p.seriesName}<br/>号码 ${p.name}: ${p.value} 次`
                },
                legend:{
                    bottom:'3%', itemWidth:10, itemHeight:10, itemGap:12,
                    textStyle:{color:'rgba(255,255,255,.6)'},
                    data:['红1','红2','红3','红4','红5']
                },
                series
            });
        })
        .fail(()=>myChart.hideLoading());

    window.addEventListener('resize', ()=>myChart.resize());
}

function echarts_31() {
    // 基于准备好的dom，初始化echarts实例
    var myChart = echarts.init(document.getElementById('fb1'));
    $.ajax({
        url: "http://127.0.0.1:8000/lstm/red_number_odd_even/",
        type: "GET",
        dataType: "json",
        success: function (data) {
            res = data.data

            option = {

                title: [{
                    text: '红球奇偶分布',
                    left: 'center',
                    textStyle: {
                        color: '#fff',
                        fontSize: '16'
                    }

                }],
                tooltip: {
                    trigger: 'item',
                    formatter: "{a} <br/>{b}: {c} ({d}%)",
                    position: function (p) {   //其中p为当前鼠标的位置
                        return [p[0] + 10, p[1] - 10];
                    }
                },
                legend: {

                    top: '70%',
                    itemWidth: 10,
                    itemHeight: 10,
                    data: ['奇数', '偶数',],
                    textStyle: {
                        color: 'rgba(255,255,255,.5)',
                        fontSize: '12',
                    }
                },
                series: [
                    {
                        name: '红球奇偶分布',
                        type: 'pie',
                        center: ['50%', '42%'],
                        radius: ['40%', '60%'],
                        color: ['#065aab', '#066eab'],
                        label: {show: false},
                        labelLine: {show: false},
                        data: [
                            {value: res.奇数数量, name: '奇数'},
                            {value: res.偶数数量, name: '偶数'},

                        ]
                    }
                ]
            };

            // 使用刚指定的配置项和数据显示图表。
            myChart.setOption(option);
            window.addEventListener("resize", function () {
                myChart.resize();
            });
        }
    })
}

function echarts_32() {
        // 基于准备好的dom，初始化echarts实例
       var myChart = echarts.init(document.getElementById('fb2'));

    $.ajax({
        url: "http://127.0.0.1:8000/lstm/number_winners/",
        type: "GET",
        dataType: "json",
        success: function (data) {
            if (data.code === 200 && data.data) {
                var chartData = transformWinnerData(data.data);

                option = {
                    title: [{
                        text: data.title || '中奖人数分布',
                        left: 'center',
                        textStyle: {
                            color: '#fff',
                            fontSize: '16'
                        }
                    }],
                    tooltip: {
                        trigger: 'item',
                        formatter: function(params) {
                            return params.seriesName + '<br/>' +
                                   params.name + ': ' +
                                   params.value + '期 (' +
                                   params.percent + '%)';
                        },
                        position: function(p) {
                            return [p[0] + 10, p[1] - 10];
                        }
                    },
                    legend: {
                        top: '70%',
                        itemWidth: 10,
                        itemHeight: 10,
                        data: chartData.legendData,
                        textStyle: {
                            color: 'rgba(255,255,255,.5)',
                            fontSize: '12',
                        }
                    },
                    series: [{
                        name: '中奖人数分布',
                        type: 'pie',
                        center: ['50%', '42%'],
                        radius: ['40%', '60%'],
                        color: ['#065aab', '#066eab', '#0682ab', '#0696ab', '#06a0ab', '#06b4ab', '#06c8ab', '#06dcab', '#06f0ab'],
                        label: {
                            show: true,
                            formatter: '{b}: {c}期\n({d}%)',
                            color: '#fff',
                            fontSize: 12
                        },
                        labelLine: {
                            show: true,
                            length: 10,
                            length2: 15
                        },
                        emphasis: {
                            itemStyle: {
                                shadowBlur: 10,
                                shadowOffsetX: 0,
                                shadowColor: 'rgba(0, 0, 0, 0.5)'
                            }
                        },
                        data: chartData.seriesData
                    }]
                };

                // 使用刚指定的配置项和数据显示图表
                myChart.setOption(option);
            } else {
                console.error('数据获取失败:', data.msg);
                setDefaultChart_32(myChart);
            }
        },
        error: function(xhr, status, error) {
            console.error('请求失败:', error);
            setDefaultChart_32(myChart);
        }
    });

    window.addEventListener("resize", function() {
        myChart.resize();
    });
}

function transformWinnerData(apiData) {
    // 根据实际API数据结构进行转换
    var legendData = ['小于10人', '10-20人', '大于20人'];
    var seriesData = [
        {
            value: apiData['中奖人数小于10的期数'] || 0,
            name: '小于10人',
            // 可以添加额外的数据属性，用于自定义tooltip
            percent: apiData['小于10的比例'] || 0
        },
        {
            value: apiData['中奖人数大于10小于20的期数'] || 0,
            name: '10-20人',
            percent: apiData['大于10小于20的比例'] || 0
        },
        {
            value: apiData['中奖人数大于20的期数'] || 0,
            name: '大于20人',
            percent: apiData['大于20的比例'] || 0
        }
    ];

    return {
        legendData: legendData,
        seriesData: seriesData
    };
}

function setDefaultChart_32(myChart) {
    // 使用实际数据的默认值
    var defaultOption = {
        title: [{
            text: '中奖人数分布',
            left: 'center',
            textStyle: {
                color: '#fff',
                fontSize: '16'
            }
        }],
        tooltip: {
            trigger: 'item',
            formatter: function(params) {
                return params.seriesName + '<br/>' +
                       params.name + ': ' +
                       params.value + '期 (' +
                       params.percent + '%)';
            },
            position: function(p) {
                return [p[0] + 10, p[1] - 10];
            }
        },
        legend: {
            top: '70%',
            itemWidth: 10,
            itemHeight: 10,
            data: ['小于10人', '10-20人', '大于20人'],
            textStyle: {
                color: 'rgba(255,255,255,.5)',
                fontSize: '12',
            }
        },
        series: [{
            name: '中奖人数分布',
            type: 'pie',
            center: ['50%', '42%'],
            radius: ['40%', '60%'],
            color: ['#065aab', '#066eab', '#0682ab'],
            label: {
                show: true,
                formatter: '{b}: {c}期\n({d}%)',
                color: '#fff',
                fontSize: 12
            },
            labelLine: {
                show: true,
                length: 10,
                length2: 15
            },
            emphasis: {
                itemStyle: {
                    shadowBlur: 10,
                    shadowOffsetX: 0,
                    shadowColor: 'rgba(0, 0, 0, 0.5)'
                }
            },
            data: [
                { value: 2555, name: '小于10人' },
                { value: 556, name: '10-20人' },
                { value: 211, name: '大于20人' }
            ]
        }]
    };

    myChart.setOption(defaultOption);
}

// 如果需要显示统计摘要，可以添加这个函数
function displayWinnerStats(apiData) {
    var statsHtml = `
        <div class="stats-summary">
            <h4>统计摘要</h4>
            <p>总期数: ${apiData['中奖人数小于10的期数'] + apiData['中奖人数大于10小于20的期数'] + apiData['中奖人数大于20的期数']}</p>
            <p>小于10人: ${apiData['中奖人数小于10的期数']}期 (${apiData['小于10的比例']}%)</p>
            <p>10-20人: ${apiData['中奖人数大于10小于20的期数']}期 (${apiData['大于10小于20的比例']}%)</p>
            <p>大于20人: ${apiData['中奖人数大于20的期数']}期 (${apiData['大于20的比例']}%)</p>
        </div>
    `;

    // 将统计信息插入到页面中
    var statsContainer = document.getElementById('stats-container');
    if (statsContainer) {
        statsContainer.innerHTML = statsHtml;
    }
}

function echarts_33() {
    // 基于准备好的dom，初始化echarts实例
    var myChart = echarts.init(document.getElementById('fb3'));

    // 发送ajax请求获取后端服务器的数据
    $.ajax({
        url: "http://127.0.0.1:8000/lstm/winning_number_odd_even",
        type: "GET",
        dataType: "json",
        success: function (data) {
            // 只获取data部分的数据
            var res = data.data;

            // 只获取数值数据
            var odd_numbers = res.odd_number;    // 11808
            var even_numbers = res.even_number;  // 11446

            option = {
                title: [{
                    text: '中奖号码奇偶比',
                    left: 'center',
                    textStyle: {
                        color: '#fff',
                        fontSize: '16'
                    }
                }],
                tooltip: {
                    trigger: 'item',
                    formatter: "{a} <br/>{b}: {c} ({d}%)",
                    position: function (p) {
                        return [p[0] + 10, p[1] - 10];
                    }
                },
                legend: {
                    top: '70%',
                    itemWidth: 10,
                    itemHeight: 10,
                    data: ['奇数数量', '偶数数量'],
                    textStyle: {
                        color: 'rgba(255,255,255,.5)',
                        fontSize: '12',
                    }
                },
                series: [
                    {
                        name: '奇偶比',
                        type: 'pie',
                        center: ['50%', '42%'],
                        radius: ['40%', '60%'],
                        color: ['#065aab', '#06f0ab'],
                        label: {show: false},
                        labelLine: {show: false},
                        // 只使用数值数据
                        data: [
                            {value: odd_numbers, name: '奇数数量'},
                            {value: even_numbers, name: '偶数数量'}
                        ]
                    }
                ]
            };

            // 在AJAX成功回调中设置图表选项
            myChart.setOption(option);
        },
        error: function (xhr, status, error) {
            console.error('AJAX请求失败:', error);
        }
    });

    // 窗口调整大小时重绘图表
    window.addEventListener("resize", function(){
        myChart.resize();
    });
}


})



		
		
		


		









