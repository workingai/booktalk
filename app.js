/**
 * BookCircle - App Logic
 */

// --- Mock Data ---
const MOCK_DATA = {
    user: {
        name: "지연",
        avatar: "https://i.pravatar.cc/150?u=jiyeon",
        interests: ["역사", "인문학", "철학"]
    },
    upcomingSessions: [
        {
            id: 1,
            title: "조선 시대 생활사 깊게 읽기",
            date: "오늘 오후 7:00",
            location: "강남역 스터디룸",
            category: "history",
            tag: "역사",
            book: "조선 사람의 일생",
            image: "https://images.unsplash.com/photo-1590069261209-f8e9b8642343?auto=format&fit=crop&q=80&w=200"
        },
        {
            id: 2,
            title: "현대 실존주의 철학 토론",
            date: "5월 2일 (목) 오후 8:00",
            location: "온라인 (Zoom)",
            category: "philosophy",
            tag: "철학",
            book: "이방인",
            image: "https://images.unsplash.com/photo-1544947950-fa07a98d237f?auto=format&fit=crop&q=80&w=200"
        }
    ],
    recommendedGroups: [
        {
            id: 101,
            title: "동아시아 100년사 마스터",
            host: "박성준",
            members: 8,
            maxMembers: 12,
            category: "history",
            book: "먼 나라 이웃 나라",
            image: "https://images.unsplash.com/photo-1491843351663-7c116e814830?auto=format&fit=crop&q=80&w=200"
        },
        {
            id: 102,
            title: "매주 한 편, 단편 소설 읽기",
            host: "김작가",
            members: 5,
            maxMembers: 10,
            category: "literature",
            book: "무진기행",
            image: "https://images.unsplash.com/photo-1474932430478-367dbb6832c1?auto=format&fit=crop&q=80&w=200"
        },
        {
            id: 103,
            title: "여성 철학자들의 시선",
            host: "이혜진",
            members: 12,
            maxMembers: 15,
            category: "philosophy",
            book: "제2의 성",
            image: "https://images.unsplash.com/photo-1512820790803-83ca734da794?auto=format&fit=crop&q=80&w=200"
        }
    ]
};

// --- App State ---
let currentState = {
    currentView: 'home',
    selectedCategory: 'all'
};

// --- DOM Elements ---
const mainContent = document.getElementById('main-content');
const navItems = document.querySelectorAll('.nav-item');
const modalContainer = document.getElementById('modal-container');
const modalBody = document.getElementById('modal-body');
const closeModal = document.getElementById('close-modal');

// --- Navigation Logic ---
function initNavigation() {
    navItems.forEach(item => {
        item.addEventListener('click', () => {
            const view = item.getAttribute('data-view');
            switchView(view);
        });
    });
}

function switchView(view) {
    currentState.currentView = view;
    
    // Update Nav UI
    navItems.forEach(item => {
        item.classList.toggle('active', item.getAttribute('data-view') === view);
    });

    renderView(view);
}

// --- Rendering Logic ---
function renderView(view) {
    mainContent.innerHTML = '';
    mainContent.classList.remove('fade-in');
    void mainContent.offsetWidth; // Trigger reflow
    mainContent.classList.add('fade-in');

    switch (view) {
        case 'home':
            renderHome();
            break;
        case 'explore':
            renderExplore();
            break;
        case 'mygroups':
            renderMyGroups();
            break;
        case 'profile':
            renderProfile();
            break;
    }
    
    // Re-initialize Lucide icons for new content
    lucide.createIcons();
}

