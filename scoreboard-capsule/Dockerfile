FROM python:3.13-slim
WORKDIR /app
COPY *.py *.html *.js *.css ./
ENV PYTHONUNBUFFERED=1
CMD ["python", "server.py", "--host", "0.0.0.0", "--port", "18771", "--no-browser"]
