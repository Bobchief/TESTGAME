// ========== 搜索系统 ==========
class SearchSystem {
    constructor(mailSystem) {
        this.mailSystem = mailSystem;
        this.searchInput = document.getElementById('searchInput');
        this.searchBtn = document.getElementById('searchBtn');
        this.searchResult = document.getElementById('searchResult');
        this.clues = GAME_DATA.clues;
        
        this.searchBtn.addEventListener('click', () => this.performSearch());
        this.searchInput.addEventListener('keydown', (e) => {
            if (e.key === 'Enter') this.performSearch();
        });
    }

    performSearch() {
        const keyword = this.searchInput.value.trim();
        if (!keyword) {
            this.searchResult.innerHTML = `<p class="hint">⚠️ 请输入关键词</p>`;
            return;
        }

        // 查找线索
        const result = this.clues[keyword];
        if (result) {
            // 检查是否包含可收集的证据
            const collectable = this.extractCollectable(keyword, result);
            if (collectable) {
                this.mailSystem.addToInventory(collectable);
            }

            this.searchResult.innerHTML = `
                <div class="clue-item">
                    <strong>🔎 搜索结果：「${keyword}」</strong>
                    <div style="margin-top:8px;">${result}</div>
                    ${collectable ? `<div style="margin-top:8px; color:#66cc88;">✅ 已收集证据：「${collectable}」</div>` : ''}
                </div>
            `;
            updateLog(`🔎 搜索关键词：「${keyword}」→ 发现新线索`);
        } else {
            this.searchResult.innerHTML = `
                <div class="clue-item" style="border-left-color:#aa6644;">
                    <strong>❓ 未找到相关线索</strong>
                    <div style="margin-top:8px; color:#7a8a9a;">试试其他关键词，如：实验室、监控、日记本...</div>
                </div>
            `;
            updateLog(`❓ 搜索「${keyword}」无结果`);
        }
    }

    // 从线索中提取可收集的证据
    extractCollectable(keyword, result) {
        const collectMap = {
            '日记本': '林又的日记本',
            'U盘': '黑色U盘',
            '指纹': '天台指纹样本',
            '监控服务器': '监控恢复片段'
        };
        return collectMap[keyword] || null;
    }
}