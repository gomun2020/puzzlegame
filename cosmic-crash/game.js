/* ==========================================================================
   Cosmic Data: 9대 천체 정의
   ========================================================================== */
const CELESTIALS = [
    {
        id: 0,
        name: "불규칙은하",
        engName: "Irregular Galaxy",
        category: "은하",
        emoji: "🌸",
        desc: "일정한 형태를 갖추지 않고 먼지와 가스가 흐트러진 모습의 은하로, 활발하게 아기 별들을 만들어내고 있습니다.",
        color: "#FFB7C5" // 연분홍
    },
    {
        id: 1,
        name: "암흑성운",
        engName: "Dark Nebula",
        category: "성운",
        emoji: "🐦",
        desc: "뒤쪽에서 비쳐오는 별빛을 두터운 우주 먼지가 흡수해버려, 밤하늘에 검은 실루엣 형태로 나타나는 신비한 성운입니다.",
        color: "#4A3A40" // 검은 갈색
    },
    {
        id: 2,
        name: "반사성운",
        engName: "Reflection Nebula",
        category: "성운",
        emoji: "💧",
        desc: "스스로 빛을 내지는 못하지만, 주변의 뜨거운 별에서 온 빛을 우주 먼지들이 반사하여 맑고 푸르게 반짝이는 성운입니다.",
        color: "#AEC6CF" // 파스텔 블루
    },
    {
        id: 3,
        name: "발광성운",
        engName: "Emission Nebula",
        category: "성운",
        emoji: "🔥",
        desc: "성운 내부의 젊고 뜨거운 별에서 방출되는 자외선에 의해 가스 구름 자체가 스스로 붉고 화사하게 타오르는 성운입니다.",
        color: "#FF6B8B" // 짙은 핑크/레드
    },
    {
        id: 4,
        name: "산개성단",
        engName: "Open Cluster",
        category: "성단",
        emoji: "💎",
        desc: "수십에서 수백 개의 비교적 젊은 푸른 별들이 은하 원반 부근에 불규칙하고 느슨하게 뭉쳐서 반짝이는 무리입니다.",
        color: "#E2F0D9" // 연한 민트빛 화이트
    },
    {
        id: 5,
        name: "구상성단",
        engName: "Globular Cluster",
        category: "성단",
        emoji: "🍡",
        desc: "수만에서 수십만 개의 늙고 붉은 별들이 중력에 의해 조밀하게 모여 둥근 솜사탕처럼 구형으로 가득 밀집된 성단입니다.",
        color: "#FFD3B6" // 살구색
    },
    {
        id: 6,
        name: "타원의하",
        engName: "Elliptical Galaxy",
        category: "은하",
        emoji: "🌕",
        desc: "나선팔 구조 없이 둥근 공 모양이나 부드러운 달걀 모양을 띠고 있으며, 주로 늙은 별들이 모여 은은한 빛을 냅니다.",
        color: "#FFE599" // 부드러운 노랑
    },
    {
        id: 7,
        name: "나선은하",
        engName: "Spiral Galaxy",
        category: "은하",
        emoji: "🌀",
        desc: "납작한 원반 모양 중심에서 우아한 나선팔들이 휘감기듯 뻗어 나와 있는, 우주에서 가장 아름다운 외형의 은하 중 하나입니다.",
        color: "#D2B4DE" // 연보라
    },
    {
        id: 8,
        name: "막대나선은하",
        engName: "Barred Spiral Galaxy",
        category: "은하",
        emoji: "🎗️",
        desc: "우리 은하가 속한 분류로, 은하 중심에 별들로 이루어진 거대한 막대 구조가 발달해 있고 그 끝에서 나선팔이 뻗은 형태입니다.",
        color: "#A2D9CE" // 민트색
    }
];

/* ==========================================================================
   Hex Grid Math (Pointy-topped)
   ========================================================================== */
const HEX_DIRECTIONS = [
    [1, 0], [1, -1], [0, -1], 
    [-1, 0], [-1, 1], [0, 1]
];

function hexDistance(h1, h2) {
    return (Math.abs(h1.q - h2.q) + Math.abs(h1.q + h1.r - h2.q - h2.r) + Math.abs(h1.r - h2.r)) / 2;
}

function areHexNeighbors(h1, h2) {
    const dx = h1.x - h2.x;
    const dy = h1.y - h2.y;
    const dist = Math.sqrt(dx * dx + dy * dy);
    const radius = h1.radius || (window.game ? window.game.hexRadius : 30);
    return dist < radius * 1.95;
}

/* ==========================================================================
   Sakura Background Animator
   ========================================================================== */
function initSakuraBackground() {
    const container = document.getElementById("sakura-bg-container");
    container.innerHTML = "";
    const leafCount = 15;
    
    for (let i = 0; i < leafCount; i++) {
        const leaf = document.createElement("div");
        leaf.className = "sakura-leaf";
        
        // 무작위 속성 설정
        leaf.style.left = Math.random() * 100 + "%";
        leaf.style.top = -Math.random() * 50 - 20 + "px";
        
        const duration = Math.random() * 10 + 10; // 10s ~ 20s
        const delay = Math.random() * -20; // 음수 딜레이로 처음부터 흩날리게
        
        leaf.style.animationDuration = duration + "s";
        leaf.style.animationDelay = delay + "s";
        
        // 크기 및 투명도 다변화
        const size = Math.random() * 12 + 8; // 8px ~ 20px
        leaf.style.width = size + "px";
        leaf.style.height = size * 0.75 + "px";
        leaf.style.opacity = Math.random() * 0.6 + 0.4;
        
        container.appendChild(leaf);
    }
}

/* ==========================================================================
   Particle System (Sakura Explodes)
   ========================================================================== */
class Particle {
    constructor(x, y, color) {
        this.x = x;
        this.y = y;
        this.color = color;
        this.radius = Math.random() * 4 + 2;
        this.vx = (Math.random() - 0.5) * 8;
        this.vy = (Math.random() - 0.5) * 8 - 3; // 약간 위로 터짐
        this.gravity = 0.15;
        this.alpha = 1;
        this.decay = Math.random() * 0.02 + 0.015;
        this.angle = Math.random() * 360;
        this.rotationSpeed = (Math.random() - 0.5) * 0.1;
    }

    update() {
        this.x += this.vx;
        this.vy += this.gravity;
        this.y += this.vy;
        this.alpha -= this.decay;
        this.angle += this.rotationSpeed;
    }

    draw(ctx) {
        ctx.save();
        ctx.globalAlpha = this.alpha;
        ctx.translate(this.x, this.y);
        ctx.rotate(this.angle);
        ctx.fillStyle = this.color;
        
        // 벚꽃잎 형태 그리기 (하트/눈물 형상)
        ctx.beginPath();
        ctx.moveTo(0, -this.radius);
        ctx.quadraticCurveTo(this.radius, -this.radius, this.radius, 0);
        ctx.quadraticCurveTo(this.radius, this.radius, 0, this.radius * 1.5);
        ctx.quadraticCurveTo(-this.radius, this.radius, -this.radius, 0);
        ctx.quadraticCurveTo(-this.radius, -this.radius, 0, -this.radius);
        ctx.closePath();
        ctx.fill();
        
        ctx.restore();
    }
}

/* ==========================================================================
   Tile Class
   ========================================================================== */
