import streamlit as st
import streamlit.components.v1 as components
import os
import base64

# Streamlit 페이지 레이아웃 및 탭 타이틀 설정
st.set_page_config(
    page_title="벚꽃 은하 (Cherry Blossom Nebula Game)",
    layout="centered",
    initial_sidebar_state="collapsed"
)

def find_project_root():
    """index.html과 game.js가 공존하는 프로젝트 폴더를 자동으로 탐색합니다."""
    for root, dirs, files in os.walk("."):
        # 숨김 폴더(.git 등) 제외
        if ".git" in root or ".system_generated" in root:
            continue
        if "index.html" in files and "game.js" in files:
            return root
    return None

def get_base64_image(image_path):
    """이미지 파일을 읽어 Base64 문자열로 인코딩합니다."""
    if os.path.exists(image_path):
        with open(image_path, "rb") as img_file:
            return base64.b64encode(img_file.read()).decode('utf-8')
    return ""

def load_game_application():
    """HTML, CSS, JS 및 이미지 리소스를 찾아 하나의 HTML 템플릿으로 통합합니다."""
    # 1. 자동 탐색을 통해 실제 게임 폴더 위치 확보
    proj_dir = find_project_root()
    if not proj_dir:
        raise FileNotFoundError(
            "저장소 내에서 'index.html' 및 'game.js' 파일을 찾을 수 없습니다. "
            "파일들이 깃허브(GitHub)에 올바르게 푸시되었는지 확인해 주세요."
        )

    # 경로 빌드
    html_path = os.path.join(proj_dir, "index.html")
    css_path = os.path.join(proj_dir, "style.css")
    js_path = os.path.join(proj_dir, "game.js")
    
    spritesheet_path = os.path.join(proj_dir, "celestial_spritesheet.png")
    emoji_spritesheet_path = os.path.join(proj_dir, "celestial_emoji_spritesheet.png")
    nebula_path = os.path.join(proj_dir, "cherry_blossom_nebula.png")

    # 2. 텍스트 소스코드 읽기
    with open(html_path, "r", encoding="utf-8") as f:
        html_content = f.read()
    with open(css_path, "r", encoding="utf-8") as f:
        css_content = f.read()
    with open(js_path, "r", encoding="utf-8") as f:
        js_content = f.read()

    # 3. 이미지 리소스 Base64 변환
    spritesheet_base64 = get_base64_image(spritesheet_path)
    emoji_spritesheet_base64 = get_base64_image(emoji_spritesheet_path)
    nebula_base64 = get_base64_image(nebula_path)

    # 4. 외부 리소스를 인라인 소스코드로 치환
    html_content = html_content.replace(
        '<link rel="stylesheet" href="style.css">',
        f'<style>\n{css_content}\n</style>'
    )
    html_content = html_content.replace(
        '<script src="game.js"></script>',
        f'<script>\n{js_content}\n</script>'
    )

    # 5. 스타일 및 스크립트 내 이미지 경로를 Base64 데이터로 치환
    if nebula_base64:
        html_content = html_content.replace("url('cherry_blossom_nebula.png')", f"url('data:image/png;base64,{nebula_base64}')")
        html_content = html_content.replace('url("cherry_blossom_nebula.png")', f'url("data:image/png;base64,{nebula_base64}")')
    
    if spritesheet_base64:
        html_content = html_content.replace('"celestial_spritesheet.png"', f'"data:image/png;base64,{spritesheet_base64}"')
        html_content = html_content.replace("'celestial_spritesheet.png'", f"'data:image/png;base64,{spritesheet_base64}'")

    if emoji_spritesheet_base64:
        html_content = html_content.replace('"celestial_emoji_spritesheet.png"', f'"data:image/png;base64,{emoji_spritesheet_base64}"')
        html_content = html_content.replace("'celestial_emoji_spritesheet.png'", f"'data:image/png;base64,{emoji_spritesheet_base64}'")

    return html_content

# 상단 앱 타이틀 안내
st.markdown("<h3 style='text-align: center; color: #4A3A40;'>🌸 벚꽃 은하 게임 센터</h3>", unsafe_allow_html=True)

try:
    # 통합된 HTML 템플릿 로드
    html_data = load_game_application()
    
    # iframe 캔버스 크기를 기존 모바일 100%에 맞춰 중앙 렌더링
    components.html(
        html_data,
        height=1000,
        scrolling=False
    )
except Exception as e:
    st.error(f"애플리케이션을 빌드하는 중 오류가 발생했습니다: {e}")
