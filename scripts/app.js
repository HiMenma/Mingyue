// 网络图应用逻辑

let network = null;
let nodes = null;
let edges = null;

// 初始化网络图
function initNetwork() {
    // 创建节点数据
    const nodeArray = [];
    const edgeArray = [];
    const addedEdges = new Set(); // 用于去重

    // 构建节点
    for (const [id, person] of Object.entries(personsData)) {
        nodeArray.push({
            id: id,
            label: person.name,
            color: {
                background: categoryColors[person.category],
                border: categoryColors[person.category],
                hover: {
                    background: categoryColors[person.category],
                    border: '#1e293b'
                },
                highlight: {
                    background: categoryColors[person.category],
                    border: '#1e293b'
                }
            },
            font: {
                color: '#ffffff',
                size: 14,
                face: '-apple-system, BlinkMacSystemFont, "PingFang SC", "Microsoft YaHei", sans-serif',
                bold: true
            },
            shadow: {
                enabled: true,
                color: 'rgba(0,0,0,0.1)',
                size: 10,
                x: 0,
                y: 2
            },
            margin: 12,
            shape: 'dot',
            size: id.includes('zhu_') && personsData[id].category === 'emperor' ? 25 : 
                   personsData[id].category === 'emperor' ? 22 :
                   personsData[id].category === 'eunuch' ? 18 : 20,
            title: `${person.name}\n${person.era}\n${person.tags.join('、')}`
        });

        // 构建边（关系）
        person.relations.forEach(rel => {
            const edgeId = [id, rel.target].sort().join('-');
            const reverseEdgeId = `${edgeId}-${rel.type}`;
            
            // 检查目标节点是否存在
            if (personsData[rel.target]) {
                // 为每条关系创建唯一的边ID
                if (!addedEdges.has(reverseEdgeId)) {
                    addedEdges.add(reverseEdgeId);
                    
                    const style = relationStyles[rel.type] || { color: '#6b7280', width: 1 };
                    
                    edgeArray.push({
                        id: reverseEdgeId,
                        from: id,
                        to: rel.target,
                        label: rel.type,
                        color: {
                            color: style.color,
                            hover: style.color,
                            highlight: style.color
                        },
                        width: style.width,
                        dashes: style.dashes || false,
                        font: {
                            size: 10,
                            color: '#64748b',
                            face: '-apple-system, BlinkMacSystemFont, "PingFang SC", sans-serif'
                        },
                        smooth: {
                            enabled: true,
                            type: 'continuous',
                            roundness: 0.5
                        },
                        title: rel.desc
                    });
                }
            }
        });
    }

    // 创建数据集
    nodes = new vis.DataSet(nodeArray);
    edges = new vis.DataSet(edgeArray);

    // 网络配置
    const container = document.getElementById('network');
    const data = {
        nodes: nodes,
        edges: edges
    };

    const options = {
        nodes: {
            borderWidth: 2,
            borderWidthSelected: 3,
            chosen: {
                node: function(values, id, selected, hovering) {
                    values.borderColor = hovering ? '#1e293b' : categoryColors[personsData[id].category];
                    values.size = hovering ? values.size * 1.3 : values.size;
                }
            }
        },
        edges: {
            hoverWidth: 2,
            selectionWidth: 2,
            smooth: {
                enabled: true,
                type: 'continuous'
            }
        },
        physics: {
            enabled: true,
            solver: 'forceAtlas2Based',
            forceAtlas2Based: {
                gravitationalConstant: -100,
                centralGravity: 0.01,
                springLength: 150,
                springConstant: 0.08,
                damping: 0.4,
                avoidOverlap: 0.5
            },
            stabilization: {
                enabled: true,
                iterations: 200,
                updateInterval: 25
            }
        },
        interaction: {
            hover: true,
            tooltipDelay: 200,
            zoomView: true,
            dragView: true,
            navigationButtons: false,
            keyboard: {
                enabled: true
            }
        },
        layout: {
            improvedLayout: true
        }
    };

    // 创建网络图
    network = new vis.Network(container, data, options);

    // 监听节点点击事件
    network.on('click', function(params) {
        if (params.nodes.length > 0) {
            const nodeId = params.nodes[0];
            showPersonDetail(nodeId);
            
            // 高亮相关节点
            highlightConnectedNodes(nodeId);
        }
    });

    // 监听节点悬停事件
    network.on('hoverNode', function(params) {
        document.body.style.cursor = 'pointer';
    });

    network.on('blurNode', function(params) {
        document.body.style.cursor = 'default';
    });

    // 稳定后适应屏幕
    network.once('stabilizationIterationsDone', function() {
        setTimeout(() => {
            fitToScreen();
        }, 500);
    });
}

