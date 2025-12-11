from flask import Flask, render_template, jsonify

app = Flask(__name__)

# Простые глобальные счётчики (для примера, в реальном проекте лучше БД)
counter1 = 0
counter2 = 0

@app.route("/")
def index():
    # Передаём начальные значения счётчиков в шаблон
    return render_template("index.html", counter1=counter1, counter2=counter2)

@app.route("/click1", methods=["POST"])
def click1():
    global counter1
    counter1 += 1
    return jsonify({"counter1": counter1})

@app.route("/click2", methods=["POST"])
def click2():
    global counter2
    counter2 += 1
    return jsonify({"counter2": counter2})

if __name__ == "__main__":
    # debug=True для удобства разработки (авто‑перезапуск при изменениях)
    app.run(debug=True)