class Tile {
    constructor(q, r, type = 0, isFog = false) {
        this.q = q;
        this.r = r;
        this.type = type;
        this.isFog = isFog;
        this.isDestroyed = false; // 매칭되어 파괴된 상태 (투명 처리용)
        
        // 그래픽 보정용
        this.x = 0;
        this.y = 0;
        this.radius = 0;
        
        // 애니메이션 효과
        this.scale = 1;
        this.targetScale = 1;
        this.fogAlpha = isFog ? 1 : 0;
        this.targetFogAlpha = isFog ? 1 : 0;
        
        // 낙하 애니메이션 (자유모드 전용)
        this.currentY = 0;
        this.isFalling = false;
        this.fallSpeed = 0;
    }

    update() {
        // 크기 스케일 애니메이션
        this.scale += (this.targetScale - this.scale) * 0.15;
        
        // 구름 알파 애니메이션
        this.fogAlpha += (this.targetFogAlpha - this.fogAlpha) * 0.15;
        
        // 낙하 연산
        if (this.isFalling) {
            this.fallSpeed += 0.6; // 중력 가속도
            this.currentY += this.fallSpeed;
            if (this.currentY >= this.y) {
                this.currentY = this.y;
                this.isFalling = false;
                this.fallSpeed = 0;
                this.scale = 1.2; // 도착 시 살짝 바운스 이펙트
                this.targetScale = 1;
            }
        } else {
            this.currentY = this.y;
        }
    }

    draw(ctx, dragChain, hoverTile) {
        if (this.isDestroyed) return; // 파괴된 타일은 렌더링 스킵 (투명화)
        
        const isSelected = dragChain.includes(this);
        const scrollOffset = (window.game && window.game.state === "EXPLORER" && window.game.explorerModeType === "PLAY") ? window.game.scrollOffsetY : 0;
        const drawY = this.currentY + scrollOffset;
        const currentRadius = this.radius * this.scale;
        
        ctx.save();
        
        // 1. 기본 육각형 외곽 가이드라인 및 그림자
        ctx.shadowColor = 'rgba(74, 58, 64, 0.05)';
        ctx.shadowBlur = 10;
        ctx.shadowOffsetY = 4;
        
        // 육각 패스 그리기
        ctx.beginPath();
        for (let i = 0; i < 6; i++) {
            const angle = (Math.PI / 180) * (60 * i - 30);
            const x = this.x + currentRadius * Math.cos(angle);
            const y = drawY + currentRadius * Math.sin(angle);
            if (i === 0) ctx.moveTo(x, y);
            else ctx.lineTo(x, y);
        }
        ctx.closePath();

        // 2. 가려진 벚꽃 구름(Fog) 타일 그리기
        if (this.fogAlpha > 0.05) {
            ctx.globalAlpha = this.fogAlpha;
            // 벚꽃 구름 채우기 (연분홍 몽글몽글 구름 느낌)
            ctx.fillStyle = "#FFC0CB";
            ctx.fill();
            
            // 구름 외곽선
            ctx.strokeStyle = "rgba(255, 255, 255, 0.6)";
            ctx.lineWidth = 2;
            ctx.stroke();

            // 구름 내부 솜사탕 무늬 살짝 묘사
            ctx.fillStyle = "rgba(255, 255, 255, 0.4)";
            ctx.beginPath();
            ctx.arc(this.x - currentRadius*0.2, drawY - currentRadius*0.2, currentRadius * 0.4, 0, Math.PI*2);
            ctx.arc(this.x + currentRadius*0.2, drawY - currentRadius*0.1, currentRadius * 0.35, 0, Math.PI*2);
            ctx.arc(this.x, drawY + currentRadius*0.2, currentRadius * 0.4, 0, Math.PI*2);
            ctx.fill();
            
            ctx.restore();
            return; // 안개일 경우 내부 천체는 그리지 않음
        }

        // 3. 밝혀진 천체 타일 렌더링 (이모지 일러스트 적용)
        ctx.globalAlpha = 1;
        
        ctx.fillStyle = isSelected ? "rgba(255, 255, 255, 0.95)" : "rgba(255, 255, 255, 0.8)";
        ctx.fill();

        const engine = window.game;
        if (engine && engine.emojiSpriteSheet && engine.emojiSpriteSheet.complete) {
            ctx.save();
            
            // 클리핑 적용
            ctx.beginPath();
            for (let i = 0; i < 6; i++) {
                const angle = (Math.PI / 180) * (60 * i - 30);
                const x = this.x + currentRadius * Math.cos(angle);
                const y = drawY + currentRadius * Math.sin(angle);
                if (i === 0) ctx.moveTo(x, y);
                else ctx.lineTo(x, y);
            }
            ctx.closePath();
            ctx.clip();
            
            const cellW = engine.emojiSpriteSheet.naturalWidth / 3;
            const cellH = engine.emojiSpriteSheet.naturalHeight / 3;
            const col = this.type % 3;
            const row = Math.floor(this.type / 3);
            const sx = col * cellW;
            const sy = row * cellH;
            
            // 일러스트 이모지를 꽉 차게 그리기 위해 마진을 살짝 늘려서 그림
            ctx.drawImage(
                engine.emojiSpriteSheet,
                sx, sy, cellW, cellH,
                this.x - currentRadius * 1.05, drawY - currentRadius * 1.05,
                currentRadius * 2.1, currentRadius * 2.1
            );
            ctx.restore();
            
            if (isSelected) {
                ctx.fillStyle = "rgba(255, 255, 255, 0.3)";
                ctx.fill();
            }
        }
        
        // 힌트 타일 확인
        const isHint = engine && engine.hintTiles && engine.hintTiles.includes(this);

        // 테두리 강조 (선택되었거나 호버 시 또는 힌트일 때)
        if (isHint) {
            const pulse = 0.5 + 0.5 * Math.sin(Date.now() / 150);
            ctx.shadowColor = '#FFD700';
            ctx.shadowBlur = 10 + pulse * 10;
            ctx.lineWidth = 4;
            ctx.strokeStyle = `rgba(255, 215, 0, ${0.6 + pulse * 0.4})`;
        } else {
            ctx.lineWidth = isSelected ? 4 : 2;
            ctx.strokeStyle = isSelected ? varColor('pink-primary') : "rgba(255, 255, 255, 0.8)";
        }
        ctx.stroke();
        
        // 4. 귀여운 아이콘(이모지) 렌더링 - 실사 일러스트 스프라이트로 교체되어 이름/이모지 텍스트는 전면 제거
        ctx.shadowColor = 'transparent';
        ctx.shadowBlur = 0;
        
        // 6. 드래그 오버레이 서클 피드백
        if (hoverTile === this && !isSelected) {
            ctx.fillStyle = "rgba(255, 183, 197, 0.15)";
            ctx.fill();
        }

        ctx.restore();
    }
}

// CSS 변수를 JS에 바인딩
function varColor(name) {
    return getComputedStyle(document.documentElement).getPropertyValue(`--color-${name}`).trim();
}

/* ==========================================================================
   Game Engine Class
   ========================================================================== */
