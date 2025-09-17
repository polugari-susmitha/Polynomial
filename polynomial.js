function findC(a, b, n, x1, y1, x2, y2, x3, y3) {
    let c1 = y1 - (a * Math.pow(x1, n) + b * Math.pow(x1, n - 1));
    let c2 = y2 - (a * Math.pow(x2, n) + b * Math.pow(x2, n - 1));
    let c3 = y3 - (a * Math.pow(x3, n) + b * Math.pow(x3, n - 1));
    console.log(`Value of c: ${c1}`);
}
const jsonInput = '{"points": [{"x": 1, "y": 7}, {"x": 2, "y": 13}, {"x": 3, "y": 21}]}';
const data = JSON.parse(jsonInput);
const a = 2;
const b = -3;
const n = 3;
const x1 = data.points[0].x;
const y1 = data.points[0].y;
const x2 = data.points[1].x;
const y2 = data.points[1].y;
const x3 = data.points[2].x;
const y3 = data.points[2].y;
findC(a, b, n, x1, y1, x2, y2, x3, y3);