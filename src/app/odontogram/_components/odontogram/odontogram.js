// @ts-nocheck
/* eslint-disable */
// Ported from jquery-odontogram by Adhiana46
// Original: https://github.com/Adhiana46/jquery-odontogram

// CONSTANTA untuk MODE Odontogram
var ODONTOGRAM_MODE_HAPUS = 100; // HAPUS
var ODONTOGRAM_MODE_DEFAULT = 0; // Do Nothing
var ODONTOGRAM_MODE_AMF = 1; // Hitam = TAMBALAN AMALGAM
var ODONTOGRAM_MODE_COF = 2; // Hijau Diarsir = TAMBALAN COMPOSITE
var ODONTOGRAM_MODE_FIS = 3; // UNGU = pit dan fissure sealant
var ODONTOGRAM_MODE_NVT = 4; // SEGITIGA DIBAWAH (seperti Akar) = gigi non-vital
var ODONTOGRAM_MODE_RCT = 5; // SEGITIGA DIBAWAH (seperti Akar) filled = Perawatan Saluran Akar
var ODONTOGRAM_MODE_NON = 6; // gigi tidak ada, tidak diketahui ada atau tidak ada. (non)
var ODONTOGRAM_MODE_UNE = 7; // Un-Erupted (une)
var ODONTOGRAM_MODE_PRE = 8; // Partial-Erupt (pre) 
var ODONTOGRAM_MODE_ANO = 9; // Anomali (ano), Pegshaped, micro, fusi, etc
var ODONTOGRAM_MODE_CARIES = 10; // Caries = Tambalan sementara (car)
var ODONTOGRAM_MODE_CFR = 11; // fracture (cfr) (Tanda '#' di tengah" gigi)
var ODONTOGRAM_MODE_FMC = 12; // Full metal crown pada gigi vital (fmc)
var ODONTOGRAM_MODE_POC = 13; // Porcelain crown pada gigi vital (poc)
var ODONTOGRAM_MODE_RRX = 14; // Sisa Akar (rrx)
var ODONTOGRAM_MODE_MIS = 15; // Gigi hilang (mis)
var ODONTOGRAM_MODE_IPX = 16; // Implant + Porcelain crown (ipx - poc)
var ODONTOGRAM_MODE_FRM_ACR = 17; // Partial Denture/ Full Denture
var ODONTOGRAM_MODE_BRIDGE = 18; // BRIDGE
var ODONTOGRAM_MODE_ARROW_TOP_LEFT = 19; // TOP-LEFT ARROW
var ODONTOGRAM_MODE_ARROW_TOP_RIGHT = 20; // TOP-RIGHT ARROW
var ODONTOGRAM_MODE_ARROW_TOP_TURN_LEFT = 21; // TOP-TURN-LEFT ARROW
var ODONTOGRAM_MODE_ARROW_TOP_TURN_RIGHT = 22; // TOP-TURN-RIGHT ARROW
var ODONTOGRAM_MODE_ARROW_BOTTOM_LEFT = 23; // BOTTOM-LEFT ARROW
var ODONTOGRAM_MODE_ARROW_BOTTOM_RIGHT = 24; // BOTTOM-RIGHT ARROW
var ODONTOGRAM_MODE_ARROW_BOTTOM_TURN_LEFT = 25; // BOTTOM-TURN-LEFT ARROW
var ODONTOGRAM_MODE_ARROW_BOTTOM_TURN_RIGHT = 26; // BOTTOM-TURN-RIGHT ARROW



    // Class Polygon
    function Polygon(vertices, options) {
        this.name = 'Polygon';
        this.vertices = vertices;
        this.options = options;
        return this;
    }
    Polygon.prototype.render = function (ctx) {
        if (this.vertices.length <= 0) return;
        ctx.fillStyle = this.options.fillStyle;
        ctx.beginPath();

        var vertices = this.vertices.concat([]);
        var fpos = vertices.shift();
        ctx.moveTo(fpos.x, fpos.y);

        var pos;
        while (vertices.length > 0) {
            pos = vertices.shift();
            if (pos) {
                ctx.lineTo(pos.x, pos.y);
            }
        }
        ctx.lineTo(fpos.x, fpos.y);
        ctx.closePath();
        ctx.fill();
    };
    // Class AMF = Tambalan Amalgam
    function AMF(vertices, options) {
        this.name = 'AMF';
        this.vertices = vertices;
        this.options = Object.assign({ fillStyle: '#222' }, options);
        return this;
    }
    AMF.prototype.render = function (ctx) {
        ctx.fillStyle = this.options.fillStyle;
        ctx.beginPath();

        var vertices = this.vertices.concat([]);
        var fpos = vertices.shift();
        ctx.moveTo(fpos.x + 1, fpos.y + 1);

        var pos;
        while (vertices.length > 0) {
            pos = vertices.shift();
            if (pos) {
                ctx.lineTo(pos.x + 1, pos.y + 1);
            }
        }
        ctx.lineTo(fpos.x + 1, fpos.y + 1);
        ctx.closePath();
        ctx.fill();
    }
    // Class COF = TAMBALAN COMPOSITE
    function COF(vertices, options) {
        this.name = 'COF';
        this.vertices = vertices;
        this.options = Object.assign({ fillStyle: '#29b522' }, options);
        return this;
    }
    COF.prototype.render = function (ctx) {
        ctx.fillStyle = this.options.fillStyle;
        ctx.beginPath();

        var vertices = this.vertices.concat([]);
        var fpos = vertices.shift();
        ctx.moveTo(fpos.x + 1, fpos.y + 1);

        var top_left, top_right,
            bottom_left, bottom_right;
        var xcount = [], ycount = [];

        var pos;
        var i = 0;
        while (vertices.length > 0) {
            pos = vertices.shift();
            if (pos) {
                ctx.lineTo(pos.x + 1, pos.y + 1);
            }

            if (i == 0) { // TOP LEFT
                top_left = { x: pos.x, y: pos.y };
            } else if (i == 1) { // TOP RIGHT
                top_right = { x: pos.x, y: pos.y };
            } else if (i == 2) { // BOTTOM RIGHT
                bottom_right = { x: pos.x, y: pos.y };
            } else if (i == 3) { // BOTTOM LEFT
                bottom_left = { x: pos.x, y: pos.y };
            }

            if (xcount.indexOf(pos.x) == -1) {
                xcount.push(pos.x);
            }
            if (ycount.indexOf(pos.y) == -1) {
                ycount.push(pos.y);
            }

            i++;
        }
        ctx.lineTo(fpos.x + 1, fpos.y + 1);
        ctx.closePath();
        ctx.fill();
        // console.log("COUNT", xcount.length, ycount.length);
        // TODO: Mengarsir
        // ctx.beginPath();
        // ctx.moveTo(xpos, ypos + bigBoxSize);
        // ctx.lineTo(xpos + smallBoxSize/2, ypos + bigBoxSize - smallBoxSize/2);
        // ctx.stroke();
    }
    // Class FIS = pit dan fissure sealant
    function FIS(vertices, options) {
        this.name = 'FIS';
        this.vertices = vertices;
        this.options = Object.assign({ fillStyle: '#ed3bed' }, options);
        return this;
    }
    FIS.prototype.render = function (ctx) {
        ctx.fillStyle = this.options.fillStyle;
        ctx.beginPath();

        var vertices = this.vertices.concat([]);
        var fpos = vertices.shift();
        ctx.moveTo(fpos.x + 1, fpos.y + 1);

        var pos;
        while (vertices.length > 0) {
            pos = vertices.shift();
            if (pos) {
                ctx.lineTo(pos.x + 1, pos.y + 1);
            }
        }
        ctx.lineTo(fpos.x + 1, fpos.y + 1);
        ctx.closePath();
        ctx.fill();
    }
    // Class NVT = SEGITIGA DIBAWAH (seperti Akar) = gigi non-vital
    function NVT(vertices, options) {
        this.name = 'NVT';
        this.vertices = vertices;
        this.options = Object.assign({ strokeStyle: '#333', height: 25 }, options);
        return this;
    }
    NVT.prototype.render = function (ctx) {
        var x1 = parseFloat(this.vertices[0].x) + 1;
        var x2 = parseFloat(this.vertices[1].x) + 1;
        var y1 = parseFloat(this.vertices[0].y) + 1;
        var y2 = parseFloat(this.vertices[1].y) + 1;
        var size = x2 - x1;
        var height = parseFloat(this.options.height);

        ctx.strokeStyle = this.options.strokeStyle;
        ctx.beginPath();
        ctx.moveTo(x1 + size / 4, y2);
        ctx.lineTo(x1 + size / 2, y2 + height);
        ctx.lineTo(x2 - size / 4, y2);
        ctx.closePath();
        ctx.stroke();
    }
    // Class RCT = SEGITIGA DIBAWAH (seperti Akar) filled = Perawatan Saluran Akar
    function RCT(vertices, options) {
        this.name = 'RCT';
        this.vertices = vertices;
        this.options = Object.assign({ strokeStyle: '#333', fillStyle: '#333', height: 25 }, options);
        return this;
    }
    RCT.prototype.render = function (ctx) {
        var x1 = parseFloat(this.vertices[0].x) + 1;
        var x2 = parseFloat(this.vertices[1].x) + 1;
        var y1 = parseFloat(this.vertices[0].y) + 1;
        var y2 = parseFloat(this.vertices[1].y) + 1;
        var size = x2 - x1;
        var height = parseFloat(this.options.height);

        ctx.strokeStyle = this.options.strokeStyle;
        ctx.fillStyle = this.options.fillStyle;
        ctx.beginPath();
        ctx.moveTo(x1 + size / 4, y2);
        ctx.lineTo(x1 + size / 2, y2 + height);
        ctx.lineTo(x2 - size / 4, y2);
        ctx.closePath();
        ctx.fill();
        ctx.stroke();
    }
    // Class NON = gigi tidak ada, tidak diketahui ada atau tidak ada. (non)
    function NON(vertices, options) {
        this.name = 'NON';
        this.vertices = vertices;
        this.options = Object.assign({ fillStyle: '#555', fontsize: 12 }, options);
        return this;
    }
    NON.prototype.render = function (ctx) {
        var x = parseFloat(this.vertices[0].x);
        var y = parseFloat(this.vertices[0].y);
        var fontsize = parseInt(this.options.fontsize);

        ctx.fillStyle = '#000';
        ctx.font = "bold " + fontsize + "px Algerian";
        ctx.textBaseline = "bottom";
        ctx.textAlign = "left";
        ctx.fillText('   NON', x, y);
    }
    // Class UNE = Un-Erupted (une)
    function UNE(vertices, options) {
        this.name = 'UNE';
        this.vertices = vertices;
        this.options = Object.assign({ fillStyle: '#555', fontsize: 12 }, options);
        return this;
    }
    UNE.prototype.render = function (ctx) {
        var x = parseFloat(this.vertices[0].x);
        var y = parseFloat(this.vertices[0].y);
        var fontsize = parseInt(this.options.fontsize);

        ctx.fillStyle = '#000';
        ctx.font = "bold " + fontsize + "px Algerian";
        ctx.textBaseline = "bottom";
        ctx.textAlign = "left";
        ctx.fillText('   UNE', x, y);
    }
    // Class PRE = Partial-Erupt (pre)
    function PRE(vertices, options) {
        this.name = 'PRE';
        this.vertices = vertices;
        this.options = Object.assign({ fillStyle: '#555', fontsize: 12 }, options);
        return this;
    }
    PRE.prototype.render = function (ctx) {
        var x = parseFloat(this.vertices[0].x);
        var y = parseFloat(this.vertices[0].y);
        var fontsize = parseInt(this.options.fontsize);

        ctx.fillStyle = '#000';
        ctx.font = "bold " + fontsize + "px Algerian";
        ctx.textBaseline = "bottom";
        ctx.textAlign = "left";
        ctx.fillText('   PRE', x, y);
    }
    // Class ANO = Anomali (ano), Pegshaped, micro, fusi, etc
    function ANO(vertices, options) {
        this.name = 'ANO';
        this.vertices = vertices;
        this.options = Object.assign({ fillStyle: '#555', fontsize: 12 }, options);
        return this;
    }
    ANO.prototype.render = function (ctx) {
        var x = parseFloat(this.vertices[0].x);
        var y = parseFloat(this.vertices[0].y);
        var fontsize = parseInt(this.options.fontsize);

        ctx.fillStyle = '#000';
        ctx.font = "bold " + fontsize + "px Algerian";
        ctx.textBaseline = "bottom";
        ctx.textAlign = "left";
        ctx.fillText('   ANO', x, y);
    }
    // Class CARIES = Caries = Tambalan sementara (car)
    function CARIES(vertices, options) {
        this.name = 'CARIES';
        this.vertices = vertices;
        this.options = Object.assign({ strokeStyle: '#333' }, options);
        return this;
    }
    CARIES.prototype.render = function (ctx) {
        ctx.strokeStyle = this.options.strokeStyle;
        ctx.lineWidth = 4;
        ctx.beginPath();

        var vertices = this.vertices.concat([]);
        var fpos = vertices.shift();
        ctx.moveTo(fpos.x, fpos.y);

        var pos;
        while (vertices.length > 0) {
            pos = vertices.shift();
            if (pos) {
                ctx.lineTo(pos.x, pos.y);
            }
        }
        ctx.lineTo(fpos.x, fpos.y);
        ctx.closePath();
        ctx.stroke();
    }
    // Class CFR = fracture (cfr) (Tanda '#' di tengah" gigi)
    function CFR(vertices, options) {
        this.name = 'CFR';
        this.vertices = vertices;
        this.options = Object.assign({ fillStyle: '#555' }, options);
        return this;
    }
    CFR.prototype.render = function (ctx) {
        var x1 = parseFloat(this.vertices[0].x);
        var y1 = parseFloat(this.vertices[0].y);
        var x2 = parseFloat(this.vertices[1].x);
        var y2 = parseFloat(this.vertices[1].y);
        var boxSize = x2 - x1;
        var fontsize = parseInt(boxSize);

        var x = x1 + boxSize / 2;
        var y = y1 + boxSize / 2;

        ctx.fillStyle = '#000';
        ctx.font = "bold " + fontsize + "px Algerian";
        ctx.textBaseline = "middle";
        ctx.textAlign = "center";
        ctx.fillText('#', x, y);
    }
    // Class FMC = Full metal crown pada gigi vital (fmc)
    function FMC(vertices, options) {
        this.name = 'FMC';
        this.vertices = vertices;
        this.options = Object.assign({ strokeStyle: '#333' }, options);
        return this;
    }
    FMC.prototype.render = function (ctx) {
        var x1 = parseFloat(this.vertices[0].x) + 1;
        var y1 = parseFloat(this.vertices[0].y) + 1;
        var x2 = parseFloat(this.vertices[1].x) + 1;
        var y2 = parseFloat(this.vertices[1].y) + 1;
        var vertices = [
            { x: x1, y: y1 },
            { x: x2, y: y1 },
            { x: x2, y: y2 },
            { x: x1, y: y2 }
        ];

        ctx.strokeStyle = this.options.strokeStyle;
        ctx.lineWidth = 6;
        ctx.beginPath();

        var fpos = vertices.shift();
        ctx.moveTo(fpos.x, fpos.y);

        var pos;
        while (vertices.length > 0) {
            pos = vertices.shift();
            if (pos) {
                ctx.lineTo(pos.x, pos.y);
            }
        }
        ctx.lineTo(fpos.x, fpos.y);
        ctx.closePath();
        ctx.stroke();
    }
    // Class POC = Porcelain crown pada gigi vital (poc)
    function POC(vertices, options) {
        this.name = 'POC';
        this.vertices = vertices;
        this.options = Object.assign({ strokeStyle: '#333' }, options);
        return this;
    }
    POC.prototype.render = function (ctx) {
        var x1 = parseFloat(this.vertices[0].x) + 1;
        var y1 = parseFloat(this.vertices[0].y) + 1;
        var x2 = parseFloat(this.vertices[1].x) + 1;
        var y2 = parseFloat(this.vertices[1].y) + 1;
        var vertices = [
            { x: x1, y: y1 },
            { x: x2, y: y1 },
            { x: x2, y: y2 },
            { x: x1, y: y2 }
        ];

        ctx.strokeStyle = this.options.strokeStyle;
        ctx.lineWidth = 6;
        ctx.beginPath();

        var fpos = vertices.shift();
        ctx.moveTo(fpos.x, fpos.y);

        var pos;
        while (vertices.length > 0) {
            pos = vertices.shift();
            if (pos) {
                ctx.lineTo(pos.x, pos.y);
            }
        }
        ctx.lineTo(fpos.x, fpos.y);
        ctx.closePath();
        ctx.stroke();

        // Draw Lines
        ctx.lineWidth = 1;
        for (var xpos = x1; xpos < x2; xpos += ((x2 - x1) / 15)) {
            xpos = Math.min(xpos, x2);

            ctx.beginPath();
            ctx.moveTo(xpos, y1);
            ctx.lineTo(xpos, y2);
            ctx.stroke();
        }
    }
    // Class RRX = Sisa Akar (rrx)
    function RRX(vertices, options) {
        this.name = 'RRX';
        this.vertices = vertices;
        this.options = Object.assign({ strokeStyle: '#333' }, options);
        return this;
    }
    RRX.prototype.render = function (ctx) {
        var x1 = parseFloat(this.vertices[0].x) + 1;
        var y1 = parseFloat(this.vertices[0].y) + 1;
        var x2 = parseFloat(this.vertices[1].x) + 1;
        var y2 = parseFloat(this.vertices[1].y) + 1;
        var bigBoxSize = x2 - x1;
        var smallBoxSize = bigBoxSize / 2;
        var lines = [
            {
                x1: x1 + smallBoxSize / 3, y1: y1 - smallBoxSize / 2,
                x2: x1 + smallBoxSize, y2: y2 + smallBoxSize / 2
            },
            {
                x1: x1 + smallBoxSize, y1: y2 + smallBoxSize / 2,
                x2: x1 + smallBoxSize * 2, y2: y1 - smallBoxSize
            }
        ];

        ctx.strokeStyle = this.options.strokeStyle;
        ctx.lineWidth = 4;
        var line;
        for (var i = 0; i < lines.length; i++) {
            line = lines[i];
            ctx.beginPath();
            ctx.moveTo(line.x1, line.y1);
            ctx.lineTo(line.x2, line.y2);
            ctx.stroke();
        }
    }
    // Class MIS = Gigi hilang (mis)
    function MIS(vertices, options) {
        this.name = 'MIS';
        this.vertices = vertices;
        this.options = Object.assign({ strokeStyle: '#333' }, options);
        return this;
    }
    MIS.prototype.render = function (ctx) {
        var x1 = parseFloat(this.vertices[0].x) + 1;
        var y1 = parseFloat(this.vertices[0].y) + 1;
        var x2 = parseFloat(this.vertices[1].x) + 1;
        var y2 = parseFloat(this.vertices[1].y) + 1;
        var bigBoxSize = x2 - x1;
        var smallBoxSize = bigBoxSize / 2;
        var lines = [
            {
                x1: x1 + smallBoxSize * .5, y1: y1 - smallBoxSize / 2,
                x2: x1 + smallBoxSize * 1.5, y2: y2 + smallBoxSize / 2
            },
            {
                x1: x1 + smallBoxSize * 1.5, y1: y1 - smallBoxSize / 2,
                x2: x1 + smallBoxSize * .5, y2: y2 + smallBoxSize / 2
            }
        ];

        ctx.strokeStyle = this.options.strokeStyle;
        ctx.lineWidth = 4;
        var line;
        for (var i = 0; i < lines.length; i++) {
            line = lines[i];
            ctx.beginPath();
            ctx.moveTo(line.x1, line.y1);
            ctx.lineTo(line.x2, line.y2);
            ctx.stroke();
        }
    }
    // Class IPX = Implant + Porcelain crown (ipx - poc)
    function IPX(vertices, options) {
        this.name = 'IPX';
        this.vertices = vertices;
        this.options = Object.assign({ fillStyle: '#555', fontsize: 12 }, options);
        return this;
    }
    IPX.prototype.render = function (ctx) {
        var x1 = parseFloat(this.vertices[0].x);
        var x2 = parseFloat(this.vertices[1].x);
        var y2 = parseFloat(this.vertices[1].y);
        
        var bigBoxSize = x2 - x1;
        var cx = x1 + bigBoxSize / 2;
        // FRM_ACR uses y2 + bigBoxSize / 2 - bigBoxSize / 8 = y2 + bigBoxSize * 0.375
        var y = y2 + bigBoxSize * 0.375;

        var fontsize = parseInt(this.options.fontsize);

        ctx.fillStyle = '#000';
        ctx.font = "bold " + fontsize + "px Arial";
        ctx.textBaseline = "top";
        ctx.textAlign = "center";
        
        ctx.fillText('IPX', cx, y);
    }
    // Class FRM_ACR = Partial Denture/ Full Denture
    function FRM_ACR(vertices, options) {
        this.name = 'FRM_ACR';
        this.vertices = vertices;
        this.options = Object.assign({ fillStyle: '#555', fontsize: 12 }, options);
        return this;
    }
    FRM_ACR.prototype.render = function (ctx) {
        var x = parseFloat(this.vertices[0].x) + (parseFloat(this.vertices[1].x) - parseFloat(this.vertices[0].x)) / 2;
        var y = parseFloat(this.vertices[1].y) + (parseFloat(this.vertices[1].x) - parseFloat(this.vertices[0].x)) / 2 - (parseFloat(this.vertices[1].x) - parseFloat(this.vertices[0].x)) / 8;
        var fontsize = parseInt(this.options.fontsize);

        ctx.fillStyle = '#000';
        ctx.font = "bold " + fontsize + "px Algerian";
        ctx.textBaseline = "top";
        ctx.textAlign = "center";
        ctx.fillText('   PRD/FLD', x, y);
    }
    // Class Bridge = BRIDGE
    function BRIDGE(startVert, endVert, options) {
        this.name = 'BRIDGE';
        this.startVert = startVert;
        this.endVert = endVert;
        this.options = Object.assign({ strokeStyle: '#555' }, options);
        return this;
    }
    BRIDGE.prototype.render = function (ctx) {
        var vert0, vert1;
        if (this.startVert) {
            vert0 = {
                x1: parseFloat(this.startVert[0].x),
                y1: parseFloat(this.startVert[0].y),
                x2: parseFloat(this.startVert[1].x),
                y2: parseFloat(this.startVert[1].y),
            };
            vert0.size = vert0.x2 - vert0.x1;
            vert0.cx = vert0.x2 - vert0.size / 2;
            vert0.cy = vert0.y2 - vert0.size / 2;
        }

        if (this.endVert) {
            vert1 = {
                x1: parseFloat(this.endVert[0].x),
                y1: parseFloat(this.endVert[0].y),
                x2: parseFloat(this.endVert[1].x),
                y2: parseFloat(this.endVert[1].y)
            };
            vert1.size = vert1.x2 - vert1.x1;
            vert1.cx = vert1.x2 - vert1.size / 2;
            vert1.cy = vert1.y2 - vert1.size / 2;
        }

        // Draw Bridge in vert0 |
        if (vert0) {
            ctx.strokeStyle = this.options.strokeStyle;
            ctx.lineWidth = 6;
            ctx.beginPath();
            ctx.moveTo(vert0.cx, vert0.y1);
            ctx.lineTo(vert0.cx, vert0.y1 - vert0.size / 4);
            ctx.stroke();
        }

        // Draw Bridge in vert1 |
        if (vert1) {
            ctx.strokeStyle = this.options.strokeStyle;
            ctx.lineWidth = 6;
            ctx.beginPath();
            ctx.moveTo(vert1.cx, vert1.y1);
            ctx.lineTo(vert1.cx, vert1.y1 - vert1.size / 4);
            ctx.stroke();
        }

        // JOIN BRIDGE
        if (vert0 && vert1) {
            var lor = (vert1.cx - vert0.cx) > 0 ? 1 : -1
            ctx.strokeStyle = this.options.strokeStyle;
            ctx.lineWidth = 6;
            ctx.beginPath();
            ctx.moveTo(vert0.cx - 3 * lor, vert0.y1 - vert0.size / 4);
            ctx.lineTo(vert1.cx + 3 * lor, vert1.y1 - vert1.size / 4);
            ctx.stroke();
        }
    }
    // Class HAPUS
    function HAPUS(vertices, options) {
        this.name = 'HAPUS';
        this.vertices = vertices;
        this.options = Object.assign({ fillStyle: 'rgba(200, 200, 200, 0.8)' }, options);
        return this;
    }
    HAPUS.prototype.render = function (ctx) {
        var x1 = parseFloat(this.vertices[0].x) + 1;
        var y1 = parseFloat(this.vertices[0].y) + 1;
        var x2 = parseFloat(this.vertices[1].x) + 1;
        var y2 = parseFloat(this.vertices[1].y) + 1;
        var x = x1;
        var y = y1;
        var size = x2 - x1;

        ctx.beginPath();
        ctx.fillStyle = this.options.fillStyle;
        ctx.rect(x, y, size, size);
        ctx.fill();
    }
    // ARROWS
    // Class ARROW_TOP_LEFT
    function ARROW_TOP_LEFT(vertices, options) {
        this.name = 'ARROW_TOP_LEFT';
        this.vertices = vertices;
        this.options = Object.assign({}, options);
        return this;
    }
    ARROW_TOP_LEFT.prototype.render = function (ctx) {
        var x1 = parseFloat(this.vertices[0].x);
        var y1 = parseFloat(this.vertices[0].y);
        var x2 = parseFloat(this.vertices[1].x);
        var y2 = parseFloat(this.vertices[1].y);

        var fromx, fromy, tox, toy;
        fromx = x2 - (x2 - x1) / 4;
        fromy = y1 - 10;
        tox = fromx - 25;
        toy = fromy;

        // fromx = 50;
        // fromy = 20;
        // tox = 25;
        // toy = 20;

        var headlen = 10;
        var lineWidth = 2;

        var angle = Math.atan2(toy - fromy, tox - fromx);

        ctx.beginPath();
        ctx.moveTo(fromx, fromy);
        ctx.lineTo(tox, toy);
        ctx.strokeStyle = "#000000";
        ctx.lineWidth = lineWidth;
        ctx.stroke();

        //starting a new path from the head of the arrow to one of the sides of the point
        ctx.beginPath();
        ctx.moveTo(tox, toy);
        ctx.lineTo(tox - headlen * Math.cos(angle - Math.PI / 7), toy - headlen * Math.sin(angle - Math.PI / 7));

        //path from the side point of the arrow, to the other side point
        ctx.lineTo(tox - headlen * Math.cos(angle + Math.PI / 7), toy - headlen * Math.sin(angle + Math.PI / 7));

        //path from the side point back to the tip of the arrow, and then again to the opposite side point
        ctx.lineTo(tox, toy);
        ctx.lineTo(tox - headlen * Math.cos(angle - Math.PI / 7), toy - headlen * Math.sin(angle - Math.PI / 7));

        //draws the paths created above
        ctx.strokeStyle = "#000000";
        ctx.fillStyle = "#000000";
        ctx.lineWidth = lineWidth;
        ctx.stroke();
        ctx.fill();
    }

    // Class ARROW_TOP_RIGHT
    function ARROW_TOP_RIGHT(vertices, options) {
        this.name = 'ARROW_TOP_RIGHT';
        this.vertices = vertices;
        this.options = Object.assign({}, options);
        return this;
    }
    ARROW_TOP_RIGHT.prototype.render = function (ctx) {
        var x1 = parseFloat(this.vertices[0].x);
        var y1 = parseFloat(this.vertices[0].y);
        var x2 = parseFloat(this.vertices[1].x);
        var y2 = parseFloat(this.vertices[1].y);

        var fromx, fromy, tox, toy;
        fromx = x1 + (x2 - x1) / 4;
        fromy = y1 - 10;
        tox = fromx + 25;
        toy = fromy;

        // fromx = 60;
        // fromy = 20;
        // tox = 90;
        // toy = 20;

        var headlen = 10;
        var lineWidth = 2;

        var angle = Math.atan2(toy - fromy, tox - fromx);

        ctx.beginPath();
        ctx.moveTo(fromx, fromy);
        ctx.lineTo(tox, toy);
        ctx.strokeStyle = "#000000";
        ctx.lineWidth = lineWidth;
        ctx.stroke();

        //starting a new path from the head of the arrow to one of the sides of the point
        ctx.beginPath();
        ctx.moveTo(tox, toy);
        ctx.lineTo(tox - headlen * Math.cos(angle - Math.PI / 7), toy - headlen * Math.sin(angle - Math.PI / 7));

        //path from the side point of the arrow, to the other side point
        ctx.lineTo(tox - headlen * Math.cos(angle + Math.PI / 7), toy - headlen * Math.sin(angle + Math.PI / 7));

        //path from the side point back to the tip of the arrow, and then again to the opposite side point
        ctx.lineTo(tox, toy);
        ctx.lineTo(tox - headlen * Math.cos(angle - Math.PI / 7), toy - headlen * Math.sin(angle - Math.PI / 7));

        //draws the paths created above
        ctx.strokeStyle = "#000000";
        ctx.fillStyle = "#000000";
        ctx.lineWidth = lineWidth;
        ctx.stroke();
        ctx.fill();
    }

    // Class ARROW_TOP_TURN_LEFT
    function ARROW_TOP_TURN_LEFT(vertices, options) {
        this.name = 'ARROW_TOP_TURN_LEFT';
        this.vertices = vertices;
        this.options = Object.assign({}, options);
        return this;
    }
    ARROW_TOP_TURN_LEFT.prototype.render = function (ctx) {
        var x1 = parseFloat(this.vertices[0].x);
        var y1 = parseFloat(this.vertices[0].y);
        var x2 = parseFloat(this.vertices[1].x);
        var y2 = parseFloat(this.vertices[1].y);

        var fromx, fromy, tox, toy;
        fromx = x1 + (x2 - x1) / 4;
        fromy = y1 - 10;
        tox = fromx + 10;
        toy = fromy;

        // fromx = 180;
        // fromy = 20;
        // tox = 190;
        // toy = 20;

        var headlen = 10;
        var lineWidth = 2;

        ctx.strokeStyle = "#000000";
        ctx.fillStyle = "#000000";
        ctx.lineWidth = lineWidth;

        ctx.beginPath();
        ctx.arc(tox, fromy, 5, 1.5 * Math.PI, 0.5 * Math.PI);
        ctx.stroke();

        ctx.beginPath();
        ctx.moveTo(tox, fromy - 5);
        ctx.lineTo(fromx, fromy - 5);
        ctx.stroke();

        var angle = Math.atan2(toy - fromy, tox - fromx);

        toy = toy - 5;
        fromx = fromx - 5;
        ctx.beginPath();
        ctx.moveTo(fromx, toy);
        ctx.lineTo(fromx + headlen * Math.cos(angle + Math.PI / 7), toy + headlen * Math.sin(angle + Math.PI / 7));
        ctx.lineTo(fromx + headlen * Math.cos(angle - Math.PI / 7), toy + headlen * Math.sin(angle - Math.PI / 7));
        ctx.lineTo(fromx, toy);
        ctx.lineTo(fromx + headlen * Math.cos(angle + Math.PI / 7), toy + headlen * Math.sin(angle - Math.PI / 7));
        ctx.stroke();
        ctx.fill();
    }

    // Class ARROW_TOP_TURN_RIGHT
    function ARROW_TOP_TURN_RIGHT(vertices, options) {
        this.name = 'ARROW_TOP_TURN_RIGHT';
        this.vertices = vertices;
        this.options = Object.assign({}, options);
        return this;
    }
    ARROW_TOP_TURN_RIGHT.prototype.render = function (ctx) {
        var x1 = parseFloat(this.vertices[0].x);
        var y1 = parseFloat(this.vertices[0].y);
        var x2 = parseFloat(this.vertices[1].x);
        var y2 = parseFloat(this.vertices[1].y);

        var fromx, fromy, tox, toy;
        fromx = x2 - (x2 - x1) / 2;
        fromy = y1 - 10;
        tox = fromx + 10;
        toy = fromy;

        var headlen = 10;
        var lineWidth = 2;

        ctx.strokeStyle = "#000000";
        ctx.fillStyle = "#000000";
        ctx.lineWidth = lineWidth;

        ctx.beginPath();
        ctx.arc(fromx, fromy, 5, 0.38 * Math.PI, 1.5 * Math.PI);
        ctx.stroke();

        ctx.beginPath();
        ctx.moveTo(fromx, fromy - 5);
        ctx.lineTo(tox, fromy - 5);
        ctx.stroke();

        var angle = Math.atan2(toy - fromy, tox - fromx);

        toy = toy - 5;
        tox = tox + 5;
        ctx.beginPath();
        ctx.moveTo(tox, toy);
        ctx.lineTo(tox - headlen * Math.cos(angle - Math.PI / 7), toy - headlen * Math.sin(angle - Math.PI / 7));
        ctx.lineTo(tox - headlen * Math.cos(angle + Math.PI / 7), toy - headlen * Math.sin(angle + Math.PI / 7));
        ctx.lineTo(tox, toy);
        ctx.lineTo(tox - headlen * Math.cos(angle - Math.PI / 7), toy - headlen * Math.sin(angle - Math.PI / 7));
        ctx.stroke();
        ctx.fill();
    }

    // Class ARROW_BOTTOM_LEFT
    function ARROW_BOTTOM_LEFT(vertices, options) {
        this.name = 'ARROW_BOTTOM_LEFT';
        this.vertices = vertices;
        this.options = Object.assign({}, options);
        return this;
    }
    ARROW_BOTTOM_LEFT.prototype.render = function (ctx) {
        var x1 = parseFloat(this.vertices[0].x);
        var y1 = parseFloat(this.vertices[0].y);
        var x2 = parseFloat(this.vertices[1].x);
        var y2 = parseFloat(this.vertices[1].y);

        var fromx, fromy, tox, toy;
        fromx = x2 - (x2 - x1) / 4;
        fromy = y2 + 10;
        tox = fromx - 25;
        toy = fromy;

        // fromx = 50;
        // fromy = 20;
        // tox = 25;
        // toy = 20;

        var headlen = 10;
        var lineWidth = 2;

        var angle = Math.atan2(toy - fromy, tox - fromx);

        ctx.beginPath();
        ctx.moveTo(fromx, fromy);
        ctx.lineTo(tox, toy);
        ctx.strokeStyle = "#000000";
        ctx.lineWidth = lineWidth;
        ctx.stroke();

        //starting a new path from the head of the arrow to one of the sides of the point
        ctx.beginPath();
        ctx.moveTo(tox, toy);
        ctx.lineTo(tox - headlen * Math.cos(angle - Math.PI / 7), toy - headlen * Math.sin(angle - Math.PI / 7));

        //path from the side point of the arrow, to the other side point
        ctx.lineTo(tox - headlen * Math.cos(angle + Math.PI / 7), toy - headlen * Math.sin(angle + Math.PI / 7));

        //path from the side point back to the tip of the arrow, and then again to the opposite side point
        ctx.lineTo(tox, toy);
        ctx.lineTo(tox - headlen * Math.cos(angle - Math.PI / 7), toy - headlen * Math.sin(angle - Math.PI / 7));

        //draws the paths created above
        ctx.strokeStyle = "#000000";
        ctx.fillStyle = "#000000";
        ctx.lineWidth = lineWidth;
        ctx.stroke();
        ctx.fill();
    }

    // Class ARROW_BOTTOM_RIGHT
    function ARROW_BOTTOM_RIGHT(vertices, options) {
        this.name = 'ARROW_BOTTOM_RIGHT';
        this.vertices = vertices;
        this.options = Object.assign({}, options);
        return this;
    }
    ARROW_BOTTOM_RIGHT.prototype.render = function (ctx) {
        var x1 = parseFloat(this.vertices[0].x);
        var y1 = parseFloat(this.vertices[0].y);
        var x2 = parseFloat(this.vertices[1].x);
        var y2 = parseFloat(this.vertices[1].y);

        var fromx, fromy, tox, toy;
        fromx = x1 + (x2 - x1) / 4;
        fromy = y2 + 10;
        tox = fromx + 25;
        toy = fromy;

        // fromx = 60;
        // fromy = 20;
        // tox = 90;
        // toy = 20;

        var headlen = 10;
        var lineWidth = 2;

        var angle = Math.atan2(toy - fromy, tox - fromx);

        ctx.beginPath();
        ctx.moveTo(fromx, fromy);
        ctx.lineTo(tox, toy);
        ctx.strokeStyle = "#000000";
        ctx.lineWidth = lineWidth;
        ctx.stroke();

        //starting a new path from the head of the arrow to one of the sides of the point
        ctx.beginPath();
        ctx.moveTo(tox, toy);
        ctx.lineTo(tox - headlen * Math.cos(angle - Math.PI / 7), toy - headlen * Math.sin(angle - Math.PI / 7));

        //path from the side point of the arrow, to the other side point
        ctx.lineTo(tox - headlen * Math.cos(angle + Math.PI / 7), toy - headlen * Math.sin(angle + Math.PI / 7));

        //path from the side point back to the tip of the arrow, and then again to the opposite side point
        ctx.lineTo(tox, toy);
        ctx.lineTo(tox - headlen * Math.cos(angle - Math.PI / 7), toy - headlen * Math.sin(angle - Math.PI / 7));

        //draws the paths created above
        ctx.strokeStyle = "#000000";
        ctx.fillStyle = "#000000";
        ctx.lineWidth = lineWidth;
        ctx.stroke();
        ctx.fill();
    }

    // Class ARROW_BOTTOM_TURN_LEFT
    function ARROW_BOTTOM_TURN_LEFT(vertices, options) {
        this.name = 'ARROW_BOTTOM_TURN_LEFT';
        this.vertices = vertices;
        this.options = Object.assign({}, options);
        return this;
    }
    ARROW_BOTTOM_TURN_LEFT.prototype.render = function (ctx) {
        var x1 = parseFloat(this.vertices[0].x);
        var y1 = parseFloat(this.vertices[0].y);
        var x2 = parseFloat(this.vertices[1].x);
        var y2 = parseFloat(this.vertices[1].y);

        var fromx, fromy, tox, toy;
        fromx = x2 - (x2 - x1) / 2;
        fromy = y2 + 10;
        tox = fromx - 10;
        toy = fromy + 5;

        var headlen = 10;
        var lineWidth = 2;

        ctx.strokeStyle = "#000000";
        ctx.fillStyle = "#000000";
        ctx.lineWidth = lineWidth;

        ctx.beginPath();
        ctx.arc(fromx, fromy, 5, 1.5 * Math.PI, 0.5 * Math.PI);
        ctx.stroke();

        ctx.beginPath();
        ctx.moveTo(tox, toy);
        ctx.lineTo(fromx, toy);
        ctx.stroke();

        var angle = Math.atan2(toy - fromy, tox);

        toy = toy;
        tox = tox - 5;
        ctx.beginPath();
        ctx.moveTo(tox, toy);
        ctx.lineTo(tox + headlen * Math.cos(angle + Math.PI / 7), toy - headlen * Math.sin(angle + Math.PI / 7));
        ctx.lineTo(tox + headlen * Math.cos(angle + Math.PI / 7), toy - headlen * Math.sin(angle - Math.PI / 7));
        ctx.lineTo(tox, toy);
        ctx.lineTo(tox + headlen * Math.cos(angle + Math.PI / 7), toy - headlen * Math.sin(angle + Math.PI / 7));
        ctx.stroke();
        ctx.fill();
    }

    // Class ARROW_BOTTOM_TURN_RIGHT
    function ARROW_BOTTOM_TURN_RIGHT(vertices, options) {
        this.name = 'ARROW_BOTTOM_TURN_RIGHT';
        this.vertices = vertices;
        this.options = Object.assign({}, options);
        return this;
    }
    ARROW_BOTTOM_TURN_RIGHT.prototype.render = function (ctx) {
        var x1 = parseFloat(this.vertices[0].x);
        var y1 = parseFloat(this.vertices[0].y);
        var x2 = parseFloat(this.vertices[1].x);
        var y2 = parseFloat(this.vertices[1].y);

        var fromx, fromy, tox, toy;
        fromx = x2 - (x2 - x1) / 2;
        fromy = y2 + 10;
        tox = fromx + 10;
        toy = fromy + 5;

        var headlen = 10;
        var lineWidth = 2;

        ctx.strokeStyle = "#000000";
        ctx.fillStyle = "#000000";
        ctx.lineWidth = lineWidth;

        ctx.beginPath();
        ctx.arc(fromx, fromy, 5, 0.38 * Math.PI, 1.5 * Math.PI);
        ctx.stroke();

        ctx.beginPath();
        ctx.moveTo(fromx, toy);
        ctx.lineTo(tox, toy);
        ctx.stroke();

        var angle = Math.atan2(toy - fromy, tox);

        toy = toy;
        tox = tox + 5;
        ctx.beginPath();
        ctx.moveTo(tox, toy);
        ctx.lineTo(tox - headlen * Math.cos(angle - Math.PI / 7), toy - headlen * Math.sin(angle - Math.PI / 7));
        ctx.lineTo(tox - headlen * Math.cos(angle + Math.PI / 7), toy - headlen * Math.sin(angle + Math.PI / 7));
        ctx.lineTo(tox, toy);
        ctx.lineTo(tox - headlen * Math.cos(angle - Math.PI / 7), toy - headlen * Math.sin(angle - Math.PI / 7));
        ctx.stroke();
        ctx.fill();
    }


    // Class Odontogram
    function Odontogram(canvasEl, settings) {
        this.canvas = canvasEl;
        this.context = canvasEl.getContext('2d');
        this.settings = settings;
        this.mode = ODONTOGRAM_MODE_DEFAULT;
        this.hoverGeoms = [];
        this.geometry = {};
        this.active_geometry = null;
        this.onChange = null;
        this.teeth = {};
        this._drawBackground();
        canvasEl.__odontogram = this;
        this.canvas.addEventListener('mousemove', function(e) { _on_mouse_move(canvasEl, e); });
        this.canvas.addEventListener('click', function(e) { _on_mouse_click(canvasEl, e); });
        return this;
    }

    Odontogram.prototype.setMode = function (mode) {
        this.mode = mode;

        return this;
    };

    Odontogram.prototype._sideTeeth = function (ctx, numbers, bigBoxSize, smallBoxSize, xpos, ypos) {
        // Small Box
        ctx.beginPath();
        ctx.lineWidth = "2";
        ctx.strokeStyle = "#555";
        ctx.rect(xpos + smallBoxSize / 2, ypos + smallBoxSize / 2, smallBoxSize, smallBoxSize);
        ctx.stroke();

        // Lines
        //// Top Left
        ctx.beginPath();
        ctx.moveTo(xpos, ypos);
        ctx.lineTo(xpos + smallBoxSize / 2, ypos + smallBoxSize / 2);
        ctx.stroke();
        //// Top Right
        ctx.beginPath();
        ctx.moveTo(xpos + bigBoxSize, ypos);
        ctx.lineTo(xpos + bigBoxSize - smallBoxSize / 2, ypos + smallBoxSize / 2);
        ctx.stroke();
        //// Bottom Left
        ctx.beginPath();
        ctx.moveTo(xpos, ypos + bigBoxSize);
        ctx.lineTo(xpos + smallBoxSize / 2, ypos + bigBoxSize - smallBoxSize / 2);
        ctx.stroke();
        //// Bottom Right
        ctx.beginPath();
        ctx.moveTo(xpos + bigBoxSize, ypos + bigBoxSize);
        ctx.lineTo(xpos + bigBoxSize - smallBoxSize / 2, ypos + bigBoxSize - smallBoxSize / 2);
        ctx.stroke();

        // Numbers
        var num = numbers.shift();
        ctx.font = "12px Arial";
        ctx.textBaseline = "bottom";
        ctx.textAlign = "center";
        ctx.fillText(num, xpos + bigBoxSize / 2, ypos + bigBoxSize * 1.4);

        const x1 = xpos; const y1 = ypos;
        const x2 = xpos + bigBoxSize; const y2 = ypos + bigBoxSize;
        const cx = xpos + bigBoxSize / 2; const cy = ypos + bigBoxSize / 2;
        const key = x1 + ':' + y1 + ';' + x2 + ':' + y2 + ';' + cx + ':' + cy;
        this.teeth[key] = {
            num: num,
            bigBoxSize: bigBoxSize,
            smallBoxSize: smallBoxSize,
            x1: x1,
            y1: y1,
            x2: x2,
            y2: y2,
            cx: cx,
            cy: cy,
            // Coords shapes (top left, top right, bottom left, bottom right)
            top: {
                tl: { x: xpos, y: ypos },
                tr: { x: xpos + bigBoxSize, y: ypos },
                br: { x: xpos + bigBoxSize - smallBoxSize / 2, y: ypos + smallBoxSize / 2 },
                bl: { x: xpos + smallBoxSize / 2, y: ypos + smallBoxSize / 2 }
            },
            right: {
                tl: { x: xpos + bigBoxSize - smallBoxSize / 2, y: ypos + smallBoxSize / 2 },
                tr: { x: xpos + bigBoxSize, y: ypos },
                br: { x: xpos + bigBoxSize, y: ypos + bigBoxSize },
                bl: { x: xpos + bigBoxSize - smallBoxSize / 2, y: ypos + bigBoxSize - smallBoxSize / 2 }
            },
            bottom: {
                tl: { x: xpos + smallBoxSize / 2, y: ypos + bigBoxSize - smallBoxSize / 2 },
                tr: { x: xpos + bigBoxSize - smallBoxSize / 2, y: ypos + bigBoxSize - smallBoxSize / 2 },
                br: { x: xpos + bigBoxSize, y: ypos + bigBoxSize },
                bl: { x: xpos, y: ypos + bigBoxSize }
            },
            left: {
                tl: { x: xpos, y: ypos },
                tr: { x: xpos + smallBoxSize / 2, y: ypos + smallBoxSize / 2 },
                br: { x: xpos + smallBoxSize / 2, y: ypos + bigBoxSize - smallBoxSize / 2 },
                bl: { x: xpos, y: ypos + bigBoxSize }
            },
            middle: {
                tl: { x: xpos + smallBoxSize / 2, y: ypos + smallBoxSize / 2 },
                tr: { x: xpos + bigBoxSize - smallBoxSize / 2, y: ypos + smallBoxSize / 2 },
                br: { x: xpos + bigBoxSize - smallBoxSize / 2, y: ypos + bigBoxSize - smallBoxSize / 2 },
                bl: { x: xpos + smallBoxSize / 2, y: ypos + bigBoxSize - smallBoxSize / 2 }
            }
        }
    }

    Odontogram.prototype._centerTeeth = function (ctx, numbers, bigBoxSize, smallBoxSize, xpos, ypos) {
        // Small Box
        ctx.beginPath();
        ctx.lineWidth = "2";
        ctx.strokeStyle = "#555";
        ctx.rect(xpos + smallBoxSize / 2 + 3, ypos + smallBoxSize - 3, smallBoxSize - 6, 0);
        ctx.stroke();

        // Lines
        //// Top Left
        ctx.beginPath();
        ctx.moveTo(xpos, ypos);
        ctx.lineTo(xpos + smallBoxSize / 2 + 3, ypos + smallBoxSize - 3);
        ctx.stroke();
        //// Top Right
        ctx.beginPath();
        ctx.moveTo(xpos + bigBoxSize, ypos);
        ctx.lineTo(xpos + bigBoxSize - smallBoxSize / 2 - 3, ypos + smallBoxSize - 3);
        ctx.stroke();
        //// Bottom Left
        ctx.beginPath();
        ctx.moveTo(xpos, ypos + bigBoxSize);
        ctx.lineTo(xpos + smallBoxSize / 2 + 3, ypos + bigBoxSize - smallBoxSize - 3);
        ctx.stroke();
        //// Bottom Right
        ctx.beginPath();
        ctx.moveTo(xpos + bigBoxSize, ypos + bigBoxSize);
        ctx.lineTo(xpos + bigBoxSize - smallBoxSize / 2 - 3, ypos + bigBoxSize - smallBoxSize - 3);
        ctx.stroke();

        // Numbers
        var num = numbers.shift();
        ctx.font = "12px Arial";
        ctx.textBaseline = "bottom";
        ctx.textAlign = "center";
        ctx.fillText(num, xpos + bigBoxSize / 2, ypos + bigBoxSize * 1.4);

        const x1 = xpos; const y1 = ypos;
        const x2 = xpos + bigBoxSize; const y2 = ypos + bigBoxSize;
        const cx = xpos + bigBoxSize - 3; const cy = ypos + bigBoxSize - 3;
        const key = x1 + ':' + y1 + ';' + x2 + ':' + y2 + ';' + cx + ':' + cy;
        this.teeth[key] = {
            num: num,
            bigBoxSize: bigBoxSize,
            smallBoxSize: smallBoxSize,
            x1: x1,
            y1: y1,
            x2: x2,
            y2: y2,
            cx: cx,
            cy: cy,
            // Coords shapes (top left, top right, bottom left, bottom right)
            top: {
                tl: { x: xpos + 1, y: ypos },
                tr: { x: xpos + bigBoxSize, y: ypos },
                br: { x: xpos + bigBoxSize - smallBoxSize / 2 - 3, y: ypos + smallBoxSize - 3 },
                bl: { x: xpos + smallBoxSize / 2 + 3, y: ypos + smallBoxSize - 3 }
            },
            right: {
                tl: { x: xpos + bigBoxSize - smallBoxSize / 2 - 2, y: ypos + smallBoxSize - 3 },
                tr: { x: xpos + bigBoxSize, y: ypos },
                br: { x: xpos + bigBoxSize, y: ypos + bigBoxSize },
                bl: { x: xpos + bigBoxSize - smallBoxSize / 2 - 2, y: ypos + smallBoxSize - 3 }
            },
            bottom: {
                tl: { x: xpos + smallBoxSize / 2 + 3, y: ypos + bigBoxSize - smallBoxSize - 3 },
                tr: { x: xpos + bigBoxSize - smallBoxSize / 2 - 3, y: ypos + bigBoxSize - smallBoxSize - 3 },
                br: { x: xpos + bigBoxSize - 1, y: ypos + bigBoxSize },
                bl: { x: xpos + 1, y: ypos + bigBoxSize }
            },
            left: {
                tl: { x: xpos, y: ypos },
                tr: { x: xpos + smallBoxSize / 2 + 2, y: ypos + smallBoxSize - 3 },
                br: { x: xpos + smallBoxSize / 2 + 2, y: ypos + smallBoxSize - 3 },
                bl: { x: xpos, y: ypos + bigBoxSize }
            },
            middle: {
                tl: { x: 0, y: 0 },
                tr: { x: 0, y: 0 },
                br: { x: 0, y: 0 },
                bl: { x: 0, y: 0 }
            }
        }
    }

    Odontogram.prototype._drawBackground = function () {
        var canvas = this.canvas;
        var ctx = this.context;

        ctx.clearRect(0, 0, ctx.canvas.width, ctx.canvas.height); // Clears the canvas

        var width = ctx.canvas.width;
        var height = ctx.canvas.height;

        var pl = 10,
            pr = 10,
            pt = 30,
            pb = 10,
            gap_per = 10,
            gap_bag = 30,
            gap_row = 65;

        var bigBoxSize = (width - (pl + pt + (gap_per * 16) + gap_bag)) / 16;
        var smallBoxSize = bigBoxSize / 2;

        // Numbers
        var numbers = [
            '18', '17', '16', '15', '14', '13', '12', '11', '21', '22', '23', '24', '25', '26', '27', '28',
            '55', '54', '53', '52', '51', '61', '62', '63', '64', '65',
            '85', '84', '83', '82', '81', '71', '72', '73', '74', '75',
            '48', '47', '46', '45', '44', '43', '42', '41', '31', '32', '33', '34', '35', '36', '37', '38'
        ];

        var xpos, ypos;
        var sec = 0;
        for (var y = 0; y < 4; y++) {
            sec = 0;
            for (var x = 0; x < 16; x++) {
                if (x % 8 == 0 && x != 0) sec++;
                // else sec = 0;

                if ((y % 3 != 0) &&
                    (x < 8 ? (x % 8) - 2 <= 0 : (x % 8) >= 5)) continue;

                xpos = x * bigBoxSize + (pl) + x * gap_per + (sec * gap_bag);
                ypos = y * bigBoxSize + pt + (gap_row * y);

                // Big Box
                ctx.beginPath();
                ctx.lineWidth = "2";
                ctx.strokeStyle = "#555";
                ctx.rect(xpos, ypos, bigBoxSize, bigBoxSize);
                ctx.stroke();

                if (x >= 5 && x <= 10) this._centerTeeth(ctx, numbers, bigBoxSize, smallBoxSize, xpos, ypos);
                else this._sideTeeth(ctx, numbers, bigBoxSize, smallBoxSize, xpos, ypos);
            }
        }

        var me = this;
        var img = new Image();
        img.src = this.getDataURL();
        img.onload = function () {
            me.background = {
                image: img,
                x: 1,
                y: 1,
                w: img.naturalWidth,
                h: img.naturalHeight
            };

            me.redraw();
        }
    }

    // TOP
    function top_leftArrow(ctx, coord) {
        var x1 = parseFloat(coord.x1);
        var y1 = parseFloat(coord.y1);
        var x2 = parseFloat(coord.x2);
        var y2 = parseFloat(coord.y2);

        var fromx, fromy, tox, toy;
        fromx = x2 - (x2 - x1) / 4;
        fromy = y1 - 10;
        tox = fromx - 25;
        toy = fromy;

        // fromx = 50;
        // fromy = 20;
        // tox = 25;
        // toy = 20;

        var headlen = 10;
        var lineWidth = 2;

        var angle = Math.atan2(toy - fromy, tox - fromx);

        ctx.beginPath();
        ctx.moveTo(fromx, fromy);
        ctx.lineTo(tox, toy);
        ctx.strokeStyle = "#000000";
        ctx.lineWidth = lineWidth;
        ctx.stroke();

        //starting a new path from the head of the arrow to one of the sides of the point
        ctx.beginPath();
        ctx.moveTo(tox, toy);
        ctx.lineTo(tox - headlen * Math.cos(angle - Math.PI / 7), toy - headlen * Math.sin(angle - Math.PI / 7));

        //path from the side point of the arrow, to the other side point
        ctx.lineTo(tox - headlen * Math.cos(angle + Math.PI / 7), toy - headlen * Math.sin(angle + Math.PI / 7));

        //path from the side point back to the tip of the arrow, and then again to the opposite side point
        ctx.lineTo(tox, toy);
        ctx.lineTo(tox - headlen * Math.cos(angle - Math.PI / 7), toy - headlen * Math.sin(angle - Math.PI / 7));

        //draws the paths created above
        ctx.strokeStyle = "#000000";
        ctx.fillStyle = "#000000";
        ctx.lineWidth = lineWidth;
        ctx.stroke();
        ctx.fill();
    }
    function top_rightArrow(ctx, coord) {
        var x1 = parseFloat(coord.x1);
        var y1 = parseFloat(coord.y1);
        var x2 = parseFloat(coord.x2);
        var y2 = parseFloat(coord.y2);

        var fromx, fromy, tox, toy;
        fromx = x1 + (x2 - x1) / 4;
        fromy = y1 - 10;
        tox = fromx + 25;
        toy = fromy;

        // fromx = 60;
        // fromy = 20;
        // tox = 90;
        // toy = 20;

        var headlen = 10;
        var lineWidth = 2;

        var angle = Math.atan2(toy - fromy, tox - fromx);

        ctx.beginPath();
        ctx.moveTo(fromx, fromy);
        ctx.lineTo(tox, toy);
        ctx.strokeStyle = "#000000";
        ctx.lineWidth = lineWidth;
        ctx.stroke();

        //starting a new path from the head of the arrow to one of the sides of the point
        ctx.beginPath();
        ctx.moveTo(tox, toy);
        ctx.lineTo(tox - headlen * Math.cos(angle - Math.PI / 7), toy - headlen * Math.sin(angle - Math.PI / 7));

        //path from the side point of the arrow, to the other side point
        ctx.lineTo(tox - headlen * Math.cos(angle + Math.PI / 7), toy - headlen * Math.sin(angle + Math.PI / 7));

        //path from the side point back to the tip of the arrow, and then again to the opposite side point
        ctx.lineTo(tox, toy);
        ctx.lineTo(tox - headlen * Math.cos(angle - Math.PI / 7), toy - headlen * Math.sin(angle - Math.PI / 7));

        //draws the paths created above
        ctx.strokeStyle = "#000000";
        ctx.fillStyle = "#000000";
        ctx.lineWidth = lineWidth;
        ctx.stroke();
        ctx.fill();
    }
    function top_turnLeftArrow(ctx, coord) {
        var x1 = parseFloat(coord.x1);
        var y1 = parseFloat(coord.y1);
        var x2 = parseFloat(coord.x2);
        var y2 = parseFloat(coord.y2);

        var fromx, fromy, tox, toy;
        fromx = x2 - (x2 - x1) / 2;
        fromy = y1 - 10;
        tox = fromx + 10;
        toy = fromy;

        var headlen = 10;
        var lineWidth = 2;

        ctx.strokeStyle = "#000000";
        ctx.fillStyle = "#000000";
        ctx.lineWidth = lineWidth;

        ctx.beginPath();
        ctx.arc(fromx, fromy, 5, 0.38 * Math.PI, 1.5 * Math.PI);
        ctx.stroke();

        ctx.beginPath();
        ctx.moveTo(fromx, fromy - 5);
        ctx.lineTo(tox, fromy - 5);
        ctx.stroke();

        var angle = Math.atan2(toy - fromy, tox - fromx);

        toy = toy - 5;
        tox = tox + 5;
        ctx.beginPath();
        ctx.moveTo(tox, toy);
        ctx.lineTo(tox - headlen * Math.cos(angle - Math.PI / 7), toy - headlen * Math.sin(angle - Math.PI / 7));
        ctx.lineTo(tox - headlen * Math.cos(angle + Math.PI / 7), toy - headlen * Math.sin(angle + Math.PI / 7));
        ctx.lineTo(tox, toy);
        ctx.lineTo(tox - headlen * Math.cos(angle - Math.PI / 7), toy - headlen * Math.sin(angle - Math.PI / 7));
        ctx.stroke();
        ctx.fill();

        //starting a new path from the head of the arrow to one of the sides of the point
        // ctx.beginPath();
        // ctx.moveTo(tox, toy);
        // ctx.lineTo(tox-headlen*Math.cos(angle-Math.PI/7),toy-headlen*Math.sin(angle-Math.PI/7));

        //path from the side point of the arrow, to the other side point
        // ctx.lineTo(tox-headlen*Math.cos(angle+Math.PI/7),toy-headlen*Math.sin(angle+Math.PI/7));

        //path from the side point back to the tip of the arrow, and then again to the opposite side point
        // ctx.lineTo(tox, toy);
        // ctx.lineTo(tox-headlen*Math.cos(angle-Math.PI/7),toy-headlen*Math.sin(angle-Math.PI/7));

        //draws the paths created above
        // ctx.strokeStyle = "#000000";
        // ctx.lineWidth = lineWidth;
        // ctx.stroke();
    }
    function top_turnRightArrow(ctx, coord) {
        var x1 = parseFloat(coord.x1);
        var y1 = parseFloat(coord.y1);
        var x2 = parseFloat(coord.x2);
        var y2 = parseFloat(coord.y2);

        var fromx, fromy, tox, toy;
        fromx = x1 + (x2 - x1) / 4;
        fromy = y1 - 10;
        tox = fromx + 10;
        toy = fromy;

        // fromx = 180;
        // fromy = 20;
        // tox = 190;
        // toy = 20;

        var headlen = 10;
        var lineWidth = 2;

        ctx.strokeStyle = "#000000";
        ctx.fillStyle = "#000000";
        ctx.lineWidth = lineWidth;

        ctx.beginPath();
        ctx.arc(tox, fromy, 5, 1.5 * Math.PI, 0.5 * Math.PI);
        ctx.stroke();

        ctx.beginPath();
        ctx.moveTo(tox, fromy - 5);
        ctx.lineTo(fromx, fromy - 5);
        ctx.stroke();

        var angle = Math.atan2(toy - fromy, tox - fromx);

        toy = toy - 5;
        fromx = fromx - 5;
        ctx.beginPath();
        ctx.moveTo(fromx, toy);
        ctx.lineTo(fromx + headlen * Math.cos(angle + Math.PI / 7), toy + headlen * Math.sin(angle + Math.PI / 7));
        ctx.lineTo(fromx + headlen * Math.cos(angle - Math.PI / 7), toy + headlen * Math.sin(angle - Math.PI / 7));
        ctx.lineTo(fromx, toy);
        ctx.lineTo(fromx + headlen * Math.cos(angle + Math.PI / 7), toy + headlen * Math.sin(angle - Math.PI / 7));
        ctx.stroke();
        ctx.fill();
    }
    // BOTTOM
    function bottom_leftArrow(ctx, coord) {
        var x1 = parseFloat(coord.x1);
        var y1 = parseFloat(coord.y1);
        var x2 = parseFloat(coord.x2);
        var y2 = parseFloat(coord.y2);

        var fromx, fromy, tox, toy;
        fromx = x2 - (x2 - x1) / 4;
        fromy = y2 + 10;
        tox = fromx - 25;
        toy = fromy;

        // fromx = 50;
        // fromy = 20;
        // tox = 25;
        // toy = 20;

        var headlen = 10;
        var lineWidth = 2;

        var angle = Math.atan2(toy - fromy, tox - fromx);

        ctx.beginPath();
        ctx.moveTo(fromx, fromy);
        ctx.lineTo(tox, toy);
        ctx.strokeStyle = "#000000";
        ctx.lineWidth = lineWidth;
        ctx.stroke();

        //starting a new path from the head of the arrow to one of the sides of the point
        ctx.beginPath();
        ctx.moveTo(tox, toy);
        ctx.lineTo(tox - headlen * Math.cos(angle - Math.PI / 7), toy - headlen * Math.sin(angle - Math.PI / 7));

        //path from the side point of the arrow, to the other side point
        ctx.lineTo(tox - headlen * Math.cos(angle + Math.PI / 7), toy - headlen * Math.sin(angle + Math.PI / 7));

        //path from the side point back to the tip of the arrow, and then again to the opposite side point
        ctx.lineTo(tox, toy);
        ctx.lineTo(tox - headlen * Math.cos(angle - Math.PI / 7), toy - headlen * Math.sin(angle - Math.PI / 7));

        //draws the paths created above
        ctx.strokeStyle = "#000000";
        ctx.fillStyle = "#000000";
        ctx.lineWidth = lineWidth;
        ctx.stroke();
        ctx.fill();
    }

    function bottom_rightArrow(ctx, coord) {
        var x1 = parseFloat(coord.x1);
        var y1 = parseFloat(coord.y1);
        var x2 = parseFloat(coord.x2);
        var y2 = parseFloat(coord.y2);

        var fromx, fromy, tox, toy;
        fromx = x1 + (x2 - x1) / 4;
        fromy = y2 + 10;
        tox = fromx + 25;
        toy = fromy;

        // fromx = 60;
        // fromy = 20;
        // tox = 90;
        // toy = 20;

        var headlen = 10;
        var lineWidth = 2;

        var angle = Math.atan2(toy - fromy, tox - fromx);

        ctx.beginPath();
        ctx.moveTo(fromx, fromy);
        ctx.lineTo(tox, toy);
        ctx.strokeStyle = "#000000";
        ctx.lineWidth = lineWidth;
        ctx.stroke();

        //starting a new path from the head of the arrow to one of the sides of the point
        ctx.beginPath();
        ctx.moveTo(tox, toy);
        ctx.lineTo(tox - headlen * Math.cos(angle - Math.PI / 7), toy - headlen * Math.sin(angle - Math.PI / 7));

        //path from the side point of the arrow, to the other side point
        ctx.lineTo(tox - headlen * Math.cos(angle + Math.PI / 7), toy - headlen * Math.sin(angle + Math.PI / 7));

        //path from the side point back to the tip of the arrow, and then again to the opposite side point
        ctx.lineTo(tox, toy);
        ctx.lineTo(tox - headlen * Math.cos(angle - Math.PI / 7), toy - headlen * Math.sin(angle - Math.PI / 7));

        //draws the paths created above
        ctx.strokeStyle = "#000000";
        ctx.fillStyle = "#000000";
        ctx.lineWidth = lineWidth;
        ctx.stroke();
        ctx.fill();
    }

    function bottom_turnLeftArrow(ctx, coord) {
        var x1 = parseFloat(coord.x1);
        var y1 = parseFloat(coord.y1);
        var x2 = parseFloat(coord.x2);
        var y2 = parseFloat(coord.y2);

        var fromx, fromy, tox, toy;
        fromx = x2 - (x2 - x1) / 2;
        fromy = y2 + 10;
        tox = fromx + 10;
        toy = fromy + 5;

        var headlen = 10;
        var lineWidth = 2;

        ctx.strokeStyle = "#000000";
        ctx.fillStyle = "#000000";
        ctx.lineWidth = lineWidth;

        ctx.beginPath();
        ctx.arc(fromx, fromy, 5, 0.38 * Math.PI, 1.5 * Math.PI);
        ctx.stroke();

        ctx.beginPath();
        ctx.moveTo(fromx, toy);
        ctx.lineTo(tox, toy);
        ctx.stroke();

        var angle = Math.atan2(toy - fromy, tox);

        toy = toy;
        tox = tox + 5;
        ctx.beginPath();
        ctx.moveTo(tox, toy);
        ctx.lineTo(tox - headlen * Math.cos(angle - Math.PI / 7), toy - headlen * Math.sin(angle - Math.PI / 7));
        ctx.lineTo(tox - headlen * Math.cos(angle + Math.PI / 7), toy - headlen * Math.sin(angle + Math.PI / 7));
        ctx.lineTo(tox, toy);
        ctx.lineTo(tox - headlen * Math.cos(angle - Math.PI / 7), toy - headlen * Math.sin(angle - Math.PI / 7));
        ctx.stroke();
        ctx.fill();
    }

    function bottom_turnRightArrow(ctx, coord) {
        var x1 = parseFloat(coord.x1);
        var y1 = parseFloat(coord.y1);
        var x2 = parseFloat(coord.x2);
        var y2 = parseFloat(coord.y2);

        var fromx, fromy, tox, toy;
        fromx = x2 - (x2 - x1) / 2;
        fromy = y2 + 10;
        tox = fromx - 10;
        toy = fromy + 5;

        var headlen = 10;
        var lineWidth = 2;

        ctx.strokeStyle = "#000000";
        ctx.fillStyle = "#000000";
        ctx.lineWidth = lineWidth;

        ctx.beginPath();
        ctx.arc(fromx, fromy, 5, 1.5 * Math.PI, 0.5 * Math.PI);
        ctx.stroke();

        ctx.beginPath();
        ctx.moveTo(tox, toy);
        ctx.lineTo(fromx, toy);
        ctx.stroke();

        var angle = Math.atan2(toy - fromy, tox);

        toy = toy;
        tox = tox - 5;
        ctx.beginPath();
        ctx.moveTo(tox, toy);
        ctx.lineTo(tox + headlen * Math.cos(angle + Math.PI / 7), toy - headlen * Math.sin(angle + Math.PI / 7));
        ctx.lineTo(tox + headlen * Math.cos(angle + Math.PI / 7), toy - headlen * Math.sin(angle - Math.PI / 7));
        ctx.lineTo(tox, toy);
        ctx.lineTo(tox + headlen * Math.cos(angle + Math.PI / 7), toy - headlen * Math.sin(angle + Math.PI / 7));
        ctx.stroke();
        ctx.fill();
    }

    Odontogram.prototype.redraw = function () {
        var canvas = this.canvas;
        var ctx = this.context;

        ctx.clearRect(0, 0, ctx.canvas.width, ctx.canvas.height); // Clears the canvas

        if (this.background) { // Background
            ctx.drawImage(this.background.image, this.background.x, this.background.y, ctx.canvas.width, ctx.canvas.height);
        }

        // Draw Hover Geom
        var hoverGeoms;
        for (var i = 0; i < this.hoverGeoms.length; i++) {
            hoverGeoms = convertGeom(this.hoverGeoms[i], this.mode);
            hoverGeoms.render(ctx);
        }


        // Draw Geometry
        var geoms;
        for (var keyCoord in this.geometry) {
            geoms = this.geometry[keyCoord];
            for (var x in geoms) {
                if (geoms[x].render) geoms[x].render(ctx);
            }
        }

        if (this.active_geometry) {
            this.active_geometry.render(ctx);
        }

        return this;
    };

    Odontogram.prototype.setGeometry = function (geometry) {
        for (var keyCoord in geometry) {
            for (var i = 0; i < geometry[keyCoord].length; i++) {
                geometry[keyCoord][i] = convertGeomFromObject(geometry[keyCoord][i]);
            }
        }

        this.geometry = geometry;

        this.redraw();
    }

    Odontogram.prototype.search = function (key, value) {
        const obj = this.teeth
        for (let k in obj) {
            if (obj[k][key] == value) {
                return [k, obj[k]];
            }
        }
        return null;
    }

    Odontogram.prototype.setGeometryByPos = function (data) {
        let geometry = {};
        for (d of data) {
            if (!d.code || !d.pos) continue;
            if (d.pos.includes('-')) {
                [pos, sub] = d.pos.split('-');
                const t = this.search('num', pos);
                let s;
                if (sub == 'L') s = t[1].left
                else if (sub == 'R') s = t[1].right
                else if (sub == 'B') s = t[1].bottom
                else if (sub == 'T') s = t[1].top
                else if (sub == 'M') s = t[1].middle

                if (['1', '2', '3'].some(a => pos.endsWith(a)) && sub == 'M') continue

                if (!geometry[t[0]]) geometry[t[0]] = []

                geometry[t[0]].push({
                    name: d.code,
                    pos: d.pos,
                    vertices: [s.bl, s.br, s.tr, s.tl]
                })
            } else {
                const t = this.search('num', d.pos);
                if (!geometry[t[0]]) geometry[t[0]] = []
                geometry[t[0]].push({
                    name: d.code,
                    pos: d.pos,
                    vertices: [
                        { x: t[1].x1, y: t[1].y1 },
                        { x: t[1].x2, y: t[1].y2 }
                    ]
                })
            }
        }
        this.setGeometry(geometry);
        return geometry;
    }

    Odontogram.prototype.getDataURL = function () {
        return this.canvas.toDataURL();
    }

    // HELPERS
    // Convert Geometry to Specific Mode (geometry = Polygon)
    function convertGeom(geometry, mode) {
        var newGeometry;
        switch (mode) {
            case ODONTOGRAM_MODE_AMF:
                newGeometry = new AMF(geometry.vertices);
                break;
            case ODONTOGRAM_MODE_COF:
                newGeometry = new COF(geometry.vertices);
                break;
            case ODONTOGRAM_MODE_FIS:
                newGeometry = new FIS(geometry.vertices);
                break;
            case ODONTOGRAM_MODE_NVT:
                newGeometry = new NVT(geometry.vertices);
                break;
            case ODONTOGRAM_MODE_RCT:
                newGeometry = new RCT(geometry.vertices);
                break;
            case ODONTOGRAM_MODE_NON:
                newGeometry = new NON(geometry.vertices);
                break;
            case ODONTOGRAM_MODE_UNE:
                newGeometry = new UNE(geometry.vertices);
                break;
            case ODONTOGRAM_MODE_PRE:
                newGeometry = new PRE(geometry.vertices);
                break;
            case ODONTOGRAM_MODE_ANO:
                newGeometry = new ANO(geometry.vertices);
                break;
            case ODONTOGRAM_MODE_CARIES:
                newGeometry = new CARIES(geometry.vertices);
                break;
            case ODONTOGRAM_MODE_CFR:
                newGeometry = new CFR(geometry.vertices);
                break;
            case ODONTOGRAM_MODE_FMC:
                newGeometry = new FMC(geometry.vertices);
                break;
            case ODONTOGRAM_MODE_POC:
                newGeometry = new POC(geometry.vertices);
                break;
            case ODONTOGRAM_MODE_RRX:
                newGeometry = new RRX(geometry.vertices);
                break;
            case ODONTOGRAM_MODE_MIS:
                newGeometry = new MIS(geometry.vertices);
                break;
            case ODONTOGRAM_MODE_IPX:
                newGeometry = new IPX(geometry.vertices);
                break;
            case ODONTOGRAM_MODE_FRM_ACR:
                newGeometry = new FRM_ACR(geometry.vertices);
                break;
            case ODONTOGRAM_MODE_BRIDGE:
                newGeometry = new BRIDGE(geometry[0], geometry[1]);
                break;
            case ODONTOGRAM_MODE_HAPUS:
                newGeometry = new HAPUS(geometry.vertices);
                break;
            case ODONTOGRAM_MODE_ARROW_TOP_LEFT:
                newGeometry = new ARROW_TOP_LEFT(geometry.vertices);
                break;
            case ODONTOGRAM_MODE_ARROW_TOP_RIGHT:
                newGeometry = new ARROW_TOP_RIGHT(geometry.vertices);
                break;
            case ODONTOGRAM_MODE_ARROW_TOP_TURN_LEFT:
                newGeometry = new ARROW_TOP_TURN_LEFT(geometry.vertices);
                break;
            case ODONTOGRAM_MODE_ARROW_TOP_TURN_RIGHT:
                newGeometry = new ARROW_TOP_TURN_RIGHT(geometry.vertices);
                break;
            case ODONTOGRAM_MODE_ARROW_BOTTOM_LEFT:
                newGeometry = new ARROW_BOTTOM_LEFT(geometry.vertices);
                break;
            case ODONTOGRAM_MODE_ARROW_BOTTOM_RIGHT:
                newGeometry = new ARROW_BOTTOM_RIGHT(geometry.vertices);
                break;
            case ODONTOGRAM_MODE_ARROW_BOTTOM_TURN_LEFT:
                newGeometry = new ARROW_BOTTOM_TURN_LEFT(geometry.vertices);
                break;
            case ODONTOGRAM_MODE_ARROW_BOTTOM_TURN_RIGHT:
                newGeometry = new ARROW_BOTTOM_TURN_RIGHT(geometry.vertices);
                break;
            default:
                newGeometry = geometry;
                break;
        }
        newGeometry.pos = geometry.pos;

        return newGeometry;
    }

    function convertGeomFromObject(geometry) {
        var newGeom = null;
        switch (geometry.name) {
            case 'Polygon':
                newGeom = new Polygon(geometry.vertices, geometry.options);
                break;
            case 'AMF':
                newGeom = new AMF(geometry.vertices, geometry.options);
                break;
            case 'COF':
                newGeom = new COF(geometry.vertices, geometry.options);
                break;
            case 'FIS':
                newGeom = new FIS(geometry.vertices, geometry.options);
                break;
            case 'NVT':
                newGeom = new NVT(geometry.vertices, geometry.options);
                break;
            case 'RCT':
                newGeom = new RCT(geometry.vertices, geometry.options);
                break;
            case 'NON':
                newGeom = new NON(geometry.vertices, geometry.options);
                break;
            case 'UNE':
                newGeom = new UNE(geometry.vertices, geometry.options);
                break;
            case 'PRE':
                newGeom = new PRE(geometry.vertices, geometry.options);
                break;
            case 'ANO':
                newGeom = new ANO(geometry.vertices, geometry.options);
                break;
            case 'CARIES':
                newGeom = new CARIES(geometry.vertices, geometry.options);
                break;
            case 'CFR':
                newGeom = new CFR(geometry.vertices, geometry.options);
                break;
            case 'FMC':
                newGeom = new FMC(geometry.vertices, geometry.options);
                break;
            case 'POC':
                newGeom = new POC(geometry.vertices, geometry.options);
                break;
            case 'RRX':
                newGeom = new RRX(geometry.vertices, geometry.options);
                break;
            case 'MIS':
                newGeom = new MIS(geometry.vertices, geometry.options);
                break;
            case 'IPX':
                newGeom = new IPX(geometry.vertices, geometry.options);
                break;
            case 'FRM_ACR':
                newGeom = new FRM_ACR(geometry.vertices, geometry.options);
                break;
            case 'BRIDGE':
                newGeom = new BRIDGE(geometry.startVert, geometry.endVert, geometry.options);
                break;
            case 'ARROW_TOP_LEFT':
                newGeom = new ARROW_TOP_LEFT(geometry.vertices, geometry.options);
                break;
            case 'ARROW_TOP_RIGHT':
                newGeom = new ARROW_TOP_RIGHT(geometry.vertices, geometry.options);
                break;
            case 'ARROW_TOP_TURN_LEFT':
                newGeom = new ARROW_TOP_TURN_LEFT(geometry.vertices, geometry.options);
                break;
            case 'ARROW_TOP_TURN_RIGHT':
                newGeom = new ARROW_TOP_TURN_RIGHT(geometry.vertices, geometry.options);
                break;
            case 'ARROW_BOTTOM_LEFT':
                newGeom = new ARROW_BOTTOM_LEFT(geometry.vertices, geometry.options);
                break;
            case 'ARROW_BOTTOM_RIGHT':
                newGeom = new ARROW_BOTTOM_RIGHT(geometry.vertices, geometry.options);
                break;
            case 'ARROW_BOTTOM_TURN_LEFT':
                newGeom = new ARROW_BOTTOM_TURN_LEFT(geometry.vertices, geometry.options);
                break;
            case 'ARROW_BOTTOM_TURN_RIGHT':
                newGeom = new ARROW_BOTTOM_TURN_RIGHT(geometry.vertices, geometry.options);
                break;
            case 'HAPUS':
                newGeom = new HAPUS(geometry.vertices, geometry.options);
                break;
        }

        return newGeom;
    }

    //// Check Hover On Teeth (return Geom)
    function getHoverShapeOnTeeth(mouse, teeth) {
        var geoms = [];
        for (var key in teeth) {
            switch (key) {
                case 'middle':
                case 'top':
                case 'bottom':
                case 'left':
                case 'right':
                    if (isPolyIntersect(teeth[key], mouse)) {
                        geoms.push({ name: key, coord: teeth[key] });
                    }
                    break;
            }
        }

        var polygonOpt = {
            fillStyle: 'rgba(55, 55, 55, 0.2)'
        };
        var polygons = [];
        var vertices;
        for (var i = 0; i < geoms.length; i++) {
            vertices = [];
            for (var key in geoms[i].coord) {
                vertices.push(geoms[i].coord[key]);
            }
            const pol = new Polygon(vertices, polygonOpt);
            pol.name = geoms[i].name;
            polygons.push(pol);
        }

        return polygons;
    }

    function isRectIntersect(rectA, rectB) {
        return rectA.x1 < rectB.x2 && rectA.x2 > rectB.x1 &&
            rectA.y1 < rectB.y2 && rectA.y2 > rectB.y1;
    }

    function isPolyIntersect(polygon, point) {
        let { x, y } = point; // Koordinat titik
        let vertices = Object.values(polygon); // Array titik poligon
        let intersectCount = 0; // Jumlah interseksi sinar dengan sisi poligon

        for (let i = 0; i < vertices.length; i++) {
            let v1 = vertices[i];
            let v2 = vertices[(i + 1) % vertices.length];

            // Cek apakah garis dari y=mouseY melintasi sisi v1->v2
            if ((v1.y > y) !== (v2.y > y)) {
                let intersectionX = v1.x + ((y - v1.y) * (v2.x - v1.x)) / (v2.y - v1.y);
                if (x < intersectionX) {
                    intersectCount++;
                }
            }
        }

        // Jika jumlah interseksi ganjil, maka titik berada di dalam poligon
        return intersectCount % 2 !== 0;
    }

    function parseKeyCoord(key) {
        var x1, x2, y1, y2, cx, cy;
        var keyChunks, temp;

        keyChunks = key.split(';');
        for (var i = 0; i < 3; i++) {
            temp = keyChunks[i].split(':');
            if (i == 0) {
                x1 = temp[0];
                y1 = temp[1];
            } else if (i == 1) {
                x2 = temp[0];
                y2 = temp[1];
            } else {
                cx = temp[0];
                cy = temp[1];
            }
        }

        return {
            x1: x1, y1: y1,
            x2: x2, y2: y2,
            cx: cx, cy: cy
        };
    }

    // Menggabungkan, jika ada bentuk yang tidak sesuai maka akan dihapus atau diganti.
    function joinShapeTeeth(geoms1, geoms2) {
        var geometry = Object.assign(true, {}, geoms1);
        var geom1, geom2;
        for (var keyCoord in geoms2) {
            geom1 = geoms1[keyCoord];
            geom2 = geoms2[keyCoord];
            if (geom1 == null) {
                geometry[keyCoord] = geom2;
            } else {
                geometry[keyCoord] = _joinShapeTeeth(geom1, geom2);
            }
        }

        return geometry;
    }

    // Rules :..(
    function _joinShapeTeeth(geoms1, geoms2) {
        var geom1, geom2;
        var geometry = [];
        for (var y = 0; y < geoms2.length; y++) {
            geom2 = geoms2[y];
            geometry = [geom2];
            for (var x = 0; x < geoms1.length; x++) {
                geom1 = geoms1[x];
                switch (true) {
                    case geom2 instanceof AMF:
                        switch (true) {
                            case geom1 instanceof AMF:
                            case geom1 instanceof RCT:
                                geometry.push(geom1);
                                break;
                        }
                        break;
                    case geom2 instanceof COF:
                        switch (true) {
                            case geom1 instanceof COF:
                            case geom1 instanceof RCT:
                                geometry.push(geom1);
                                break;
                        }
                        break;
                    case geom2 instanceof FIS:
                        switch (true) {
                            case geom1 instanceof FIS:
                                geometry.push(geom1);
                                break;
                        }
                        break;
                    case geom2 instanceof NVT:
                        switch (true) {
                            case geom1 instanceof NVT:
                                geometry.push(geom1);
                                break;
                        }
                        break;
                    case geom2 instanceof RCT:
                        switch (true) {
                            case geom1 instanceof AMF:
                            case geom1 instanceof COF:
                            case geom1 instanceof POC:
                            case geom1 instanceof FMC:
                            case geom1 instanceof BRIDGE:
                                geometry.push(geom1);
                                break;
                        }
                        break;
                        break;
                    case geom2 instanceof NON:
                        switch (true) {
                            case geom1 instanceof NON:
                                geometry.push(geom1);
                                break;
                        }
                        break;
                    case geom2 instanceof UNE:
                        switch (true) {
                            case geom1 instanceof UNE:
                                geometry.push(geom1);
                                break;
                        }
                        break;
                    case geom2 instanceof PRE:
                        switch (true) {
                            case geom1 instanceof PRE:
                                geometry.push(geom1);
                                break;
                        }
                        break;
                    case geom2 instanceof ANO:
                        switch (true) {
                            case geom1 instanceof ANO:
                                geometry.push(geom1);
                                break;
                        }
                        break;
                    case geom2 instanceof CARIES:
                        switch (true) {
                            case geom1 instanceof CARIES:
                                geometry.push(geom1);
                                break;
                        }
                        break;
                    case geom2 instanceof CFR:
                        //
                        break;
                    case geom2 instanceof FMC:
                        switch (true) {
                            case geom1 instanceof RCT:
                            case geom1 instanceof MIS:
                            case geom1 instanceof BRIDGE:
                                geometry.push(geom1);
                                break;
                        }
                        break;
                    case geom2 instanceof POC:
                        switch (true) {
                            case geom1 instanceof POC:
                            case geom1 instanceof IPX:
                            case geom1 instanceof RCT:
                            case geom1 instanceof MIS:
                            case geom1 instanceof BRIDGE:
                                geometry.push(geom1);
                                break;
                        }
                        break;
                    case geom2 instanceof RRX:
                        // 
                        break;
                    case geom2 instanceof MIS:
                        switch (true) {
                            case geom1 instanceof POC:
                            case geom1 instanceof FMC:
                            case geom1 instanceof FRM_ACR:
                            case geom1 instanceof BRIDGE:
                                geometry.push(geom1);
                                break;
                        }
                        break;
                    case geom2 instanceof IPX:
                        switch (true) {
                            case geom1 instanceof POC:
                            case geom1 instanceof BRIDGE:
                                geometry.push(geom1);
                                break;
                        }
                        break;
                    case geom2 instanceof FRM_ACR:
                        switch (true) {
                            case geom1 instanceof MIS:
                            case geom1 instanceof BRIDGE:
                                geometry.push(geom1);
                                break;
                        }
                        break;
                    case geom2 instanceof BRIDGE:
                        switch (true) {
                            case geom1 instanceof POC:
                            case geom1 instanceof FMC:
                            case geom1 instanceof FRM_ACR:
                            case geom1 instanceof RCT:
                            case geom1 instanceof MIS:
                            case geom1 instanceof IPX:
                                geometry.push(geom1);
                                break;
                        }
                        break;
                    default:
                        console.log("DEFAULT[POLYGON]");
                        break;
                }
            }
        }

        return geometry;
    }

    function getMouse(evt) {
        return { 'x': evt.offsetX, 'y': evt.offsetY };
    }


    // Handlers
    function _on_mouse_move(canvasEl, e) {
        var mouse = getMouse(e);
        var instance = canvasEl.__odontogram;

        instance.hoverGeoms = [];

        var teeth, coord, hoverGeoms;
        for (var keyCoord in instance.teeth) {
            teeth = instance.teeth[keyCoord];
            coord = parseKeyCoord(keyCoord);

            switch (instance.mode) {
                case ODONTOGRAM_MODE_NVT: // Kotak
                case ODONTOGRAM_MODE_RCT:
                case ODONTOGRAM_MODE_NON:
                case ODONTOGRAM_MODE_UNE:
                case ODONTOGRAM_MODE_PRE:
                case ODONTOGRAM_MODE_ANO:
                case ODONTOGRAM_MODE_CFR:
                case ODONTOGRAM_MODE_FMC:
                case ODONTOGRAM_MODE_POC:
                case ODONTOGRAM_MODE_RRX:
                case ODONTOGRAM_MODE_MIS:
                case ODONTOGRAM_MODE_IPX:
                case ODONTOGRAM_MODE_FRM_ACR:
                case ODONTOGRAM_MODE_HAPUS:
                case ODONTOGRAM_MODE_ARROW_TOP_LEFT:
                case ODONTOGRAM_MODE_ARROW_TOP_RIGHT:
                case ODONTOGRAM_MODE_ARROW_TOP_TURN_LEFT:
                case ODONTOGRAM_MODE_ARROW_TOP_TURN_RIGHT:
                case ODONTOGRAM_MODE_ARROW_BOTTOM_LEFT:
                case ODONTOGRAM_MODE_ARROW_BOTTOM_RIGHT:
                case ODONTOGRAM_MODE_ARROW_BOTTOM_TURN_LEFT:
                case ODONTOGRAM_MODE_ARROW_BOTTOM_TURN_RIGHT:
                    if (isRectIntersect(coord, { x1: mouse.x, y1: mouse.y, x2: mouse.x, y2: mouse.y })) {
                        hoverGeoms = [{
                            vertices: [
                                { x: coord.x1, y: coord.y1 },
                                { x: coord.x2, y: coord.y2 }
                            ]
                        }];

                        instance.hoverGeoms = instance.hoverGeoms.concat(hoverGeoms);
                    }
                    break;
                case ODONTOGRAM_MODE_BRIDGE:
                    if (isRectIntersect(coord, { x1: mouse.x, y1: mouse.y, x2: mouse.x, y2: mouse.y })) {
                        hoverGeoms = [
                            { x: coord.x1, y: coord.y1 },
                            { x: coord.x2, y: coord.y2 }
                        ];

                        if (instance.active_geometry) {
                            instance.hoverGeoms = [
                                [instance.active_geometry.startVert, hoverGeoms]
                            ];
                        } else {
                            instance.hoverGeoms = [
                                [hoverGeoms, null]
                            ];
                        }
                    }
                    break;
                default: // Setiap Bagian
                    if (isRectIntersect(coord, { x1: mouse.x, y1: mouse.y, x2: mouse.x, y2: mouse.y })) {
                        hoverGeoms = getHoverShapeOnTeeth(mouse, teeth);

                        instance.hoverGeoms = instance.hoverGeoms.concat(hoverGeoms);
                    }
                    break;
            }

        }

        if (instance.hoverGeoms.length > 0) {
            instance.canvas.style.cursor = 'pointer';
            if (instance.mode == ODONTOGRAM_MODE_HAPUS) {
                instance.canvas.style.cursor = 'move';
            }
        } else {
            instance.canvas.style.cursor = 'default';
        }

        instance.redraw();
    }

    function _on_mouse_click(canvasEl, e) {
        var mouse = getMouse(e);
        var instance = canvasEl.__odontogram;

        if (instance.mode == ODONTOGRAM_MODE_DEFAULT) return;

        var teeth, coord;
        var tempGeoms = {};
        var temp;
        for (var keyCoord in instance.teeth) {
            teeth = instance.teeth[keyCoord];
            coord = parseKeyCoord(keyCoord);

            switch (instance.mode) {
                case ODONTOGRAM_MODE_NVT: // Kotak
                case ODONTOGRAM_MODE_RCT:
                case ODONTOGRAM_MODE_NON:
                case ODONTOGRAM_MODE_UNE:
                case ODONTOGRAM_MODE_PRE:
                case ODONTOGRAM_MODE_ANO:
                case ODONTOGRAM_MODE_CFR:
                case ODONTOGRAM_MODE_FMC:
                case ODONTOGRAM_MODE_POC:
                case ODONTOGRAM_MODE_RRX:
                case ODONTOGRAM_MODE_MIS:
                case ODONTOGRAM_MODE_IPX:
                case ODONTOGRAM_MODE_FRM_ACR:
                case ODONTOGRAM_MODE_HAPUS:
                case ODONTOGRAM_MODE_ARROW_TOP_LEFT:
                case ODONTOGRAM_MODE_ARROW_TOP_RIGHT:
                case ODONTOGRAM_MODE_ARROW_TOP_TURN_LEFT:
                case ODONTOGRAM_MODE_ARROW_TOP_TURN_RIGHT:
                case ODONTOGRAM_MODE_ARROW_BOTTOM_LEFT:
                case ODONTOGRAM_MODE_ARROW_BOTTOM_RIGHT:
                case ODONTOGRAM_MODE_ARROW_BOTTOM_TURN_LEFT:
                case ODONTOGRAM_MODE_ARROW_BOTTOM_TURN_RIGHT:
                    if (isRectIntersect(coord, { x1: mouse.x, y1: mouse.y, x2: mouse.x, y2: mouse.y })) {
                        tempGeoms[keyCoord] = [convertGeom({
                            vertices: [
                                { x: coord.x1, y: coord.y1 },
                                { x: coord.x2, y: coord.y2 }
                            ],
                            pos: teeth.num
                        }, instance.mode)];
                    }
                    break;
                case ODONTOGRAM_MODE_BRIDGE:
                    if (isRectIntersect(coord, { x1: mouse.x, y1: mouse.y, x2: mouse.x, y2: mouse.y })) {
                        tempGeoms[keyCoord] = [];
                        if (instance.active_geometry) {
                            instance.active_geometry = convertGeom([
                                instance.active_geometry.startVert,
                                [
                                    { x: coord.x1, y: coord.y1 },
                                    { x: coord.x2, y: coord.y2 }
                                ]
                            ], instance.mode);

                            tempGeoms[keyCoord].push(instance.active_geometry);
                            instance.active_geometry = null;
                        } else {
                            instance.active_geometry = convertGeom([
                                [
                                    { x: coord.x1, y: coord.y1 },
                                    { x: coord.x2, y: coord.y2 }
                                ],
                                null
                            ], instance.mode);
                        }
                    }
                    break;
                default: // Setiap Bagian
                    if (isRectIntersect(coord, { x1: mouse.x, y1: mouse.y, x2: mouse.x, y2: mouse.y })) {
                        tempGeoms[keyCoord] = [];
                        temp = getHoverShapeOnTeeth(mouse, teeth);
                        for (var i = 0; i < temp.length; i++) {
                            temp[i].pos = teeth.num + '-' + temp[i].name.charAt(0).toUpperCase();
                            tempGeoms[keyCoord].push(convertGeom(temp[i], instance.mode));
                        }
                    }
                    break;
            }

        }

        if (instance.mode == ODONTOGRAM_MODE_HAPUS) {
            for (var keyCoord in tempGeoms) {
                instance.geometry[keyCoord] = [];
            }
        } else {
            instance.geometry = joinShapeTeeth(instance.geometry, tempGeoms);
        }

        if (instance.onChange) { instance.onChange(instance.geometry); }
        instance.redraw();
    }

    Odontogram.prototype.loadFromJson = function(jsonData) {
        // Accept either the full envelope or just the inner teeth array
        var teethData;
        if (jsonData && jsonData.odontogram && jsonData.odontogram.teeth) {
            teethData = jsonData.odontogram.teeth;
        } else if (Array.isArray(jsonData)) {
            teethData = jsonData;
        } else {
            console.warn('loadFromJson: Invalid JSON data format');
            return;
        }

        // Clear existing geometry
        this.geometry = {};

        // Build a lookup: tooth number → keyCoord + tooth data
        var toothByNum = {};
        for (var tk in this.teeth) {
            if (this.teeth.hasOwnProperty(tk)) {
                var tObj = this.teeth[tk];
                var tNum = parseInt(tObj.num, 10);
                if (!isNaN(tNum)) {
                    toothByNum[tNum] = { key: tk, data: tObj };
                }
            }
        }

        // Arrow direction → mode constant mapping
        var arrowDirToMode = {
            'Top_Left': ODONTOGRAM_MODE_ARROW_TOP_LEFT,
            'Top_Right': ODONTOGRAM_MODE_ARROW_TOP_RIGHT,
            'Left': ODONTOGRAM_MODE_ARROW_BOTTOM_LEFT,
            'Right': ODONTOGRAM_MODE_ARROW_BOTTOM_RIGHT,
            'Top_Turn_L': ODONTOGRAM_MODE_ARROW_TOP_TURN_LEFT,
            'Top_Turn_R': ODONTOGRAM_MODE_ARROW_TOP_TURN_RIGHT,
            'Bot_Turn_L': ODONTOGRAM_MODE_ARROW_BOTTOM_TURN_LEFT,
            'Bot_Turn_R': ODONTOGRAM_MODE_ARROW_BOTTOM_TURN_RIGHT
        };

        // Surface type → mode constant mapping
        var typeToMode = {
            'AMF': ODONTOGRAM_MODE_AMF,
            'COF': ODONTOGRAM_MODE_COF,
            'FIS': ODONTOGRAM_MODE_FIS,
            'CARIES': ODONTOGRAM_MODE_CARIES,
            'NVT': ODONTOGRAM_MODE_NVT,
            'RCT': ODONTOGRAM_MODE_RCT,
            'NON': ODONTOGRAM_MODE_NON,
            'UNE': ODONTOGRAM_MODE_UNE,
            'PRE': ODONTOGRAM_MODE_PRE,
            'ANO': ODONTOGRAM_MODE_ANO,
            'CFR': ODONTOGRAM_MODE_CFR,
            'FMC': ODONTOGRAM_MODE_FMC,
            'POC': ODONTOGRAM_MODE_POC,
            'RRX': ODONTOGRAM_MODE_RRX,
            'MIS': ODONTOGRAM_MODE_MIS,
            'IPX': ODONTOGRAM_MODE_IPX,
            'FRM_ACR': ODONTOGRAM_MODE_FRM_ACR
        };

        // Track bridges to avoid double-processing
        var processedBridgeSpans = [];

        for (var i = 0; i < teethData.length; i++) {
            var td = teethData[i];
            var toothNum = td.tooth;
            var entry = toothByNum[toothNum];
            if (!entry) continue;

            var key = entry.key;
            var tooth = entry.data;
            var coord = { x1: tooth.x1, y1: tooth.y1, x2: tooth.x2, y2: tooth.y2 };
            var wholeVerts = [{ x: coord.x1, y: coord.y1 }, { x: coord.x2, y: coord.y2 }];

            // Handle status as a whole-tooth condition
            if (td.status && td.status !== 'normal' && td.status !== 'MIS') {
                var statusMode = typeToMode[td.status];
                if (statusMode) {
                    var statusGeom = convertGeom({ vertices: wholeVerts, pos: String(toothNum) }, statusMode);
                    if (!this.geometry[key]) this.geometry[key] = [];
                    this.geometry[key] = joinShapeTeeth(
                        this.geometry[key].length ? Object.fromEntries([[key, this.geometry[key]]]) : {},
                        Object.fromEntries([[key, [statusGeom]]])
                    )[key] || [statusGeom];
                }
            }

            // Handle conditions
            if (!td.conditions) continue;
            for (var c = 0; c < td.conditions.length; c++) {
                var condition = td.conditions[c];
                var cType = condition.type;

                // EXTRACTION (from MIS status)
                if (cType === 'EXTRACTION') {
                    var misMode = ODONTOGRAM_MODE_MIS;
                    var misGeom = convertGeom({ vertices: wholeVerts, pos: String(toothNum) }, misMode);
                    if (!this.geometry[key]) this.geometry[key] = [];
                    this.geometry[key].push(misGeom);
                    continue;
                }

                // ARROW conditions
                if (cType === 'ARROW') {
                    var arrowMode = arrowDirToMode[condition.direction];
                    if (arrowMode) {
                        var arrowGeom = convertGeom({ vertices: wholeVerts, pos: String(toothNum) }, arrowMode);
                        if (!this.geometry[key]) this.geometry[key] = [];
                        this.geometry[key].push(arrowGeom);
                    }
                    continue;
                }

                // BRIDGE conditions
                if (cType === 'BRIDGE') {
                    var spanKey = condition.span ? condition.span.join(',') : '';
                    if (processedBridgeSpans.indexOf(spanKey) !== -1) continue;
                    processedBridgeSpans.push(spanKey);

                    if (condition.span && condition.span.length >= 2) {
                        var startNum = condition.span[0];
                        var endNum = condition.span[condition.span.length - 1];
                        var startEntry = toothByNum[startNum];
                        var endEntry = toothByNum[endNum];
                        if (startEntry && endEntry) {
                            var startVerts = [
                                { x: startEntry.data.x1, y: startEntry.data.y1 },
                                { x: startEntry.data.x2, y: startEntry.data.y2 }
                            ];
                            var endVerts = [
                                { x: endEntry.data.x1, y: endEntry.data.y1 },
                                { x: endEntry.data.x2, y: endEntry.data.y2 }
                            ];
                            var bridgeGeom = convertGeom([startVerts, endVerts], ODONTOGRAM_MODE_BRIDGE);
                            var endKey = endEntry.key;
                            if (!this.geometry[endKey]) this.geometry[endKey] = [];
                            this.geometry[endKey].push(bridgeGeom);
                        }
                    }
                    continue;
                }

                // IPX, FRM_ACR, PRD_FLD — whole tooth procedures without surfaces
                if (cType === 'IPX' || cType === 'FRM_ACR' || cType === 'PRD_FLD') {
                    var wholeMode = typeToMode[cType];
                    if (wholeMode) {
                        var wholeGeom = convertGeom({ vertices: wholeVerts, pos: String(toothNum) }, wholeMode);
                        if (!this.geometry[key]) this.geometry[key] = [];
                        this.geometry[key].push(wholeGeom);
                    }
                    continue;
                }

                // CFR — whole tooth
                if (cType === 'CFR') {
                    var cfrGeom = convertGeom({ vertices: wholeVerts, pos: String(toothNum) }, ODONTOGRAM_MODE_CFR);
                    if (!this.geometry[key]) this.geometry[key] = [];
                    this.geometry[key].push(cfrGeom);
                    continue;
                }

                // Surface-based conditions (AMF, COF, FIS, CARIES, etc.)
                if (condition.surfaces) {
                    var mode = typeToMode[cType];
                    if (!mode) continue;

                    // Whole-tooth treatments should use bounding box, not per-surface polygons
                    var wholeToothTypes = ['FMC', 'POC', 'NVT', 'RCT'];
                    if (wholeToothTypes.indexOf(cType) !== -1) {
                        var wholeGeom2 = convertGeom({ vertices: wholeVerts, pos: String(toothNum) }, mode);
                        if (!this.geometry[key]) this.geometry[key] = [];
                        this.geometry[key].push(wholeGeom2);
                        continue;
                    }

                    var quadrant = Math.floor(toothNum / 10);
                    var isUpper = [1, 2, 5, 6].indexOf(quadrant) !== -1;
                    var isLeftSideScreen = [1, 4, 5, 8].indexOf(quadrant) !== -1;
                    var surfaces = condition.surfaces;

                    // Map surface booleans back to tooth parts
                    var partsToApply = [];
                    if (surfaces.O) partsToApply.push('middle');
                    if (surfaces.V) {
                        if (isUpper) partsToApply.push('top');
                        else partsToApply.push('bottom');
                    }
                    if (surfaces.L) {
                        if (isUpper) partsToApply.push('bottom');
                        else partsToApply.push('top');
                    }
                    if (surfaces.M) {
                        if (isLeftSideScreen) partsToApply.push('right');
                        else partsToApply.push('left');
                    }
                    if (surfaces.D) {
                        if (isLeftSideScreen) partsToApply.push('left');
                        else partsToApply.push('right');
                    }

                    for (var p = 0; p < partsToApply.length; p++) {
                        var partName = partsToApply[p];
                        var partCoord = tooth[partName];
                        if (!partCoord) continue;

                        var vertices = [];
                        for (var vk in partCoord) {
                            vertices.push(partCoord[vk]);
                        }
                        var polygon = new Polygon(vertices, { fillStyle: 'rgba(55, 55, 55, 0.2)' });
                        polygon.name = partName;
                        polygon.pos = toothNum + '-' + partName.charAt(0).toUpperCase();

                        var surfGeom = convertGeom(polygon, mode);
                        if (!this.geometry[key]) this.geometry[key] = [];
                        this.geometry[key].push(surfGeom);
                    }
                    continue;
                }

                // Fallback: whole-tooth condition
                if (typeToMode[cType]) {
                    var fallbackGeom = convertGeom({ vertices: wholeVerts, pos: String(toothNum) }, typeToMode[cType]);
                    if (!this.geometry[key]) this.geometry[key] = [];
                    this.geometry[key].push(fallbackGeom);
                }
            }
        }

        this.redraw();
    }

    Odontogram.prototype.getGeometryData = function() {
        var teethMap = {};
        var allTeethObj = [];
        for (var tk in this.teeth) {
            if (this.teeth.hasOwnProperty(tk)) {
                var toothObj = this.teeth[tk];
                var tn = parseInt(toothObj.num, 10);
                if (!isNaN(tn) && !teethMap[tn]) {
                    allTeethObj.push(toothObj);
                    teethMap[tn] = {
                        tooth: tn,
                        status: "normal",
                        conditions: []
                    };
                }
            }
        }

        var bridgeConditions = [];

        for (var keyCoord in this.geometry) {
            var geoms = this.geometry[keyCoord];
            if (!geoms || geoms.length === 0) continue;
            
            var current_num = NaN;
            if (this.teeth[keyCoord]) {
                current_num = parseInt(this.teeth[keyCoord].num, 10);
            } else {
                var sampleX = 0, sampleY = 0;
                if (geoms[0].vertices && geoms[0].vertices.length > 0) {
                    sampleX = parseFloat(geoms[0].vertices[0].x);
                    sampleY = parseFloat(geoms[0].vertices[0].y);
                } else if (geoms[0].startVert && geoms[0].startVert[0]) {
                    sampleX = parseFloat(geoms[0].startVert[0].x);
                    sampleY = parseFloat(geoms[0].startVert[0].y);
                }
                for (var i = 0; i < allTeethObj.length; i++) {
                    var bt = allTeethObj[i];
                    if (sampleX >= bt.x1 - 5 && sampleX <= bt.x2 + 5 && sampleY >= bt.y1 - 5 && sampleY <= bt.y2 + 5) {
                        current_num = parseInt(bt.num, 10);
                        break;
                    }
                }
            }

            if (isNaN(current_num) || !teethMap[current_num]) continue;
            var targetTooth = teethMap[current_num];

            for (var i = 0; i < geoms.length; i++) {
                var g = geoms[i];
                if (!g || !g.name) continue;
                var name = g.name;

                if (['NON', 'UNE', 'PRE', 'ANO', 'RRX'].indexOf(name) !== -1) {
                    targetTooth.status = name;
                    continue;
                }
                if (name === 'MIS') {
                    targetTooth.status = 'MIS';
                    targetTooth.conditions.push({ type: "EXTRACTION" });
                    continue;
                }
                if (name === 'IPX' || name === 'PRD_FLD' || name === 'FRM_ACR') {
                    targetTooth.conditions.push({ type: name });
                    continue;
                }
                if (name === 'CFR') {
                    targetTooth.conditions.push({ 
                        type: "CFR", 
                        surfaces: {"M": false, "O": false, "D": false, "V": false, "L": false},
                        note: "Cracked tooth symbol (#)"
                    });
                    continue;
                }
                if (name.indexOf('ARROW') !== -1) {
                    var dir = name.replace('ARROW_', '');
                    var mapDir = {
                        'TOP_LEFT': 'Top_Left',
                        'TOP_RIGHT': 'Top_Right',
                        'BOTTOM_LEFT': 'Left',
                        'BOTTOM_RIGHT': 'Right',
                        'TOP_TURN_LEFT': 'Top_Turn_L',
                        'TOP_TURN_RIGHT': 'Top_Turn_R',
                        'BOTTOM_TURN_LEFT': 'Bot_Turn_L',
                        'BOTTOM_TURN_RIGHT': 'Bot_Turn_R'
                    };
                    targetTooth.conditions.push({
                        type: "ARROW",
                        direction: mapDir[dir] || dir
                    });
                    continue;
                }
                if (name === 'BRIDGE') {
                    var startToothNum = NaN;
                    if (g.startVert && g.startVert[0]) {
                        var sx = parseFloat(g.startVert[0].x);
                        var sy = parseFloat(g.startVert[0].y);
                        for (var j = 0; j < allTeethObj.length; j++) {
                            var b = allTeethObj[j];
                            if (sx >= b.x1 - 5 && sx <= b.x2 + 5 && sy >= b.y1 - 5 && sy <= b.y2 + 5) {
                                startToothNum = parseInt(b.num, 10);
                                break;
                            }
                        }
                    }
                    if (!isNaN(startToothNum)) {
                        bridgeConditions.push({
                            start: startToothNum,
                            end: current_num
                        });
                    }
                    continue;
                }

                if (!targetTooth._surfaceConditions) targetTooth._surfaceConditions = {};
                if (!targetTooth._surfaceConditions[name]) {
                    targetTooth._surfaceConditions[name] = {
                        "M": false, "O": false, "D": false, "V": false, "L": false
                    };
                }

                var surfaces = targetTooth._surfaceConditions[name];
                var quadrant = Math.floor(current_num / 10);
                var isUpper = [1, 2, 5, 6].indexOf(quadrant) !== -1;
                var isLower = [3, 4, 7, 8].indexOf(quadrant) !== -1;
                var isLeftSideScreen = [1, 4, 5, 8].indexOf(quadrant) !== -1; 

                var part = "Whole";
                if (g.pos) {
                    var partsStr = g.pos.split('-');
                    if (partsStr.length > 1) part = partsStr[1];
                }

                if (part === "Whole") {
                    surfaces["M"] = true; surfaces["O"] = true; surfaces["D"] = true; surfaces["V"] = true; surfaces["L"] = true;
                } else {
                    if (part === 'M' || part === 'C') {
                        surfaces["O"] = true;
                    }
                    if (part === 'T') {
                        if (isUpper) surfaces["V"] = true;
                        else if (isLower) surfaces["L"] = true;
                    } else if (part === 'B') {
                        if (isUpper) surfaces["L"] = true;
                        else if (isLower) surfaces["V"] = true;
                    }
                    if (part === 'R') {
                        if (isLeftSideScreen) surfaces["M"] = true;
                        else surfaces["D"] = true;
                    } else if (part === 'L') {
                        if (isLeftSideScreen) surfaces["D"] = true;
                        else surfaces["M"] = true;
                    }
                }
            }
        }

        for (var tn in teethMap) {
            var tm = teethMap[tn];
            if (tm._surfaceConditions) {
                for (var ctype in tm._surfaceConditions) {
                    tm.conditions.push({
                        type: ctype,
                        surfaces: tm._surfaceConditions[ctype]
                    });
                }
                delete tm._surfaceConditions;
            }
        }

        for (var b = 0; b < bridgeConditions.length; b++) {
            var bridge = bridgeConditions[b];
            var tStart = undefined, tEnd = undefined;
            for (var j = 0; j < allTeethObj.length; j++) {
                if (parseInt(allTeethObj[j].num, 10) === bridge.start) tStart = allTeethObj[j];
                if (parseInt(allTeethObj[j].num, 10) === bridge.end) tEnd = allTeethObj[j];
            }
            if (tStart && tEnd) {
                var minX = Math.min(tStart.cx, tEnd.cx);
                var maxX = Math.max(tStart.cx, tEnd.cx);
                var rowCy = tStart.cy;
                var spanTeeth = [];
                for (var j = 0; j < allTeethObj.length; j++) {
                    var tz = allTeethObj[j];
                    if (Math.abs(tz.cy - rowCy) < 30 && tz.cx >= minX - 5 && tz.cx <= maxX + 5) {
                        spanTeeth.push(parseInt(tz.num, 10));
                    }
                }
                var spanObjs = allTeethObj.filter(function(tz) { return spanTeeth.indexOf(parseInt(tz.num, 10)) !== -1; });
                spanObjs.sort(function(a, b) { return a.cx - b.cx; });
                var spanNums = spanObjs.map(function(tz) { return parseInt(tz.num, 10); });
                for (var j = 0; j < spanNums.length; j++) {
                    var tNum = spanNums[j];
                    var role = (tNum === bridge.start || tNum === bridge.end) ? "abutment" : "pontic";
                    if (teethMap[tNum]) {
                        teethMap[tNum].conditions.push({
                            type: "BRIDGE",
                            role: role,
                            span: spanNums
                        });
                    }
                }
            }
        }

        var teethArray = [];
        var sortedKeys = Object.keys(teethMap).map(function(k) { return parseInt(k, 10); });
        sortedKeys.sort(function(a, b) { 
             // To ensure a natural flow 11-18, 21-28, 51-55...
             return a - b; 
        });
        for (var i = 0; i < sortedKeys.length; i++) {
            teethArray.push(teethMap[sortedKeys[i]]);
        }

        var d = new Date();
        var dateString = d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0');

        return {
            odontogram: {
                system: "FDI",
                version: "2.0",
                recorded_at: dateString,
                surface_map: {
                    "M": "Mesial",
                    "O": "Occlusal",
                    "D": "Distal",
                    "V": "Vestibular",
                    "L": "Lingual"
                },
                teeth: teethArray
            }
        }; 
    }