class GameEngine {
    constructor() {
        this.canvas = document.getElementById("game-canvas");
        this.ctx = this.canvas.getContext("2d");
        
        this.state = "LOBBY"; // LOBBY, EXPLORER, RUSH, GAMEOVER
        this.score = 0;
        this.tiles = [];
        this.particles = [];
        
        // 드래그 체인 관련
        this.dragChain = [];
        this.isDragging = false;
        this.hoverTile = null;
        
        // 해금된 도감 목록 (Local Storage 연동)
        this.unlockedCelestials = this.loadEncyclopedia();
        
        // 스프라이트 이미지 로드
        this.spriteSheet = new Image();
        this.spriteSheet.src = "celestial_spritesheet.png";
        
        this.emojiSpriteSheet = new Image();
        this.emojiSpriteSheet.src = "celestial_emoji_spritesheet.png";
        
        // 하트 시스템 초기화
        this.hearts = 5;
        this.lastHeartTime = Date.now();
        this.loadHearts();
        
        // 그리드 규격
        this.gridCols = 7;
        this.gridRows = 8;
        this.hexRadius = 0;
        
        // 모드 상태 변수
        this.timeLeft = 60; // 자유 모드 남은 시간
        this.fogCount = 0;  // 학습 모드 현재 구름 수
        this.totalFog = 0;  // 학습 모드 전체 구름 수
        
        // 콤보 및 피버 관련 (자유 모드)
        this.combo = 0;
        this.comboTimer = 0;
        this.isFever = false;
        this.feverTimer = 0;
        this.feverMaxTime = 8000; // 피버 최대 지속시간
        
        // 힌트 및 아이템 시스템
        this.inactiveTime = 0;
        this.hintTiles = null;
        this.usedItems = { blackhole: false, probe: false };

        this.initEvents();
        this.resizeCanvas();
        initSakuraBackground();
        this.updateEncyclopediaProgress();
        
        // 렌더 룹 시작
        this.loop();
    }

    /* ----------------------------------------------------------------------
       Local Storage (도감 보존)
       ---------------------------------------------------------------------- */
    loadEncyclopedia() {
        // 새로고침 시 초기화되도록 메모리 기본값 리턴
        return new Array(CELESTIALS.length).fill(false);
    }

    saveEncyclopedia() {
        // 새로고침 시 날아가는 메모리 방식이므로 스토리지 저장 생략
        this.updateEncyclopediaProgress();
    }

    unlockCelestial(id) {
        if (!this.unlockedCelestials[id]) {
            this.unlockedCelestials[id] = true;
            this.saveEncyclopedia();
            // 도감 해금 시 팝업 띄우거나 연출 가능
        }
    }

    /* ----------------------------------------------------------------------
       Initialization
       ---------------------------------------------------------------------- */
    initEvents() {
        // 윈도우 리사이즈
        window.addEventListener("resize", () => this.resizeCanvas());

        // 로비 버튼 핸들러
        document.getElementById("btn-explorer").addEventListener("click", () => this.openSubmodeModal());
        document.getElementById("btn-rush").addEventListener("click", () => this.openRushGuideModal());
        document.getElementById("btn-encyclopedia").addEventListener("click", () => this.openEncyclopedia());
        
        // 학습 서브 모드 팝업 및 도움말 핸들러
        document.getElementById("btn-submode-library").addEventListener("click", () => {
            this.closeSubmodeModal();
            this.startExplorerMode("LIBRARY");
        });
        document.getElementById("btn-submode-play").addEventListener("click", () => {
            this.closeSubmodeModal();
            this.startExplorerMode("PLAY");
        });
        document.getElementById("btn-close-submode").addEventListener("click", () => this.closeSubmodeModal());
        document.getElementById("btn-library-help").addEventListener("click", () => {
            this.openHelpModal("도감 탐사 도움말 📖", "<b>도감 탐사</b>는 시간에 구애받지 않고 평화롭게 우주를 개척하는 힐링 학습 모드입니다.<br><br>• 같은 종류의 천체를 <b>2개 이상</b> 연결하여 터뜨리면 주변 1칸 범위의 벚꽃 구름이 걷힙니다.<br>• 새로운 천체가 나타날 때마다 유익한 <b>천문학 설명 카드</b>가 떠서 학습을 돕습니다.<br>• 구름을 모두 걷어내 9대 천체 도감을 완성하는 것이 목표입니다.");
        });
        document.getElementById("btn-play-help").addEventListener("click", () => {
            this.openHelpModal("놀이 탐사 도움말 ⏱️", "<b>놀이 탐사</b>는 팝업창 없이 스피디하게 진행되는 제한 시간 디펜스 모드입니다.<br><br>• 게임 방식은 도감 탐사와 같지만, 천체가 처음 발견될 때 <b>설명 팝업이 뜨지 않습니다.</b><br>• 시간이 지남에 따라 보드 전체가 <b>아래로 천천히 내려옵니다.</b><br>• 천체를 매치해 터뜨릴 때마다 보드가 <b>위로 밀려 올라가며</b> 생존 기회를 얻습니다.<br>• 가장 아래 블록이 화면 하단의 <b>임계 경계선(데드라인)</b>에 닿기 전에 맵 안의 모든 안개를 개척해야 성공합니다.");
        });

        // 자유 모드 가이드 및 시작 핸들러
        document.getElementById("btn-close-rush-guide").addEventListener("click", () => this.closeRushGuideModal());
        document.getElementById("btn-start-rush").addEventListener("click", () => {
            if (this.hearts > 0) {
                this.hearts--;
                this.lastHeartTime = Date.now();
                this.saveHearts();
                this.closeRushGuideModal();
                this.startRushMode();
            }
        });
        
        // 게임내 특수 아이템 핸들러
        document.getElementById("btn-item-blackhole").addEventListener("click", () => this.useBlackhole());
        document.getElementById("btn-item-probe").addEventListener("click", () => this.useProbe());

        // 모달 및 UI 닫기 버튼 핸들러
        document.getElementById("btn-close-encyclopedia").addEventListener("click", () => this.closeEncyclopedia());
        document.getElementById("btn-close-detail").addEventListener("click", () => this.closeDetailModal());
        document.getElementById("btn-close-help").addEventListener("click", () => this.closeHelpModal());
        document.getElementById("btn-back-lobby").addEventListener("click", () => this.exitToLobby());

        // 결과 모달 버튼 핸들러
        document.getElementById("btn-result-retry").addEventListener("click", () => this.retryFromResults());
        document.getElementById("btn-result-lobby").addEventListener("click", () => {
            this.closeResultModal();
            this.exitToLobby();
        });

        // Pointer Events (마우스 및 터치 동시 대응)
        this.canvas.addEventListener("pointerdown", (e) => this.handlePointerDown(e));
        this.canvas.addEventListener("pointermove", (e) => this.handlePointerMove(e));
        document.addEventListener("pointerup", () => this.handlePointerUp());
    }

    resizeCanvas() {
        const dpr = window.devicePixelRatio || 1;
        const rect = this.canvas.getBoundingClientRect();
        
        // 물리 픽셀 크기 적용 (선명하게 렌더링)
        this.canvas.width = rect.width * dpr;
        this.canvas.height = rect.height * dpr;
        this.ctx.scale(dpr, dpr);
        
        // 게임 캔버스에 타일 지오메트리 다시 계산
        this.recalculateHexMetrics(rect.width, rect.height);
    }

