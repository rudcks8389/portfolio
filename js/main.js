document.addEventListener('DOMContentLoaded', () => {
    // 1. 배경 데이터 애니메이션
    const canvas = document.getElementById('network-canvas');
    const ctx = canvas.getContext('2d');
    let paths = [];
    const PATH_COUNT = 14;

    function resize() {
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;
        initPaths();
    }

    class StaticPath {
        constructor() {
            this.points = [];
            this.createPath();
            this.highlightPos = Math.random();
            this.speed = 0.002 + Math.random() * 0.003;
        }
        createPath() {
            let x = (Math.random() * 0.8 + 0.1) * canvas.width;
            let y = -50;
            this.points.push({x, y});
            const segments = 6;
            const segmentHeight = (canvas.height + 100) / segments;
            for(let i = 0; i < segments; i++) {
                y += segmentHeight;
                if(Math.random() > 0.7) x += (Math.random() > 0.5 ? 80 : -80);
                this.points.push({x, y});
            }
        }
        draw() {
            ctx.beginPath();
            ctx.strokeStyle = 'rgba(56, 189, 248, 0.08)';
            ctx.lineWidth = 1.5;
            ctx.moveTo(this.points[0].x, this.points[0].y);
            for(let i = 1; i < this.points.length; i++) ctx.lineTo(this.points[i].x, this.points[i].y);
            ctx.stroke();
            this.points.forEach(p => {
                ctx.fillStyle = 'rgba(56, 189, 248, 0.2)';
                ctx.fillRect(p.x - 2, p.y - 2, 4, 4);
            });
            this.updateHighlight();
        }
        updateHighlight() {
            this.highlightPos += this.speed;
            if(this.highlightPos > 1.2) this.highlightPos = -0.2;
            const pos = this.getPointAt(Math.max(0, Math.min(1, this.highlightPos)));
            ctx.save();
            const grad = ctx.createRadialGradient(pos.x, pos.y, 0, pos.x, pos.y, 100);
            grad.addColorStop(0, 'rgba(56, 189, 248, 0.4)');
            grad.addColorStop(1, 'rgba(56, 189, 248, 0)');
            ctx.beginPath(); ctx.strokeStyle = grad; ctx.lineWidth = 3;
            this.drawHighlightSegment(this.highlightPos);
            ctx.stroke(); ctx.restore();
        }
        drawHighlightSegment(t) {
            const startT = Math.max(0, t - 0.15);
            const endT = Math.min(1, t);
            const startP = this.getPointAt(startT);
            ctx.moveTo(startP.x, startP.y);
            for(let i = startT; i <= endT; i += 0.01) {
                const p = this.getPointAt(i); ctx.lineTo(p.x, p.y);
            }
        }
        getPointAt(t) {
            const segs = this.points.length - 1;
            const i = Math.min(Math.floor(t * segs), segs - 1);
            const localT = (t * segs) - i;
            return {
                x: this.points[i].x + (this.points[i+1].x - this.points[i].x) * localT,
                y: this.points[i].y + (this.points[i+1].y - this.points[i].y) * localT
            };
        }
    }

    function initPaths() { paths = []; for(let i = 0; i < PATH_COUNT; i++) paths.push(new StaticPath()); }
    function animate() { ctx.clearRect(0, 0, canvas.width, canvas.height); paths.forEach(p => p.draw()); requestAnimationFrame(animate); }
    window.addEventListener('resize', resize); resize(); animate();

    // 2. 부드러운 스크롤
    function forcedSmoothScroll(targetY) {
        const startY = window.pageYOffset;
        const distance = targetY - startY;
        const duration = 500;
        let start = null;
        function step(timestamp) {
            if (!start) start = timestamp;
            const progress = timestamp - start;
            const percentage = Math.min(progress / duration, 1);
            const easing = percentage < 0.5 ? 2 * percentage * percentage : -1 + (4 - 2 * percentage) * percentage;
            window.scrollTo(0, startY + distance * easing);
            if (progress < duration) window.requestAnimationFrame(step);
        }
        window.requestAnimationFrame(step);
    }

    document.querySelectorAll('.nav-menu a, .logo, #topBtn').forEach(el => {
        el.addEventListener('click', function(e) {
            const href = this.getAttribute('href') || '#';
            
            // 공통: 기본 동작 방지
            e.preventDefault();
            
            let targetY = 0;
            // #topBtn이 아니고 유효한 해시 타겟이 있는 경우
            if (this.id !== 'topBtn' && href !== '#' && href.startsWith('#')) {
                const targetEl = document.querySelector(href);
                if (targetEl) {
                    targetY = targetEl.getBoundingClientRect().top + window.pageYOffset - 20;
                }
            }
            // topBtn이거나 href='#'이면 targetY는 0 (최상단)
            forcedSmoothScroll(targetY);
        });
    });

    // 3. 프로젝트 정의
    const projectInfo = [
        {
            id: 'trade',
            type: 'da',
            date: '2025.11 - 2025.12',
            duration: '1개월',
            title: '공행성 기반 무역량 예측 분석',
            tags: ['#Programmers Final Project', '#시계열 분석', '#대시보드'],
            summary: '무역량-경제 지표 시차 분석을 통한 선제적 물동량 대응 가이드라인을 수립합니다.',
            role: `- 무역 원데이터 전처리 및 EDA 수행\n- 외부 경제·산업 지표 수집 및 정제\n- HS4 품목별 상세 분석 전담\n- 공행성·시차 구조 해석\n- 결과보고서 및 발표 자료 제작\n- 상세·인사이트 대시보드 설계 및 제작`,
            thumbnail: 'images/trade_thumb.webp',
            images: ['images/trade0.webp', 'images/trade1.webp', 'images/trade2.webp', 'images/trade3.webp', 'images/trade4.webp', 'images/trade5.webp', 'images/trade6.webp'], 
            stacks: [{name: 'Python', img: 'images/python.webp'}, {name: 'Tableau', img: 'images/tableau.webp'}, {name: 'Stacking', img: 'images/modeling.webp'}],
            links: { 
                plan: 'https://www.notion.so/2bf772bdf7a9804685e2d40ae10f79f0', 
                report: 'https://www.notion.so/2ba772bdf7a980038540d92cefb4f2d0', 
                ppt: 'https://drive.google.com/file/d/15FbQOj6xQKam4QSFfehKqzxlFrjqfQR4/view?usp=sharing' 
            }
        },
        {
            id: 'olist',
            type: 'da',
            date: '2025.10 - 2025.10',
            duration: '1주',
            title: 'Olist 배송 지연 요인 분석',
            tags: ['#Programmers 3rd Project', '#물류 최적화', '#배송 예측 모델링'],
            summary: '배송 지연 핵심 변수를 규명하고, 배송 예측 모델을 기반으로 고객 이탈 방지 전략을 도출합니다.',
            role: `- 배송 분석 파트 전담\n- 배송 지연 정의, 파생 변수 설계\n- 예측 모델링 전 과정 수행\n- 분석 결과 보고서 및 발표 자료 제작\n- 비즈니스 적용 방안 도출`,
            thumbnail: 'images/olist_thumb.webp',
            images: ['images/olist0.webp', 'images/olist1.webp', 'images/olist2.webp', 'images/olist3.webp', 'images/olist4.webp'],
            stacks: [{name: 'Python', img: 'images/python.webp'}, {name: 'XGBoost', img: 'images/modeling.webp'}],
            links: { 
                plan: 'https://www.notion.so/Olist-2bf772bdf7a98073affced7ffdf49fb7', 
                report: 'https://www.notion.so/Olist-2bf772bdf7a9801bb87fd5b4f2a16ce9', 
                ppt: 'https://drive.google.com/file/d/1F7wmFF5z62U34NhXoqrmfJg555ADy5B-/view?usp=sharing' 
            }
        },
        {
            id: 'uber',
            type: 'da',
            date: '2025.09 - 2025.09',
            duration: '1주',
            title: 'Uber 예약 성사율 개선 전략',
            tags: ['#Programmers 2nd Project', '#매칭 최적화', '#매출 증대'],
            summary: '우버 예약 미성사를 분석을 통해 운전자 시스템을 최적화하고, 잠재 매출 9% 상승 시나리오를 도출합니다.',
            role: `- 분석 기획 및 문제 정의\n- 예약 상태·취소 유형 분석 및 시각화\n- 결과보고서·발표 자료 제작 및 발표`,
            thumbnail: 'images/uber_thumb.webp',
            images: ['images/uber0.webp', 'images/uber1.webp', 'images/uber2.webp', 'images/uber3.webp'],
            stacks: [{name: 'Python', img: 'images/python.webp'}],
            links: { 
                plan: 'https://www.notion.so/Uber-277772bdf7a98059ba68d37c373be064', 
                report: 'https://www.notion.so/Uber-277772bdf7a980f8bab0dfd8809f3e8f', 
                ppt: 'https://drive.google.com/file/d/19JL-24Smez5VLhO6yA9WNwF7VTRozqhl/view?usp=sharing' 
            }
        },
        {
            id: 'aging',
            type: 'da',
            date: '2025.08 - 2025.09',
            duration: '1주',
            title: '초고령화 사회 노인 복지 분석',
            tags: ['#Programmers 1st Project', '#공공 데이터', '#복지 정책'],
            summary: '현금 복지 집행력(96%) 대비 시설 공급의 지역적 불균형을 규명하고, 전환기 지역(울산·인천 등)의 미래 공급 리스크를 식별합니다.',
            role: `- 공공기관 데이터 수집 및 가공\n- 기간별 고령화·복지 지표 추세 분석\n- 결과보고서 제작`,
            thumbnail: 'images/aging_thumb.webp',
            images: ['images/aging0.webp', 'images/aging1.webp', 'images/aging2.webp', 'images/aging3.webp', ],
            stacks: [{name: 'SQL', img: 'images/sql.webp'}, {name: 'Excel', img: 'images/excel.webp'}],
            links: { 
                plan: 'https://www.notion.so/269772bdf7a9808b9034fbbdda35f2df', 
                report: 'https://www.notion.so/269772bdf7a980cbb77bd07aacbe3d5e', 
                ppt: 'https://drive.google.com/file/d/1Uj46K0veLsGg8EErjX1WqoAnNEx0o0U3/view?usp=sharing' 
            }
        },
        {
            id: 'auto_trading',
            type: 'dev',
            date: '2026.01 - 현재',
            duration: '진행중',
            title: 'Auto Trading System (진행중)',
            tags: ['#Solo Project', '#자동화', '#시계열 분석'],
            summary: 'API 연동을 통해 자동 매매를 수행합니다. 파이썬을 이용한 데이터 수집부터 체결 프로세스까지 전 과정을 구축 중입니다.',
            role: `- 키움증권 API 연동\n- 실시간 가격 데이터 수집\n- 이동평균선 기반 자동매매 로직 설계 구축`,
            thumbnail: 'images/auto_thumb.webp',
            images: ['images/auto0.webp', 'images/auto1.webp', 'images/auto2.webp'],
            stacks: [{name: 'Python', img: 'images/python.webp'}],
            links: { notion: '#', github: '#' }
        },
        {
            id: 'nfc',
            type: 'dev',
            date: '2024.10 - 2024.12',
            duration: '2개월',
            title: '전기차 충전 NFC 데모 앱',
            tags: ['#Solo Project', '#NFC', '#Android', '#데모앱'],
            summary: '전기차 충전 인프라 활용을 위한 NFC 태깅 인증 앱입니다. 시스템의 구조를 분석하고 사용자 편의 기능을 직접 추가해 본 소스 개선 및 기능 확장을 했으며, 기존 Demo App의 한계를 보완하여 실무적인 개발 역량을 쌓는 데 집중했습니다.',
            role: `- 등록 카드 삭제 및 현재 사용 카드 설정 기능 구현\n- 엣지 케이스 발굴 및 예외 처리 로직 보완\n- UI 흐름 최적화 및 사용자 경험 개선`,
            thumbnail: 'images/nfc_thumb.webp',
            images: ['images/nfc0.webp', 'images/nfc1.webp',],
            stacks: [{name: 'Java', img: 'images/java.webp'}, {name: 'Kotlin', img: 'images/kotlin.webp'}],
            links: { 
                notion: 'https://just-helmet-aec.notion.site/NFC-Demo-App-16e772bdf7a980baafb1d91f0b7a25cb', 
                github: '#' 
            }
        },
        {
            id: 'challae',
            type: 'dev',
            date: '2024.05 - 2024.06',
            duration: '4주',
            title: '풋살 플랫폼 [ 찰래?! ]',
            tags: ['#Ezen Final Project', '#Full-stack', '#플랫폼', '#경기 매칭'],
            summary: '풋살 매칭 및 구장 예약이 가능한 플랫폼입니다. 전술판을 이용해 작전을 짤 수 있고, 프리셋 저장이 가능합니다. 관리자 페이지 기능을 포함하고 있습니다.',
            role: `- DB 환경 세팅 및 관리\n- SQL문, ERD 제작\n- 클럽 목록 조회\n- 클럽 상세정보 조회\n- 클럽 생성\n- 클럽 가입 신청·클럽장 승인`,
            thumbnail: 'images/challae_thumb.webp',
            images: ['images/challae0.webp', 'images/challae1.webp', 'images/challae2.webp', 'images/challae3.webp', 'images/challae4.webp', 'images/challae5.webp', 'images/challae6.webp', 'images/challae7.webp', 'images/challae8.webp',],
            stacks: [{name: 'Java', img: 'images/java.webp'}, {name: 'MySQL', img: 'images/sql.webp'}, {name: 'React', img: 'images/react.webp'}, {name: 'HTML5', img: 'images/html.webp'}, {name: 'CSS3', img: 'images/css.webp'}, {name: 'JavaScript', img: 'images/js.webp'}],
            links: { 
                notion: 'https://just-helmet-aec.notion.site/269772bdf7a9809487e9cb4c1e505f03', 
                github: 'https://github.com/rudcks8389/Project-CHALLAE' 
            }
        },
        {
            id: 'hanzo',
            type: 'dev',
            date: '2024.04 - 2024.04',
            duration: '1주',
            title: '남성 수제화 브랜드 [ HANZO ]',
            tags: ['#Ezen Midterm Project', '#Full-Stack', '#E-commerce', '#브랜딩'],
            summary: '브랜드 아이덴티티를 강조한 이커머스 사이트입니다. 상품 관리 시스템과 유연한 인터랙션을 통해 쇼핑 경험을 강화했습니다.',
            role: `- DB 환경 세팅 및 관리\n- SQL Query, ERD 설계·제작\n- 제품 상세 페이지 기능·디자인\n- 결제 완료 페이지 기능·디자인\n- 장바구니 페이지 기능·디자인`,
            thumbnail: 'images/hanzo_thumb.webp',
            images: ['images/hanzo1.webp', 'images/hanzo2.webp', 'images/hanzo3.webp', 'images/hanzo4.webp', 'images/hanzo5.webp', 'images/hanzo6.webp', 'images/hanzo7.webp'],
            stacks: [{name: 'Java', img: 'images/java.webp'}, {name: 'Oracle', img: 'images/sql.webp'}, {name: 'HTML5', img: 'images/html.webp'}, {name: 'CSS3', img: 'images/css.webp'}, {name: 'JavaScript', img: 'images/js.webp'}], 
            links: {
                notion: 'https://just-helmet-aec.notion.site/HANZO-16a772bdf7a980b2b350d9d643239415',
                github: 'https://github.com/rudcks8389/project_hanzo'
            }
        }
    ];

    projectInfo.sort((a, b) => b.date.localeCompare(a.date));

    const projectListContainer = document.getElementById('projectList');
    function renderProjects(filter = 'all') {
        if (!projectListContainer) return;
        projectListContainer.innerHTML = '';
        projectInfo.forEach(p => {
            const isBest = ['trade', 'olist', 'challae'].includes(p.id);
            let show = false;
            if (filter === 'all') show = true;
            else if (filter === 'best') show = isBest;
            else if (p.type === filter) show = true;

            if (show) {
                let badgeText = 'DA';
                if (p.type === 'dev') {
                    if (p.id === 'nfc') badgeText = 'APP';
                    else if (p.id === 'auto_trading') badgeText = 'SW';
                    else badgeText = 'WEB';
                }

                const wrapper = document.createElement('div');
                wrapper.className = 'project-card-wrapper';
                wrapper.innerHTML = `
                    <div class="badge-container">
                        <span class="project-badge">${badgeText}</span>
                        ${isBest ? '<span class="best-badge">BEST</span>' : ''}
                    </div>
                    <div class="project-card ${p.type}" onclick="openModal('${p.id}')">
                        <div class="project-img-box"><img src="${p.thumbnail}" alt="${p.title}"></div>
                        <div class="card-content"><h3>${p.title}</h3></div>
                    </div>
                `;
                projectListContainer.appendChild(wrapper);
            }
        });
    }
    renderProjects();

    document.querySelectorAll(".filter").forEach(f => {
        f.addEventListener("click", () => {
            document.querySelectorAll(".filter").forEach(btn => btn.classList.remove("active"));
            f.classList.add("active");
            renderProjects(f.dataset.filter);
        });
    });

    window.addEventListener("scroll", () => {
        const topBtn = document.getElementById("topBtn");
        if(topBtn) topBtn.style.display = window.scrollY > 200 ? "block" : "none";
    });

    // 4. 모달 및 슬라이더 기능
    const modal = document.getElementById("projectModal");
    const modalLeft = document.getElementById("modalLeft");
    const sliderTrack = document.getElementById("modalSlider");
    const dotsContainer = document.querySelector(".slider-dots");
    const linkGroup = document.getElementById("modalLinkGroup");
    const notionLogo = `<img src="https://upload.wikimedia.org/wikipedia/commons/4/45/Notion_app_logo.png" alt="notion">`;
    let currentSlide = 0;
    let currentImages = [];
    let isScrolling = false;

    function closeModal() {
        modal.style.display = "none";
        document.body.style.overflow = "auto";
    }

    window.openModal = function(projectId) {
        const info = projectInfo.find(p => p.id === projectId);
        if(!info) return;
        currentImages = info.images;

        document.getElementById("modalDate").innerText = info.date;
        document.getElementById("modalDuration").innerText = info.duration;
        document.getElementById("modalTitle").innerText = info.title;
        document.getElementById("modalSummary").innerText = info.summary;
        document.getElementById("modalRole").style.whiteSpace = "pre-wrap";
        document.getElementById("modalRole").innerText = info.role;
        document.getElementById("modalHashtags").innerHTML = info.tags.map(t => `<span class="tag">${t}</span>`).join('');
        document.getElementById("modalStacks").innerHTML = info.stacks.map(s => `
            <div class="stack-item">
                <img src="${s.img}" alt="${s.name}">
                <span>${s.name}</span>
            </div>
        `).join('');

        modalLeft.className = "modal-left"; 
        modalLeft.classList.add("ratio-16-9");

        sliderTrack.innerHTML = info.images.map(img => `<img src="${img}" alt="Project View">`).join('');
        currentSlide = 0;
        updateSlider();

        dotsContainer.innerHTML = info.images.map((_, i) => `<div class="dot ${i===0?'active':''}" onclick="goToSlide(${i})"></div>`).join('');
        document.querySelectorAll(".slider-nav").forEach(nav => nav.style.display = info.images.length > 1 ? "block" : "none");

        linkGroup.innerHTML = '';
        if(info.type === 'da') {
            linkGroup.innerHTML += `<a href="${info.links.plan}" target="_blank" class="modal-btn btn-notion">${notionLogo} 기획서</a>`;
            linkGroup.innerHTML += `<a href="${info.links.report}" target="_blank" class="modal-btn btn-notion">${notionLogo} 결과보고서</a>`;
            linkGroup.innerHTML += `<a href="${info.links.ppt}" target="_blank" class="modal-btn btn-doc"><i class="fa-solid fa-file-pdf"></i> 발표자료</a>`;
        } else {
            const notionClass = info.links.notion === '#' ? 'modal-btn btn-notion disabled' : 'modal-btn btn-notion';
            const githubClass = info.links.github === '#' ? 'modal-btn btn-github disabled' : 'modal-btn btn-github';
            linkGroup.innerHTML += `<a href="${info.links.notion}" target="_blank" class="${notionClass}">${notionLogo} 상세보기</a>`;
            linkGroup.innerHTML += `<a href="${info.links.github}" target="_blank" class="${githubClass}"><i class="fa-brands fa-github"></i> 코드보기</a>`;
        }

        modal.style.display = "block";
        const modalScrollArea = document.querySelector('.modal-scroll-area');
        if (modalScrollArea) modalScrollArea.scrollTop = 0;
        document.body.style.overflow = "hidden";
    };

    function updateSlider() {
        if(!sliderTrack) return;
        sliderTrack.style.transform = `translateX(-${currentSlide * 100}%)`;
        const dots = document.querySelectorAll(".dot");
        dots.forEach((dot, idx) => dot.classList.toggle("active", idx === currentSlide));
    }

    window.goToSlide = function(n) { currentSlide = n; updateSlider(); };

    modalLeft.addEventListener('wheel', (e) => {
        if (currentImages.length <= 1 || isScrolling) return;
        e.preventDefault(); 
        isScrolling = true;
        currentSlide = (e.deltaY > 0) ? (currentSlide === currentImages.length - 1 ? 0 : currentSlide + 1) : (currentSlide === 0 ? currentImages.length - 1 : currentSlide - 1);
        updateSlider();
        setTimeout(() => { isScrolling = false; }, 400);
    }, { passive: false });

    const prevNav = document.querySelector(".slider-nav.prev");
    const nextNav = document.querySelector(".slider-nav.next");
    if(prevNav) prevNav.onclick = () => { currentSlide = (currentSlide === 0) ? currentImages.length - 1 : currentSlide - 1; updateSlider(); };
    if(nextNav) nextNav.onclick = () => { currentSlide = (currentSlide === currentImages.length - 1) ? 0 : currentSlide + 1; updateSlider(); };

    document.addEventListener('keydown', (e) => { if (e.key === "Escape" && modal.style.display === "block") closeModal(); });
    const closeBtn = document.querySelector(".close-modal");
    if(closeBtn) closeBtn.onclick = closeModal;
    window.onclick = (e) => { if (e.target === modal) closeModal(); };

    const emailBtn = document.getElementById('copy-email');
    const toast = document.getElementById('copy-toast');
    if(emailBtn && toast) {
        emailBtn.addEventListener('click', () => {
            navigator.clipboard.writeText("mkc8389@gmail.com").then(() => {
                toast.classList.add('show');
                setTimeout(() => { toast.classList.remove('show'); }, 2000);
            });
        });
    }

    // 5. Skills Progress Interaction
    document.querySelectorAll('.skills-list li').forEach(skill => {
        skill.addEventListener('mouseenter', () => {
            const percent = skill.getAttribute('data-percent');
            const fill = skill.querySelector('.progress-fill');
            if (fill && percent) fill.style.width = percent + '%';
        });
        skill.addEventListener('mouseleave', () => {
            const fill = skill.querySelector('.progress-fill');
            if (fill) fill.style.width = '0%';
        });
    });
});