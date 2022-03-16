# put your code here
from flask import Flask, render_template, redirect, request


app = Flask(__name__)


app.secret_key = "491uib319-n"


@app.route('/')
def main_page():
    return render_template('index.html')


if __name__ == '__main__':
    app.run()