    recalculateHexMetrics(width, height) {
        // 헤더 영역(약 175px)을 충분히 격리하여 겹침 방지
        const playableHeight = height - 175;
        const startY = 175;
        
        // 육각 링 면적 산출
        this.hexRadius = Math.min(
            width / (Math.sqrt(3) * (this.gridCols + 0.5)),
            playableHeight / (1.5 * (this.gridRows - 0.5) + 2)
        );

        // 타일 절대적 그리기 위치 매핑
        this.tiles.forEach(tile => {
            const spacingX = Math.sqrt(3) * this.hexRadius;
            const spacingY = 1.5 * this.hexRadius;
            
            // r이 홀수인지 짝수인지에 따라 x좌표 오프셋 연산
            const xOffset = (tile.r % 2) * (spacingX / 2);
            
            tile.x = (tile.q * spacingX) + xOffset + (width - spacingX * (this.gridCols - 0.5)) / 2;
            tile.y = (tile.r * spacingY) + startY + this.hexRadius;
            tile.radius = this.hexRadius * 0.93; // 틈새 갭 7% 형성
        });
    }

    /* ----------------------------------------------------------------------
       Game Modes Control
       ---------------------------------------------------------------------- */
    
    // 1. 학습 모드 (탐사형 지뢰찾기) 시작
    startExplorerMode(subMode = "LIBRARY") {
        this.state = "EXPLORER";
        this.explorerModeType = subMode; // "LIBRARY" (도감 탐사) 또는 "PLAY" (놀이 탐사)
        this.score = 0;
        this.dragChain = [];
        this.particles = [];
        
        // 놀이 탐사용 스크롤 오프셋 및 하강 속도 초기화
        this.scrollOffsetY = 0;
        this.scrollSpeed = 0.08; // 프레임당 스크롤 속도
        
        const badge = document.getElementById("mode-badge");
        if (subMode === "LIBRARY") {
            badge.textContent = "도감 탐사";
            badge.className = "badge";
        } else {
            badge.textContent = "놀이 탐사";
            badge.className = "badge btn-secondary";
        }
        document.getElementById("ui-score-val").textContent = "0";
        
        // 그리드 초기화 (모두 벚꽃 구름으로 덮음)
        this.tiles = [];
        for (let r = 0; r < this.gridRows; r++) {
            for (let q = 0; q < this.gridCols; q++) {
                const tile = new Tile(q, r, 0, true);
                this.tiles.push(tile);
            }
        }
        
        // 중앙 부근에 같은 종류의 천체 2개를 오픈
        const centerR = Math.floor(this.gridRows / 2);
        const centerQ = Math.floor(this.gridCols / 2);
        
        const openTile1 = this.getTile(centerQ, centerR);
        const openTile2 = this.getTile(centerQ, centerR + 1) || this.getTile(centerQ + 1, centerR);
        
        const initialType = Math.floor(Math.random() * CELESTIALS.length);
        if (subMode === "LIBRARY") {
            this.unlockCelestial(initialType);
        }
        
        if (openTile1) {
            openTile1.isFog = false;
            openTile1.fogAlpha = 0;
            openTile1.targetFogAlpha = 0;
            openTile1.type = initialType;
        }
        if (openTile2) {
            openTile2.isFog = false;
            openTile2.fogAlpha = 0;
            openTile2.targetFogAlpha = 0;
            openTile2.type = initialType;
        }

        this.totalFog = this.tiles.filter(t => t.isFog).length;
        this.updateFogProgress();

        this.showScreen("game-screen");
        this.resizeCanvas();
    }

    // 2. 자유 모드 (포코팡식 액션 매칭) 시작
    startRushMode() {
        this.state = "RUSH";
        this.score = 0;
        this.dragChain = [];
        this.particles = [];
        this.timeLeft = 60;
        this.combo = 0;
        this.comboTimer = 0;
        this.isFever = false;
        this.feverTimer = 0;
        
        // 아이템 상태 초기화 및 버튼 노출
        this.usedItems = { blackhole: false, probe: false };
        document.getElementById("btn-item-blackhole").disabled = false;
        document.getElementById("btn-item-probe").disabled = false;
        document.getElementById("game-items-container").classList.remove("hidden");
        
        document.getElementById("mode-badge").textContent = "자유 모드";
        document.getElementById("mode-badge").className = "badge btn-secondary";
        document.getElementById("ui-score-val").textContent = "0";
        document.getElementById("progress-text").textContent = "남은 시간: 60초";
        document.getElementById("progress-bar-fill").style.width = "100%";
        document.getElementById("fever-overlay").className = "hidden";

        // 전체 타일 구름 없이 무작위로 생성
        this.tiles = [];
        for (let r = 0; r < this.gridRows; r++) {
            for (let q = 0; q < this.gridCols; q++) {
                const randomType = Math.floor(Math.random() * CELESTIALS.length);
                const tile = new Tile(q, r, randomType, false);
                this.tiles.push(tile);
            }
        }

        this.showScreen("game-screen");
        this.resizeCanvas();
        
        // 보드 시작 시 매칭 가능 타일 1회 검증
        setTimeout(() => this.checkBoardMoves(), 300);

        // 자유 모드 타이머 구동
        if (this.rushTimerInterval) clearInterval(this.rushTimerInterval);
        this.rushTimerInterval = setInterval(() => {
            if (this.state === "RUSH") {
                this.timeLeft--;
                document.getElementById("progress-text").textContent = `남은 시간: ${this.timeLeft}초`;
                const percentage = (this.timeLeft / 60) * 100;
                document.getElementById("progress-bar-fill").style.width = `${percentage}%`;

                if (this.timeLeft <= 0) {
                    this.gameOver();
                }
            }
        }, 1000);
    }

    // 로비로 이탈
    exitToLobby() {
        if (this.rushTimerInterval) clearInterval(this.rushTimerInterval);
        document.getElementById("game-items-container").classList.add("hidden");
        this.state = "LOBBY";
        this.showScreen("lobby-screen");
    }

    gameOver() {
        if (this.rushTimerInterval) clearInterval(this.rushTimerInterval);
        document.getElementById("game-items-container").classList.add("hidden");
        
        // 결과 모달 띄우기
        const modeName = (this.state === "RUSH") ? "자유 모드" : "놀이 탐사";
        this.openResultModal(this.score, modeName);
    }

    openResultModal(score, modeName) {
        document.getElementById("result-score-val").textContent = score;
        document.getElementById("result-mode-badge").textContent = modeName;
        
        const heartBar = document.querySelector(".result-heart-bar");
        if (modeName === "놀이 탐사") {
            heartBar.style.display = "none";
            document.getElementById("btn-result-retry").textContent = "다시 하기";
        } else {
            heartBar.style.display = "flex";
            this.refreshHeartsByTime();
            this.updateHeartsUI();
        }
        
        document.getElementById("result-modal").classList.add("active");
    }

    closeResultModal() {
        document.getElementById("result-modal").classList.remove("active");
    }

    retryFromResults() {
        const modeBadge = document.getElementById("result-mode-badge").textContent;
        this.closeResultModal();
        
        if (modeBadge === "자유 모드") {
            if (this.hearts > 0) {
                this.hearts--;
                this.lastHeartTime = Date.now();
                this.saveHearts();
                this.startRushMode();
            }
        } else {
            this.startExplorerMode("PLAY");
        }
    }

