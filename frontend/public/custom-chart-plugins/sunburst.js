/**
 * 自定义扩展旭日图
 * @param dHelper 构建参数
 * @returns 返回组件
 */

function Sunburst({dHelper}) {
  const svgIcon = `<svg t="1758099582870" class="icon" viewBox="0 0 1024 1024" version="1.1" xmlns="http://www.w3.org/2000/svg" p-id="12237" width="200" height="200"><path d="M513.450674 871.962148a356.33005 356.33005 0 0 1-72.371041-7.46643l-31.028351 148.880618a506.959946 506.959946 0 0 0 384.446492-74.546972L710.169778 812.337369a352.948823 352.948823 0 0 1-196.719104 59.624779z" fill="#F38271" p-id="12238"></path><path d="M506.784219 152.059611V0.000427a505.232001 505.232001 0 0 0-358.388651 148.432633l107.527261 107.55926a353.535471 353.535471 0 0 1 250.86139-103.932709z" fill="#76DA91" p-id="12239"></path><path d="M871.935322 509.445628c0 9.941019-0.682645 19.711376-1.493286 29.449734L1021.839909 551.56696c1.141297-13.866228 2.133266-27.871117 2.133265-42.057334A504.517357 504.517357 0 0 0 884.766916 161.296652L774.487741 265.741345a353.236814 353.236814 0 0 1 97.447581 243.704283z" fill="#47B0FF" p-id="12240"></path><path d="M152.043452 513.904153c0-5.066506 0.533316-9.823689 0.72531-14.751533L1.061567 492.816821c-0.277325 7.039777-1.066633 13.962225-1.066633 21.076666a504.229366 504.229366 0 0 0 85.170636 281.121764l126.491994-84.327996a352.980822 352.980822 0 0 1-59.614112-196.783102z" fill="#F2BD63" p-id="12241"></path><path d="M512.864026 743.390219a230.296707 230.296707 0 0 1-46.526527-4.757182l-25.844514 124.038738a354.954093 354.954093 0 0 0 269.13281-52.201013l-70.269774-105.415329a226.819484 226.819484 0 0 1-126.491995 38.334786z" fill="#F38271" p-id="12242"></path><path d="M280.594048 513.189509c0-3.199899 0.351989-6.3038 0.479985-9.4717l-126.449329-5.269167c-0.20266 4.917178-0.72531 9.759691-0.725311 14.751533a352.980822 352.980822 0 0 0 59.624779 196.76177l105.404662-70.269775a226.840817 226.840817 0 0 1-38.334786-126.502661z" fill="#F2BD63" p-id="12243"></path><path d="M510.282774 278.754266v-126.715987a353.535471 353.535471 0 0 0-250.861389 103.890043l89.597163 89.597163a227.3528 227.3528 0 0 1 161.264226-66.771219z" fill="#76DA91" p-id="12244"></path><path d="M772.567802 266.733313l-91.879757 87.069243a227.06481 227.06481 0 0 1 62.64335 156.699038c0 6.399797-0.426653 12.671599-0.95997 18.932734l126.161338 10.517c0.810641-9.727692 1.493286-19.508716 1.493286-29.449734a353.236814 353.236814 0 0 0-97.458247-243.757614z" fill="#47B0FF" p-id="12245"></path><path d="M510.986752 408.840813V282.135492a227.374133 227.374133 0 0 0-161.264226 66.803218l89.597162 89.597163a100.93547 100.93547 0 0 1 71.667064-29.69506z" fill="#76DA91" p-id="12246"></path><path d="M512.490705 615.266277a102.695415 102.695415 0 0 1-20.682012-2.133266l-25.844515 124.166735a230.275375 230.275375 0 0 0 46.526527 4.661185 226.819484 226.819484 0 0 0 126.491994-38.334786l-70.291107-105.425995a100.839473 100.839473 0 0 1-56.200887 17.066127z" fill="#F38271" p-id="12247"></path><path d="M408.771322 512.698858c0-1.439954 0.362655-2.783912 0.426654-4.202534l-126.694655-5.269166c-0.127996 3.199899-0.479985 6.282468-0.479985 9.4717a226.787485 226.787485 0 0 0 38.334786 126.491994l105.415329-70.291107a100.871472 100.871472 0 0 1-17.002129-56.200887z" fill="#F2BD63" p-id="12248"></path><path d="M615.164787 511.15224c0 2.869242-0.607981 5.57849-0.84264 8.394401l126.577325 10.538333q0.885305-9.439701 0.959969-18.932734a227.06481 227.06481 0 0 0-62.643349-156.699038l-92.007753 87.143907a100.690145 100.690145 0 0 1 27.956448 69.555131z" fill="#47B0FF" p-id="12249"></path><path d="M679.173426 350.112006l91.879757-87.069242a353.471473 353.471473 0 0 0-257.293185-111.004485v126.715987a227.192806 227.192806 0 0 1 165.413428 71.35774z" fill="#47B0FF" p-id="12250"></path><path d="M513.002688 282.146159v126.705321a100.786142 100.786142 0 0 1 73.48034 31.796326l92.007753-87.143907a227.192806 227.192806 0 0 0-165.488093-71.35774z" fill="#47B0FF" p-id="12251"></path><path d="M438.551713 439.346514l-89.597163-89.597163a227.192806 227.192806 0 0 0-66.312567 151.781861l126.694655 5.269166a100.828807 100.828807 0 0 1 29.215075-67.453864z" fill="#76DA91" p-id="12252"></path><path d="M569.939552 597.549504l70.291107 105.404662a227.67279 227.67279 0 0 0 100.604815-170.789258l-126.577325-10.538333a101.020801 101.020801 0 0 1-44.318597 75.912263z" fill="#47B0FF" p-id="12253"></path><path d="M426.381431 569.923712l-105.415328 70.291108a228.19544 228.19544 0 0 0 143.195465 96.796935l25.844515-124.166735a101.490119 101.490119 0 0 1-63.624652-42.921308z" fill="#F38271" p-id="12254"></path></svg>`;

  return {
    config: {
      datas: [
        {
          label: 'dimension',
          key: 'dimension',
          required: true,
          type: 'group', // 维度类型组件
          limit: [1, 999],
        },
        {
          label: 'metrics',
          key: 'metrics',
          required: true,
          type: 'aggregate', // 指标类型组件
          limit: 1,
        },
        {
          label: 'filter',
          key: 'filter',
          type: 'filter',
          allowSameField: true, // 当前组件中是否允许相同的数据列
        },
        {
          label: 'colorize',
          key: 'color',
          type: 'color'
        },
      ],
      styles: [
        {
          label: 'label.title',
          key: 'label',
          comType: 'group',
          rows: [
            {
              label: 'label.showLabel',
              key: 'showLabel',
              default: true,
              comType: 'checkbox',
            },
            {
              label: 'label.position',
              key: 'position',
              comType: 'select',
              default: 'outside',
              options: {
                items: [
                  {label: '外侧', value: 'outside'},
                  {label: '内部', value: 'inside'},
                  {label: '中心', value: 'center'},
                ],
              },
            },
            {
              label: 'font',
              key: 'font',
              comType: 'font',
              default: {
                fontFamily: 'PingFang SC',
                fontSize: '12',
                fontWeight: 'normal',
                fontStyle: 'normal',
                color: '#495057',
              },
            },
          ],
        },
        {
          label: 'data.colorize',
          key: 'colorize',
          comType: 'group',
          rows: [
            {
              label: '配色方案',
              key: 'colorScheme',
              default: 'default',
              comType: 'select',
              options: {
                items: [
                  {label: '默认', value: 'default'},
                  {label: '鲜艳', value: 'vibrant'},
                  {label: '暗色系', value: 'dark'},
                  {label: '蓝色系', value: 'blues'},
                  {label: '绿色系', value: 'greens'},
                  {label: '自定义', value: 'custom'}
                ]
              }
            }
          ]
        }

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
    isISOContainer: 'sunburst',
    dependency: ['https://lib.baomitu.com/echarts/5.0.2/echarts.min.js'],
    meta: {
      id: 'sunburst',
      name: '旭日图',
      icon: svgIcon,
      requirements: [
        {
          group: [1, 999],
          aggregate: 1,
        },
      ],
    },

    onMount(options, context) {
      this.globalContext = context;
      if ('echarts' in context.window) {
        // 组件对象初始化
        this.chart = context.window.echarts.init(
          context.document.getElementById(options.containerId),
          'default',
        );
      }
    },

    // 当前组件设置信息变更时调用
    onUpdated(props) {
      if (!props.dataset || !props.dataset.columns || !props.config) {
        return;
      }
      if (!this.isMatchRequirement(props.config)) {
        this.chart?.clear();
        return;
      }
      const newOptions = this.getOptions(props.dataset, props.config);
      this.chart?.setOption(Object.assign({}, newOptions), true);
    },

    // 卸载组件清理资源
    onUnMount() {
      this.chart && this.chart.dispose();
    },

    // 改变大小时触发
    onResize(opt, context) {
      this.chart && this.chart.resize(context);
    },

    getOptions(dataset, config) {
      console.log('旭日图 getOptions');
      console.log(dataset);
      console.log(config);

      const styleConfigs = config.styles;
      const dataConfigs = config.datas || [];


      const aggregateConfigs = dataConfigs
        .filter(c => c.type === 'aggregate')
        .flatMap(config => config.rows || []);
      const objDataColumns = dHelper.transformToObjectArray(
        dataset.rows,
        dataset.columns,
      );

      let dimensionTitleList = []; // 包含维度栏中所有字段的数组
      dataConfigs[0].rows.forEach(dimensionObj => {
        dimensionTitleList.push(dimensionObj.colName);
      });
      const metricsTitle =
        dataConfigs[1].rows[0].aggregate +
        '(' +
        dataConfigs[1].rows[0].colName +
        ')';
      const relationObj =
        this.createDimensionTitleRelationObj(dimensionTitleList); // 维度字段的树结构

      // const relationObj = this.createRelationObj(['A', 'B', 'C', 'D']);
      let dimensionList = []; // 包含所有维度栏字段的数据的数组 e.g. [{province_name: [广东省, 湖南省]}, {city_name: [广州市, 深圳市, 长沙市]}]
      for (let i = 0; i < dimensionTitleList.length; i++) {
        const currDimensionTitle = dimensionTitleList[i];
        const newDimensionObj = {};
        newDimensionObj[currDimensionTitle] = [];
        dimensionList.push(newDimensionObj);
        objDataColumns.forEach(record => {
          if (
            dimensionList[i][currDimensionTitle].indexOf(
              record[currDimensionTitle],
            ) === -1
          ) {
            dimensionList[i][currDimensionTitle].push(
              record[currDimensionTitle],
            );
          }
        });
      }

      let dimensionRelationList = []; // series.data的树结构
      let parentDimension = undefined; // 父节点
      dimensionTitleList.forEach(dimensionTitle => {
        if (
          relationObj.name === dimensionTitle &&
          relationObj.children !== undefined
        )
          parentDimension = dimensionTitle;
      });

      if (relationObj.children) {
        dimensionList.forEach(dimensionObj => {
          const dimensionTitle = Object.keys(dimensionObj)[0];
          if (dimensionTitle === parentDimension) {
            dimensionObj[dimensionTitle].forEach(dimensionData => {
              dimensionRelationList.push({name: dimensionData, children: []});
            });
            dimensionRelationList.forEach(root => {
              objDataColumns.forEach(record => {
                if (root.children === []) {
                  if (record[parentDimension] === root.name) {
                    root.children.push(
                      this.createDimensionRelationObj(
                        relationObj.children,
                        record,
                        metricsTitle,
                        objDataColumns,
                        parentDimension
                      ),
                    );
                  }
                } else {
                  let childrenNameList = [];
                  root.children.forEach(children => {
                    childrenNameList.push(children.name);
                  });
                  if (
                    record[parentDimension] === root.name &&
                    childrenNameList.indexOf(
                      record[relationObj.children.name],
                    ) === -1
                  ) {
                    root.children.push(
                      this.createDimensionRelationObj(
                        relationObj.children,
                        record,
                        metricsTitle,
                        objDataColumns,
                        parentDimension
                      ),
                    );
                  }
                }
              });
            });
          }
        });
      } else {
        const dimensionTitle = relationObj.name;
        objDataColumns.forEach(record => {
          dimensionRelationList.push({
            name: record[dimensionTitle],
            value: record[metricsTitle],
          });
        });
      }

      const colorConfigs = dataConfigs
        .filter(c => c.type === 'color')
        .flatMap(config => config.rows || []);

      // 获取颜色方案配置
      let colorScheme = this.getColorScheme(styleConfigs);
      if(colorConfigs.length > 0 && colorConfigs[0].color){
        const colorsList = colorConfigs[0].color.colors ;
        if(colorsList && colorsList.length > 0){
          colorScheme = colorsList.map(item => {
            return item.value;
          });
        }
      }


      let options = {
        color: colorScheme,
        series: {
          type: 'sunburst',
          data: dimensionRelationList,
          radius: [60, '90%'],
          itemStyle: {
            borderRadius: 7,
            borderWidth: 5
          },
          label: this.getLabelStyle(styleConfigs)
        },
      };
      return options;
    },

    createDimensionTitleRelationObj(array) {
      if (array.length === 1) {
        return {name: array[0]};
      }
      return {
        name: array[0],
        children: this.createDimensionTitleRelationObj(array.slice(1)),
      };
    },

    createDimensionRelationObj(
      relationObj,
      record,
      metricsTitle,
      objDataColumns,
      parentDimension
    ) {

      if (!relationObj.children) {
        return {name: record[relationObj.name], value: record[metricsTitle]};
      } else {
        let result = {name: record[relationObj.name], children: []};
        objDataColumns.forEach(data => {
          if (
            data[relationObj.name] === result.name &&
            data[parentDimension] === record[parentDimension]
          ) {
            result.children.push(
              this.createDimensionRelationObj(
                relationObj.children,
                data,
                metricsTitle,
                objDataColumns,
                parentDimension
              ),
            );
          }
        });
        return result;
      }
    },

    getLabelStyle(styles) {
      const show = dHelper.getStyleValueByGroup(styles, 'label', 'showLabel');
      const position = dHelper.getStyleValueByGroup(
        styles,
        'label',
        'position',
      );
      const font = dHelper.getStyleValueByGroup(styles, 'label', 'font');
      return {show, position, ...font};
    },


    getColorScheme(styles) {
      const colorScheme = dHelper.getStyleValueByGroup(styles, 'colorize', 'colorScheme');


      // 预定义的颜色方案
      const colorSchemes = {
        default: ['#5470c6', '#91cc75', '#fac858', '#ee6666', '#73c0de', '#3ba272', '#fc8452', '#9a60b4', '#ea7ccc'],
        dark: ['#c23531', '#2f4554', '#61a0a8', '#d48265', '#91c7ae', '#749f83', '#ca8622', '#bda29a', '#6e7074', '#546570', '#c4ccd3'],
        vibrant: ['#ff6b6b', '#4ecdc4', '#45b7d1', '#ffbe0b', '#fb5607', '#8338ec', '#3a86ff', '#38b000', '#9ef01a'],
        blues: ['#0077b6', '#0096c7', '#00b4d8', '#48cae4', '#90e0ef', '#ade8f4', '#caf0f8', '#03045e'],
        greens: ['#1a535c', '#4ecdc4', '#6fffe9', '#06d6a0', '#1b9aaa', '#55d6be', '#7ae582', '#00a896'],
      };

      return colorSchemes[colorScheme];
    }
  };
}
