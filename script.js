// ==========================================
// 导航栏功能
// ==========================================

// 获取DOM元素
const navbar = document.querySelector('.navbar');
const hamburger = document.querySelector('.hamburger');
const navMenu = document.querySelector('.nav-menu');
const navLinks = document.querySelectorAll('.nav-link');
const backToTopBtn = document.getElementById('backToTop');

// 导航栏滚动效果
let lastScrollTop = 0;
window.addEventListener('scroll', () => {
    const scrollTop = window.pageYOffset || document.documentElement.scrollTop;
    
    // 添加滚动后的阴影效果
    if (scrollTop > 50) {
        navbar.classList.add('scrolled');
    } else {
        navbar.classList.remove('scrolled');
    }
    
    lastScrollTop = scrollTop;
    
    // 返回顶部按钮显示/隐藏
    if (scrollTop > 300) {
        backToTopBtn.classList.add('show');
    } else {
        backToTopBtn.classList.remove('show');
    }
});

// 移动端菜单切换
hamburger.addEventListener('click', () => {
    hamburger.classList.toggle('active');
    navMenu.classList.toggle('active');
});

// 点击导航链接后关闭移动端菜单
navLinks.forEach(link => {
    link.addEventListener('click', () => {
        hamburger.classList.remove('active');
        navMenu.classList.remove('active');
    });
});

// 返回顶部功能
backToTopBtn.addEventListener('click', () => {
    window.scrollTo({
        top: 0,
        behavior: 'smooth'
    });
});

// ==========================================
// 导航链接高亮功能
// ==========================================

// 创建Intersection Observer监听各个section
const sections = document.querySelectorAll('.section, .hero');
const observerOptions = {
    root: null,
    rootMargin: '-50% 0px -50% 0px',
    threshold: 0
};

const observerCallback = (entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            const id = entry.target.getAttribute('id');
            
            // 移除所有active类
            navLinks.forEach(link => {
                link.classList.remove('active');
            });
            
            // 添加active类到当前section对应的导航链接
            const activeLink = document.querySelector(`.nav-link[href="#${id}"]`);
            if (activeLink) {
                activeLink.classList.add('active');
            }
        }
    });
};

const observer = new IntersectionObserver(observerCallback, observerOptions);

sections.forEach(section => {
    observer.observe(section);
});

// ==========================================
// 平滑滚动
// ==========================================

navLinks.forEach(link => {
    link.addEventListener('click', (e) => {
        e.preventDefault();
        
        const targetId = link.getAttribute('href');
        const targetSection = document.querySelector(targetId);
        
        if (targetSection) {
            const navbarHeight = navbar.offsetHeight;
            const targetPosition = targetSection.offsetTop - navbarHeight;
            
            window.scrollTo({
                top: targetPosition,
                behavior: 'smooth'
            });
        }
    });
});

// ==========================================
// 页面加载动画
// ==========================================

// 为卡片和元素添加淡入动画
const animateOnScroll = () => {
    const elements = document.querySelectorAll('.experience-card, .skill-category, .contact-card, .highlight-card, .award-card');
    
    const animateObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('fade-in');
                animateObserver.unobserve(entry.target);
            }
        });
    }, {
        threshold: 0.1
    });
    
    elements.forEach(element => {
        animateObserver.observe(element);
    });
};

// 页面加载完成后执行动画
window.addEventListener('DOMContentLoaded', () => {
    animateOnScroll();
});

// ==========================================
// 技能标签交互
// ==========================================

const skillTags = document.querySelectorAll('.skill-tag');

skillTags.forEach(tag => {
    tag.addEventListener('click', () => {
        // 创建一个简单的"点击"效果
        tag.style.transform = 'scale(0.95)';
        setTimeout(() => {
            tag.style.transform = '';
        }, 100);
    });
});

// ==========================================
// 统计数字动画
// ==========================================

