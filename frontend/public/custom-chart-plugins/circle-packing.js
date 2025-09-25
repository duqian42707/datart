function CirclePacking({ dHelper }) {
  const icon =
    '<?xml version="1.0" standalone="no"?><!DOCTYPE svg PUBLIC "-//W3C//DTD SVG 1.1//EN" "http://www.w3.org/Graphics/SVG/1.1/DTD/svg11.dtd"><svg t="1758096056195" class="icon" viewBox="0 0 1024 1024" version="1.1" xmlns="http://www.w3.org/2000/svg" p-id="5905" xmlns:xlink="http://www.w3.org/1999/xlink" width="200" height="200"><path d="M512 64C264.576 64 64 264.576 64 512s200.576 448 448 448 448-200.576 448-448A448 448 0 0 0 512 64z m240 224a112 112 0 1 1 0 224 112 112 0 0 1 0-224z m13.92-63.296A176.896 176.896 0 0 0 752 224c-50.688 0-98.88 21.92-132.224 60.096A256.32 256.32 0 0 0 441.6 134.752a379.36 379.36 0 0 1 324.288 89.952zM512 896a128 128 0 1 1 0-256 128 128 0 0 1 0 256z m-128-320a192 192 0 1 1 192-192 192.224 192.224 0 0 1-192 192z m-256-64a383.04 383.04 0 0 1 6.752-70.368 255.744 255.744 0 0 0 235.072 197.632 190.656 190.656 0 0 0-28.48 216.224A384.096 384.096 0 0 1 128 512z m554.624 343.488a191.456 191.456 0 0 0-133.696-275.84 256.64 256.64 0 0 0 61.216-75.776 175.616 175.616 0 0 0 285.344-2.176c0.096 3.456 0.512 6.848 0.512 10.304a384.064 384.064 0 0 1-213.376 343.488z" fill="#000000" p-id="5906"></path></svg>';

  return {
    config: {
      datas: [
        {
          label: 'dimension',
          key: 'dimension',
          required: true,
          type: 'group',
          limit: [1, 999],
        },
        {
          label: 'metrics',
          key: 'metrics',
          required: true,
          type: 'aggregate',
          limit: 1,
        },
        {
          label: 'filter',
          key: 'filter',
          type: 'filter',
          allowSameField: true,
        },
        // {
        //   label: 'colorize',
        //   key: 'color',
        //   type: 'color',
        //   limit: [0, 1],
        // },
      ],
      styles: [
        // {
        //   label: 'label.title',
        //   key: 'label',
        //   comType: 'group',
        //   rows: [
        //     {
        //       label: 'label.showLabel',
        //       key: 'showLabel',
        //       default: true,
        //       comType: 'checkbox',
        //     },
        //     {
        //       label: 'label.position',
        //       key: 'position',
        //       comType: 'select',
        //       default: 'outside',
        //       options: {
        //         items: [
        //           { label: '外侧', value: 'outside' },
        //           { label: '内部', value: 'inside' },
        //           { label: '中心', value: 'center' },
        //         ],
        //       },
        //     },
        //     {
        //       label: 'font',
        //       key: 'font',
        //       comType: 'font',
        //       default: {
        //         fontFamily: 'PingFang SC',
        //         fontSize: '12',
        //         fontWeight: 'normal',
        //         fontStyle: 'normal',
        //         color: '#fff',
        //       },
        //     },
        //   ],
        // },
      ],
      settings: [],
      i18ns: [
        {
          lang: 'zh-CN',
          translation: {
            common: {
              showAxis: '显示坐标轴',
              inverseAxis: '反转坐标轴',
              lineStyle: '线条样式',
              borderStyle: '边框样式',
              borderType: '边框线条类型',
              borderWidth: '边框线条宽度',
              borderColor: '边框线条颜色',
              backgroundColor: '背景颜色',
              showLabel: '显示标签',
              unitFont: '刻度字体',
              rotate: '旋转角度',
              position: '位置',
              showInterval: '显示刻度',
              interval: '刻度间隔',
              showTitleAndUnit: '显示标题和刻度',
              nameLocation: '标题位置',
              nameRotate: '标题旋转',
              nameGap: '标题与轴线距离',
              min: '最小值',
              max: '最大值',
            },
            label: {
              title: '标签',
              showLabel: '显示标签',
              position: '位置',
            },
            legend: {
              title: '图例',
              showLegend: '显示图例',
              type: '图例类型',
              selectAll: '图例全选',
              position: '图例位置',
            },
            data: {
              color: '颜色',
              colorize: '配色',
            },
            stack: {
              title: '堆叠',
              enable: '开启',
              percentage: '百分比',
              enableTotal: '显示总计',
            },
            bar: {
              title: '条形图',
              enable: '开启横向展示',
              radius: '边框圆角',
              width: '柱条宽度',
              gap: '柱间隙',
            },
            xAxis: {
              title: 'X轴',
            },
            yAxis: {
              title: 'Y轴',
            },
            splitLine: {
              title: '分割线',
              showHorizonLine: '显示横向分割线',
              showVerticalLine: '显示纵向分割线',
            },
            reference: {
              title: '参考线',
              open: '点击参考线配置',
            },
            cache: {
              title: '数据处理',
            },
          },
        },
      ],
    },
    isISOContainer: 'circle-packing',
    dependency: [
      'https://lib.baomitu.com/echarts/5.0.2/echarts.min.js',
      'https://echarts.apache.org/zh/js/vendors/d3-hierarchy@2.0.0/dist/d3-hierarchy.min.js',
    ],
    meta: {
      id: 'circle-packing',
      name: '圆形打包图',
      icon: icon,
      requirements: [
        {
          group: [1, 999],
          aggregate: 1,
        },
      ],
    },

    global: {
      d3: null,
      seriesData: null,
      maxDepth: null,
      displayRoot: null,
    },

    onMount(options, context) {
      if (!('echarts' in context.window)) {
        console.error('找不到echarts依赖，请检查依赖是否正确引入');
        return;
      }
      if (!('d3' in context.window)) {
        console.error('找不到d3依赖，请检查依赖是否正确引入');
        return;
      }
      if (!options || !options.dataset) {
        return;
      }
      console.log('onMount', options, context);
      const dataWrap = this.prepareDataV2(options.dataset);
      this.global.seriesData = dataWrap.seriesData;
      this.global.maxDepth = dataWrap.maxDepth;
      this.global.d3 = context.window.d3;
      // 组件对象初始化
      this.chart = context.window.echarts.init(
        context.document.getElementById(options.containerId),
        'default',
      );
      this.initChart();
    },

    // 当前组件设置信息变更时调用
    onUpdated(options, context) {
      if (!('echarts' in context.window)) {
        console.error('找不到echarts依赖，请检查依赖是否正确引入');
        return;
      }
      if (!('d3' in context.window)) {
        console.error('找不到d3依赖，请检查依赖是否正确引入');
        return;
      }
      if (!options.dataset || !options.dataset.columns || !options.config) {
        return;
      }
      if (!this.isMatchRequirement(options.config)) {
        this.chart?.clear();
        return;
      }
      console.log('onUpdated', options);

      const dataWrap = this.prepareDataV2(options.dataset);
      this.global.seriesData = dataWrap.seriesData;
      this.global.maxDepth = dataWrap.maxDepth;
      this.global.d3 = context.window.d3;
      if (this.chart == null) {
        this.chart = context.window.echarts.init(
          context.document.getElementById(options.containerId),
          'default',
        );
      }
      this.initChart();
    },

    // 卸载组件清理资源
    onUnMount() {
      this.chart && this.chart.dispose();
    },

    // 改变大小时触发
    onResize(opt, context) {
      this.chart && this.chart.resize(context);
    },

    prepareDataV2(dataset) {
      const baseName = '全部';
      let total = 0;
      dataset.rows.forEach(row => (total += row[dataset.columns.length - 1]));
      const seriesData = [
        {
          id: baseName,
          value: total,
          depth: 0,
          index: 0,
        },
      ];
      let maxDepth = dataset.columns.length;

      for (let i = 0; i < dataset.columns.length - 2; i++) {
        const groups = this.groupAndSum(
          dataset.rows,
          i,
          dataset.columns.length - 1,
        );

        groups.forEach(group => {
          seriesData.push({
            id: baseName + '.' + group.name,
            value: group.value,
            depth: i + 1,
            index: seriesData.length,
          });
        });
      }
      dataset.rows.map(row => {
        seriesData.push({
          id:
            baseName + '.' + this.genGroupName(row, dataset.columns.length - 2),
          value: row[dataset.columns.length - 1],
          depth: maxDepth,
          index: seriesData.length,
        });
      });

      return {
        seriesData: seriesData,
        maxDepth: maxDepth,
      };
    },

    genGroupName(row, groupLevel) {
      let name = '';
      for (let i = 0; i <= groupLevel; i++) {
        name += (i == 0 ? '' : '.') + row[i];
      }
      return name;
    },

    groupAndSum(dataRows, groupLevel, valueLevel) {
      const result = [];
      dataRows.forEach(row => {
        const index = result.findIndex(x => x.name == row[groupLevel]);
        let group;
        if (index !== -1) {
          group = result[index];
        } else {
          group = {
            name: this.genGroupName(row, groupLevel),
            value: 0,
          };
          result.push(group);
        }
        group.value += row[valueLevel];
      });
      return result;
    },

    stratify(seriesData) {
      return this.global.d3
        .stratify()
        .parentId(function (d) {
          return d.id.substring(0, d.id.lastIndexOf('.'));
        })(seriesData)
        .sum(function (d) {
          return d.value || 0;
        })
        .sort(function (a, b) {
          return b.value - a.value;
        });
    },

    drillDown(targetNodeId) {
      this.global.displayRoot = this.stratify(this.global.seriesData);
      if (targetNodeId != null) {
        this.global.displayRoot = this.global.displayRoot
          .descendants()
          .find(function (node) {
            return node.data.id === targetNodeId;
          });
      }
      // A trick to prevent d3-hierarchy from visiting parents in this algorithm.
      this.global.displayRoot.parent = null;
      this.chart.setOption({
        dataset: {
          source: this.global.seriesData,
        },
      });
    },

    initChart() {
      const myChart = this.chart;
      const { seriesData, maxDepth } = this.global;
      const that = this;
      console.log(seriesData, maxDepth);

      this.global.displayRoot = this.stratify(seriesData);

      function overallLayout(params, api) {
        var context = params.context;
        that.global.d3
          .pack()
          .size([api.getWidth() - 2, api.getHeight() - 2])
          .padding(3)(that.global.displayRoot);
        context.nodes = {};
        that.global.displayRoot.descendants().forEach(function (node, index) {
          context.nodes[node.id] = node;
        });
      }

      function renderItem(params, api) {
        var context = params.context;
        // Only do that layout once in each time `setOption` called.
        if (!context.layout) {
          context.layout = true;
          overallLayout(params, api);
        }
        var nodePath = api.value('id');
        var node = context.nodes[nodePath];
        if (!node) {
          // Reder nothing.
          return;
        }
        var isLeaf = !node.children || !node.children.length;
        var focus = new Uint32Array(
          node.descendants().map(function (node) {
            return node.data.index;
          }),
        );
        var nodeName = isLeaf
          ? nodePath
              .slice(nodePath.lastIndexOf('.') + 1)
              .split(/(?=[A-Z][^A-Z])/g)
              .join('\n')
          : '';
        var z2 = api.value('depth') * 2;
        return {
          type: 'circle',
          focus: focus,
          shape: {
            cx: node.x,
            cy: node.y,
            r: node.r,
          },
          transition: ['shape'],
          z2: z2,
          textContent: {
            type: 'text',
            style: {
              // transition: isLeaf ? 'fontSize' : null,
              text: nodeName,
              fontFamily: 'Arial',
              width: node.r * 1.3,
              overflow: 'truncate',
              fontSize: node.r / 3,
            },
            emphasis: {
              style: {
                overflow: null,
                fontSize: Math.max(node.r / 3, 12),
              },
            },
          },
          textConfig: {
            position: 'inside',
          },
          style: {
            fill: api.visual('color'),
          },
          emphasis: {
            style: {
              fontFamily: 'Arial',
              fontSize: 12,
              shadowBlur: 20,
              shadowOffsetX: 3,
              shadowOffsetY: 5,
              shadowColor: 'rgba(0,0,0,0.3)',
            },
          },
        };
      }

      const option = {
        dataset: {
          source: seriesData,
        },
        tooltip: {},
        visualMap: [
          {
            show: false,
            min: 0,
            max: maxDepth,
            dimension: 'depth',
            inRange: {
              color: ['rgba(0, 207, 244, 0.3)', '#075BFF', '#00CFF4'],
            },
          },
        ],
        hoverLayerThreshold: Infinity,
        series: {
          type: 'custom',
          renderItem: renderItem,
          progressive: 0,
          coordinateSystem: 'none',
          encode: {
            tooltip: 'value',
            itemName: 'id',
          },
        },
      };
      this.chart.setOption(option);
      this.chart.on('click', { seriesIndex: 0 }, params => {
        this.drillDown(params.data.id);
      });

      // Reset: click on the blank area.
      this.chart.getZr().on('click', event => {
        if (!event.target) {
          this.drillDown();
        }
      });
    },
  };
}
