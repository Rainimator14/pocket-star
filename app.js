// ================= 全局变量与核心状态 =================
let universe = [];
let globalWiki = []; 
let globalTimeline = []; 
let currentWikiId = null; 
let activeCharIndex = 0; 
let isDarkMode = false;
let activeFilter = null;
let activeColorFilter = null; 
let currentEditingId = null;
let danmakuEnabled = true;
let isLoadingNewChar = false;
let isGlobalNetwork = false;
let networkInstance = null;

// 🍎 苹果设备专属嗅探雷达（精准识别 iPhone/iPad）
const isIOS = /iPad|iPhone|iPod/.test(navigator.userAgent) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);

let currentBookId = null;
let currentChapterId = null;
let previousBgmUrl = ""; 

// ================= V12.0 自动更新日志 & 教程系统 =================
const changelogData = [
    {
        version: "V12.1 & V12.0 视觉美化纪元",
        date: "2026-03-26",
        content: "<b style='color:var(--primary);'>✨ V12.0 新增长图洗印引擎：</b><br>1. 📸 【图鉴与羁绊导出】在画廊的【多选图鉴价目表】与羁绊的【宿命档案对比】中，新增了一键生成并导出超清长图功能！向全世界安利你的绝美 OC 吧！<br><span style='color:var(--price); font-size:0.85rem;'>⚠️ 首席护航提醒：点击导出后，若遇到浏览器弹出类似“请勿移动”的等待提示，请直接点击<b>【取消】</b>！图片依然会瞬间完美下载，千万不要停在界面傻等哦！</span><br><br><b style='color:var(--primary);'>✨ V12.1 沉浸式世界主题与自由档案：</b><br>1. 🎨 【宇宙结界】告别单一“皮肤”！新增四大高定级别【沉浸式世界主题】（全息星际、奶油草莓、占卜星月、雾隐钟鸣），支持昼夜双生，一键完美切换你的宇宙氛围！<br>2. 📊 【深度档案】档案板块迎来了超级扩容！现在支持更加自由的自定义属性与深度扩展，你的 OC 设定由你完全主宰！"
    },
    {
        version: "V11.8 & V11.7 灵动指引正式版",
        date: "2026-03-24",
        content: "<b style='color:var(--primary);'>✨ V11.8 悬浮拖拽与急救系统：</b><br>1. 📱 【灵动排序】鼠标左键长按画稿，即可直接将其“拿起来”悬浮拖动！支持跨越立绘与普通稿件自由排版，插入位置会有粉色光标辅助线哦！<br>2. 📦 【防丢黑匣子】设置中新增“提取抢救数据”按钮，再也不用担心误关网页导致心血白费了！<br><br><b style='color:var(--primary);'>✨ V11.7 公告与教程补完计划：</b><br>1. 🎉 【教程指引】各大板块标题旁新增“❔”图标，点击即看保姆级说明书！<br>2. 📜 【往期回顾】点一下左下角按钮，就能随时翻阅以前的更新记录啦！"
    },
    {
        version: "V11.6 新手引导版",
        date: "2026-03-24",
        content: "1. 💡 【造物主指南】各大板块和顶部控制台新增了可爱的“❔”图标，点击可查阅专属保姆级教程！<br>2. ⚡ 【极速新建】重构了新建角色的逻辑，现在可以一秒顺滑召唤新生命啦！"
    },
    {
        version: "V11.5 黑洞压缩版",
        date: "2026-03-23",
        content: "1. 🗜️ 【压缩引擎】现在上传的高清美图会在后台自动进行“无损压缩”。不仅网页运行更丝滑，导出的存档包体积也大幅缩小！"
    }
];

const tutorialTexts = {
    'export': '<b>📦 宇宙存档与导出法则：</b><br><br><b>【🌌 保存宇宙】：</b><br>使用宇宙飞船存档引擎，打包带走当前桌面上的<b>所有孩子</b>，以及全宇宙共享的<b>编年史</b>和<b>百科世界观</b>。这是你最重要的数据，请随时备份！<br><br><b>【📄 导出单人】：</b><br>召唤单人传送门，仅仅带走<b>当前正在看</b>的这个孩子的画廊、属性和传记。<b>绝对不会</b>带走全局世界观！<br>👉 <b>用途</b>：适合把你单独的孩子发给朋友，让Ta导入到她的宇宙中进行“客串”联动！',
    
    'gallery': '<b>🖼️ 画廊教程：</b><br><br>1. <b>上传与深度设定</b>：上传画稿后，点击图片可进入【深度设定】，添加专属标签、背后故事与世界观。<br>2. <b>悬浮拖拽</b>：鼠标左键长按画稿，即可直接将其“拿起来”拖拽排序！<br>3. <b>📸 洗印图鉴长图</b>：点击右上角的【☑️ 多选模式】，勾选画稿，即可一键生成并导出超清的<b>专属设定集价目表（长图）</b>，快去安利你的孩子吧！',
    
    'profile': '<b>📊 档案教程：</b><br><br>1. <b>六维与属性</b>：点击【自定义维度】可修改雷达坐标；下方可无限添加自定义属性。<br>2. <b>专属词条</b>：赋予角色的词条不仅好看，还能在顶部的【🔍 词条检索】中作为快速找人的关键标签哦！<br>3. <b>传记魔链</b>：书写传记后，点击【沉浸阅读】，系统会自动捕捉你提到的“百科词条”和“编年史年份”，生成发光魔法链接！',
    
    'timeline': '<b>⏳ 编年史教程：</b><br><br>这是整个宇宙共享的时间轴！记录的事件会根据年份自动排序。<br>给不同事件分配颜色，方便在迷你雷达中快速筛选和定位大事件！',
    
    'relations': '<b>🕸️ 羁绊教程：</b><br><br>1. <b>羁绊与对比</b>：在此建立角色间的联系。点击【📊 宿命对比】，即可全屏对比两人的雷达与属性，还能<b>一键导出超清对比长图</b>！<br>2. <b>命运交织网</b>：点击【全宇宙总览】可查看宏大的命运交织网。双击网上的节点，还能瞬间跃迁至该角色！',
    
    'wiki': '<b>🌍 百科教程与宇宙法则：</b><br><br>全宇宙共享的世界观设定集！通过【母分类】和【子词条名】建立树状知识库。<br>在传记中提到这里的词条名时，系统会自动生成悬浮发光注释！<br><br><b style="color:var(--price);">⚠️ 数据导入与合并法则：</b><br><b>1. 导入【单人存档】时</b>：新角色就像“穿越者”，只会带来自己的画廊和故事，Ta 会<b>直接入乡随俗，共享</b>当前桌面的全局百科与时间轴。<br><b>2. 导入【宇宙存档】时</b>：新宇宙会如同大爆炸般<b>彻底覆盖</b>当前的百科和时间轴。因此，不同世界观的孩子，请务必保存为不同的宇宙包哦！',
    
    'library': '<b>📚 图书馆教程：</b><br><br>为角色撰写视觉小说。新建书卷和章节，绑定画廊里的 CG 和 BGM。<br>点击【沉浸阅读本章】，即可进入 AVG 游戏般的阅读体验！'
};

function showUpdateNotice() {
    const lastSeen = localStorage.getItem('seen_update_version');
    if (lastSeen !== changelogData[0].version) {
        document.getElementById('updateModal').style.display = 'flex';
        renderLatestUpdate();
        localStorage.setItem('seen_update_version', changelogData[0].version);
    }
}
function renderLatestUpdate() {
    const box = document.getElementById('updateContent');
    box.innerHTML = `<h3 style="color:var(--price); margin-top:0; font-family: 'Noto Serif SC', serif;">📢 摘星宇宙公告：${changelogData[0].version}</h3>
                     <div style="font-size:0.9rem; color:var(--secondary); margin-bottom:15px;">📅 ${changelogData[0].date}</div>
                     <div style="line-height:1.8; font-size:1rem; color:var(--text);">${changelogData[0].content}</div>`;
    document.getElementById('btnShowHistory').style.display = 'inline-block';
}
function renderUpdateHistory() {
    const box = document.getElementById('updateContent');
    let html = `<h3 style="color:var(--primary); margin-top:0; font-family: 'Noto Serif SC', serif;">📜 往期宇宙纪事</h3><div style="overflow-y:auto; max-height: 50vh; padding-right:10px;">`;
    changelogData.forEach((log, i) => {
        html += `<div style="border-bottom:1px dashed var(--border); padding-bottom:15px; margin-bottom:15px;">
                    <div style="font-weight:bold; color: ${i===0 ? 'var(--price)' : 'var(--text)'}; font-size:1.1rem;">${log.version} <span style="font-size:0.8rem; font-weight:normal; color:var(--secondary);">(${log.date})</span></div>
                    <div style="font-size:0.95rem; margin-top:8px; line-height:1.6;">${log.content}</div>
                 </div>`;
    });
    html += `</div>`;
    box.innerHTML = html;
    document.getElementById('btnShowHistory').style.display = 'none';
}
function showTutorial(section) {
    document.getElementById('tutorialContent').innerHTML = tutorialTexts[section] || "暂无教程";
    document.getElementById('tutorialModal').style.display = 'flex';
}

// ================= 数据结构与初始化 =================
function createNewCharacter(name = "新角色") {
    return {
        id: Date.now(), characterName: name, avatarUrl: "", 
        globalTags: ["草稿", "完成度高", "战损"],
        items: [], radar: { pow: 50, agi: 60, int: 80, cha: 90, luc: 40, sta: 70 },
        customRole: "", customRoles: [], radarAxes: ['力量', '敏捷', '智力', '魅力', '幸运', '耐力'], secretStats: [], biography: "",
        relations: [], bgmUrl: "", danmakuList: [], library: [] 
    };
}

function activeChar() { return universe[activeCharIndex]; }

function init() {
    if(universe.length === 0) universe.push(createNewCharacter("初始设定"));
    renderDockCharacters(); loadCharacter(0);
}

function loadCharacter(index) {
    activeCharIndex = index;
    const char = activeChar();
    
    // 🛡️ 终极防爆装甲：补全所有旧存档可能缺失的数据，防止任何读取报错！
    if(!char.globalTags) char.globalTags = ["草稿", "完成度高", "战损"];
    if(!char.items) char.items = [];
    if(!char.radar) char.radar = { pow: 50, agi: 60, int: 80, cha: 90, luc: 40, sta: 70 };
    if(!char.radarAxes || char.radarAxes.length < 6) char.radarAxes = ['力量', '敏捷', '智力', '魅力', '幸运', '耐力'];
    if(typeof char.customRoles === 'undefined') char.customRoles = char.customRole ? [char.customRole] : [];
    if(typeof char.avatarUrl === 'undefined') char.avatarUrl = "";
    if(!char.secretStats) char.secretStats = [];
    if(!char.danmakuList) char.danmakuList = [];
    if(!char.relations) char.relations = [];
    if(typeof char.biography === 'undefined') char.biography = "";
    if(!char.library) char.library = []; 
    
    // 🔌 绑定基础数据到输入框
    document.getElementById('characterName').value = char.characterName || "未知角色";
    document.getElementById('mainAvatar').src = char.avatarUrl || "https://via.placeholder.com/80?text=OC";
    document.getElementById('bgmUrlInput').value = char.bgmUrl || '';
    document.getElementById('bgmAudio').src = char.bgmUrl || '';
    document.getElementById('charBiography').value = char.biography;
    
    switchBioMode('edit');
    activeFilter = null; currentBookId = null; currentChapterId = null;
    
    // 🚀 核心引擎全部重新点火！
    renderAll(); 
    initRadar(); 
    renderSecretStats(); 
    renderTimeline(); 
    renderRelations(); 
    renderDockCharacters(); 
    renderCustomRoles(); // 词条现在完全由新引擎接管，幽灵代码已被彻底消灭！
}