    showScreen(screenId) {
        document.querySelectorAll(".screen").forEach(s => s.classList.remove("active"));
        document.getElementById(screenId).classList.add("active");
        
        if (screenId === "game-screen") {
            setTimeout(() => this.resizeCanvas(), 50);
        }
    }

    /* ----------------------------------------------------------------------
       Grid Utility
       ---------------------------------------------------------------------- */
    getTile(q, r) {
        return this.tiles.find(t => t.q === q && t.r === r);
    }

    getNeighbors(tile) {
        return this.tiles.filter(t => t !== tile && areHexNeighbors(tile, t));
    }

    // 터치/클릭한 화면 x, y에 대응되는 육각 타일 검색
    findTileAt(x, y) {
        let closestTile = null;
        let minDist = Infinity;
        
        // 놀이 탐사 모드일 때 스크롤 오프셋 가산
        const scrollOffset = (this.state === "EXPLORER" && this.explorerModeType === "PLAY") ? this.scrollOffsetY : 0;
        
        this.tiles.forEach(tile => {
            if (tile.isDestroyed) return; // 이미 터진 타일은 조작 불가
            
            const dx = x - tile.x;
            const dy = y - (tile.currentY + scrollOffset); // 스크롤 보정
            const dist = Math.sqrt(dx*dx + dy*dy);
            if (dist < tile.radius && dist < minDist) {
                minDist = dist;
                closestTile = tile;
            }
        });
        return closestTile;
    }

    /* ----------------------------------------------------------------------
       Pointer Interaction Handlers
       ---------------------------------------------------------------------- */
    handlePointerDown(e) {
        if (this.state !== "EXPLORER" && this.state !== "RUSH") return;
        
        const rect = this.canvas.getBoundingClientRect();
        const mouseX = e.clientX - rect.left;
        const mouseY = e.clientY - rect.top;

        const tile = this.findTileAt(mouseX, mouseY);
        
        if (tile && !tile.isFog && !tile.isFalling && !tile.isDestroyed) {
            this.isDragging = true;
            this.dragChain = [tile];
            tile.targetScale = 1.25; // 찌그러지는 연출
        }
    }

    handlePointerMove(e) {
        if (!this.isDragging) return;

        const rect = this.canvas.getBoundingClientRect();
        const mouseX = e.clientX - rect.left;
        const mouseY = e.clientY - rect.top;

        const tile = this.findTileAt(mouseX, mouseY);
        this.hoverTile = tile;

        if (tile && !tile.isFog && !tile.isFalling && !tile.isDestroyed) {
            const index = this.dragChain.indexOf(tile);
            
            // 1. 이전 타일로 돌아갔을 경우 롤백 (실행 취소 편의성)
            if (index !== -1 && index === this.dragChain.length - 2) {
                const removed = this.dragChain.pop();
                removed.targetScale = 1.0;
                return;
            }

            // 2. 새로운 타일 연결 연산
            if (index === -1) {
                const lastTile = this.dragChain[this.dragChain.length - 1];
                
                // 자유 모드에서는 반드시 인접한 타일(areHexNeighbors)이어야 함
                const isNeighbor = (this.state === "RUSH") ? areHexNeighbors(lastTile, tile) : true;
                
                if (lastTile.type === tile.type && isNeighbor) {
                    this.dragChain.push(tile);
                    tile.targetScale = 1.25;
                }
            }
        }
    }

    handlePointerUp() {
        if (!this.isDragging) return;
        this.isDragging = false;
        this.hoverTile = null;

        // 모드별 제거 조건 검증
        const minLength = (this.state === "EXPLORER") ? 2 : 3;

        if (this.dragChain.length >= minLength) {
            this.processMatch();
        } else {
            // 연결 미달 시 원래대로 복구
            this.dragChain.forEach(tile => {
                tile.targetScale = 1.0;
            });
        }
        this.dragChain = [];
    }

    /* ----------------------------------------------------------------------
       Matching Process Logical Flow
       ---------------------------------------------------------------------- */
    processMatch() {
        const matchCount = this.dragChain.length;
        const matchType = this.dragChain[0].type;
        const color = CELESTIALS[matchType].color;

        // 점수 획득
        const points = matchCount * 100 + (matchCount - 3) * 50;
        this.score += points;
        document.getElementById("ui-score-val").textContent = this.score;

        // 도감 해금
        if (this.state === "EXPLORER" && this.explorerModeType === "LIBRARY") {
            this.unlockCelestial(matchType);
        } else if (this.state === "RUSH") {
            this.unlockCelestial(matchType);
        }

        // 학습 모드 도감 탐사 팝업 트리거
        if (this.state === "EXPLORER" && this.explorerModeType === "LIBRARY") {
            this.openDetailModal(matchType);
        }

        // 놀이 탐사 보너스 (보드 위로 밀어 올림)
        if (this.state === "EXPLORER" && this.explorerModeType === "PLAY") {
            this.scrollOffsetY -= 50;
            if (this.scrollOffsetY < 0) this.scrollOffsetY = 0;
        }

        // 폭발 파티클 방출 (스크롤 오프셋 가산)
        const scrollOffset = (this.state === "EXPLORER" && this.explorerModeType === "PLAY") ? this.scrollOffsetY : 0;
        this.dragChain.forEach(tile => {
            for (let i = 0; i < 8; i++) {
                this.particles.push(new Particle(tile.x, tile.currentY + scrollOffset, color));
            }
        });

        if (this.state === "EXPLORER") {
            // --- [학습 모드]: 이웃한 안개 개척 ---
            this.dragChain.forEach(tile => {
                const neighbors = this.getNeighbors(tile);
                neighbors.forEach(n => {
                    if (n.isFog) {
                        n.isFog = false;
                        n.targetFogAlpha = 0;
                        
                        // 구름 걷힌 곳에 랜덤 천체 스폰
                        n.type = Math.floor(Math.random() * CELESTIALS.length);
                        n.scale = 0;
                        n.targetScale = 1;

                        // 벚꽃잎 흩어지는 이펙트 추가 (스크롤 오프셋 가산)
                        for (let i = 0; i < 4; i++) {
                            this.particles.push(new Particle(n.x, n.y + scrollOffset, "#FFC0CB"));
                        }
                    }
                });
            });

            if (this.explorerModeType === "LIBRARY") {
                // 도감 탐사는 영구 소멸 (클리어 방식)
                this.dragChain.forEach(tile => {
                    tile.isDestroyed = true;
                    tile.targetScale = 0;
                });
                this.updateFogProgress();
            } else {
                // 놀이 탐사는 무한 안개 리필 디펜스 (구름 낙하)
                this.dragChain.forEach(tile => {
                    tile.type = -1;
                    tile.targetScale = 0;
                });
                this.refillBoard(true);
                this.updateFogProgress();
            }

        } else if (this.state === "RUSH") {
            // --- [자유 모드]: 중력 낙하 및 리필 ---
            
            // 콤보 및 피버 연산
            this.combo++;
            this.comboTimer = 3000;
            
            this.timeLeft += 1;
            if (this.timeLeft > 60) this.timeLeft = 60;
            
            if (this.combo >= 7 && !this.isFever) {
                this.isFever = true;
                this.feverTimer = this.feverMaxTime;
            }
            
            const tilesToDestroy = new Set(this.dragChain);
            if (this.isFever) {
                this.dragChain.forEach(tile => {
                    const neighbors = this.getNeighbors(tile);
                    neighbors.forEach(n => {
                        if (!n.isDestroyed) {
                            tilesToDestroy.add(n);
                            for (let i = 0; i < 4; i++) {
                                this.particles.push(new Particle(n.x, n.currentY, CELESTIALS[n.type].color));
                            }
                        }
                    });
                });
            }

            tilesToDestroy.forEach(tile => {
                tile.type = -1;
                tile.targetScale = 0;
            });

            this.refillBoard(false);
        }
    }

