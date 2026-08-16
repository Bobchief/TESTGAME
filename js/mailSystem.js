// ========== 邮件系统 ==========
class MailSystem {
    constructor() {
        this.mails = GAME_DATA.mails;
        this.currentMail = null;
        this.mailListEl = document.getElementById('mailList');
        this.mailDetailEl = document.getElementById('mailDetail');
        this.inventory = [...GAME_DATA.initialInventory];
        
        this.renderMailList();
        this.setupHighlightClick();
    }

    renderMailList() {
        this.mailListEl.innerHTML = this.mails.map(mail => `
            <div class="mail-item" data-id="${mail.id}">
                <span class="mail-sender">✉️ ${mail.sender}</span>
                <span class="mail-subject">${mail.subject}</span>
                <span class="mail-date">${mail.date}</span>
            </div>
        `).join('');

        // 点击邮件查看详情
        this.mailListEl.querySelectorAll('.mail-item').forEach(el => {
            el.addEventListener('click', () => {
                const id = parseInt(el.dataset.id);
                this.showMailDetail(id);
            });
        });

        // 默认显示第一封
        if (this.mails.length) this.showMailDetail(this.mails[0].id);
    }

    showMailDetail(id) {
        const mail = this.mails.find(m => m.id === id);
        if (!mail) return;
        this.currentMail = mail;
        
        this.mailDetailEl.innerHTML = `
            <div style="display:flex; justify-content:space-between; color:#5a7a8a; font-size:0.85rem; margin-bottom:10px;">
                <span>发件人：<strong style="color:#7ec8e3;">${mail.sender}</strong></span>
                <span>${mail.date}</span>
            </div>
            <div style="margin-bottom:10px; color:#aabbcc;">主题：${mail.subject}</div>
            <div style="border-top:1px solid #1a2a3a; padding-top:12px;">
                ${mail.content}
            </div>
            <div style="margin-top:12px; color:#5a7a8a; font-size:0.8rem;">
                💡 点击高亮关键词可自动搜索
            </div>
        `;

        // 重新绑定高亮点击事件
        this.setupHighlightClick();
    }

    setupHighlightClick() {
        document.querySelectorAll('.highlight').forEach(el => {
            el.addEventListener('click', (e) => {
                const keyword = el.dataset.keyword;
                if (keyword) {
                    document.getElementById('searchInput').value = keyword;
                    document.getElementById('searchBtn').click();
                    updateLog(`🔍 从邮件中提取关键词：「${keyword}」`);
                }
            });
        });
    }

    // 添加证据到背包
    addToInventory(item) {
        if (!this.inventory.includes(item)) {
            this.inventory.push(item);
            updateInventoryDisplay(this.inventory);
            updateLog(`🎒 获得新证据：「${item}」`);
        }
    }

    getInventory() {
        return this.inventory;
    }
}