function renderHome() {
    const greeting = `
        <header>
            <div class="user-greeting">
                <h1>안녕하세요, ${MOCK_DATA.user.name}님! 👋</h1>
                <p>오늘도 지적인 하루 되세요.</p>
            </div>
            <div class="avatar" style="background-image: url('${MOCK_DATA.user.avatar}'); background-size: cover;"></div>
        </header>

        <section class="hero-section glass-card" style="margin-bottom: 30px; padding: 0; overflow: hidden; border-radius: 32px;">
            <div style="height: 160px; background-image: url('assets/hero.png'); background-size: cover; background-position: center;"></div>
            <div style="padding: 20px;">
                <h2 style="font-size: 1.2rem; margin-bottom: 8px;">함께 읽을 때 더 깊어지는 생각</h2>
                <p style="font-size: 0.85rem; color: var(--text-muted);">지금 내 취향에 딱 맞는 독서 모임을 발견해보세요.</p>
            </div>
        </section>

        <section>
            <div class="section-header">
                <h2>다음 모임 일정</h2>
                <a href="#" class="view-all">전체보기</a>
            </div>
            <div class="horizontal-scroll">
                ${MOCK_DATA.upcomingSessions.map(session => `
                    <div class="glass-card event-card" onclick="showDetail(${session.id}, 'session')">
                        <span class="tag ${session.category}">${session.tag}</span>
                        <div class="event-info">
                            <h3>${session.title}</h3>
                            <div class="event-meta">
                                <div class="meta-item"><i data-lucide="calendar"></i> ${session.date}</div>
                                <div class="meta-item"><i data-lucide="map-pin"></i> ${session.location}</div>
                                <div class="meta-item"><i data-lucide="book"></i> ${session.book}</div>
                            </div>
                        </div>
                    </div>
                `).join('')}
            </div>
        </section>

        <section>
            <div class="section-header">
                <h2>추천 독서 모임</h2>
                <a href="#" class="view-all">탐색하기</a>
            </div>
            <div class="group-grid">
                ${MOCK_DATA.recommendedGroups.map(group => `
                    <div class="glass-card group-card" onclick="showDetail(${group.id}, 'group')">
                        <img src="${group.image}" class="group-img" alt="${group.title}">
                        <div class="group-content">
                            <div>
                                <div class="group-title">${group.title}</div>
                                <div class="group-host">${group.host} 리더</div>
                            </div>
                            <div class="group-stats">
                                <div class="member-count">
                                    <i data-lucide="users"></i> ${group.members}/${group.maxMembers}
                                </div>
                                <span class="tag ${group.category}" style="margin-bottom: 0;">${getTagName(group.category)}</span>
                            </div>
                        </div>
                    </div>
                `).join('')}
            </div>
        </section>
    `;
    mainContent.innerHTML = greeting;
}

function renderExplore() {
    const content = `
        <header>
            <div class="user-greeting">
                <h1>새로운 인연을 찾아서 🔍</h1>
                <p>관심 있는 주제의 모임을 탐색해보세요.</p>
            </div>
        </header>

        <div class="category-chips">
            <div class="chip active">전체</div>
            <div class="chip">역사</div>
            <div class="chip">철학</div>
            <div class="chip">문학</div>
            <div class="chip">과학</div>
            <div class="chip">경제/경영</div>
        </div>

        <div class="group-grid">
            ${MOCK_DATA.recommendedGroups.map(group => `
                <div class="glass-card group-card" onclick="showDetail(${group.id}, 'group')">
                    <img src="${group.image}" class="group-img" alt="${group.title}">
                    <div class="group-content">
                        <div>
                            <div class="group-title">${group.title}</div>
                            <div class="group-host">${group.host} 리더</div>
                        </div>
                        <div class="group-stats">
                            <div class="member-count">
                                <i data-lucide="users"></i> ${group.members}/${group.maxMembers}
                            </div>
                            <span class="tag ${group.category}" style="margin-bottom: 0;">${getTagName(group.category)}</span>
                        </div>
                    </div>
                </div>
            `).concat(MOCK_DATA.recommendedGroups.map(group => `
                <div class="glass-card group-card" onclick="showDetail(${group.id}, 'group')">
                    <img src="${group.image}" class="group-img" alt="${group.title}">
                    <div class="group-content">
                        <div>
                            <div class="group-title">${group.title} (신규)</div>
                            <div class="group-host">${group.host} 리더</div>
                        </div>
                        <div class="group-stats">
                            <div class="member-count">
                                <i data-lucide="users"></i> 0/${group.maxMembers}
                            </div>
                            <span class="tag ${group.category}" style="margin-bottom: 0;">${getTagName(group.category)}</span>
                        </div>
                    </div>
                </div>
            `)).join('')}
        </div>
    `;
    mainContent.innerHTML = content;
}

function renderMyGroups() {
    mainContent.innerHTML = `
        <header>
            <div class="user-greeting">
                <h1>내 모임 활동 📚</h1>
                <p>참여 중인 모임과 일정을 확인하세요.</p>
            </div>
        </header>
        <div class="glass-card" style="text-align: center; padding: 40px;">
            <i data-lucide="calendar-check" style="width: 48px; height: 48px; color: var(--primary); margin-bottom: 16px;"></i>
            <h3>참여 중인 모임이 2개 있습니다.</h3>
            <p style="color: var(--text-muted); margin-top: 8px;">이번 주 예정된 독서 토론은 1건입니다.</p>
        </div>
        <div class="section-header">
            <h2>진행 중인 모임</h2>
        </div>
        <div class="group-grid">
            ${MOCK_DATA.upcomingSessions.map(session => `
                <div class="glass-card group-card">
                    <div class="group-content">
                        <div class="group-title">${session.title}</div>
                        <div class="event-meta">
                            <div class="meta-item"><i data-lucide="check-circle"></i> 출석 3/4회</div>
                            <div class="meta-item"><i data-lucide="book"></i> 읽는 중: ${session.book}</div>
                        </div>
                        <button class="btn btn-primary btn-block" style="margin-top: 15px; font-size: 0.8rem;">대시보드 보기</button>
                    </div>
                </div>
            `).join('')}
        </div>
    `;
}

