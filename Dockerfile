FROM python:3.14.11-alpine

WORKDIR /code

ADD ./backend/requirements.txt /code/requirements.txt
RUN pip install --no-cache-dir --upgrade -r requirements.txt

ADD ./backend/src /code/app
ADD ./backend/dist /code/dist

WORKDIR /code/app

CMD ["fastapi", "run", "main.py", "--port", "8000"]