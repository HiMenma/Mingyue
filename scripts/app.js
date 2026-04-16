// 网络图应用逻辑

let network = null;
let nodes = null;
let edges = null;
let allNodesData = [];
let allEdgesData = [];

// 初始化网络图
function initNetwork() {
    // 创建节点数据
    const nodeArray = [];
    const edgeArray = [];
    const addedEdges = new Set(); // 用于去重

    // 构建节点
    for (const [id, person] of Object.entries(personsData)) {
        const isEmperor = person.category === 'emperor';
        const color = categoryColors[person.category];
        
        nodeArray.push({
            id: id,
            label: person.name,
            color: {
                background: color,
                border: isEmperor ? '#b8860b' : color,
                hover: {
                    background: color,
                    border: '#1e293b'
                },
                highlight: {
                    background: color,
                    border: '#1e293b'
                }
            },
            font: {
                color: '#ffffff',
                size: isEmperor ? 15 : 13,
                face: '-apple-system, BlinkMacSystemFont, "PingFang SC", "Microsoft YaHei", sans-serif',
                bold: isEmperor,
                strokeWidth: isEmperor ? 3 : 2,
                strokeColor: 'rgba(0,0,0,0.3)'
            },
            borderWidth: isEmperor ? 3 : 2,
            shadow: {
                enabled: true,
                color: isEmperor ? 'rgba(212, 160, 23, 0.35)' : 'rgba(0,0,0,0.15)',
                size: isEmperor ? 15 : 10,
                x: 0,
                y: isEmperor ? 4 : 2
            },
            shape: 'dot',
            size: isEmperor ? 28 : 
                   person.category === 'general' ? 22 :
                   person.category === 'minister' ? 20 :
                   person.category === 'eunuch' ? 18 : 20,
            title: `<div style="padding: 8px; font-family: -apple-system, BlinkMacSystemFont, 'PingFang SC', sans-serif;">
                <div style="font-weight: 600; font-size: 15px; margin-bottom: 4px;">${person.name}</div>
                <div style="font-size: 12px; color: #64748b;">${person.era}</div>
                <div style="font-size: 11px; color: #94a3b8; margin-top: 4px;">${person.tags.join(' · ')}</div>
            </div>`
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
                    
                    const style = relationStyles[rel.type] || { color: '#94a3b8', width: 1 };
                    
                    edgeArray.push({
                        id: reverseEdgeId,
                        from: id,
                        to: rel.target,
                        label: rel.type,
                        color: {
                            color: style.color,
                            hover: style.color,
                            highlight: style.color,
                            opacity: 0.8
                        },
                        width: style.width,
                        dashes: style.dashes || false,
                        font: {
                            size: 10,
                            color: '#64748b',
                            face: '-apple-system, BlinkMacSystemFont, "PingFang SC", sans-serif',
                            strokeWidth: 2,
                            strokeColor: '#ffffff'
                        },
                        smooth: {
                            enabled: true,
                            type: 'curvedCW',
                            roundness: 0.15
                        },
                        title: rel.desc,
                        arrowStrikethrough: false
                    });
                }
            }
        });
    }

    // 保存原始数据
    allNodesData = [...nodeArray];
    allEdgesData = [...edgeArray];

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
            borderWidthSelected: 4,
            chosen: {
                node: function(values, id, selected, hovering) {
                    const person = personsData[id];
                    if (person) {
                        values.borderColor = hovering ? '#1e293b' : categoryColors[person.category];
                        values.size = hovering ? values.size * 1.15 : values.size;
                    }
                }
            }
        },
        edges: {
            hoverWidth: 1.5,
            selectionWidth: 1.5,
            smooth: {
                enabled: true,
                type: 'curvedCW',
                roundness: 0.15
            },
            font: {
                size: 10,
                background: 'rgba(255,255,255,0.9)',
                strokeWidth: 0
            }
        },
        physics: {
            enabled: true,
            solver: 'forceAtlas2Based',
            forceAtlas2Based: {
                gravitationalConstant: -80,
                centralGravity: 0.015,
                springLength: 180,
                springConstant: 0.05,
                damping: 0.5,
                avoidOverlap: 0.8
            },
            stabilization: {
                enabled: true,
                iterations: 300,
                updateInterval: 25
            }
        },
        interaction: {
            hover: true,
            tooltipDelay: 150,
            zoomView: true,
            dragView: true,
            navigationButtons: false,
            keyboard: {
                enabled: true,
                speed: { zoom: 0.5 }
            },
            multiselect: false
        },
        layout: {
            improvedLayout: true,
            clusterThreshold: 150
        }
    };

    // 创建网络图
    network = new vis.Network(container, data, options);

    // 监听节点点击事件
    network.on('click', function(params) {
        if (params.nodes.length > 0) {
            const nodeId = params.nodes[0];
            showPersonDetail(nodeId);
            highlightConnectedNodes(nodeId);
        } else {
            // 点击空白处重置视图
            resetView();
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
        }, 300);
    });

    // 初始化搜索功能
    initSearch();
}