    // 학습 모드 구름 걷어내기 진척도 계산
    updateFogProgress() {
        const remainingFog = this.tiles.filter(t => t.isFog).length;
        const clearedPercent = Math.round(((this.totalFog - remainingFog) / this.totalFog) * 100);
        
        if (this.state === "EXPLORER" && this.explorerModeType === "PLAY") {
            // 무한 모드는 진척도 대신 획득 점수 표시
            document.getElementById("progress-bar-fill").style.width = "100%";
            document.getElementById("progress-text").textContent = `생존 점수: ${this.score}`;
        } else {
            document.getElementById("progress-bar-fill").style.width = `${clearedPercent}%`;
            document.getElementById("progress-text").textContent = `안개 개척도: ${clearedPercent}%`;

            if (remainingFog === 0 && this.totalFog > 0) {
                setTimeout(() => {
                    const modeTitle = (this.explorerModeType === "LIBRARY") ? "도감 탐사 완료" : "놀이 탐사 완료";
                    this.openResultModal(this.score, modeTitle);
                }, 500);
            }
        }
    }

    /* ----------------------------------------------------------------------
       Detail & Encyclopedia Modal Dialogs
       ---------------------------------------------------------------------- */
    openDetailModal(typeId) {
        const info = CELESTIALS[typeId];
        document.getElementById("detail-theme-color").style.backgroundColor = info.color;
        document.getElementById("detail-title").textContent = info.name;
        document.getElementById("detail-category").textContent = info.category;
        
        // 설명 텍스트를 제거하고 4:3 큰 실사 사진 카드 설정
        const card = document.getElementById("detail-image-card");
        if (card) {
            card.style.backgroundImage = "url('celestial_spritesheet.png')";
            card.style.backgroundSize = "300% 300%";
            const col = typeId % 3;
            const row = Math.floor(typeId / 3);
            card.style.backgroundPosition = `${col * 50}% ${row * 50}%`;
        }
        
        document.getElementById("detail-modal").classList.add("active");
    }

    closeDetailModal() {
        document.getElementById("detail-modal").classList.remove("active");
    }

    showToast(message) {
        const toast = document.getElementById("toast-overlay");
        if (toast) {
            toast.textContent = message;
            toast.classList.remove("hidden");
            if (this.toastTimeout) clearTimeout(this.toastTimeout);
            this.toastTimeout = setTimeout(() => {
                toast.classList.add("hidden");
            }, 2000);
        }
    }

    openEncyclopedia() {
        const grid = document.getElementById("encyclopedia-grid");
        grid.innerHTML = "";
        
        CELESTIALS.forEach(info => {
            const isUnlocked = this.unlockedCelestials[info.id];
            const card = document.createElement("div");
            card.className = `encyclopedia-card ${isUnlocked ? '' : 'locked'}`;
            
            if (isUnlocked) {
                // 해금 시 이모지 대신 꽉 차는 실사 배경 이미지 로딩
                card.style.backgroundImage = "url('celestial_spritesheet.png')";
                card.style.backgroundSize = "300% 300%";
                const col = info.id % 3;
                const row = Math.floor(info.id / 3);
                card.style.backgroundPosition = `${col * 50}% ${row * 50}%`;
                
                card.innerHTML = `
                    <div class="card-icon" style="opacity: 0;">🔭</div>
                    <div class="card-title-on-image" style="margin-top: auto; font-size: 11px; font-weight: 800; color: #FFF; background: rgba(40,30,35,0.6); width: 100%; text-align: center; padding: 4px 0; border-radius: 0 0 16px 16px;">${info.name}</div>
                `;
                card.addEventListener("click", () => this.openDetailModal(info.id));
            } else {
                card.innerHTML = `
                    <div class="card-icon">🔒</div>
                    <div class="card-title">미확인 천체</div>
                `;
            }
            
            grid.appendChild(card);
        });

        document.getElementById("encyclopedia-modal").classList.add("active");
    }

    closeEncyclopedia() {
        document.getElementById("encyclopedia-modal").classList.remove("active");
    }

    openSubmodeModal() {
        document.getElementById("explorer-submode-modal").classList.add("active");
    }

    closeSubmodeModal() {
        document.getElementById("explorer-submode-modal").classList.remove("active");
    }

    updateEncyclopediaProgress() {
        const unlockedCount = this.unlockedCelestials.filter(v => v === true).length;
        const total = CELESTIALS.length;
        const percentage = Math.round((unlockedCount / total) * 100);
        
        document.getElementById("encyclopedia-percent").textContent = `${percentage}% (${unlockedCount}/${total})`;
        document.getElementById("encyclopedia-bar-fill").style.width = `${percentage}%`;
    }

    /* ----------------------------------------------------------------------
       하트 시스템 제어 (로컬스토리지 연동 오프라인 충전)
       ---------------------------------------------------------------------- */
    loadHearts() {
        const savedHearts = localStorage.getItem("cosmic_hearts");
        const savedTime = localStorage.getItem("cosmic_heart_time");
        
        if (savedHearts !== null) {
            this.hearts = parseInt(savedHearts, 10);
            this.lastHeartTime = savedTime ? parseInt(savedTime, 10) : Date.now();
        } else {
            this.hearts = 5;
            this.lastHeartTime = Date.now();
        }
        
        this.refreshHeartsByTime();
        this.updateHeartsUI();
    }

    saveHearts() {
        localStorage.setItem("cosmic_hearts", this.hearts);
        localStorage.setItem("cosmic_heart_time", this.lastHeartTime);
        this.updateHeartsUI();
    }

    refreshHeartsByTime() {
        if (this.hearts >= 5) {
            this.lastHeartTime = Date.now();
            return;
        }
        const now = Date.now();
        const elapsed = now - this.lastHeartTime;
        const heartSize = 300000; // 5분
        if (elapsed >= heartSize) {
            const added = Math.floor(elapsed / heartSize);
            this.hearts = Math.min(5, this.hearts + added);
            this.lastHeartTime = now - (elapsed % heartSize); // 나머지 밀리초 오차 보정
            if (this.hearts >= 5) {
                this.lastHeartTime = now;
            }
        }
    }

    updateHearts() {
        if (this.hearts < 5) {
            const now = Date.now();
            const elapsed = now - this.lastHeartTime;
            const heartSize = 300000;
            if (elapsed >= heartSize) {
                this.refreshHeartsByTime();
                this.saveHearts();
            }
            
            const remaining = heartSize - elapsed;
            const min = Math.floor(remaining / 60000);
            const sec = Math.floor((remaining % 60000) / 1000);
            const timeStr = `${String(min).padStart(2, '0')}:${String(sec).padStart(2, '0')}`;
            
            document.getElementById("guide-heart-timer").textContent = `충전까지 ${timeStr}`;
            document.getElementById("result-heart-timer").textContent = `충전까지 ${timeStr}`;
        } else {
            document.getElementById("guide-heart-timer").textContent = `충전 완료`;
            document.getElementById("result-heart-timer").textContent = `충전 완료`;
        }
        this.updateHeartsUI();
    }