// 🚀 彻底重构的新建逻辑：先建空壳再温馨提示，绝对不卡！
function addNewChar() {
    const newChar = createNewCharacter("新角色" + (universe.length + 1));
    universe.push(newChar);
    switchChar(universe.length - 1);
    
    // 自动聚焦到名字输入框，让妈咪直接打字！
    setTimeout(() => {
        const nameInput = document.getElementById('characterName');
        nameInput.focus();
        nameInput.select();
    }, 100);

    // 💖 加上极其温馨的降临提示词！
    alert("🎉 一个新朋友降临你的宇宙啦！\n系统已自动为你准备好了一切，快去顶部的输入框给 TA 取个名字吧！");
}

function deleteCurrentChar() {
    if(universe.length <= 1) { alert("⚠️ 宇宙中必须至少保留一个生命火种！"); return; }
    if(confirm(`⚠️ 抹除警告：\n确定要将【${activeChar().characterName}】从宇宙中彻底抹除吗？\n所有相关数据将灰飞烟灭！`)) {
        universe.splice(activeCharIndex, 1);
        if(activeCharIndex >= universe.length) activeCharIndex = universe.length - 1;
        init();
    }
}

// ================= 压缩引擎与程序坞 =================
function compressImage(file, callback) {
    const qualitySetting = localStorage.getItem('universe_image_quality') || 'compressed';
    const reader = new FileReader();
    
    reader.onload = function(e) {
        if (qualitySetting === 'original') {
            // 🚨 原图狂暴模式：不经过任何压缩，直接将几千像素的原图塞进宇宙！
            callback(e.target.result);
        } else {
            // 🟢 默认护航模式：1920px 完美压缩，保护手机不爆炸
            const img = new Image();
            img.onload = function() {
                const MAX_SIZE = 1920;
                let width = img.width; let height = img.height;
                if (width > height && width > MAX_SIZE) { height *= MAX_SIZE / width; width = MAX_SIZE; } 
                else if (height > MAX_SIZE) { width *= MAX_SIZE / height; height = MAX_SIZE; }
                const canvas = document.createElement('canvas');
                canvas.width = width; canvas.height = height;
                const ctx = canvas.getContext('2d');
                ctx.fillStyle = "#ffffff"; ctx.fillRect(0, 0, width, height);
                ctx.drawImage(img, 0, 0, width, height);
                callback(canvas.toDataURL('image/jpeg', 0.85));
            };
            img.src = e.target.result;
        }
    };
    reader.readAsDataURL(file);
}

function uploadAvatar(event) {
    const file = event.target.files[0];
    if (file) {
        compressImage(file, function(compressedData) {
            activeChar().avatarUrl = compressedData;
            document.getElementById('mainAvatar').src = compressedData;
            renderDockCharacters();
        });
    }
}

function updateName() { activeChar().characterName = document.getElementById('characterName').value; renderDockCharacters(); }

function renderDockCharacters() {
    const container = document.getElementById('dock-characters'); container.innerHTML = '';
    universe.forEach((char, index) => {
        const icon = document.createElement('div');
        icon.className = `dock-icon char-icon ${index === activeCharIndex ? 'active-char' : ''}`;
        icon.setAttribute('data-tooltip', char.characterName);
        if (char.avatarUrl) { icon.style.backgroundImage = `url(${char.avatarUrl})`; icon.style.backgroundSize = 'cover'; } 
        else { icon.textContent = char.characterName.substring(0, 1).toUpperCase(); icon.style.backgroundColor = "var(--primary)"; icon.style.color = "white"; }
        icon.onclick = () => switchChar(index); container.appendChild(icon);
    });
}
function switchChar(index) { loadCharacter(index); }
function switchView(viewName) {
    document.querySelectorAll('.view-section').forEach(el => el.classList.remove('active'));
    document.querySelectorAll('.dock-icon').forEach(el => el.classList.remove('active'));
    document.getElementById(`view-${viewName}`).classList.add('active');
    document.getElementById(`nav-${viewName}`).classList.add('active');
    if(viewName === 'profile') updateRadar();
    if(viewName === 'relations') setTimeout(drawNetwork, 100); 
    if(viewName === 'wiki') renderWikiList();
    if(viewName === 'library') { populateLibraryDropdowns(); renderBookList(); } 
    if(viewName === 'timeline') renderTimeline(); 
}

// ================= 导入导出 (支持自定义命名) =================
function exportSingleChar() {
    const charData = activeChar(); 
    let defaultName = `${charData.characterName}_单人设定_V11.8`;
    let fileName = prompt("📄 请输入要保存的文件名 (无需输入 .json)：", defaultName);
    if (fileName === null) return; // 用户点了取消
    if (fileName.trim() === "") fileName = defaultName;

    const dataStr = JSON.stringify(charData);
    const a = document.createElement('a'); a.href = URL.createObjectURL(new Blob([dataStr], { type: "application/json" }));
    a.download = `${fileName}.json`; a.click();
}

function exportUniverse() {
    let defaultName = `OC宇宙设定集_V11.8`;
    let fileName = prompt("🌌 请输入宇宙存档的文件名 (无需输入 .json)：", defaultName);
    if (fileName === null) return;
    if (fileName.trim() === "") fileName = defaultName;

    const dataStr = JSON.stringify({ version: 11.8, characters: universe, wiki: globalWiki, timeline: globalTimeline });
    const a = document.createElement('a'); a.href = URL.createObjectURL(new Blob([dataStr], { type: "application/json" }));
    a.download = `${fileName}.json`; a.click();
}
function importData(e) {
    const file = e.target.files[0]; if(!file) return; const reader = new FileReader();
    reader.onload = function(evt) {
        try {
            const data = JSON.parse(evt.target.result);
            if(data.version && data.characters) {
                if(confirm("🌌 检测到完整的【企划宇宙包】！将覆盖当前数据。确定吗？\n（手机端导入需要解包，请耐心等待几秒，切勿狂点屏幕）")) {
                    
                    // 💡 核心防崩魔法：让网页半透明并延迟渲染，给手机内存喘息的时间！
                    document.body.style.opacity = '0.3'; 
                    document.body.style.pointerEvents = 'none'; // 锁定屏幕防误触
                    
                    setTimeout(() => {
                        universe = data.characters; globalWiki = data.wiki || []; globalTimeline = data.timeline || [];
                        if (globalTimeline.length === 0) { universe.forEach(c => { if (c.timeline && c.timeline.length > 0) { globalTimeline.push(...c.timeline); delete c.timeline; } }); }
                        init();
                        document.body.style.opacity = '1';
                        document.body.style.pointerEvents = 'auto'; // 解锁屏幕
                        alert("🎉 宇宙降临成功！"); 
                    }, 800); // 延迟0.8秒渲染
                }
            } else {
                if(confirm(`👤 检测到单角色存档：【${data.characterName}】。加入当前宇宙吗？`)) {
                    document.body.style.opacity = '0.3'; document.body.style.pointerEvents = 'none';
                    setTimeout(() => {
                        universe.push(data); init(); switchChar(universe.length - 1); 
                        document.body.style.opacity = '1'; document.body.style.pointerEvents = 'auto';
                        alert(`🎉 ${data.characterName} 降落成功！`); 
                    }, 500);
                }
            }
        } catch(err) { alert("❌ 读取失败，文件可能已损坏！"); document.body.style.opacity = '1'; document.body.style.pointerEvents = 'auto';}
    };
    reader.readAsText(file); e.target.value = '';
}

// ================= 画廊逻辑 =================
function handleUpload(event, type) {
    const fileList = event.target.files; 
    if (!fileList || fileList.length === 0) return;
    
    // 🛡️ 核心防爆魔法：在浏览器清空数据前，强制把文件和数量“死死记住”！
    const files = Array.from(fileList); 
    const totalFiles = files.length; 
    let processedCount = 0;
    
    for (let file of files) {
        compressImage(file, function(compressedData) {
            activeChar().items.push({ id: Date.now() + Math.random(), type: type, imageSrc: compressedData, intro: '', price: 0, tags: [], story:'', worldview:'' });
            processedCount++; 
            // 💡 使用绝对固定的总数进行判断，绝不让浏览器骗了咱们！
            if(processedCount === totalFiles) renderAll(); 
        });
    }
    event.target.value = ''; // 现在你可以随便清空了，咱们已经记在脑子里了！
}

// ================= V11.9 悬浮拖拽 & 批量多选双擎 =================
let draggedItemId = null;
let isMultiSelectMode = false;
let selectedItemIds = new Set();

function toggleMultiSelectMode() {
    isMultiSelectMode = !isMultiSelectMode;
    selectedItemIds.clear(); // 每次开关都清空选择
    
    const bar = document.getElementById('multiSelectBar');
    const btn = document.getElementById('multiSelectBtn');
    const gal1 = document.getElementById('lihui-gallery');
    const gal2 = document.getElementById('normal-gallery');

    if (isMultiSelectMode) {
        bar.style.display = 'flex';
        btn.style.background = '#e91e63';
        btn.innerHTML = '❌ 取消多选';
        gal1.classList.add('multi-select-on');
        gal2.classList.add('multi-select-on');
    } else {
        bar.style.display = 'none';
        btn.style.background = '#00b09b';
        btn.innerHTML = '☑️ 多选模式';
        gal1.classList.remove('multi-select-on');
        gal2.classList.remove('multi-select-on');
    }
    renderAll();
}

// 核心多选点击逻辑
function handleCardClick(e, id) {
    if (isMultiSelectMode) {
        e.preventDefault();
        if (selectedItemIds.has(id)) {
            selectedItemIds.delete(id);
        } else {
            selectedItemIds.add(id);
        }
        renderAll(); // 重新渲染刷新勾勾和计价
    } else {
        openModal(id); // 平时就是打开深度设定
    }
}

