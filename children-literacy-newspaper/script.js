// 主题词汇库
const vocabularyDatabase = {
    "超市": {
        "核心角色": ["shōu yín yuán 收银员", "lǐ huò yuán 理货员", "gù kè 顾客", "bǎo ān 保安"],
        "常见物品": ["huò jià 货架", "tuī chē 推车", "píng guǒ 苹果", "niú nǎi 牛奶", "miàn bāo 面包", "shuǐ guǒ 水果", "shū cài 蔬菜", "guǒ zhī 果汁", "qiāo kē lì 巧克力", "diàn huà 电话"],
        "环境设施": ["chū kǒu 出口", "rù kǒu 入口", "shōu yín tái 收银台", "cún bǎo chù 存包处", "jià gé pái 价格牌", "dēng 灯", "qiáng 墙", "bō lí 玻璃"]
    },
    "医院": {
        "核心角色": ["yī shēng 医生", "hù shi 护士", "huàn zhě 患者", "bà ba 爸爸", "mā ma 妈妈"],
        "常见物品": ["tīng zhěn qì 听诊器", "tǐ wēn biǎo 体温表", "yào piàn 药片", "zhēn tou 针头", "yào shuǐ 药水", "bēng dài 绷带", "kǒu zhào 口罩", "yào 药", "chuáng 床", "zhěn 枕"],
        "环境设施": ["bìng chuáng 病床", "guà hào chù 挂号处", "yào fáng 药房", "zhěn suǒ 诊所", "shǒu shù shì 手术室", "dēng 灯", "mén 门", "chuāng 窗", "zǒu láng 走廊", "huà jià 画架"]
    },
    "公园": {
        "核心角色": ["lǎo yé ye 老爷爷", "lǎo nǎi nai 老奶奶", "xiǎo péng yǒu 小朋友", "mā ma 妈妈", "bà ba 爸爸"],
        "常见物品": ["huā 花", "shù 树", "cǎo 草", "niǎo 鸟", "hú dié 蝴蝶", "qiāo qiāo qiāo 跷跷板", "qiū qiān 秋千", "huá tī 滑梯", "qi zì chē 自行车", "qiú 球"],
        "环境设施": ["cháng yǐ 长椅", "lù 路", "qiáo 桥", "shuǐ chí 水池", "tíng zi 亭子", "dēng 灯", "lā jī tǒng 垃圾桶", "pái zi 牌子", "shí zǐ 石子", "căo píng 草坪"]
    },
    "学校": {
        "核心角色": ["lǎo shī 老师", "xué shēng 学生", "xiào zhǎng 校长", "bà ba 爸爸", "mā ma 妈妈"],
        "常见物品": ["shū 书", "bǐ 笔", "běn zi 本子", "zhuō zi 桌子", "yǐ zi 椅子", "bái bái hēi 黑板", "fěn bǐ 粉笔", "shū bāo 书包", "wén jù hé 文具盒", "zhǐ 纸"],
        "环境设施": ["jiào shì 教室", "cāo chǎng 操场", "tú shū guǎn 图书馆", "shí táng 食堂", "cè suǒ 厕所", "mén 门", "chuāng 窗", "lóu tī 楼梯", "qíáng 墙", "dì 地"]
    },
    "动物园": {
        "核心角色": ["sì yǎng yuán 饲养员", "xiǎo péng yǒu 小朋友", "mā ma 妈妈", "bà ba 爸爸", "xiàng dǎo 向导"],
        "常见物品": ["hóu zi 猴子", "dà xiàng 大象", "lǎo hǔ 老虎", "shī zi 狮子", "xióng māo 熊猫", "cháng jǐng lù 长颈鹿", "niǎo 鸟", "yú 鱼", "hǎi tún 海豚", "shé 蛇"],
        "环境设施": ["lóng zi 笼子", "chi 池", "fáng zi 房子", "pái zi 牌子", "lù 路", "qiáo 桥", "dēng 灯", "cháng yǐ 长椅", "mén 门", "shuǐ 水"]
    },
    "交通": {
        "核心角色": ["sī jī 司机", "chéng kè 乘客", "jǐng chá 警察", "lǎo yé ye 老爷爷", "xiǎo péng yǒu 小朋友"],
        "常见物品": ["qì chē 汽车", "zì xíng chē 自行车", "gōng gòng qì chē 公共汽车", "chū zū chē 出租车", "mó tuō chē 摩托车", "dì tiě 地铁", "huǒ chē 火车", "fēi jī 飞机", "lún chuán 轮船", "dēng 灯"],
        "环境设施": ["mǎ lù 马路", "rén xíng dào 人行道", "hóng lǜ dēng 红绿灯", "jiāo tóng zhì 交通志", "qiáo 桥", "shān dìng 隧道", "zhàn pái 站牌", "jiāo jíng 交警", "lù biān 路边", "tiān tiān 天桥"]
    }
};