    updateHeartsUI() {
        const heartsStr = "❤️ " + this.hearts + "/5";
        document.getElementById("lobby-heart-status").textContent = heartsStr;
        document.getElementById("guide-heart-status").textContent = heartsStr;
        document.getElementById("result-heart-status").textContent = heartsStr;
        
        const startBtn = document.getElementById("btn-start-rush");
        if (startBtn) {
            if (this.hearts <= 0) {
                startBtn.disabled = true;
                startBtn.textContent = "하트 부족 (충전 대기)";
            } else {
                startBtn.disabled = false;
                startBtn.textContent = "게임 시작 (❤️ 1개 소모)";
            }
        }

        const retryBtn = document.getElementById("btn-result-retry");
        if (retryBtn) {
            if (this.hearts <= 0) {
                retryBtn.disabled = true;
                retryBtn.textContent = "하트 부족";
            } else {
                retryBtn.disabled = false;
                retryBtn.textContent = "다시 하기";
            }
        }
    }

    /* ----------------------------------------------------------------------
       모달 & 설명 가이드 제어
       ---------------------------------------------------------------------- */
    openRushGuideModal() {
        this.refreshHeartsByTime();
        this.updateHeartsUI();
        document.getElementById("rush-guide-modal").classList.add("active");
    }

    closeRushGuideModal() {
        document.getElementById("rush-guide-modal").classList.remove("active");
    }

    openHelpModal(title, desc) {
        document.getElementById("help-title").textContent = title;
        document.getElementById("help-desc").innerHTML = desc;
        document.getElementById("help-modal").classList.add("active");
    }

    closeHelpModal() {
        document.getElementById("help-modal").classList.remove("active");
    }

    /* ----------------------------------------------------------------------
       자동 셔플 & 힌트 제어
       ---------------------------------------------------------------------- */
    findConnectedComponent(startTile, visited = new Set()) {
        const component = [];
        const queue = [startTile];
        visited.add(startTile);

        while (queue.length > 0) {
            const current = queue.shift();
            component.push(current);

            const neighbors = this.getNeighbors(current);
            neighbors.forEach(neighbor => {
                if (!neighbor.isDestroyed && !neighbor.isFog && neighbor.type === startTile.type && !visited.has(neighbor)) {
                    visited.add(neighbor);
                    queue.push(neighbor);
                }
            });
        }
        return component;
    }

    checkBoardMoves() {
        if (this.state !== "RUSH") return;
        
        const activeTiles = this.tiles.filter(t => !t.isDestroyed && !t.isFog);
        const visited = new Set();
        let hasMove = false;
        
        for (const tile of activeTiles) {
            if (!visited.has(tile)) {
                const component = this.findConnectedComponent(tile, visited);
                if (component.length >= 3) {
                    hasMove = true;
                    break;
                }
            }
        }
        
        if (!hasMove) {
            this.reshuffleBoard();
        }
    }

    reshuffleBoard() {
        const activeTiles = this.tiles.filter(t => !t.isDestroyed);
        if (activeTiles.length === 0) return;
        
        const shuffleOverlay = document.getElementById("shuffle-overlay");
        if (shuffleOverlay) {
            shuffleOverlay.classList.remove("hidden");
            setTimeout(() => {
                shuffleOverlay.classList.add("hidden");
            }, 1800);
        }
        
        activeTiles.forEach(t => {
            t.type = Math.floor(Math.random() * CELESTIALS.length);
            t.scale = 0;
            t.targetScale = 1;
            for (let i = 0; i < 4; i++) {
                this.particles.push(new Particle(t.x, t.y, "#FFC0CB"));
            }
        });
        
        setTimeout(() => this.checkBoardMoves(), 300);
    }

    refillBoard(isEndlessFog) {
        for (let q = 0; q < this.gridCols; q++) {
            for (let r = this.gridRows - 1; r >= 0; r--) {
                let tile = this.getTile(q, r);
                if (tile && tile.type === -1) {
                    let sourceTile = null;
                    for (let sr = r - 1; sr >= 0; sr--) {
                        let st = this.getTile(q, sr);
                        if (st && st.type !== -1) {
                            sourceTile = st;
                            break;
                        }
                    }
                    
                    if (sourceTile) {
                        tile.type = sourceTile.type;
                        tile.isFog = sourceTile.isFog;
                        tile.fogAlpha = sourceTile.fogAlpha;
                        tile.targetFogAlpha = sourceTile.targetFogAlpha;
                        tile.isDestroyed = sourceTile.isDestroyed;
                        
                        tile.currentY = sourceTile.currentY;
                        tile.isFalling = true;
                        tile.fallSpeed = 0;
                        tile.scale = 1;
                        tile.targetScale = 1;
                        
                        sourceTile.type = -1;
                    } else {
                        if (isEndlessFog) {
                            tile.type = 0;
                            tile.isFog = true;
                            tile.fogAlpha = 1;
                            tile.targetFogAlpha = 1;
                            tile.isDestroyed = false;
                        } else {
                            tile.type = Math.floor(Math.random() * CELESTIALS.length);
                            tile.isFog = false;
                            tile.fogAlpha = 0;
                            tile.targetFogAlpha = 0;
                            tile.isDestroyed = false;
                        }
                        
                        tile.currentY = tile.y - 300;
                        tile.isFalling = true;
                        tile.fallSpeed = 0;
                        tile.scale = 0;
                        tile.targetScale = 1;
                    }
                }
            }
        }
        
        if (!isEndlessFog && this.state === "RUSH") {
            setTimeout(() => this.checkBoardMoves(), 300);
        }
    }

    updateHintTimer() {
        if (this.state !== "RUSH") return;
        
        if (this.isDragging) {
            this.inactiveTime = 0;
            this.clearHint();
            return;
        }
        
        this.inactiveTime += 16.7;
        if (this.inactiveTime >= 3500) {
            this.showHint();
        }
    }

    showHint() {
        if (this.hintTiles && this.hintTiles.length > 0) return;
        
        const activeTiles = this.tiles.filter(t => !t.isDestroyed && !t.isFog);
        
        if (this.state === "RUSH") {
            const visited = new Set();
            let foundChain = null;
            
            for (const tile of activeTiles) {
                if (!visited.has(tile)) {
                    const component = this.findConnectedComponent(tile, visited);
                    if (component.length >= 3) {
                        foundChain = component.slice(0, 3);
                        break;
                    }
                }
            }
            
            if (foundChain) {
                this.hintTiles = foundChain;
                this.hintTiles.forEach(t => {
                    t.targetScale = 1.15;
                });
            }
        } else {
            const counts = {};
            activeTiles.forEach(t => {
                counts[t.type] = (counts[t.type] || 0) + 1;
            });
            
            let hintType = -1;
            for (const type in counts) {
                if (counts[type] >= 2) {
                    hintType = parseInt(type, 10);
                    break;
                }
            }
            
            if (hintType !== -1) {
                this.hintTiles = activeTiles.filter(t => t.type === hintType).slice(0, 2);
                this.hintTiles.forEach(t => {
                    t.targetScale = 1.15;
                });
            }
        }
    }

