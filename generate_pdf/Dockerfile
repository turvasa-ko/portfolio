FROM python:3.12

WORKDIR /generate_pdf

RUN pip install playwright
RUN playwright install --with-deps chromium

COPY . .

CMD ["python3", "render.py"]
