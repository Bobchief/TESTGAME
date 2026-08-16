// ========== 游戏主控 ==========
let mailSystem, searchSystem;

document.addEventListener('DOMContentLoaded', function() {
    // 初始化邮件系统
    mailSystem = new MailSystem();
    
    // 初始化搜索系统
    searchSystem = new SearchSystem(mailSystem);
    
    // 初始化背包
    updateInventoryDisplay(mailSystem.getInventory());
    
    // 显示启动日志
    updateLog('🌱 青苗英材培育计划启动 · 调查林昭之死');
    
    // 监听来自其他页面的消息（多页面通信）
    window.addEventListener('message', function(e) {
        if (e.data && e.data.type === 'search') {
            document.getElementById('searchInput').value = e.data.keyword;
            document.getElementById('searchBtn').click();
        }
    });
});

// 暴露全局函数供其他页面调用
window.searchKeyword = function(keyword) {
    const input = document.getElementById('searchInput');
    const btn = document.getElementById('searchBtn');
    if (input && btn) {
        input.value = keyword;
        btn.click();
    }
};