// Exports
export { Odontogram };
export {
    ODONTOGRAM_MODE_HAPUS, ODONTOGRAM_MODE_DEFAULT, ODONTOGRAM_MODE_AMF,
    ODONTOGRAM_MODE_COF, ODONTOGRAM_MODE_FIS, ODONTOGRAM_MODE_NVT,
    ODONTOGRAM_MODE_RCT, ODONTOGRAM_MODE_NON, ODONTOGRAM_MODE_UNE,
    ODONTOGRAM_MODE_PRE, ODONTOGRAM_MODE_ANO, ODONTOGRAM_MODE_CARIES,
    ODONTOGRAM_MODE_CFR, ODONTOGRAM_MODE_FMC, ODONTOGRAM_MODE_POC,
    ODONTOGRAM_MODE_RRX, ODONTOGRAM_MODE_MIS, ODONTOGRAM_MODE_IPX,
    ODONTOGRAM_MODE_FRM_ACR, ODONTOGRAM_MODE_BRIDGE,
    ODONTOGRAM_MODE_ARROW_TOP_LEFT, ODONTOGRAM_MODE_ARROW_TOP_RIGHT,
    ODONTOGRAM_MODE_ARROW_TOP_TURN_LEFT, ODONTOGRAM_MODE_ARROW_TOP_TURN_RIGHT,
    ODONTOGRAM_MODE_ARROW_BOTTOM_LEFT, ODONTOGRAM_MODE_ARROW_BOTTOM_RIGHT,
    ODONTOGRAM_MODE_ARROW_BOTTOM_TURN_LEFT, ODONTOGRAM_MODE_ARROW_BOTTOM_TURN_RIGHT
};