// 拖拽相关 (多选模式下自动禁用拖拽防误触)
function handleDragStart(e, id) {
    if (isMultiSelectMode) { e.preventDefault(); return; }
    draggedItemId = id;
    setTimeout(() => e.target.closest('.card').classList.add('dragging'), 0);
}
function handleDragEnd(e) {
    if (isMultiSelectMode) return;
    e.target.closest('.card').classList.remove('dragging');
    document.querySelectorAll('.drag-over-before, .drag-over-after').forEach(el => el.classList.remove('drag-over-before', 'drag-over-after'));
    draggedItemId = null;
}
function handleDragOver(e) {
    if (isMultiSelectMode) return;
    e.preventDefault(); 
    const targetCard = e.target.closest('.card');
    const container = e.currentTarget;
    if (!targetCard && container.children.length === 0) { container.classList.add('drag-over-empty'); return; }
    if (targetCard && draggedItemId && parseFloat(targetCard.dataset.id) !== draggedItemId) {
        const rect = targetCard.getBoundingClientRect();
        const midPoint = rect.left + rect.width / 2;
        if (e.clientX < midPoint) { targetCard.classList.add('drag-over-before'); targetCard.classList.remove('drag-over-after'); } 
        else { targetCard.classList.add('drag-over-after'); targetCard.classList.remove('drag-over-before'); }
    }
}
function handleDragLeave(e) {
    if (isMultiSelectMode) return;
    e.currentTarget.classList.remove('drag-over-empty');
    const targetCard = e.target.closest('.card');
    if (targetCard) targetCard.classList.remove('drag-over-before', 'drag-over-after');
}
function handleDrop(e, targetType) {
    if (isMultiSelectMode) return;
    e.preventDefault(); e.currentTarget.classList.remove('drag-over-empty');
    if (!draggedItemId) return;
    const items = activeChar().items;
    const draggedIndex = items.findIndex(i => i.id === draggedItemId);
    if (draggedIndex === -1) return;
    const draggedItem = items[draggedIndex];
    draggedItem.type = targetType; 
    const targetCard = e.target.closest('.card');
    items.splice(draggedIndex, 1); 
    if (targetCard && parseFloat(targetCard.dataset.id) !== draggedItemId) {
        const targetId = parseFloat(targetCard.dataset.id);
        let insertIndex = items.findIndex(i => i.id === targetId);
        if (targetCard.classList.contains('drag-over-after')) insertIndex += 1;
        items.splice(insertIndex, 0, draggedItem); 
    } else { items.push(draggedItem); }
    document.querySelectorAll('.drag-over-before, .drag-over-after').forEach(el => el.classList.remove('drag-over-before', 'drag-over-after'));
    renderAll();
}

function renderAll() {
    const filterArea = document.getElementById('filterArea');
    filterArea.innerHTML = `<span style="font-weight:bold;">🏷️ 筛选：</span><div class="tag-pill ${activeFilter === null ? 'active' : ''}" onclick="activeFilter=null; renderAll();">全部</div>`;
    activeChar().globalTags.forEach(tag => {
        const tagEl = document.createElement('div'); tagEl.className = `tag-pill ${activeFilter === tag ? 'active' : ''}`; 
        tagEl.innerHTML = `<span>${tag}</span><span class="tag-delete" title="彻底删除该标签">✖</span>`;
        tagEl.onclick = () => { activeFilter = tag; renderAll(); };
        tagEl.querySelector('.tag-delete').onclick = (e) => { e.stopPropagation(); deleteTag(tag); };
        filterArea.appendChild(tagEl);
    });
    
    const lihui = document.getElementById('lihui-gallery'); const normal = document.getElementById('normal-gallery');
    lihui.innerHTML = ''; normal.innerHTML = ''; let total = 0; let selectedTotalPrice = 0;
    
    activeChar().items.forEach(item => {
        if (activeFilter !== null && !item.tags.includes(activeFilter)) return; 
        total += (item.price || 0);
        
        const isSelected = selectedItemIds.has(item.id);
        if (isSelected) selectedTotalPrice += (item.price || 0);

        const card = document.createElement('div'); 
        card.className = `card ${isSelected ? 'selected-card' : ''}`;
        card.draggable = !isMultiSelectMode; // 多选时不让拖拽
        card.dataset.id = item.id;
        card.ondragstart = (e) => handleDragStart(e, item.id);
        card.ondragend = handleDragEnd;

        let tagsHtml = item.tags.map(t => `<span class="mini-tag">${t}</span>`).join('');
        
        // 注意这里：加入了 card-checkbox，并把 onclick 绑到了 handleCardClick 上
        card.innerHTML = `
            <div class="card-checkbox">✓</div>
            <button class="btn-delete" onclick="deleteItem(${item.id})">✖</button>
            <div class="card-img-container" onclick="handleCardClick(event, ${item.id})">
                <img src="${item.imageSrc}">
            </div>
            <div class="card-content">
                <div class="card-tags">${tagsHtml}</div>
                <input type="text" placeholder="📝 简单介绍..." value="${item.intro}">
                <div style="display:flex; justify-content:space-between; margin-top:5px;">
                    <input type="number" class="price-input" placeholder="¥ 价格" min="0" value="${item.price || ''}">
                </div>
            </div>`;
        
        const inputs = card.querySelectorAll('input');
        inputs[0].addEventListener('input', (e) => { item.intro = e.target.value; });
        inputs[1].addEventListener('input', (e) => { item.price = parseFloat(e.target.value) || 0; renderAll(); });
        
        if (item.type === 'lihui') lihui.appendChild(card); else normal.appendChild(card);
    });
    
    document.getElementById('totalSum').textContent = '¥ ' + total.toFixed(2);
    
    // 更新悬浮舱的数据
    if (isMultiSelectMode) {
        document.getElementById('selectCount').textContent = selectedItemIds.size;
        document.getElementById('selectPrice').textContent = '¥ ' + selectedTotalPrice.toFixed(2);
    }
}

function deleteTag(tag) { if(confirm(`⚠️ 确定要彻底删除标签【${tag}】吗？`)) { activeChar().globalTags = activeChar().globalTags.filter(t => t !== tag); activeChar().items.forEach(item => { item.tags = item.tags.filter(t => t !== tag); }); if (activeFilter === tag) activeFilter = null; renderAll(); } }
function deleteItem(id) { if(confirm("删除此图？")) { activeChar().items = activeChar().items.filter(i => i.id !== id); renderAll(); } }
function openModal(id) { 
    currentEditingId = id; 
    const item = activeChar().items.find(i => i.id === id); 
    document.getElementById('modalPreviewImg').src = item.imageSrc; 
    document.getElementById('modalStory').value = item.story || ''; 
    document.getElementById('modalWorldview').value = item.worldview || ''; 
    renderModalTags(item); 
    document.getElementById('detailModal').style.display = 'flex'; 
}

function renderModalTags(item) { 
    const list = document.getElementById('modalTagList'); list.innerHTML = ''; 
    activeChar().globalTags.forEach(tag => { 
        const isSelected = item.tags.includes(tag); 
        const tagBtn = document.createElement('div'); 
        tagBtn.className = `tag-pill ${isSelected ? 'active' : ''}`; 
        tagBtn.textContent = tag; 
        tagBtn.onclick = () => { 
            if(isSelected) item.tags = item.tags.filter(t=>t!==tag); 
            else item.tags.push(tag); 
            renderModalTags(item); 
        }; 
        list.appendChild(tagBtn); 
    }); 
}

function createNewTag() { 
    const val = document.getElementById('newTagInput').value.trim(); 
    if(val && !activeChar().globalTags.includes(val)) { 
        activeChar().globalTags.push(val); 
        const item = activeChar().items.find(i => i.id === currentEditingId); 
        item.tags.push(val); 
        document.getElementById('newTagInput').value = ''; 
        renderModalTags(item); 
    } 
}

function closeModal() { document.getElementById('detailModal').style.display = 'none'; }

function saveModalData() { 
    const item = activeChar().items.find(i => i.id === currentEditingId); 
    item.story = document.getElementById('modalStory').value; 
    item.worldview = document.getElementById('modalWorldview').value; 
    closeModal(); 
    renderAll(); 
}