// 显示人物详情
function showPersonDetail(personId) {
    const person = personsData[personId];
    if (!person) return;

    // 隐藏空状态
    document.getElementById('emptyState').style.display = 'none';
    document.getElementById('personDetail').style.display = 'block';

    // 更新分类标签
    const categoryEl = document.getElementById('personCategory');
    categoryEl.textContent = categoryNames[person.category];
    categoryEl.className = `person-category ${person.category}`;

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
            <div class="relation-item" onclick="focusOnPerson('${rel.target}')">
                <div class="relation-type-badge">${rel.type}</div>
                <div class="relation-info">
                    <div class="relation-name">${targetPerson.name}</div>
                    <div class="relation-desc">${rel.desc}</div>
                </div>
                <svg class="relation-arrow" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5l7 7-7 7"/>
                </svg>
            </div>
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
        scale: 1.3,
        animation: {
            duration: 600,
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
    const allNodeIds = nodes.getIds();
    const allEdgeIds = edges.getIds();
    
    // 获取所有连接的节点
    const connectedNodes = new Set([nodeId]);
    allEdgeIds.forEach(edgeId => {
        const edge = edges.get(edgeId);
        if (edge.from === nodeId) {
            connectedNodes.add(edge.to);
        } else if (edge.to === nodeId) {
            connectedNodes.add(edge.from);
        }
    });

    // 更新节点透明度和边框
    const nodeUpdates = allNodeIds.map(id => {
        const isConnected = connectedNodes.has(id);
        const person = personsData[id];
        const color = categoryColors[person.category];
        
        return {
            id: id,
            opacity: isConnected ? 1 : 0.25,
            color: {
                background: color,
                border: isConnected ? (person.category === 'emperor' ? '#b8860b' : color) : color,
                highlight: { background: color, border: '#1e293b' }
            },
            font: {
                color: '#ffffff',
                opacity: isConnected ? 1 : 0.25
            }
        };
    });
    nodes.update(nodeUpdates);

    // 更新边透明度
    const edgeUpdates = allEdgeIds.map(id => {
        const edge = edges.get(id);
        const isConnected = edge.from === nodeId || edge.to === nodeId;
        const style = relationStyles[edge.label] || { color: '#94a3b8' };
        
        return {
            id: id,
            color: {
                color: style.color,
                opacity: isConnected ? 1 : 0.15
            },
            font: {
                color: '#64748b',
                opacity: isConnected ? 1 : 0.15
            }
        };
    });
    edges.update(edgeUpdates);
}

// 重置视图
function resetView() {
    const allNodeIds = nodes.getIds();
    const allEdgeIds = edges.getIds();

    // 重置节点透明度
    const nodeUpdates = allNodeIds.map(id => {
        const person = personsData[id];
        const color = categoryColors[person.category];
        return {
            id: id,
            opacity: 1,
            color: {
                background: color,
                border: person.category === 'emperor' ? '#b8860b' : color,
                highlight: { background: color, border: '#1e293b' }
            },
            font: { color: '#ffffff', opacity: 1 }
        };
    });
    nodes.update(nodeUpdates);

    // 重置边透明度
    const edgeUpdates = allEdgeIds.map(id => {
        const edge = edges.get(id);
        const style = relationStyles[edge.label] || { color: '#94a3b8' };
        return {
            id: id,
            color: {
                color: style.color,
                opacity: 0.8
            },
            font: { color: '#64748b', opacity: 1 }
        };
    });
    edges.update(edgeUpdates);
}

// 适应屏幕
function fitToScreen() {
    if (network) {
        network.fit({
            animation: {
                duration: 600,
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
            scale: scale * 1.3,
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
            scale: scale / 1.3,
            animation: {
                duration: 300,
                easingFunction: 'easeInOutQuad'
            }
        });
    }
}

// 初始化搜索功能
function initSearch() {
    const searchInput = document.getElementById('searchInput');
    if (!searchInput) return;

    let debounceTimer;
    searchInput.addEventListener('input', function(e) {
        clearTimeout(debounceTimer);
        debounceTimer = setTimeout(() => {
            const query = e.target.value.trim().toLowerCase();
            if (query) {
                searchAndHighlight(query);
            } else {
                resetView();
            }
        }, 200);
    });

    // 回车键搜索
    searchInput.addEventListener('keypress', function(e) {
        if (e.key === 'Enter') {
            const query = e.target.value.trim();
            if (query) {
                searchAndFocus(query);
            }
        }
    });
}

// 搜索并高亮匹配的节点
function searchAndHighlight(query) {
    const queryLower = query.toLowerCase();
    const matchedNodes = new Set();
    
    for (const [id, person] of Object.entries(personsData)) {
        if (person.name.toLowerCase().includes(queryLower) || 
            person.tags.some(tag => tag.toLowerCase().includes(queryLower)) ||
            person.era.toLowerCase().includes(queryLower)) {
            matchedNodes.add(id);
        }
    }

    if (matchedNodes.size > 0) {
        // 高亮匹配的节点
        const allNodeIds = nodes.getIds();
        const allEdgeIds = edges.getIds();
        
        const nodeUpdates = allNodeIds.map(id => {
            const isMatched = matchedNodes.has(id);
            const person = personsData[id];
            const color = categoryColors[person.category];
            
            return {
                id: id,
                opacity: isMatched ? 1 : 0.2,
                color: {
                    background: color,
                    border: person.category === 'emperor' ? '#b8860b' : color
                },
                font: { color: '#ffffff', opacity: isMatched ? 1 : 0.2 }
            };
        });
        nodes.update(nodeUpdates);

        // 高亮相关边
        const edgeUpdates = allEdgeIds.map(id => {
            const edge = edges.get(id);
            const isMatched = matchedNodes.has(edge.from) && matchedNodes.has(edge.to);
            const style = relationStyles[edge.label] || { color: '#94a3b8' };
            
            return {
                id: id,
                color: {
                    color: style.color,
                    opacity: isMatched ? 1 : 0.1
                },
                font: { opacity: isMatched ? 1 : 0.1 }
            };
        });
        edges.update(edgeUpdates);
    }
}

// 搜索并聚焦到第一个匹配的节点
function searchAndFocus(query) {
    const queryLower = query.toLowerCase();
    
    for (const [id, person] of Object.entries(personsData)) {
        if (person.name.toLowerCase().includes(queryLower) || 
            person.tags.some(tag => tag.toLowerCase().includes(queryLower)) ||
            person.era.toLowerCase().includes(queryLower)) {
            focusOnPerson(id);
            return;
        }
    }
}

// 页面加载完成后初始化
document.addEventListener('DOMContentLoaded', function() {
    initNetwork();
});
