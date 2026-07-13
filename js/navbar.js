document.addEventListener("DOMContentLoaded", function () {
    // 1. 현재 주소창 경로에 /pages/ 가 포함되어 있는지 동적 감지
    const isInsidePages = window.location.pathname.includes("/pages/");
    const currentPage = window.location.pathname.split("/").pop() || "main.html";

    // 2. 현재 위치에 따라 상위 폴더 탈출(../) 또는 현재폴더 진입(pages/) 경로 결정
    const toRoot = isInsidePages ? "../" : "./";
    const toPages = isInsidePages ? "./" : "pages/";

    document.body.classList.add("flex", "flex-col", "min-h-screen");

    // ==========================================
    // [모듈 1] 네비게이션 바 HTML 생성 및 삽입
    // ==========================================
    const navbarHTML = `
    <nav class="fixed top-0 left-0 w-full z-50 bg-[#F5F2EB]/80 backdrop-blur-md border-b border-slate-blue/10 px-6 py-4">
        <div class="max-w-6xl mx-auto flex justify-between items-center">
            <a href="${toRoot}index.html" class="font-serif text-lg font-bold tracking-tight text-slate-800 hover:text-apricot transition-colors">
                <span class="text-apricot font-sans">#</span> Archive_Between
            </a>
            <div class="hidden md:flex space-x-8 text-sm font-medium" id="nav-links">
                <a href="${toRoot}index.html" data-page="main.html" class="nav-item text-slate-800/80 hover:text-apricot transition-colors">Intro</a>
                <a href="${toPages}hideout.html" data-page="hideout.html" class="nav-item text-slate-800/80 hover:text-apricot transition-colors">방구석 아지트</a>
                <a href="${toPages}world.html" data-page="world.html" class="nav-item text-slate-800/80 hover:text-apricot transition-colors">넓은 세상</a>
                <a href="${toPages}chef.html" data-page="chef.html" class="nav-item text-slate-800/80 hover:text-apricot transition-colors">그 사이 (셰프)</a>
                <a href="${toPages}talk.html" data-page="talk.html" class="nav-item text-slate-800/80 hover:text-apricot transition-colors">티키타카 톡</a>
            </div>
            <div>
                <a href="${toPages}talk.html" class="bg-slate-blue text-white px-4 py-2 rounded-full text-xs font-semibold hover:bg-apricot transition-colors shadow-md">
                    말 걸기 &rarr;
                </a>
            </div>
        </div>
    </nav>
    `;
    document.body.insertAdjacentHTML("afterbegin", navbarHTML);

    // 네비게이션 바 메뉴 하이라이트 활성화
    const navLinks = document.querySelectorAll(".nav-item");
    navLinks.forEach(link => {
        if (link.getAttribute("data-page") === currentPage) {
            link.className = "nav-item text-apricot font-bold transition-colors";
        }
    });

    // ==========================================
    // [모듈 2] 푸터(Footer) HTML 생성 및 삽입
    // ==========================================
    const footerHTML = `
    <footer class="bg-darkCharcoal text-[#EAE6DB] py-16 px-6 mt-auto w-full">
        <div class="max-w-5xl mx-auto flex flex-col md:flex-row justify-between items-center gap-8">
            <div class="text-center md:text-left">
                <span class="font-serif text-xl font-bold text-apricot"># Archive_Between</span>
                <p class="text-xs text-[#EAE6DB]/60 mt-2 max-w-sm">방구석 아지트와 넓은 세상, 그 사이의 온전한 기록입니다.</p>
            </div>
            <div class="flex space-x-6 text-sm text-[#EAE6DB]/80">
                <a href="${toRoot}index.html" class="hover:text-apricot transition-colors">Intro</a>
                <a href="${toPages}hideout.html" class="hover:text-apricot transition-colors">방구석 아지트</a>
                <a href="${toPages}world.html" class="hover:text-apricot transition-colors">넓은 세상</a>
                <a href="${toPages}chef.html" class="hover:text-apricot transition-colors">그 사이</a>
            </div>
        </div>
    </footer>
    `;
    // body 태그의 가장 마지막(닫히기 직전)에 푸터 삽입
    document.body.insertAdjacentHTML("beforeend", footerHTML);
});