    clearHint() {
        if (this.hintTiles) {
            this.hintTiles.forEach(t => {
                t.targetScale = 1.0;
            });
            this.hintTiles = null;
        }
    }

    /* ----------------------------------------------------------------------
       특수 우주 아이템 제어
       ---------------------------------------------------------------------- */
    useBlackhole() {
        if (this.usedItems.blackhole || this.state !== "RUSH") return;
        this.usedItems.blackhole = true;
        document.getElementById("btn-item-blackhole").disabled = true;
        
        this.tiles.forEach(tile => {
            if (tile.r >= 3 && tile.r <= 5 && tile.q >= 2 && tile.q <= 4 && !tile.isDestroyed) {
                tile.type = Math.floor(Math.random() * CELESTIALS.length);
                tile.scale = 0;
                tile.targetScale = 1;
                for (let i = 0; i < 8; i++) {
                    this.particles.push(new Particle(tile.x, tile.currentY, "#9B59B6"));
                }
            }
        });
        
        setTimeout(() => this.checkBoardMoves(), 300);
    }

    useProbe() {
        if (this.usedItems.probe || this.state !== "RUSH") return;
        this.usedItems.probe = true;
        document.getElementById("btn-item-probe").disabled = true;
        
        const counts = {};
        const activeTiles = this.tiles.filter(t => !t.isDestroyed);
        activeTiles.forEach(t => {
            counts[t.type] = (counts[t.type] || 0) + 1;
        });
        
        let maxType = -1;
        let maxCount = 0;
        for (const type in counts) {
            if (counts[type] >= 3 && counts[type] > maxCount) {
                maxCount = counts[type];
                maxType = parseInt(type, 10);
            }
        }
        
        if (maxType !== -1) {
            const targetTiles = activeTiles.filter(t => t.type === maxType);
            this.dragChain = targetTiles;
            this.processMatch();
            this.dragChain = [];
        } else {
            this.showToast("자동 연결할 수 있는 천체가 존재하지 않습니다. 🛰️");
        }
    }

    /* ----------------------------------------------------------------------
       Drawing Loop
       ---------------------------------------------------------------------- */
    loop() {
        this.update();
        this.draw();
        requestAnimationFrame(() => this.loop());
    }

    update() {
        // 타일 업데이트
        this.tiles.forEach(tile => tile.update());

        // 파티클 업데이트
        for (let i = this.particles.length - 1; i >= 0; i--) {
            const p = this.particles[i];
            p.update();
            if (p.alpha <= 0) {
                this.particles.splice(i, 1);
            }
        }

        // 하트 시스템 및 힌트 연산
        this.updateHearts();
        this.updateHintTimer();

        // 놀이 탐사 모드 스크롤 하강 및 게임오버 처리
        if (this.state === "EXPLORER" && this.explorerModeType === "PLAY") {
            // 생존 점수(score)에 따른 동적 속도 가속화
            this.scrollSpeed = 0.08 + (this.score / 20000);
            this.scrollOffsetY += this.scrollSpeed;
            
            const activeTiles = this.tiles.filter(t => !t.isDestroyed);
            if (activeTiles.length > 0) {
                const maxDrawY = Math.max(...activeTiles.map(t => t.currentY + this.scrollOffsetY));
                const deadlineY = this.canvas.height / (window.devicePixelRatio || 1) * 0.85;
                
                if (maxDrawY >= deadlineY) {
                    this.gameOver();
                }
            }
        }

        // 자유 모드 타이머 및 피버/콤보 연산
        if (this.state === "RUSH") {
            const delta = 16.7; // 대략 60fps 프레임 시간
            
            // 콤보 타이머 연산
            if (this.comboTimer > 0) {
                this.comboTimer -= delta;
                if (this.comboTimer <= 0) {
                    this.combo = 0; // 콤보 브레이크
                }
            }

            // 피버 타이머 연산
            if (this.isFever) {
                this.feverTimer -= delta;
                document.getElementById("fever-overlay").classList.remove("hidden");
                
                // 게이지 바를 골드 컬러로 반짝이게 바인딩
                document.getElementById("progress-bar-fill").style.background = "linear-gradient(90deg, #FFD700 0%, #FFA500 100%)";
                document.getElementById("progress-text").textContent = `⚡ 피버 타임! 남은 시간: ${Math.max(0, Math.ceil(this.feverTimer / 1000))}초`;
                
                if (this.feverTimer <= 0) {
                    this.isFever = false;
                    this.combo = 0;
                    document.getElementById("fever-overlay").classList.add("hidden");
                    // 기본 핑크빛 게이지 복구
                    document.getElementById("progress-bar-fill").style.background = "linear-gradient(90deg, var(--color-pink-primary) 0%, var(--color-pink-dark) 100%)";
                }
            }
        }
    }

    draw() {
        this.ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);

        if (this.state !== "EXPLORER" && this.state !== "RUSH") return;

        // 1. 드래그 중인 체인 연결선 렌더링 (놀이 탐사 시 스크롤 오프셋 반영)
        const scrollOffset = (this.state === "EXPLORER" && this.explorerModeType === "PLAY") ? this.scrollOffsetY : 0;
        if (this.dragChain.length > 0) {
            this.ctx.save();
            this.ctx.beginPath();
            
            this.ctx.strokeStyle = "rgba(255, 183, 197, 0.7)";
            this.ctx.lineWidth = this.hexRadius * 0.25;
            this.ctx.lineCap = "round";
            this.ctx.lineJoin = "round";

            this.dragChain.forEach((tile, index) => {
                if (index === 0) {
                    this.ctx.moveTo(tile.x, tile.currentY + scrollOffset);
                } else {
                    this.ctx.lineTo(tile.x, tile.currentY + scrollOffset);
                }
            });
            this.ctx.stroke();
            this.ctx.restore();
        }

        // 2. 개별 육각 타일들 렌더링
        this.tiles.forEach(tile => {
            tile.draw(this.ctx, this.dragChain, this.hoverTile);
        });

        // 3. 벚꽃 파티클 렌더링
        this.particles.forEach(p => p.draw(this.ctx));

        // 4. 놀이 탐사 모드일 때 데드라인 경계선 렌더링
        if (this.state === "EXPLORER" && this.explorerModeType === "PLAY") {
            this.ctx.save();
            const deadlineY = this.canvas.height / (window.devicePixelRatio || 1) * 0.85;
            
            this.ctx.strokeStyle = "rgba(255, 107, 139, 0.5)";
            this.ctx.lineWidth = 3;
            this.ctx.setLineDash([8, 8]);
            this.ctx.beginPath();
            this.ctx.moveTo(0, deadlineY);
            this.ctx.lineTo(this.canvas.width / (window.devicePixelRatio || 1), deadlineY);
            this.ctx.stroke();
            
            this.ctx.fillStyle = "rgba(255, 107, 139, 0.8)";
            this.ctx.font = "bold 12px var(--font-family)";
            this.ctx.fillText("⚠️ 성간 먼지 한계 경계선", 20, deadlineY - 8);
            this.ctx.restore();
        }
    }
}

/* ==========================================================================
   Initialization on Load
   ========================================================================== */
window.addEventListener("DOMContentLoaded", () => {
    window.game = new GameEngine();
});