// ================= 提取当前高清图片 =================
function downloadCurrentImage() {
    if (!currentEditingId) return;
    const item = activeChar().items.find(i => i.id === currentEditingId);
    if (!item || !item.imageSrc) return;

    // 智能命名：角色名_图片介绍_提取.jpg
    const safeName = item.intro ? item.intro.replace(/[\\/:*?"<>|]/g, "") : "无题";
    const fileName = `${activeChar().characterName}_${safeName}_高清提取.jpg`;

    const a = document.createElement('a');
    a.href = item.imageSrc;
    a.download = fileName;
    a.click();
}

// ================= V11.9.5 史诗级防爆雷达引擎 =================
const radarKeys = ['pow', 'agi', 'int', 'cha', 'luc', 'sta'];

function initRadar() { 
    const controls = document.getElementById('radarControls'); 
    if (!controls) return;
    controls.innerHTML = ''; 
    const char = activeChar();

    // 🛡️ 终极防爆装甲：如果旧存档缺少数据，自动修补！绝不报错罢工！
    if (!char.radar) char.radar = { pow: 50, agi: 50, int: 50, cha: 50, luc: 50, sta: 50 };
    if (!char.radarAxes || char.radarAxes.length < 6) char.radarAxes = ['力量', '敏捷', '智力', '魅力', '幸运', '耐力'];

    radarKeys.forEach((key, i) => { 
        const label = char.radarAxes[i] || '属性';
        const val = char.radar[key] || 0;
        const div = document.createElement('div'); div.className = 'radar-item'; 
        div.innerHTML = `<span style="width:30px;font-weight:bold;font-size:0.8rem;" title="${label}">${label.substring(0,2)}</span><input type="range" id="range_${key}" min="0" max="100" value="${val}" oninput="syncRadar('${key}', this.value)"><input type="number" id="num_${key}" min="0" max="100" value="${val}" oninput="syncRadar('${key}', this.value)">`; 
        controls.appendChild(div); 
    }); 
    updateRadar(); 
}

function syncRadar(key, val) { 
    let num = parseInt(val) || 0; 
    if(num > 100) num = 100; 
    if(num < 0) num = 0; 
    if (!activeChar().radar) activeChar().radar = {};
    activeChar().radar[key] = num; 
    document.getElementById(`range_${key}`).value = num; 
    document.getElementById(`num_${key}`).value = num; 
    updateRadar(); 
}

function updateRadar() { 
    const radius = 100; const textRadius = 115; let pointsStr = ""; 
    const labelsGroup = document.getElementById('radarLabelsGroup'); 
    if (!labelsGroup) return;
    labelsGroup.innerHTML = ''; 
    
    const char = activeChar();
    if (!char.radar) char.radar = { pow: 50, agi: 50, int: 50, cha: 50, luc: 50, sta: 50 };
    if (!char.radarAxes || char.radarAxes.length < 6) char.radarAxes = ['力量', '敏捷', '智力', '魅力', '幸运', '耐力'];

    radarKeys.forEach((key, i) => { 
        const value = (char.radar[key] || 0) / 100; 
        const angle = (Math.PI / 3) * i - (Math.PI / 2); 
        pointsStr += `${Math.cos(angle) * (radius * value)},${Math.sin(angle) * (radius * value)} `; 
        const text = document.createElementNS("http://www.w3.org/2000/svg", "text"); 
        text.setAttribute("x", Math.cos(angle) * textRadius); text.setAttribute("y", Math.sin(angle) * textRadius); 
        text.setAttribute("text-anchor", "middle"); text.setAttribute("dominant-baseline", "middle"); 
        text.setAttribute("class", "radar-text"); 
        text.textContent = char.radarAxes[i] || '属性';
        labelsGroup.appendChild(text); 
    }); 
    document.getElementById('radarPolygon').setAttribute('points', pointsStr.trim()); 
}

function toggleRadarEdit() {
    const panel = document.getElementById('radarEditPanel');
    if (panel.style.display === 'none' || panel.style.display === '') {
        const container = document.getElementById('radarAxisInputs'); container.innerHTML = '';
        const char = activeChar();
        if (!char.radarAxes || char.radarAxes.length < 6) char.radarAxes = ['力量', '敏捷', '智力', '魅力', '幸运', '耐力'];

        radarKeys.forEach((key, i) => {
            container.innerHTML += `<input type="text" id="editAxis_${i}" class="edit-input" style="padding:6px; margin:0; font-size:0.85rem;" value="${char.radarAxes[i]}">`;
        });
        panel.style.display = 'block';
    } else { panel.style.display = 'none'; }
}

function saveRadarAxes() {
    const char = activeChar();
    if (!char.radarAxes) char.radarAxes = [];
    radarKeys.forEach((key, i) => {
        const val = document.getElementById(`editAxis_${i}`).value.trim();
        if(val) char.radarAxes[i] = val;
    });
    document.getElementById('radarEditPanel').style.display = 'none';
    initRadar(); 
}

function addCustomRole() { 
    const role = document.getElementById('customRoleInput').value.trim(); 
    if(role && !activeChar().customRoles.includes(role)) { 
        activeChar().customRoles.push(role); 
        document.getElementById('customRoleInput').value = ''; 
        renderCustomRoles(); 
    } 
}

function deleteCustomRole(idx) {
    activeChar().customRoles.splice(idx, 1);
    renderCustomRoles();
}

function renderCustomRoles() {
    const container = document.getElementById('customRolesDisplay'); container.innerHTML = '';
    if (activeChar().customRoles.length === 0) { container.innerHTML = '<span style="color:var(--secondary); font-size:0.9rem;">暂无专属词条</span>'; return; }
    activeChar().customRoles.forEach((role, idx) => {
        const tag = document.createElement('div');
        tag.className = 'tag-pill active';
        tag.style.background = 'var(--price)';
        tag.innerHTML = `<span>${role}</span><span class="tag-delete" onclick="deleteCustomRole(${idx})">✖</span>`;
        container.appendChild(tag);
    });
}
function addSecretStat() { activeChar().secretStats.push({ name: "新属性", value: 50 }); renderSecretStats(); }
function renderSecretStats() { const container = document.getElementById('secretStatsList'); container.innerHTML = ''; activeChar().secretStats.forEach((stat, idx) => { const div = document.createElement('div'); div.className = 'custom-stat'; div.innerHTML = `<input type="text" value="${stat.name}" onchange="activeChar().secretStats[${idx}].name=this.value"><input type="range" min="0" max="100" value="${stat.value}" oninput="activeChar().secretStats[${idx}].value=parseInt(this.value)"><button onclick="activeChar().secretStats.splice(${idx},1); renderSecretStats();" style="background:none;border:none;cursor:pointer;">❌</button>`; container.appendChild(div); }); }

// ================= 编年史 =================
function getYearVal(str) { if (!str) return 0; let num = parseInt(str.replace(/[^\d]/g, '')) || 0; if (str.includes('前') || str.includes('B') || str.includes('-')) num = -num; return num; }
function renderTimeline() {
    const tlBox = document.getElementById('timelineList'); tlBox.innerHTML = ''; const track = document.createElement('div'); track.className = 'timeline-track';
    globalTimeline.sort((a, b) => getYearVal(a.year) - getYearVal(b.year)); let uniqueColors = new Set(); let yearGroups = {}; let matchedIndices = [];
    if(activeColorFilter) { globalTimeline.forEach((t, i) => { if(t.color === activeColorFilter) matchedIndices.push(i); }); }
    globalTimeline.forEach((t, idx) => {
        const dotColor = t.color || 'var(--primary)'; uniqueColors.add(dotColor); if(!yearGroups[t.year]) yearGroups[t.year] = []; yearGroups[t.year].push(dotColor);
        const wrapper = document.createElement('div'); wrapper.className = 'timeline-dot-wrapper'; wrapper.id = `tl-item-${idx}`;
        let isHighlighted = false; if (activeColorFilter) { if (dotColor !== activeColorFilter) wrapper.classList.add('dimmed'); else isHighlighted = true; }
        let detailHtml = t.detail ? `<div class="tl-detail-tooltip">${t.detail}</div>` : '';
        wrapper.innerHTML = `<button class="tl-delete" onclick="delTl(${idx})" style="position:absolute; top:-25px;">✖</button><div class="timeline-content">${detailHtml}<div class="tl-year" style="color: ${dotColor};">${t.year}</div><div class="tl-event">${t.event}</div></div><div class="timeline-dot" style="border-color: ${dotColor};"></div>`;
        track.appendChild(wrapper);
        if (isHighlighted) { let nextMatchIdx = matchedIndices[matchedIndices.indexOf(idx) + 1]; if (nextMatchIdx !== undefined && nextMatchIdx - idx > 2) { const jumpBtn = document.createElement('button'); jumpBtn.className = 'jump-btn'; jumpBtn.innerHTML = `👉 跃迁至下一高亮`; jumpBtn.onclick = () => document.getElementById(`tl-item-${nextMatchIdx}`).scrollIntoView({behavior: 'smooth', inline: 'center'}); track.appendChild(jumpBtn); } }
        const spacer = document.createElement('div'); spacer.style.width = '30px'; spacer.style.flexShrink = '0'; track.appendChild(spacer);
    });
    tlBox.appendChild(track); renderMinimap(yearGroups, uniqueColors);
    let isDown = false; let startX; let scrollLeft;
    tlBox.addEventListener('mousedown', (e) => { isDown = true; startX = e.pageX - tlBox.offsetLeft; scrollLeft = tlBox.scrollLeft; }); tlBox.addEventListener('mouseleave', () => isDown = false); tlBox.addEventListener('mouseup', () => isDown = false); tlBox.addEventListener('mousemove', (e) => { if(!isDown) return; e.preventDefault(); tlBox.scrollLeft = scrollLeft - (e.pageX - tlBox.offsetLeft - startX) * 2; });
}
function renderMinimap(yearGroups, uniqueColors) {
    const filtersBox = document.getElementById('minimapFilters'); filtersBox.innerHTML = '';
    const resetBtn = document.createElement('div'); resetBtn.className = `color-filter-btn ${activeColorFilter === null ? 'active' : ''}`; resetBtn.style.background = '#ccc'; resetBtn.title = "显示全部"; resetBtn.onclick = () => { activeColorFilter = null; renderTimeline(); }; filtersBox.appendChild(resetBtn);
    uniqueColors.forEach(color => { const btn = document.createElement('div'); btn.className = `color-filter-btn ${activeColorFilter === color ? 'active' : ''}`; btn.style.background = color; btn.onclick = () => { activeColorFilter = color; renderTimeline(); }; filtersBox.appendChild(btn); });
    const mTrack = document.getElementById('minimapTrack'); mTrack.innerHTML = '';
    Object.keys(yearGroups).forEach(year => {
        const col = document.createElement('div'); col.className = 'minimap-col'; col.innerHTML = `<div class="minimap-year">${year}</div>`;
        yearGroups[year].forEach(color => { const dot = document.createElement('div'); dot.className = 'minimap-dot'; dot.style.background = color; if(activeColorFilter && color !== activeColorFilter) dot.style.opacity = '0.2'; col.appendChild(dot); });
        col.onclick = () => { const firstTarget = globalTimeline.findIndex(t => t.year === year); if(firstTarget !== -1) document.getElementById(`tl-item-${firstTarget}`).scrollIntoView({behavior: 'smooth', inline: 'center'}); }; mTrack.appendChild(col);
    });
}
function addTimeline() { 
    const year = document.getElementById('tlYear').value.trim(); const event = document.getElementById('tlEvent').value.trim(); 
    const detail = document.getElementById('tlDetail').value.trim(); const color = document.getElementById('tlColor').value; 
    if(year && event) { globalTimeline.push({year, event, detail, color}); document.getElementById('tlYear').value=''; document.getElementById('tlEvent').value=''; document.getElementById('tlDetail').value=''; renderTimeline(); } 
}
function delTl(idx) { globalTimeline.splice(idx,1); renderTimeline(); }

// ================= 羁绊网 =================
function renderRelations() {
    const relBox = document.getElementById('relationList'); relBox.innerHTML = '';
    activeChar().relations.forEach((r, idx) => {
        const card = document.createElement('div'); card.className = 'rel-card';
        card.innerHTML = `<button style="position:absolute;top:5px;right:5px;border:none;background:none;cursor:pointer;" onclick="delRel(${idx})">❌</button><div class="rel-name">👤 <span style="text-decoration:underline; cursor:pointer; color:var(--primary);" onclick="tryJumpToChar('${r.name}')">${r.name}</span></div><div class="rel-type">🔗 ${r.type}</div><div class="rel-desc">${r.desc}</div><button class="btn btn-export" style="font-size:0.75rem; padding:4px 8px; margin-top:10px; width:fit-content; background:#6c5ce7;" onclick="openCompareModal('${r.name}')">📊 宿命对比</button>`;
        relBox.appendChild(card);
    });
    drawNetwork();
}
function addRelation() { const name = document.getElementById('relName').value.trim(); const type = document.getElementById('relType').value.trim(); const desc = document.getElementById('relDesc').value.trim(); if(name && type) { activeChar().relations.push({name, type, desc}); document.getElementById('relName').value=''; document.getElementById('relType').value=''; document.getElementById('relDesc').value=''; renderRelations(); } }
function delRel(idx) { activeChar().relations.splice(idx,1); renderRelations(); }
function toggleGlobalNetwork() { isGlobalNetwork = !isGlobalNetwork; document.getElementById('globalNetworkBtn').innerText = isGlobalNetwork ? "🎯 切换为：单人命运视角" : "🌐 切换为：全宇宙总览"; document.getElementById('globalNetworkBtn').style.background = isGlobalNetwork ? "#e84393" : "#4caf50"; drawNetwork(); }

function drawNetwork() {
    const container = document.getElementById('networkMap'); if (!container) return; 
    if (typeof vis === 'undefined') {
        container.innerHTML = `<div style="display:flex; justify-content:center; align-items:center; height:100%; color:var(--secondary); font-size:1.1rem; text-align:center; padding:20px;">⚠️ 命运之网组件已被网络拦截或加载失败...<br>这通常是因为网络防火墙导致的。<br><br>放心，这完全不影响你使用画廊、设定等其他功能！</div>`;
        return;
    }
    let nodesData = []; let edgesData = []; let addedNodes = new Set();
    const isDark = document.body.classList.contains('dark-mode'); 
    const textColor = isDark ? '#ecf0f1' : '#2c3e50'; 
    const lineColor = isDark ? 'rgba(255,255,255,0.3)' : 'rgba(0,0,0,0.3)';
    
    // ✨ 核心魔法 1：文字保护色（白天白底，黑夜黑底）
    const textStroke = isDark ? '#1e1e24' : '#ffffff'; 
    // ✨ 核心魔法 2：极其优雅的羁绊文字样式！align:'top' 让字永远乖乖骑在线上绝不飞走；strokeWidth 提供发光保护罩！
    const edgeFont = { color: textColor, size: 12, strokeWidth: 3, strokeColor: textStroke, align: 'top' };

    function addNode(name, isCenter = false, avatarUrl = "") { 
        if (!addedNodes.has(name)) { 
            let finalSize = isGlobalNetwork ? 25 : (isCenter ? 35 : 20); 
            let isOC = universe.some(c => c.characterName === name); 
            let finalColor = isOC ? '#6c5ce7' : '#00b09b'; 
            nodesData.push({ id: name, label: name, shape: avatarUrl ? 'circularImage' : 'dot', image: avatarUrl || undefined, size: finalSize, color: { background: finalColor, border: '#ffffff', highlight: { border: '#e84393' } }, font: { color: textColor, bold: isCenter || isGlobalNetwork } }); 
            addedNodes.add(name); 
        } 
    }

    if (isGlobalNetwork) {
        universe.forEach(char => { 
            addNode(char.characterName, false, char.avatarUrl); 
            char.relations.forEach(rel => { 
                let targetOC = universe.find(c => c.characterName === rel.name); 
                addNode(rel.name, false, targetOC ? targetOC.avatarUrl : ""); 
                
                let isMutual = false;
                if (targetOC) {
                    const mutualRel = targetOC.relations.find(r => r.name === char.characterName);
                    if (mutualRel && mutualRel.type === rel.type) isMutual = true;
                }
                
                if (isMutual) {
                    if (char.characterName < rel.name) {
                        // 双向羁绊：加上加粗 width: 2
                        edgesData.push({ from: char.characterName, to: rel.name, label: rel.type, font: edgeFont, color: {color: lineColor}, arrows: 'to, from', width: 2 });
                    }
                } else {
                    edgesData.push({ from: char.characterName, to: rel.name, label: rel.type, font: edgeFont, color: {color: lineColor}, arrows: 'to' }); 
                }
            }); 
        });
    } else {
        let char = activeChar(); 
        addNode(char.characterName, true, char.avatarUrl);
        
        char.relations.forEach(rel => { 
            let targetOC = universe.find(c => c.characterName === rel.name); 
            addNode(rel.name, false, targetOC ? targetOC.avatarUrl : ""); 
            
            let isMutual = false;
            if (targetOC) {
                const mutualRel = targetOC.relations.find(r => r.name === char.characterName);
                if (mutualRel && mutualRel.type === rel.type) isMutual = true;
            }
            
            if (isMutual) {
                // 双向羁绊：加上加粗 width: 2
                edgesData.push({ from: char.characterName, to: rel.name, label: rel.type, font: edgeFont, color: {color: lineColor}, arrows: 'to, from', width: 2 });
            } else {
                edgesData.push({ from: char.characterName, to: rel.name, label: rel.type, font: edgeFont, color: {color: lineColor}, arrows: 'to' }); 
            }
        });
        
        universe.forEach(otherChar => { 
            if (otherChar.characterName !== char.characterName) { 
                otherChar.relations.forEach(rel => { 
                    if (rel.name === char.characterName) { 
                        let isMutual = false;
                        const mutualRel = char.relations.find(r => r.name === otherChar.characterName);
                        if (mutualRel && mutualRel.type === rel.type) isMutual = true;
                        
                        if (!isMutual) {
                            addNode(otherChar.characterName, false, otherChar.avatarUrl); 
                            edgesData.push({ from: otherChar.characterName, to: char.characterName, label: rel.type, font: edgeFont, color: {color: '#e84393'}, arrows: 'to', dashes: true }); 
                        }
                    } 
                }); 
            } 
        });
    }
    
    const data = { nodes: new vis.DataSet(nodesData), edges: new vis.DataSet(edgesData) }; 
    
    // 检测是否为手机端
    const isMobile = window.innerWidth <= 768;

    // ✨ 核心物理魔法：注入防卡死引擎
    const options = { 
        physics: { 
            enabled: !(isMobile && isIOS), // 💡 终极护航：手机端强制关闭物理抖动，保证绝对丝滑不崩溃！
            barnesHut: { 
                gravitationalConstant: -2800, 
                centralGravity: 0.2,         
                springLength: 160, 
                springConstant: 0.05,
                damping: 0.25                          
            },
            minVelocity: 0.01                 
        }, 
        interaction: { hover: true, tooltipDelay: 200, zoomView: true, dragView: true } 
    };
    
    if (networkInstance) networkInstance.destroy(); networkInstance = new vis.Network(container, data, options); 
    networkInstance.on("doubleClick", function (params) { if (params.nodes.length > 0) tryJumpToChar(params.nodes[0]); });
}
function tryJumpToChar(targetName) {
    if(isLoadingNewChar) return; isLoadingNewChar = true; const targetIndex = universe.findIndex(c => c.characterName.trim() === targetName.trim());
    if (targetIndex !== -1 && targetIndex !== activeCharIndex) { loadCharacter(targetIndex); renderDockCharacters(); alert(`🧙‍♂️ 宇宙跃迁！已成功切换至【${targetName}】！`); } else if (targetIndex === activeCharIndex) { alert("你已经在看这个角色啦！"); } else { alert(`👤 宇宙中未找到【${targetName}】。请先导入他/她的数据！`); } isLoadingNewChar = false;
}

// ================= 弹幕与库 =================
function toggleDanmaku() { danmakuEnabled = !danmakuEnabled; const btn = document.getElementById('danmakuToggleBtn'); btn.textContent = danmakuEnabled ? "💬 弹幕: 开启" : "🔕 弹幕: 关闭"; btn.style.background = danmakuEnabled ? "#e91e63" : "#7f8c8d"; document.getElementById('danmakuStage').style.display = danmakuEnabled ? "block" : "none"; }
function createExplosion(x, y) { const colors = ['#ff4757', '#2ed573', '#1e90ff', '#ffa502']; for(let i=0; i<8; i++) { const p = document.createElement('div'); p.className = 'particle'; p.style.width = p.style.height = `${Math.random()*8+4}px`; p.style.background = colors[Math.floor(Math.random()*colors.length)]; p.style.left = `${x}px`; p.style.top = `${y}px`; p.style.setProperty('--tx', `${(Math.random()-0.5)*100}px`); p.style.setProperty('--ty', `${(Math.random()-0.5)*100}px`); document.body.appendChild(p); setTimeout(() => p.remove(), 500); } }
function promptDanmaku() { if(!danmakuEnabled) { alert("请先在画廊上方开启弹幕哦！"); return; } const t = prompt("💬 发送属于该角色的弹幕："); if(t && t.trim()) { const d = {id: Date.now(), text: t.trim(), likes: 0}; activeChar().danmakuList.push(d); spawnDanmakuVisual(d); } }
function spawnDanmakuVisual(dData) {
    if(!danmakuEnabled) return; const el = document.createElement('div'); el.className = 'danmaku-item'; let heartHtml = dData.likes > 0 ? `<span style="color:#ffeb3b; margin-left:5px;">❤️ ${dData.likes}</span>` : ''; el.innerHTML = `<span>${dData.text}</span>${heartHtml}`; el.style.right = `${Math.floor(Math.random() * 60)}%`; el.style.animationDuration = `${8 + Math.random() * 6}s`;
    el.onclick = function() { const target = activeChar().danmakuList.find(d => d.id === dData.id); if(target) { target.likes = (target.likes || 0) + 1; el.innerHTML = `<span>${target.text}</span><span style="color:#ffeb3b; margin-left:5px;">❤️ ${target.likes}</span>`; } };
    const detonate = (clientX, clientY) => { activeChar().danmakuList = activeChar().danmakuList.filter(d => d.id !== dData.id); createExplosion(clientX, clientY); el.remove(); };
    el.oncontextmenu = (e) => { e.preventDefault(); detonate(e.clientX, e.clientY); }; let pressTimer; el.addEventListener('touchstart', (e) => { pressTimer = window.setTimeout(() => { detonate(e.touches[0].clientX, e.touches[0].clientY); }, 600); }, {passive: true}); el.addEventListener('touchend', () => { clearTimeout(pressTimer); }); el.addEventListener('touchmove', () => { clearTimeout(pressTimer); });
    document.getElementById('danmakuStage').appendChild(el); el.addEventListener('animationend', () => el.remove());
}
setInterval(() => { if(danmakuEnabled && activeChar() && activeChar().danmakuList && activeChar().danmakuList.length > 0) { spawnDanmakuVisual(activeChar().danmakuList[Math.floor(Math.random() * activeChar().danmakuList.length)]); } }, 3000);
function updateBgm() { activeChar().bgmUrl = document.getElementById('bgmUrlInput').value.trim(); document.getElementById('bgmAudio').src = activeChar().bgmUrl; }
function toggleTheme() { isDarkMode = !isDarkMode; if(isDarkMode) document.body.classList.add('dark-mode'); else document.body.classList.remove('dark-mode'); }

// ================= 百科渲染 =================
function renderWikiList() {
    const list = document.getElementById('wikiList'); list.innerHTML = ''; 
    let topLevelGroups = {}; let childrenMap = {}; const allTitles = new Set(globalWiki.map(w => w.title.trim()));
    globalWiki.forEach(w => {
        let cat = (w.category || "未分类").trim();
        if (allTitles.has(cat)) { if (!childrenMap[cat]) childrenMap[cat] = []; childrenMap[cat].push(w); } 
        else { if (!topLevelGroups[cat]) topLevelGroups[cat] = []; topLevelGroups[cat].push(w); }
    });
    function renderItems(itemsArray, depth) {
        itemsArray.forEach(wiki => {
            const div = document.createElement('div'); div.className = `wiki-item ${currentWikiId === wiki.id ? 'active' : ''}`;
            let indent = depth * 15; let prefix = depth > 0 ? '└ ' : '';
            div.style.marginLeft = `${indent}px`; div.textContent = prefix + (wiki.title || "未命名词条");
            div.onclick = () => openWikiEditor(wiki.id); list.appendChild(div);
            if (childrenMap[wiki.title.trim()]) { renderItems(childrenMap[wiki.title.trim()], depth + 1); }
        });
    }
    Object.keys(topLevelGroups).forEach(cat => {
        const catTitle = document.createElement('div'); catTitle.className = 'wiki-category-title'; catTitle.textContent = `▼ ${cat}`; list.appendChild(catTitle);
        renderItems(topLevelGroups[cat], 0);
    });
}
function createNewWiki() { const newWiki = { id: Date.now(), category: "", title: "新词条", desc: "" }; globalWiki.push(newWiki); openWikiEditor(newWiki.id); }
function openWikiEditor(id) { currentWikiId = id; const wiki = globalWiki.find(w => w.id === id); document.getElementById('wikiEditorArea').style.display = 'flex'; document.getElementById('wikiCategory').value = wiki.category || ""; document.getElementById('wikiTitle').value = wiki.title || ""; document.getElementById('wikiDesc').value = wiki.desc || ""; renderWikiList(); }
function saveWiki() { if(!currentWikiId) return; const wiki = globalWiki.find(w => w.id === currentWikiId); wiki.category = document.getElementById('wikiCategory').value.trim() || "未分类"; wiki.title = document.getElementById('wikiTitle').value.trim() || "未命名"; wiki.desc = document.getElementById('wikiDesc').value; renderWikiList(); }
function deleteCurrentWiki() { if(!currentWikiId) return; if(confirm("🗑️ 确定要把这个设定抹除吗？")) { globalWiki = globalWiki.filter(w => w.id !== currentWikiId); currentWikiId = null; document.getElementById('wikiEditorArea').style.display = 'none'; renderWikiList(); } }

// ================= 魔链 =================
function updateBiography() { activeChar().biography = document.getElementById('charBiography').value; }
function switchBioMode(mode) {
    const editArea = document.getElementById('charBiography'); const readArea = document.getElementById('charBiographyPreview'); const btnEdit = document.getElementById('btnBioEdit'); const btnRead = document.getElementById('btnBioRead');
    if (mode === 'edit') { editArea.style.display = 'block'; readArea.style.display = 'none'; btnEdit.style.display = 'none'; btnRead.style.display = 'inline-block'; } else { updateBiography(); editArea.style.display = 'none'; readArea.style.display = 'block'; btnEdit.style.display = 'inline-block'; btnRead.style.display = 'none'; readArea.innerHTML = parseMagicLinks(activeChar().biography); }
}
function escapeRegExp(string) { return string.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'); }
function parseMagicLinks(text) {
    if (!text) return "这个人很神秘，还没有写下任何传记..."; let parsedText = text.replace(/</g, "&lt;").replace(/>/g, "&gt;"); 
    let years = [...new Set(globalTimeline.map(t => t.year))].filter(y => y).sort((a, b) => b.length - a.length);
    years.forEach(year => { const regex = new RegExp(`(${escapeRegExp(year)})`, 'g'); parsedText = parsedText.replace(regex, `<span class="magic-link magic-link-year" onmousemove="showMagicTooltip('year', '$1', event)" onmouseleave="hideMagicTooltip()">$1</span>`); });
    let wikiTitles = globalWiki.map(w => w.title).filter(t => t).sort((a, b) => b.length - a.length);
    wikiTitles.forEach(title => { const regex = new RegExp(`(${escapeRegExp(title)})`, 'g'); parsedText = parsedText.replace(regex, `<span class="magic-link magic-link-wiki" onmousemove="showMagicTooltip('wiki', '$1', event)" onmouseleave="hideMagicTooltip()">$1</span>`); });
    return parsedText;
}
function showMagicTooltip(type, keyword, e) {
    const tooltip = document.getElementById('magicTooltip'); let content = "";
    if (type === 'wiki') { let w = globalWiki.find(x => x.title === keyword); if(w) content = `<div style="color:var(--secondary); font-size:0.8rem; font-weight:bold; margin-bottom:5px;">🏷️ 母分类：${w.category || '未分类'}</div><div style="font-size:1.2rem; color:var(--primary); font-weight:bold; margin-bottom:10px;">${w.title}</div><div style="font-size:0.9rem; line-height:1.6; color:#ddd;">${w.desc ? w.desc.substring(0, 100) + (w.desc.length > 100 ? '...' : '') : '暂无详细描述。'}</div>`; } 
    else if (type === 'year') { let events = globalTimeline.filter(t => t.year === keyword); content = `<div style="font-size:1.2rem; color:var(--primary); font-weight:bold; margin-bottom:10px;">⏳ ${keyword} 宇宙纪事</div><ul style="margin:0; padding-left:20px; font-size:0.9rem; color:#ddd; line-height:1.6;">`; events.forEach(ev => content += `<li>${ev.event}</li>`); content += `</ul>`; }
    tooltip.innerHTML = content; tooltip.style.display = 'block'; tooltip.style.left = (e.pageX + 15) + 'px'; tooltip.style.top = (e.pageY + 15) + 'px';
}
function hideMagicTooltip() { document.getElementById('magicTooltip').style.display = 'none'; }

// ================= 图书馆 =================
function populateLibraryDropdowns() {
    const coverSel = document.getElementById('bookCoverSelect'); const cgSel = document.getElementById('chapterCgSelect');
    const curCover = coverSel.value; const curCg = cgSel.value;
    let optionsHtml = '<option value="">(无 / 请选择画廊图片)</option>';
    activeChar().items.forEach(item => { let label = item.intro ? item.intro.substring(0, 15) : "未命名图片"; optionsHtml += `<option value="${item.imageSrc}">${label}</option>`; });
    coverSel.innerHTML = optionsHtml; cgSel.innerHTML = optionsHtml; coverSel.value = curCover; cgSel.value = curCg;
}
function renderBookList() {
    const shelf = document.getElementById('bookShelf'); shelf.innerHTML = '';
    activeChar().library.forEach(book => {
        const div = document.createElement('div'); div.className = `book-item ${currentBookId === book.id ? 'active' : ''}`;
        let coverImg = book.coverUrl || 'https://via.placeholder.com/45x65?text=无封面';
        div.innerHTML = `<img src="${coverImg}" class="book-cover"><div class="book-info"><div class="book-title-text">${book.title || "未命名卷"}</div><div class="book-chapter-count">共 ${book.chapters.length} 章</div></div>`;
        div.onclick = () => openBookEditor(book.id); shelf.appendChild(div);
    });
    if(!currentBookId) document.getElementById('bookEditorArea').style.display = 'none';
}
function createNewBook() { const newBook = { id: Date.now(), title: "新篇章", coverUrl: "", chapters: [] }; activeChar().library.push(newBook); openBookEditor(newBook.id); }
function openBookEditor(id) { currentBookId = id; currentChapterId = null; const book = activeChar().library.find(b => b.id === id); document.getElementById('bookEditorArea').style.display = 'block'; document.getElementById('chapterEditorArea').style.display = 'none'; document.getElementById('bookTitle').value = book.title; document.getElementById('bookCoverSelect').value = book.coverUrl; renderChapterList(); renderBookList(); }
function saveBook() { if(!currentBookId) return; const book = activeChar().library.find(b => b.id === currentBookId); book.title = document.getElementById('bookTitle').value.trim() || "未命名卷"; book.coverUrl = document.getElementById('bookCoverSelect').value; renderBookList(); }
function renderChapterList() {
    const list = document.getElementById('chapterList'); list.innerHTML = ''; if(!currentBookId) return;
    const book = activeChar().library.find(b => b.id === currentBookId);
    book.chapters.forEach((chap, idx) => { const div = document.createElement('div'); div.className = `chapter-item ${currentChapterId === chap.id ? 'active' : ''}`; div.textContent = `${idx + 1}. ${chap.title || "未命名章节"}`; div.onclick = () => openChapterEditor(chap.id); list.appendChild(div); });
}
function createNewChapter() { if(!currentBookId) return; const book = activeChar().library.find(b => b.id === currentBookId); const newChap = { id: Date.now(), title: "新章节", content: "", cgUrl: "", bgmUrl: "" }; book.chapters.push(newChap); openChapterEditor(newChap.id); renderBookList(); }
function openChapterEditor(id) { currentChapterId = id; const book = activeChar().library.find(b => b.id === currentBookId); const chap = book.chapters.find(c => c.id === id); document.getElementById('chapterEditorArea').style.display = 'flex'; document.getElementById('chapterTitle').value = chap.title; document.getElementById('chapterContent').value = chap.content; document.getElementById('chapterCgSelect').value = chap.cgUrl || ""; document.getElementById('chapterBgm').value = chap.bgmUrl || ""; renderChapterList(); }
function saveChapter() { if(!currentBookId || !currentChapterId) return; const book = activeChar().library.find(b => b.id === currentBookId); const chap = book.chapters.find(c => c.id === currentChapterId); chap.title = document.getElementById('chapterTitle').value.trim() || "未命名章节"; chap.content = document.getElementById('chapterContent').value; chap.cgUrl = document.getElementById('chapterCgSelect').value; chap.bgmUrl = document.getElementById('chapterBgm').value.trim(); renderChapterList(); }
function deleteCurrentChapter() { if(!currentBookId || !currentChapterId) return; if(confirm("🗑️ 确定要将这一章彻底删除吗？")) { const book = activeChar().library.find(b => b.id === currentBookId); book.chapters = book.chapters.filter(c => c.id !== currentChapterId); currentChapterId = null; document.getElementById('chapterEditorArea').style.display = 'none'; renderChapterList(); renderBookList(); } }

function enterZenMode() {
    if(!currentBookId || !currentChapterId) return; const book = activeChar().library.find(b => b.id === currentBookId); const chap = book.chapters.find(c => c.id === currentChapterId);
    const overlay = document.getElementById('zenReaderOverlay'); const titleEl = document.getElementById('zenTitle'); const bodyEl = document.getElementById('zenBody');
    bodyEl.innerHTML = parseMagicLinks(chap.content); titleEl.textContent = chap.title;
    if (chap.cgUrl) { overlay.style.backgroundImage = `url(${chap.cgUrl})`; document.getElementById('zenGlass').style.background = 'rgba(0,0,0,0.6)'; } 
    else { overlay.style.backgroundImage = 'none'; document.getElementById('zenGlass').style.background = 'rgba(10,10,10,0.95)'; }
    const audioPlayer = document.getElementById('bgmAudio'); previousBgmUrl = audioPlayer.src; 
    if (chap.bgmUrl) { audioPlayer.src = chap.bgmUrl; audioPlayer.play().catch(e => console.log("自动播放可能被浏览器限制")); }
    overlay.style.display = 'block';
}
function exitZenMode() { document.getElementById('zenReaderOverlay').style.display = 'none'; const audioPlayer = document.getElementById('bgmAudio'); if (previousBgmUrl && previousBgmUrl !== window.location.href) { audioPlayer.src = previousBgmUrl; } else { audioPlayer.pause(); audioPlayer.src = ""; } }

// ================= 设置面板、宇宙黑匣子 & 一键换肤系统 =================
let isAutoSaveEnabled = true;

function openSettingsModal() { 
    const mode = localStorage.getItem('universe_dock_mode') || 'always'; 
    const autoSave = localStorage.getItem('universe_autosave') || 'on';
    const theme = localStorage.getItem('universe_theme') || 'default'; 
    const imageQuality = localStorage.getItem('universe_image_quality') || 'compressed'; // 🌟 新增：读取画质设置
    
    document.getElementById('dockModeSelect').value = mode; 
    document.getElementById('autoSaveSelect').value = autoSave;
    document.getElementById('themeSelect').value = theme; 
    document.getElementById('imageQualitySelect').value = imageQuality; // 🌟 新增：绑定画质开关
    
    document.getElementById('settingsModal').style.display = 'flex'; 
}

function closeSettingsModal() { document.getElementById('settingsModal').style.display = 'none'; }

// 统一保存所有设置
function saveSettings() { 
    const mode = document.getElementById('dockModeSelect').value; 
    const autoSave = document.getElementById('autoSaveSelect').value;
    const theme = document.getElementById('themeSelect').value; 
    const imageQuality = document.getElementById('imageQualitySelect').value; // 🌟 新增：获取画质设置
    
    localStorage.setItem('universe_dock_mode', mode); 
    localStorage.setItem('universe_autosave', autoSave);
    localStorage.setItem('universe_theme', theme); 
    localStorage.setItem('universe_image_quality', imageQuality); // 🌟 新增：保存画质设置
    
    isAutoSaveEnabled = (autoSave === 'on');
    applyDockMode(); 
    applyTheme(); 
}

function applyDockMode() { 
    const mode = localStorage.getItem('universe_dock_mode') || 'always'; 
    isAutoSaveEnabled = (localStorage.getItem('universe_autosave') !== 'off');
    if (mode === 'autohide') { document.body.classList.add('dock-autohide'); } else { document.body.classList.remove('dock-autohide'); } 
}

// 🎨 核心魔法：应用主题皮肤
function applyTheme() {
    const theme = localStorage.getItem('universe_theme') || 'default';
    
    // 先脱掉所有特殊的皮肤
    document.body.classList.remove('theme-scifi', 'theme-medieval', 'theme-strawberry', 'theme-starmoon', 'theme-british', 'theme-misty'); 
    
    // 如果选了特殊的皮肤，就穿上它对应的衣服
    if (theme !== 'default') {
        document.body.classList.add(`theme-${theme}`);
    }
    
    // 🍎 核心逻辑：如果雷达发现是苹果设备，强制给网页贴上防崩标签！
    if (isIOS) {
        document.body.classList.add('ios-safe-mode');
    }
}

// 每 10 秒默默存入虚拟内存，加入防爆装甲
setInterval(() => {
    if (isAutoSaveEnabled && universe && universe.length > 0) {
        try {
            const backupData = { version: 11.8, characters: universe, wiki: globalWiki, timeline: globalTimeline };
            localStorage.setItem('pocket_star_blackbox', JSON.stringify(backupData));
            
            const now = new Date();
            const timeStr = `${now.getHours()}:${now.getMinutes() < 10 ? '0'+now.getMinutes() : now.getMinutes()}:${now.getSeconds() < 10 ? '0'+now.getSeconds() : now.getSeconds()}`;
            const timeDisplay = document.getElementById('lastBackupTime');
            if (timeDisplay) timeDisplay.textContent = "上次自动备份: " + timeStr + " ✅";
        } catch (e) {
            // 核心防线：拦截 5MB 容量溢出错误，不再静默装死！
            const timeDisplay = document.getElementById('lastBackupTime');
            if (timeDisplay) timeDisplay.textContent = "❌ 备份失败: 宇宙数据过大(超出浏览器5MB限制)";
        }
    }
}, 10000);

// 提取急救数据 (由妈咪手动控制)
function manualRecoverBlackBox() {
    const backupStr = localStorage.getItem('pocket_star_blackbox');
    if (!backupStr) { alert("📭 黑匣子里空空如也，没有找到备份数据！"); return; }
    try {
        const data = JSON.parse(backupStr);
        if (data && data.characters) {
            if(confirm("⚠️ 警告：恢复黑匣子数据将【彻底覆盖】你当前桌面的所有内容！\n如果你当前桌面有重要内容，请先点【保存宇宙】导出备份。\n\n你确定要恢复上次意外关闭前的进度吗？")) {
                universe = data.characters;
                globalWiki = data.wiki || [];
                globalTimeline = data.timeline || [];
                init();
                closeSettingsModal();
                alert("🎉 抢救成功！已为你还原断电/误关前的宇宙！");
            }
        }
    } catch(e) { alert("❌ 备份数据损坏！"); }
}

// ================= V11.9 极简并排双雷达引擎 (对照参考图) =================
function drawSingleRadarChart(svgId, character, colorAorB) {
    const svg = document.getElementById(svgId);
    const radius = 100; const textRadius = 118; 
    let points = "";
    
    const labelsGroup = svg.querySelector('.radar-labels-group');
    labelsGroup.innerHTML = '';
    
    const keys = ['pow', 'agi', 'int', 'cha', 'luc', 'sta'];
    const axes = character.radarAxes || ['力量', '敏捷', '智力', '魅力', '幸运', '耐力'];
    
    keys.forEach((key, i) => {
        const angle = (Math.PI / 3) * i - (Math.PI / 2);
        const val = (character.radar[key] || 0) / 100;
        const x = Math.cos(angle) * (radius * val);
        const y = Math.sin(angle) * (radius * val);
        points += `${x},${y} `;
        
        const labelText = document.createElementNS("http://www.w3.org/2000/svg", "text");
        labelText.setAttribute("x", Math.cos(angle) * textRadius);
        labelText.setAttribute("y", Math.sin(angle) * textRadius);
        labelText.setAttribute("text-anchor", "middle"); 
        labelText.setAttribute("dominant-baseline", "middle");
        labelText.setAttribute("class", "radar-label-text-clean");
        labelText.textContent = axes[i];
        labelsGroup.appendChild(labelText);
    });
    
    const fillPoly = svg.querySelector('.radar-fill-poly-clean');
    fillPoly.setAttribute('points', points.trim());
    fillPoly.classList.remove('fill-color-a', 'fill-color-b');
    fillPoly.classList.add(colorAorB === 'a' ? 'fill-color-a' : 'fill-color-b');
}

function openCompareModal(targetName) {
    const charA = activeChar();
    const charB = universe.find(c => c.characterName === targetName);
    if (!charB) { alert(`宇宙中尚未检索到【${targetName}】的数据档案！`); return; }
    
    // 自动提取羁绊关系
    const relData = charA.relations.find(r => r.name === targetName);
    document.getElementById('compareRelType').value = relData ? relData.type : "宿命";

    // 头像与姓名
    document.getElementById('compareAvatarA').src = charA.avatarUrl || "https://via.placeholder.com/120?text=A";
    document.getElementById('compareNameA').textContent = charA.characterName;
    document.getElementById('compareAvatarB').src = charB.avatarUrl || "https://via.placeholder.com/120?text=B";
    document.getElementById('compareNameB').textContent = charB.characterName;

    // 画雷达
    drawSingleRadarChart('radarSvgA', charA, 'a');
    drawSingleRadarChart('radarSvgB', charB, 'b');

    // 🌟 核心修复：提取真正的专属词条，并化作绝美胶囊放在雷达下方！
    const rolesA = (charA.customRoles && charA.customRoles.length > 0) ? charA.customRoles : (charA.customRole ? [charA.customRole] : []);
    document.getElementById('compareRoleA').innerHTML = rolesA.length > 0 
        ? rolesA.map(r => `<span style="background:rgba(233,30,99,0.08); color:#e91e63; padding:6px 16px; border-radius:20px; font-size:0.95rem; font-weight:bold; border:1px solid rgba(233,30,99,0.3); letter-spacing:1px; box-shadow:0 2px 5px rgba(0,0,0,0.02);">${r}</span>`).join('') 
        : `<span style="color:#aaa; font-size:0.9rem; font-style:italic;">无专属词条</span>`;

    const rolesB = (charB.customRoles && charB.customRoles.length > 0) ? charB.customRoles : (charB.customRole ? [charB.customRole] : []);
    document.getElementById('compareRoleB').innerHTML = rolesB.length > 0 
        ? rolesB.map(r => `<span style="background:rgba(0,176,155,0.08); color:#00b09b; padding:6px 16px; border-radius:20px; font-size:0.95rem; font-weight:bold; border:1px solid rgba(0,176,155,0.3); letter-spacing:1px; box-shadow:0 2px 5px rgba(0,0,0,0.02);">${r}</span>`).join('') 
        : `<span style="color:#aaa; font-size:0.9rem; font-style:italic;">无专属词条</span>`;

    // 自定义属性列表
    const statsContainer = document.getElementById('compareStatsList');
    statsContainer.innerHTML = '';
    let allStatNames = new Set();
    if(charA.secretStats) charA.secretStats.forEach(s => allStatNames.add(s.name));
    if(charB.secretStats) charB.secretStats.forEach(s => allStatNames.add(s.name));

    if (allStatNames.size === 0) {
        statsContainer.innerHTML = '<div style="color:#999; text-align:center; padding:20px;">两人都没有自定义属性哦~</div>';
    } else {
        [...allStatNames].forEach(statName => {
            let valA = 0; let valB = 0;
            if(charA.secretStats) { let s = charA.secretStats.find(x => x.name === statName); if(s) valA = s.value; }
            if(charB.secretStats) { let s = charB.secretStats.find(x => x.name === statName); if(s) valB = s.value; }
            
            const row = document.createElement('div');
            row.className = 'stat-compare-row-clean';
            row.innerHTML = `
                <div style="width:30px; text-align:center;"><input type="checkbox" checked onchange="this.parentElement.parentElement.classList.toggle('disabled')" style="cursor:pointer; width:16px; height:16px;"></div>
                <div style="width:100px; text-align:right; font-size:0.9rem; color:#666; font-weight:bold;">${statName}</div>
                <div style="flex:1; display:flex; align-items:center; gap:8px; padding-left:15px;">
                    <div style="flex:1; height:8px; background:#f0f0f0; border-radius:4px; display:flex; justify-content:flex-end; overflow:hidden;">
                        <div style="height:100%; background:#e91e63; width:${valA}%;"></div>
                    </div>
                    <span style="width:35px; font-size:0.85rem; color:#e91e63; font-weight:bold;">${valA}</span>
                    <div style="flex:1; height:8px; background:#f0f0f0; border-radius:4px; overflow:hidden;">
                        <div style="height:100%; background:#00b09b; width:${valB}%;"></div>
                    </div>
                    <span style="width:35px; font-size:0.85rem; color:#00b09b; font-weight:bold;">${valB}</span>
                </div>
            `;
            statsContainer.appendChild(row);
        });
    }
    document.getElementById('compareModal').style.display = 'flex';
}

// ================= V11.9.5 宇宙词条检索雷达 =================
let currentRoleFilter = null;

function openRoleSearchModal() {
    currentRoleFilter = null; // 打开时默认看全部
    renderRoleSearchTags();
    renderRoleSearchResults();
    document.getElementById('roleSearchModal').style.display = 'flex';
}

function renderRoleSearchTags() {
    const container = document.getElementById('roleSearchTags');
    container.innerHTML = '';
    
    // 极其智能：自动去全宇宙抓取所有出现过的词条，并去重！（已兼容多重词条）
    const roles = new Set();
    universe.forEach(c => {
        if (c.customRoles && c.customRoles.length > 0) {
            c.customRoles.forEach(r => { if(r.trim()) roles.add(r.trim()); });
        } else if (c.customRole) { 
            roles.add(c.customRole.trim()); 
        } // 兼容老数据
    });
    
    // 生成“全部”按钮
    const allBtn = document.createElement('div');
    allBtn.className = `tag-pill ${currentRoleFilter === null ? 'active' : ''}`;
    allBtn.textContent = "🌍 全宇宙生命";
    allBtn.onclick = () => { currentRoleFilter = null; renderRoleSearchTags(); renderRoleSearchResults(); };
    container.appendChild(allBtn);
    
    // 生成各个专属词条的按钮
    roles.forEach(role => {
        const btn = document.createElement('div');
        btn.className = `tag-pill ${currentRoleFilter === role ? 'active' : ''}`;
        btn.textContent = `🏷️ ${role}`;
        btn.onclick = () => { currentRoleFilter = role; renderRoleSearchTags(); renderRoleSearchResults(); };
        container.appendChild(btn);
    });
}

function renderRoleSearchResults() {
    const container = document.getElementById('roleSearchResults');
    container.innerHTML = '';
    
    let matchCount = 0;

    universe.forEach((char, index) => {
        // 兼容多重词条与老数据
        const cRoles = char.customRoles && char.customRoles.length > 0 ? char.customRoles : (char.customRole ? [char.customRole] : []);
        
        // 核心过滤逻辑：如果点了某个词条，但该角色不包含这个词条，就隐藏
        if (currentRoleFilter !== null && !cRoles.includes(currentRoleFilter)) return;
        
        matchCount++;
        const card = document.createElement('div');
        card.className = 'role-search-card';
        card.title = "点击跃迁至该角色";
        
        // ⭐ 魔法跳转：点击卡片，关掉弹窗，瞬间切换到该角色！
        card.onclick = () => {
            document.getElementById('roleSearchModal').style.display = 'none';
            switchChar(index); 
            alert(`🚀 跃迁成功！已降临【${char.characterName}】的档案！`);
        };
        
        const avatar = char.avatarUrl || "https://via.placeholder.com/80?text=OC";
        const roleText = cRoles.length > 0 ? cRoles.join(' | ') : "无词条";
        
        card.innerHTML = `
            <img src="${avatar}" class="role-search-avatar">
            <div class="role-search-name">${char.characterName}</div>
            <div class="role-search-role" style="white-space:nowrap; overflow:hidden; text-overflow:ellipsis; width:100%; text-align:center;">${roleText}</div>
        `;
        container.appendChild(card);
    });
    
    if (matchCount === 0) {
        container.innerHTML = '<div style="grid-column: 1 / -1; text-align:center; color:var(--secondary); padding: 40px; font-size:1.1rem;">没有找到匹配的角色哦~</div>';
    }
}

// ================= V12.0 史诗级长图洗印引擎 =================

// 1. 导出画廊多选价目表（一排两图绝美网格）
// 1. 导出画廊多选价目表（一排两图绝美网格）
function exportGalleryImage() {
    if (selectedItemIds.size === 0) { alert("⚠️ 请先勾选要导出的稿件哦！"); return; }
    
    alert("📸 正在洗印绝美图鉴，请不要切换页面，稍候...");
    
    // 在屏幕外建一个隐形的“绝美影棚”
    const container = document.createElement('div');
    container.style.width = '900px'; // 完美的长图宽度
    container.style.padding = '50px';
    container.style.background = '#fdfbf7'; // 极具质感的羊皮纸底色
    
    // 🌟 修复：不用 -9999px 藏到天涯海角了，用透明度藏在底层，防止手机端不渲染！
    container.style.position = 'absolute';
    container.style.left = '0'; 
    container.style.top = '0';
    container.style.zIndex = '-9999';
    container.style.opacity = '0.01'; // 几乎透明，看不见但占着位置
    container.style.fontFamily = "'Noto Serif SC', serif";
    
    let total = 0;
    const selectedItems = activeChar().items.filter(item => selectedItemIds.has(item.id));
    
    let html = `
        <div style="text-align:center; margin-bottom: 40px; border-bottom: 2px solid #5d4037; padding-bottom: 20px;">
            <h1 style="margin:0; font-size:3rem; color:#5d4037; letter-spacing: 4px;">${activeChar().characterName} 的专属图鉴</h1>
            <div style="font-size:1.2rem; color:#8d6e63; margin-top:15px; font-weight:bold;">共收录 ${selectedItems.length} 份稿件档案</div>
        </div>
        <div style="display:grid; grid-template-columns: 1fr 1fr; gap: 30px;">
    `;
    
    selectedItems.forEach(item => {
        total += (item.price || 0);
        let tagsStr = item.tags.map(t => `<span style="background:#f5f0e6; color:#5d4037; padding:4px 10px; border-radius:6px; font-size:0.85rem; margin-right:8px; border:1px solid #e7dcc8;">${t}</span>`).join('');
        html += `
            <div style="background:white; border:2px solid #e7dcc8; border-radius:16px; overflow:hidden; box-shadow:0 8px 20px rgba(0,0,0,0.05);">
                <div style="width:100%; height:350px; background-image:url('${item.imageSrc}'); background-size:cover; background-position:top center;"></div>
                <div style="padding:20px;">
                    <div style="font-size:1.2rem; font-weight:bold; margin-bottom:12px; color:#3e2723;">${item.intro || '无标题记录'}</div>
                    <div style="margin-bottom:15px;">${tagsStr}</div>
                    <div style="font-size:1.5rem; font-weight:bold; color:#d32f2f; text-align:right;">¥ ${item.price || 0}</div>
                </div>
            </div>
        `;
    });
    
    html += `
        </div>
        <div style="margin-top: 50px; text-align:right; font-size: 1.5rem; font-weight:bold; border-top: 2px dashed #e7dcc8; padding-top: 30px; color: #5d4037;">
            总估值: <span style="color:#d32f2f; font-size: 2.5rem; margin-left: 15px;">¥ ${total.toFixed(2)}</span>
        </div>
        <div style="text-align:center; margin-top: 30px; font-size:0.9rem; color:#aaa;">Generated by 摘星宇宙 OC 系统</div>
    `;
    
    container.innerHTML = html;
    document.body.appendChild(container);
    
    // 🌟 修复：苹果显卡防爆降级！苹果用 1 倍标准清，电脑和安卓用 2 倍超清
    const renderScale = isIOS ? 1 : 2; 
    
    html2canvas(container, { scale: renderScale, useCORS: true, backgroundColor: '#fdfbf7', windowWidth: 1000 }).then(canvas => {
        const link = document.createElement('a');
        link.download = `${activeChar().characterName}_图鉴价目表.jpg`;
        // 苹果设备稍微降低一点点输出质量（0.8），进一步防止保存时崩溃
        link.href = canvas.toDataURL('image/jpeg', isIOS ? 0.8 : 0.9);
        link.click();
        document.body.removeChild(container); 
    });
}

// 2. 导出羁绊宿命对比图
// 2. 导出羁绊宿命对比图
function exportCompareImage() {
    alert("📸 正在洗印宿命档案，请稍候...");
    
    const modalContent = document.querySelector('#compareModal .modal-content');
    if (!modalContent) { alert("找不到弹窗内容！"); return; }
    
    const closeBtn = modalContent.querySelector(`button[onclick*="display='none'"]`); 
    const exportBtn = document.getElementById('btnExportCompare'); 
    const tagsBox = document.getElementById('compareRelTags'); 
    const relInput = document.getElementById('compareRelType'); 
    const statsList = document.getElementById('compareStatsList'); 
    
    if(closeBtn) closeBtn.style.display = 'none';
    if(exportBtn) exportBtn.style.display = 'none';
    if(tagsBox) tagsBox.style.display = 'none';
    
    const relSpan = document.createElement('span');
    relSpan.textContent = relInput.value;
    relSpan.style.color = 'var(--primary)';
    relSpan.style.fontSize = '1.8rem';
    relSpan.style.fontWeight = 'bold';
    relSpan.style.margin = '0 10px';
    relSpan.style.borderBottom = '2px solid var(--primary)';
    relInput.style.display = 'none'; 
    relInput.parentNode.insertBefore(relSpan, relInput); 
    
    const originalBg = modalContent.style.background;
    const originalHeight = modalContent.style.height;
    const originalOverflow = modalContent.style.overflowY;
    const originalStatsMaxHeight = statsList ? statsList.style.maxHeight : '';
    
    // 🌟 修复魔法：获取原始宽度，并强行把宽度撑到 900px 电脑级别！
    const originalWidth = modalContent.style.width;
    const originalMaxWidth = modalContent.style.maxWidth;
    const originalPadding = modalContent.style.padding;

    modalContent.style.background = '#ffffff';
    modalContent.style.height = 'auto';         
    modalContent.style.overflowY = 'visible';   
    modalContent.style.width = '900px';        // 强制大屏宽度
    modalContent.style.maxWidth = '900px';     // 突破手机限制
    modalContent.style.padding = '40px';       // 强制足够留白
    if(statsList) statsList.style.maxHeight = 'none'; 

    // 🌟 修复：苹果显卡防爆降级！
    const renderScale = isIOS ? 1 : 2;

    html2canvas(modalContent, { scale: renderScale, useCORS: true, backgroundColor: '#ffffff', windowWidth: 950 }).then(canvas => {
        const link = document.createElement('a');
        const relType = relInput.value || '对比';
        link.download = `【${relType}】羁绊档案.jpg`;
        link.href = canvas.toDataURL('image/jpeg', isIOS ? 0.8 : 0.9);
        link.click();
        
        if(closeBtn) closeBtn.style.display = 'block';
        if(exportBtn) exportBtn.style.display = 'block';
        if(tagsBox) tagsBox.style.display = 'flex';
        
        relSpan.remove(); 
        relInput.style.display = ''; 
        
        modalContent.style.background = originalBg;
        modalContent.style.height = originalHeight;
        modalContent.style.overflowY = originalOverflow;
        
        modalContent.style.width = originalWidth;
        modalContent.style.maxWidth = originalMaxWidth;
        modalContent.style.padding = originalPadding;
        if(statsList) statsList.style.maxHeight = originalStatsMaxHeight;
    });
}
// ================= 终极启动器 =================
applyTheme(); // 🌟 开机第一件事：穿好衣服！
applyDockMode();
init();
window.addEventListener('DOMContentLoaded', showUpdateNotice);