// 显示人物详情
function showPersonDetail(personId) {
    const person = personsData[personId];
    if (!person) return;

    // 隐藏空状态
    document.getElementById('emptyState').style.display = 'none';
    document.getElementById('personDetail').style.display = 'block';

    // 更新内容
    document.getElementById('personName').textContent = person.name;
    document.getElementById('personEra').textContent = person.era;
    document.getElementById('personBasic').textContent = person.basicInfo;
    document.getElementById('personBio').textContent = person.biography;
    document.getElementById('personDeeds').textContent = person.mainDeeds;

    // 更新标签
    const tagsContainer = document.getElementById('personTags');
    tagsContainer.innerHTML = person.tags.map(tag => `<span class="tag">${tag}</span>`).join('');

    // 更新关系列表
    const relationList = document.getElementById('relationList');
    relationList.innerHTML = person.relations.map(rel => {
        const targetPerson = personsData[rel.target];
        if (!targetPerson) return '';
        
        return `
            <li class="relation-item" onclick="focusOnPerson('${rel.target}')">
                <div class="relation-name">${targetPerson.name}</div>
                <div class="relation-type">${rel.type} - ${rel.desc}</div>
            </li>
        `;
    }).join('');
}

// 聚焦到指定人物
function focusOnPerson(personId) {
    if (!network || !personsData[personId]) return;

    // 选择节点
    network.selectNodes([personId]);
    
    // 聚焦动画
    network.focus(personId, {
        scale: 1.5,
        animation: {
            duration: 500,
            easingFunction: 'easeInOutQuad'
        }
    });

    // 显示详情
    showPersonDetail(personId);
    
    // 高亮相关节点
    highlightConnectedNodes(personId);
}

// 高亮相关节点
function highlightConnectedNodes(nodeId) {
    const allNodes = nodes.getIds();
    const allEdges = edges.getIds();
    
    // 获取所有连接的节点
    const connectedNodes = new Set([nodeId]);
    allEdges.forEach(edgeId => {
        const edge = edges.get(edgeId);
        if (edge.from === nodeId) {
            connectedNodes.add(edge.to);
        } else if (edge.to === nodeId) {
            connectedNodes.add(edge.from);
        }
    });

    // 更新节点透明度
    const updates = allNodes.map(id => {
        return {
            id: id,
            opacity: connectedNodes.has(id) ? 1 : 0.3
        };
    });
    nodes.update(updates);

    // 更新边透明度
    const edgeUpdates = allEdges.map(id => {
        const edge = edges.get(id);
        const isConnected = edge.from === nodeId || edge.to === nodeId;
        return {
            id: id,
            opacity: isConnected ? 1 : 0.2,
            color: {
                ...edge.color,
                opacity: isConnected ? 1 : 0.2
            }
        };
    });
    edges.update(edgeUpdates);
}

// 重置视图
function resetView() {
    const allNodes = nodes.getIds();
    const allEdges = edges.getIds();

    // 重置节点透明度
    const nodeUpdates = allNodes.map(id => ({
        id: id,
        opacity: 1
    }));
    nodes.update(nodeUpdates);

    // 重置边透明度
    const edgeUpdates = allEdges.map(id => {
        const edge = edges.get(id);
        return {
            id: id,
            opacity: 1,
            color: {
                ...edge.color,
                opacity: 1
            }
        };
    });
    edges.update(edgeUpdates);
}

// 适应屏幕
function fitToScreen() {
    if (network) {
        network.fit({
            animation: {
                duration: 500,
                easingFunction: 'easeInOutQuad'
            }
        });
        resetView();
    }
}

// 放大
function zoomIn() {
    if (network) {
        const scale = network.getScale();
        network.moveTo({
            scale: scale * 1.2,
            animation: {
                duration: 300,
                easingFunction: 'easeInOutQuad'
            }
        });
    }
}

// 缩小
function zoomOut() {
    if (network) {
        const scale = network.getScale();
        network.moveTo({
            scale: scale / 1.2,
            animation: {
                duration: 300,
                easingFunction: 'easeInOutQuad'
            }
        });
    }
}

// 搜索功能
function searchPerson(query) {
    if (!query) return;
    
    const query_lower = query.toLowerCase();
    for (const [id, person] of Object.entries(personsData)) {
        if (person.name.includes(query) || 
            person.tags.some(tag => tag.includes(query)) ||
            person.era.includes(query)) {
            focusOnPerson(id);
            return;
        }
    }
}

// 页面加载完成后初始化
document.addEventListener('DOMContentLoaded', function() {
    initNetwork();
});