// API配置
const API_CONFIG = {
    baseURL: 'https://api.kie.ai/api/v1/jobs',
    model: 'nano-banana-pro'
};

// 全局变量
let apiKey = localStorage.getItem('nanoBananaApiKey') || '';
let currentTaskId = null;

// 页面加载时检查API密钥
document.addEventListener('DOMContentLoaded', function() {
    checkApiKey();

    // 绑定保存API密钥事件
    document.getElementById('saveApiKey').addEventListener('click', saveApiKey);

    // 绑定生成按钮事件
    document.getElementById('generateBtn').addEventListener('click', generateNewspaper);

    // 绑定示例卡片点击事件
    document.querySelectorAll('.example-card').forEach(card => {
        card.addEventListener('click', function() {
            const theme = this.dataset.theme;
            const title = this.dataset.title;
            document.getElementById('theme').value = theme;
            document.getElementById('title').value = title;
        });
    });

    // 绑定新生成按钮
    document.getElementById('newGenerate').addEventListener('click', function() {
        document.getElementById('resultSection').style.display = 'none';
        document.getElementById('promptPreview').style.display = 'none';
        document.getElementById('theme').value = '';
        document.getElementById('title').value = '';
    });
});

// 检查API密钥
function checkApiKey() {
    if (apiKey) {
        document.getElementById('apiKeySection').style.display = 'none';
        document.getElementById('mainContent').style.display = 'block';
    } else {
        document.getElementById('apiKeySection').style.display = 'block';
        document.getElementById('mainContent').style.display = 'none';
    }
}

// 保存API密钥
function saveApiKey() {
    const input = document.getElementById('apiKeyInput');
    const key = input.value.trim();

    if (!key) {
        showToast('请输入API密钥', 'error');
        return;
    }

    apiKey = key;
    localStorage.setItem('nanoBananaApiKey', key);

    document.getElementById('apiKeySection').style.display = 'none';
    document.getElementById('mainContent').style.display = 'block';

    showToast('API密钥已保存', 'success');
}

// 生成提示词
function generatePrompt(theme, title) {
    // 获取主题相关词汇
    const vocab = vocabularyDatabase[theme] || generateVocabularyForTheme(theme);

    // 构建提示词
    const prompt = `请生成一张儿童识字小报《${theme}》，竖版 A4，学习小报版式，适合 5–9 岁孩子 认字与看图识物。

# 一、小报标题区（顶部）

**顶部居中大标题**：《${title}》
* **风格**：十字小报 / 儿童学习报感
* **文本要求**：大字、醒目、卡通手写体、彩色描边
* **装饰**：周围添加与 ${theme} 相关的贴纸风装饰，颜色鲜艳

# 二、小报主体（中间主画面）

画面中心是一幅 **卡通插画风的「${theme}」场景**：
* **整体气氛**：明亮、温暖、积极
* **构图**：物体边界清晰，方便对应文字，不要过于拥挤。

**场景分区与核心内容**
1.  **核心区域 A（主要对象）**：表现 ${theme} 的核心活动。
2.  **核心区域 B（配套设施）**：展示相关的工具或物品。
3.  **核心区域 C（环境背景）**：体现环境特征（如墙面、指示牌等）。

**主题人物**
* **角色**：1 位可爱卡通人物（职业/身份：与 ${theme} 匹配）。
* **动作**：正在进行与场景相关的自然互动。

# 三、必画物体与识字清单（Generated Content）

**请务必在画面中清晰绘制以下物体，并为其预留贴标签的位置：**

**1. 核心角色与设施：**
${vocab["核心角色"].map(item => `* ${item}`).join('\n')}

**2. 常见物品/工具：**
${vocab["常见物品"].map(item => `* ${item}`).join('\n')}

**3. 环境与装饰：**
${vocab["环境设施"].map(item => `* ${item}`).join('\n')}

*(注意：画面中的物体数量不限于此，但以上列表必须作为重点描绘对象)*

# 四、识字标注规则

对上述清单中的物体，贴上中文识字标签：
* **格式**：两行制（第一行拼音带声调，第二行简体汉字）。
* **样式**：彩色小贴纸风格，白底黑字或深色字，清晰可读。
* **排版**：标签靠近对应的物体，不遮挡主体。

# 五、画风参数
* **风格**：儿童绘本风 + 识字小报风
* **色彩**：高饱和、明快、温暖 (High Saturation, Warm Tone)
* **质量**：8k resolution, high detail, vector illustration style, clean lines.`;

    return prompt;
}