function renderProfile() {
    mainContent.innerHTML = `
        <header style="flex-direction: column; align-items: center; text-align: center;">
            <div class="avatar" style="width: 100px; height: 100px; margin-bottom: 16px; background-image: url('${MOCK_DATA.user.avatar}'); background-size: cover;"></div>
            <h1>${MOCK_DATA.user.name}</h1>
            <p style="color: var(--text-muted);">역사와 철학을 사랑하는 독서가</p>
        </header>
        
        <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 16px; margin: 24px 0;">
            <div class="glass-card" style="text-align: center;">
                <div style="font-size: 1.5rem; font-weight: 800; color: var(--primary);">12</div>
                <div style="font-size: 0.8rem; color: var(--text-muted);">완독한 책</div>
            </div>
            <div class="glass-card" style="text-align: center;">
                <div style="font-size: 1.5rem; font-weight: 800; color: var(--secondary);">5</div>
                <div style="font-size: 0.8rem; color: var(--text-muted);">참여 모임</div>
            </div>
        </div>

        <div class="section-header">
            <h2>관심 주제</h2>
        </div>
        <div style="display: flex; flex-wrap: wrap; gap: 8px;">
            ${MOCK_DATA.user.interests.map(interest => `<span class="chip active">${interest}</span>`).join('')}
            <span class="chip">+ 추가</span>
        </div>
    `;
}

// --- Detail View / Modal ---
function showDetail(id, type) {
    let content = '';
    if (type === 'session') {
        const session = MOCK_DATA.upcomingSessions.find(s => s.id === id);
        content = `
            <span class="tag ${session.category}">${session.tag}</span>
            <h2 style="margin-bottom: 16px;">${session.title}</h2>
            <div class="event-meta" style="margin-bottom: 24px;">
                <div class="meta-item"><i data-lucide="calendar"></i> ${session.date}</div>
                <div class="meta-item"><i data-lucide="map-pin"></i> ${session.location}</div>
                <div class="meta-item"><i data-lucide="book"></i> 선정 도서: ${session.book}</div>
            </div>
            <p style="margin-bottom: 24px; color: var(--text-muted);">
                이번 회차에서는 조선 시대 평민들의 일상 생활을 다룬 책을 함께 읽고, 당시의 관습이 현재 우리 삶에 어떤 영향을 미치고 있는지 토론합니다.
            </p>
            <button class="btn btn-primary btn-block" onclick="alert('참여 신청이 완료되었습니다!')">참여 신청하기</button>
        `;
    } else {
        const group = MOCK_DATA.recommendedGroups.find(g => g.id === id);
        content = `
            <img src="${group.image}" style="width: 100%; height: 200px; object-fit: cover; border-radius: 20px; margin-bottom: 20px;">
            <h2 style="margin-bottom: 8px;">${group.title}</h2>
            <div class="group-host" style="margin-bottom: 20px;">${group.host} 리더</div>
            <div class="group-stats" style="margin-bottom: 24px;">
                <div class="member-count"><i data-lucide="users"></i> 현재 ${group.members}명 / 정원 ${group.maxMembers}명</div>
                <span class="tag ${group.category}">${getTagName(group.category)}</span>
            </div>
            <h4 style="margin-bottom: 12px;">모임 소개</h4>
            <p style="color: var(--text-muted); margin-bottom: 24px;">
                ${group.title} 모임은 깊이 있는 독서와 진솔한 토론을 지향합니다. 선정된 도서를 미리 읽어오고 서로의 생각을 나누며 성장하는 시간을 갖습니다.
            </p>
            <button class="btn btn-primary btn-block" onclick="alert('가입 신청이 전달되었습니다. 리더의 승인을 기다려주세요.')">가입 신청하기</button>
        `;
    }

    modalBody.innerHTML = content;
    modalContainer.classList.remove('hidden');
    lucide.createIcons();
}

closeModal.addEventListener('click', () => {
    modalContainer.classList.add('hidden');
});

modalContainer.addEventListener('click', (e) => {
    if (e.target === modalContainer) {
        modalContainer.classList.add('hidden');
    }
});

// --- Helpers ---
function getTagName(category) {
    const tags = {
        history: '역사',
        philosophy: '철학',
        literature: '문학',
        science: '과학'
    };
    return tags[category] || '기타';
}

// --- Initialize ---
document.addEventListener('DOMContentLoaded', () => {
    initNavigation();
    renderView('home');
    lucide.createIcons();
});
