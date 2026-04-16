# 《明朝那些事儿》人物关系图

## 项目概览

这是一个静态网页项目，用于展示《明朝那些事儿》中主要人物的关系图。用户可以通过交互式网络图查看人物之间的关系，并点击人物节点查看详细信息。

## 技术栈

- **框架**: 原生 HTML/CSS/JavaScript
- **可视化库**: vis.js Network (通过 CDN 引入)
- **样式**: 自定义 CSS，无框架依赖
- **数据**: 纯 JavaScript 对象存储人物和关系数据

## 项目结构

```
/workspace/projects/
├── index.html              # 主页面
├── styles/
│   └── main.css           # 全局样式
├── scripts/
│   ├── persons.js         # 人物数据和关系数据
│   └── app.js             # 网络图初始化和交互逻辑
├── .coze                  # Coze CLI 配置文件
└── AGENTS.md              # 项目说明文档
```

## 开发指南

### 本地开发

项目通过 `coze dev` 启动开发服务器（端口 5000），支持热更新。

### 人物数据结构

人物数据存储在 `scripts/persons.js` 中，每个人物包含：

```javascript
{
    name: '人物名称',
    category: 'emperor|minister|general|eunuch|consort|other',
    era: '所在年代',
    tags: ['标签1', '标签2'],
    basicInfo: '基本信息',
    biography: '生平简介',
    mainDeeds: '主要事迹',
    relations: [
        { target: '关联人物ID', type: '关系类型', desc: '关系描述' }
    ]
}
```

### 关系类型

支持的关系类型包括：父子、母子、兄弟、夫妻、妃嫔、君臣、同僚、政敌、敌对、主仆、父女、祖孙、堂兄弟、合作等。

### 人物分类

- `emperor`: 皇帝（蓝色）
- `minister`: 文臣（绿色）
- `general`: 武将（橙色）
- `eunuch`: 权宦（红色）
- `consort`: 后妃（紫色）
- `other`: 其他（灰色）

## 功能特性

1. **交互式网络图**: 支持拖拽、缩放、平移
2. **节点点击**: 点击人物节点查看详细信息
3. **关系高亮**: 选中人物后高亮显示所有相关人物和关系
4. **详情面板**: 右侧显示人物的详细信息，包括生平、事迹、关系等
5. **快捷操作**: 支持适应屏幕、放大、缩小等操作

## 常见问题

### Q: 如何添加新人物？

在 `scripts/persons.js` 中的 `personsData` 对象中添加新的人物数据，确保 `relations` 中的 `target` 指向已存在的人物 ID。

### Q: 如何修改人物分类颜色？

在 `scripts/persons.js` 中修改 `categoryColors` 对象。

### Q: 如何修改关系线条样式？

在 `scripts/persons.js` 中修改 `relationStyles` 对象，可以设置颜色、宽度和虚线样式。

## 构建和部署

```bash
# 开发环境
coze dev

# 构建生产版本
coze build

# 启动生产环境
coze start
```

## 注意事项

- 人物数据基于《明朝那些事儿》小说整理，可能与历史有所出入
- 人物关系以小说中的描述为主，部分关系可能存在简化或概括
- 建议在桌面浏览器中查看以获得最佳体验
