document.addEventListener("DOMContentLoaded", function () {
    // 1. 현재 주소창 경로에 /pages/ 가 포함되어 있는지 동적 감지
    const isInsidePages = window.location.pathname.includes("/pages/");
    const currentPage = window.location.pathname.split("/").pop() || "main.html";

    // 2. 현재 위치에 따라 상위 폴더 탈출(../) 또는 현재폴더 진입(pages/) 경로 결정
    const toRoot = isInsidePages ? "../" : "./";
    const toPages = isInsidePages ? "./" : "pages/";

    // 3. 네비게이션 바 HTML 구조 정의 (절대 경로 '/' 제거하고 동적 변수 적용)
    const navbarHTML = `
    <nav class="fixed top-0 left-0 w-full z-50 bg-[#F5F2EB]/80 backdrop-blur-md border-b border-slate-blue/10 px-6 py-4">
        <div class="max-w-6xl mx-auto flex justify-between items-center">
            <a href="${toRoot}main.html" class="font-serif text-lg font-bold tracking-tight text-slate-800 hover:text-apricot transition-colors">
                <span class="text-apricot font-sans">#</span> Archive_Between
            </a>
            <div class="hidden md:flex space-x-8 text-sm font-medium" id="nav-links">
                <a href="${toRoot}main.html" data-page="main.html" class="nav-item text-slate-800/80 hover:text-apricot transition-colors">Intro</a>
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

    // 4. body 태그 가장 상단에 네비게이션 바 삽입
    document.body.insertAdjacentHTML("afterbegin", navbarHTML);

    // 5. 현재 활성화된 페이지 메뉴 하이라이트 활성화
    const navLinks = document.querySelectorAll(".nav-item");
    navLinks.forEach(link => {
        if (link.getAttribute("data-page") === currentPage) {
            link.className = "nav-item text-apricot font-bold transition-colors";
        }
    });
});