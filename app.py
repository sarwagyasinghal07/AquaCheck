from flask import Flask, render_template, request

app = Flask(__name__)

@app.route('/')
def home():
    return render_template('index.html')

@app.route('/checker')
def checker():
    return render_template('checker.html')

@app.route('/info')
def info():
    return render_template('info.html')

@app.route('/about')
def about():
    return render_template('about.html')

@app.route('/result', methods=['POST'])
def result():
    ph = float(request.form['ph'])
    tds = float(request.form['tds'])
    turbidity = float(request.form['turbidity'])
    hardness = float(request.form['hardness'])

    safe = True
    message = []

    if ph < 6.5 or ph > 8.5:
        safe = False
        message.append("pH is out of safe range")

    if tds > 1000:
        safe = False
        message.append("TDS is too high")

    if turbidity > 5:
        safe = False
        message.append("Water is too turbid")

    if hardness > 600:
        safe = False
        message.append("Water is too hard")

    if safe:
        result_status = "SAFE"
        message = ["Water is safe for drinking"]
    else:
        result_status = "UNSAFE"

    return render_template('result.html', result=result_status, message=message)

if __name__ == '__main__':
    app.run(debug=True)