// 为未知主题生成词汇
function generateVocabularyForTheme(theme) {
    // 基础通用词汇
    const commonVocabulary = {
        "核心角色": ["bà ba 爸爸", "mā ma 妈妈", "xiǎo péng yǒu 小朋友", "lǎo shī 老师"],
        "常见物品": ["zhuō zi 桌子", "yǐ zi 椅子", "shū 书", "bǐ 笔", "běn zi 本子"],
        "环境设施": ["mén 门", "chuāng 窗", "dēng 灯", "qíáng 墙", "dì 地"]
    };

    return commonVocabulary;
}

// 生成识字小报
async function generateNewspaper() {
    const theme = document.getElementById('theme').value.trim();
    const title = document.getElementById('title').value.trim();

    if (!theme || !title) {
        showToast('请填写主题和标题', 'error');
        return;
    }

    // 显示加载状态
    document.getElementById('loading').style.display = 'block';
    document.getElementById('resultSection').style.display = 'none';

    // 生成提示词
    const prompt = generatePrompt(theme, title);

    // 保存提示词到预览区
    document.getElementById('promptContent').textContent = prompt;

    try {
        // 调用API生成图片
        const imageUrl = await generateImage(prompt);

        // 显示结果
        displayResult(imageUrl);

        showToast('生成成功！', 'success');
    } catch (error) {
        console.error('生成失败:', error);
        showToast(error.message || '生成失败，请重试', 'error');
    } finally {
        document.getElementById('loading').style.display = 'none';
        document.getElementById('promptPreview').style.display = 'block';
    }
}

// 调用API生成图片
async function generateImage(prompt) {
    // 第一步：创建任务
    const createResponse = await fetch(`${API_CONFIG.baseURL}/createTask`, {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${apiKey}`
        },
        body: JSON.stringify({
            model: API_CONFIG.model,
            input: {
                prompt: prompt,
                aspect_ratio: '3:4',  // A4竖版
                resolution: '4K',
                output_format: 'png'
            }
        })
    });

    if (!createResponse.ok) {
        const errorData = await createResponse.json();
        throw new Error(getErrorMessage(createResponse.status, errorData));
    }

    const createData = await createResponse.json();
    const taskId = createData.data.taskId;
    currentTaskId = taskId;

    // 第二步：轮询任务状态
    return await pollTaskStatus(taskId);
}

// 轮询任务状态
async function pollTaskStatus(taskId) {
    let attempts = 0;
    const maxAttempts = 30; // 最多轮询30次

    while (attempts < maxAttempts) {
        const response = await fetch(`${API_CONFIG.baseURL}/recordInfo?taskId=${taskId}`, {
            headers: {
                'Authorization': `Bearer ${apiKey}`
            }
        });

        if (!response.ok) {
            throw new Error('查询任务状态失败');
        }

        const data = await response.json();
        const task = data.data;

        if (task.state === 'success') {
            const result = JSON.parse(task.resultJson);
            return result.resultUrls[0];
        } else if (task.state === 'fail') {
            throw new Error(task.failMsg || '图片生成失败');
        }

        // 等待2秒后再查询
        await new Promise(resolve => setTimeout(resolve, 2000));
        attempts++;
    }

    throw new Error('生成超时，请重试');
}

// 显示结果
function displayResult(imageUrl) {
    const img = document.getElementById('generatedImage');
    const downloadLink = document.getElementById('downloadLink');

    img.src = imageUrl;
    downloadLink.href = imageUrl;

    document.getElementById('resultSection').style.display = 'block';
}

// 获取错误信息
function getErrorMessage(status, errorData) {
    const errorMessages = {
        400: '请求参数错误',
        401: 'API密钥无效',
        402: '账户余额不足',
        404: '资源未找到',
        422: '参数验证失败',
        429: '请求频率过高',
        500: '服务器内部错误'
    };

    return errorMessages[status] || errorData.msg || '请求失败';
}

// 显示Toast提示
function showToast(message, type = 'info') {
    const toast = document.getElementById('toast');
    const toastMessage = document.getElementById('toastMessage');

    toastMessage.textContent = message;
    toast.className = 'toast show';

    if (type === 'error') {
        toast.style.background = '#f44336';
    } else if (type === 'success') {
        toast.style.background = '#4caf50';
    } else {
        toast.style.background = '#333';
    }

    setTimeout(() => {
        hideToast();
    }, 3000);
}

// 隐藏Toast提示
function hideToast() {
    const toast = document.getElementById('toast');
    toast.className = 'toast';
}