const animateNumbers = () => {
    const statNumbers = document.querySelectorAll('.stat-number');
    
    const numberObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const target = entry.target;
                const text = target.textContent;
                
                // 提取数字
                const match = text.match(/(\d+)/);
                if (match) {
                    const finalNumber = parseInt(match[1]);
                    const suffix = text.replace(/\d+/, '');
                    let currentNumber = 0;
                    const increment = finalNumber / 50;
                    const duration = 2000;
                    const stepTime = duration / 50;
                    
                    const counter = setInterval(() => {
                        currentNumber += increment;
                        if (currentNumber >= finalNumber) {
                            target.textContent = finalNumber + suffix;
                            clearInterval(counter);
                        } else {
                            target.textContent = Math.floor(currentNumber) + suffix;
                        }
                    }, stepTime);
                    
                    numberObserver.unobserve(target);
                }
            }
        });
    }, {
        threshold: 0.5
    });
    
    statNumbers.forEach(number => {
        numberObserver.observe(number);
    });
};

// 页面加载后执行数字动画
window.addEventListener('DOMContentLoaded', () => {
    animateNumbers();
});

// ==========================================
// 点击外部区域关闭移动端菜单
// ==========================================

document.addEventListener('click', (e) => {
    if (!navbar.contains(e.target) && navMenu.classList.contains('active')) {
        hamburger.classList.remove('active');
        navMenu.classList.remove('active');
    }
});

// ==========================================
// 键盘快捷键
// ==========================================

document.addEventListener('keydown', (e) => {
    // ESC键关闭移动端菜单
    if (e.key === 'Escape' && navMenu.classList.contains('active')) {
        hamburger.classList.remove('active');
        navMenu.classList.remove('active');
    }
    
    // Home键返回顶部
    if (e.key === 'Home' && e.ctrlKey) {
        e.preventDefault();
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    }
});

// ==========================================
// 性能优化 - 防抖函数
// ==========================================

function debounce(func, wait) {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
}

// 优化窗口resize事件
window.addEventListener('resize', debounce(() => {
    // 如果窗口变大，关闭移动端菜单
    if (window.innerWidth > 968 && navMenu.classList.contains('active')) {
        hamburger.classList.remove('active');
        navMenu.classList.remove('active');
    }
}, 250));

// ==========================================
// 控制台彩蛋
// ==========================================

console.log('%c👋 你好！', 'color: #667eea; font-size: 24px; font-weight: bold;');
console.log('%c感谢查看我的个人网站！', 'color: #764ba2; font-size: 16px;');
console.log('%c如果你对我感兴趣，欢迎联系我：2979109277@qq.com', 'color: #4a5568; font-size: 14px;');

// ==========================================
// 页面可见性API - 标题动画
// ==========================================

let originalTitle = document.title;
document.addEventListener('visibilitychange', () => {
    if (document.hidden) {
        document.title = '👋 回来看看吧 - ' + originalTitle;
    } else {
        document.title = originalTitle;
    }
});

// ==========================================
// 复制邮箱功能（可选）
// ==========================================

const emailLinks = document.querySelectorAll('a[href^="mailto:"]');
emailLinks.forEach(link => {
    link.addEventListener('contextmenu', (e) => {
        e.preventDefault();
        const email = link.textContent;
        
        // 复制到剪贴板
        navigator.clipboard.writeText(email).then(() => {
            // 创建提示信息
            const tooltip = document.createElement('div');
            tooltip.textContent = '邮箱已复制！';
            tooltip.style.cssText = `
                position: fixed;
                top: 50%;
                left: 50%;
                transform: translate(-50%, -50%);
                background: #667eea;
                color: white;
                padding: 12px 24px;
                border-radius: 8px;
                font-size: 14px;
                z-index: 10000;
                box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
            `;
            document.body.appendChild(tooltip);
            
            setTimeout(() => {
                tooltip.remove();
            }, 2000);
        }).catch(err => {
            console.error('复制失败:', err);
        });
    });
});

// ==========================================
// 主题切换功能（预留）
// ==========================================

// 这里可以添加深色模式切换功能
// 目前保留浅色主题

// ==========================================
// 初始化函数
// ==========================================

function init() {
    console.log('✅ 网站初始化完成！');
    
    // 检查浏览器支持
    if (!('IntersectionObserver' in window)) {
        console.warn('⚠️ 你的浏览器不支持IntersectionObserver，部分动画效果可能无法正常显示。');
    }
}

// 页面加载完成后初始化
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
} else {
    init();
}

