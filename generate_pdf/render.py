import sys
from pathlib import Path
import base64
import mimetypes

from playwright.sync_api import sync_playwright



def convert_to_pdf(browser, src, out, header_template, footer_template):
    page = browser.new_page()

    page.goto(src.as_uri(), wait_until="networkidle")
    page.emulate_media(media="print")

    page.evaluate("""
        async () => {
            await document.fonts.ready;

            await Promise.all(
                Array.from(document.images).map(img => {
                    if (img.complete) return Promise.resolve();

                    return new Promise(resolve => {
                        img.onload = resolve;
                        img.onerror = resolve;
                    });
                })
            );
        }
    """)

    page.pdf(
        path=out,
        print_background=True,
        prefer_css_page_size=True,
        display_header_footer=True,
        header_template=header_template,
        footer_template=footer_template,
        outline=True,
        tagged=True
    )


def image_to_base64(path):
    path = Path(path)
    mime = mimetypes.guess_type(path)[0] or "image/png"
    encoded = base64.b64encode(path.read_bytes()).decode("utf-8")

    return f"data:{mime};base64,{encoded}"



def add_images_to_header(header_template):
    header_template = header_template.replace(
        "HEADER_ICON",
        image_to_base64("/src/cv/icons/portfolio_icon.svg")
    )

    header_template = header_template.replace(
        "PROFILE_PICTURE",
        image_to_base64("/src/cv/profile_pictures/young.png")
    )

    header_template = header_template.replace(
        "GITHUB_ICON",
        image_to_base64("/src/cv/icons/github.svg")
    )

    header_template = header_template.replace(
        "LINKEDIN_ICON",
        image_to_base64("/src/cv/icons/linkedin.svg")
    )

    return header_template



if __name__ == "__main__":

    with open("header_template.txt", 'r') as file:
        header_template = file.read()
    header_template = add_images_to_header(header_template)

    with open("footer_template.txt", 'r') as file:
        footer_template = file.read()

    with sync_playwright() as p:
        browser = p.chromium.launch(headless=True)

        # English
        src = Path("/src/cv/cv.html").resolve()
        out = "/cv/tatu-tallavaara_cv.pdf"
        convert_to_pdf(browser, src, out, header_template, footer_template)

        # Finnish
        src = Path("/src/cv/cv-suomi.html").resolve()
        out = "/cv/tatu-tallavaara_suomi_cv.pdf"
        convert_to_pdf(browser, src, out, header_template, footer_template)

        browser.close()

    print("CVs converted to PDF.")
    

