/* BasketLab v1.0 · Rig atlet 2D berbasis Forward Kinematics (panjang segmen konstan) */
(function (root) {
  "use strict";

  var LEN = {
    torso: 74,
    thigh: 62,
    shin: 62,
    upperArm: 54,
    foreArm: 48,
    ballR: 25,
    floorY: 328,
    soleOffset: 16
  };

  var RAD = Math.PI / 180;

  function stepPt(x, y, length, deg) {
    return [x + length * Math.cos(deg * RAD), y + length * Math.sin(deg * RAD)];
  }

  function lerp(a, b, f) {
    return a + (b - a) * f;
  }

  function dist(a, b) {
    var dx = b[0] - a[0];
    var dy = b[1] - a[1];
    return Math.sqrt(dx * dx + dy * dy);
  }

  /*
   * Sudut dalam derajat: 0 = kanan (+x), 90 = bawah (+y), -90 = atas (-y).
   * Setiap pose memiliki 4 keyframe (index 0..3) untuk 4 fase teknik.
   */
  var KEYFRAMES = {
    dribbling: [
      // Fase 1: Siap
      {
        hipX: 204, hipLift: 0, torsoDeg: -80, headTilt: 0,
        backThigh: 112, backShin: 102, frontThigh: 62, frontShin: 94,
        farSh: 42, farElb: -18, nearSh: 36, nearElb: 14, wristDeg: 10,
        ballMode: "hand", ballDx: 10, ballDy: 26, ballRot: -18
      },
      // Fase 2: Dorong
      {
        hipX: 206, hipLift: 8, torsoDeg: -74, headTilt: -5,
        backThigh: 116, backShin: 106, frontThigh: 58, frontShin: 96,
        farSh: 46, farElb: -14, nearSh: 52, nearElb: 54, wristDeg: 32,
        ballMode: "dribbleDrop", ballX: 306, ballY: 248, ballRot: 28
      },
      // Fase 3: Pantul (bola tepat menyentuh lantai: FLOOR_Y - ballR = 303)
      {
        hipX: 206, hipLift: 10, torsoDeg: -73, headTilt: -6,
        backThigh: 116, backShin: 108, frontThigh: 58, frontShin: 96,
        farSh: 110, farElb: 12, nearSh: 50, nearElb: 48, wristDeg: 24,
        ballMode: "dribbleBounce", ballX: 306, ballY: LEN.floorY - LEN.ballR, ballRot: 115
      },
      // Fase 4: Kendalikan
      {
        hipX: 204, hipLift: 2, torsoDeg: -79, headTilt: -1,
        backThigh: 112, backShin: 102, frontThigh: 62, frontShin: 94,
        farSh: 44, farElb: -18, nearSh: 34, nearElb: 8, wristDeg: 4,
        ballMode: "hand", ballDx: 10, ballDy: 26, ballRot: 210
      }
    ],
    passing: [
      // Fase 1: Siap
      {
        hipX: 168, hipLift: 2, torsoDeg: -82, headTilt: 0,
        backThigh: 112, backShin: 100, frontThigh: 68, frontShin: 92,
        farSh: 38, farElb: -18, nearSh: 42, nearElb: -14, wristDeg: -38,
        ballMode: "between", ballX: 244, ballY: 146, ballRot: -12
      },
      // Fase 2: Langkah
      {
        hipX: 186, hipLift: 7, torsoDeg: -76, headTilt: -4,
        backThigh: 122, backShin: 114, frontThigh: 54, frontShin: 92,
        farSh: 26, farElb: -12, nearSh: 30, nearElb: -8, wristDeg: -30,
        ballMode: "between", ballX: 268, ballY: 148, ballRot: 8
      },
      // Fase 3: Lepas
      {
        hipX: 196, hipLift: 8, torsoDeg: -73, headTilt: -6,
        backThigh: 128, backShin: 118, frontThigh: 52, frontShin: 92,
        farSh: 2, farElb: 4, nearSh: 6, nearElb: 2, wristDeg: 18,
        ballMode: "release", ballX: 322, ballY: 146, ballRot: 95
      },
      // Fase 4: Akhiri (ibu jari mengarah ke bawah, bola tiba di sasaran)
      {
        hipX: 198, hipLift: 7, torsoDeg: -73, headTilt: -6,
        backThigh: 128, backShin: 118, frontThigh: 52, frontShin: 92,
        farSh: 0, farElb: 6, nearSh: 4, nearElb: 8, wristDeg: 58,
        ballMode: "passFlight", ballX: 500, ballY: 146, ballRot: 280
      }
    ],
    shooting: [
      // Fase 1: Seimbang
      {
        hipX: 188, hipLift: 12, torsoDeg: -82, headTilt: -6,
        backThigh: 116, backShin: 100, frontThigh: 58, frontShin: 96,
        farSh: 26, farElb: -28, nearSh: 32, nearElb: -24, wristDeg: -32,
        ballMode: "between", ballX: 256, ballY: 152, ballRot: -15
      },
      // Fase 2: Bidik
      {
        hipX: 190, hipLift: 8, torsoDeg: -84, headTilt: -14,
        backThigh: 112, backShin: 98, frontThigh: 64, frontShin: 94,
        farSh: -20, farElb: -72, nearSh: -12, nearElb: -84, wristDeg: -68,
        ballMode: "shootAim", ballX: 266, ballY: 76, ballRot: 20
      },
      // Fase 3: Lepas (tangan pendamping berhenti mendorong)
      {
        hipX: 194, hipLift: 0, torsoDeg: -86, headTilt: -18,
        backThigh: 104, backShin: 96, frontThigh: 76, frontShin: 92,
        farSh: -30, farElb: -44, nearSh: -58, nearElb: -56, wristDeg: -20,
        ballMode: "shootRelease", ballX: 294, ballY: 42, ballRot: 120
      },
      // Fase 4: Gerak lanjutan (pergelangan melentik, lintasan parabola ke ring)
      {
        hipX: 195, hipLift: 0, torsoDeg: -86, headTilt: -16,
        backThigh: 104, backShin: 96, frontThigh: 76, frontShin: 92,
        farSh: -18, farElb: -24, nearSh: -52, nearElb: -48, wristDeg: 54,
        ballMode: "shootArc", ballX: 492, ballY: 116, ballRot: 320
      }
    ]
  };

  function computeState(techId, tRaw) {
    var frames = KEYFRAMES[techId] || KEYFRAMES.dribbling;
    var t = Math.max(0, Math.min(3, tRaw));
    var idx = Math.min(2, Math.floor(t));
    var f = t - idx;
    var a = frames[idx];
    var b = frames[idx + 1];

    var torsoDeg = lerp(a.torsoDeg, b.torsoDeg, f);
    var headTilt = lerp(a.headTilt, b.headTilt, f);
    var backThigh = lerp(a.backThigh, b.backThigh, f);
    var backShin = lerp(a.backShin, b.backShin, f);
    var frontThigh = lerp(a.frontThigh, b.frontThigh, f);
    var frontShin = lerp(a.frontShin, b.frontShin, f);
    var farSh = lerp(a.farSh, b.farSh, f);
    var farElb = lerp(a.farElb, b.farElb, f);
    var nearSh = lerp(a.nearSh, b.nearSh, f);
    var nearElb = lerp(a.nearElb, b.nearElb, f);
    var wristDeg = lerp(a.wristDeg, b.wristDeg, f);

    // Hitung posisi hip secara vertikal agar kaki terendah selalu menapak tepat di lantai
    var bKneeDy = LEN.thigh * Math.sin(backThigh * RAD);
    var bAnkDy = bKneeDy + LEN.shin * Math.sin(backShin * RAD);
    var fKneeDy = LEN.thigh * Math.sin(frontThigh * RAD);
    var fAnkDy = fKneeDy + LEN.shin * Math.sin(frontShin * RAD);
    var maxLegDrop = Math.max(bAnkDy, fAnkDy);
    var ankleFloorY = LEN.floorY - LEN.soleOffset;

    var hipX = lerp(a.hipX, b.hipX, f);
    var hipY = ankleFloorY - maxLegDrop;

    var hip = [hipX, hipY];
    var hipBack = [hipX - 10, hipY - 2];
    var hipFront = [hipX + 10, hipY];

    var backKnee = stepPt(hipBack[0], hipBack[1], LEN.thigh, backThigh);
    var backAnkle = stepPt(backKnee[0], backKnee[1], LEN.shin, backShin);
    var frontKnee = stepPt(hipFront[0], hipFront[1], LEN.thigh, frontThigh);
    var frontAnkle = stepPt(frontKnee[0], frontKnee[1], LEN.shin, frontShin);

    var shoulderMid = stepPt(hip[0], hip[1], LEN.torso, torsoDeg);
    var farShoulder = [shoulderMid[0] + 14, shoulderMid[1] + 5];
    var nearShoulder = [shoulderMid[0] + 2, shoulderMid[1] + 8];

    var farElbow = stepPt(farShoulder[0], farShoulder[1], LEN.upperArm, farSh);
    var farHand = stepPt(farElbow[0], farElbow[1], LEN.foreArm, farElb);

    var nearElbow = stepPt(nearShoulder[0], nearShoulder[1], LEN.upperArm, nearSh);
    var nearHand = stepPt(nearElbow[0], nearElbow[1], LEN.foreArm, nearElb);

    // Posisi bola & rotasi per teknik (menggunakan nilai t kontinu agar tidak ada lonjakan pada t=1 atau t=2)
    var ballX, ballY, ballRot;
    if (techId === "dribbling") {
      var bounceX = 306;
      var floorBallY = LEN.floorY - LEN.ballR; // 303
      var hBallX = nearHand[0] + 8;
      var hBallY = Math.min(floorBallY, nearHand[1] + 26);

      if (t <= 1) {
        // Fase 1 -> 2 (Siap -> Dorong): bola masih tepat di bawah tangan
        ballX = lerp(hBallX, bounceX, t * 0.65);
        ballY = Math.min(floorBallY, hBallY);
      } else if (t <= 2) {
        // Fase 2 -> 3 (Dorong -> Pantul): bola turun dan tepat menyentuh lantai pada t = 2
        var uDown = t - 1;
        var st1 = frames[1];
        var sMid1 = stepPt(st1.hipX, ankleFloorY - Math.max(LEN.thigh * Math.sin(st1.backThigh * RAD) + LEN.shin * Math.sin(st1.backShin * RAD), LEN.thigh * Math.sin(st1.frontThigh * RAD) + LEN.shin * Math.sin(st1.frontShin * RAD)), LEN.torso, st1.torsoDeg);
        var sh1 = [sMid1[0] + 2, sMid1[1] + 8];
        var elb1 = stepPt(sh1[0], sh1[1], LEN.upperArm, st1.nearSh);
        var hand1 = stepPt(elb1[0], elb1[1], LEN.foreArm, st1.nearElb);
        var startDropX = lerp(hand1[0] + 8, bounceX, 0.65);
        var startDropY = Math.min(floorBallY, hand1[1] + 26);
        ballX = lerp(startDropX, bounceX, uDown);
        ballY = Math.min(floorBallY, lerp(startDropY, floorBallY, uDown * uDown));
      } else {
        // Fase 3 -> 4 (Pantul -> Kendalikan): bola memantul kembali ke tangan
        var uUp = t - 2;
        var easeOut = 1 - (1 - uUp) * (1 - uUp);
        ballX = lerp(bounceX, hBallX, easeOut);
        ballY = Math.min(floorBallY, lerp(floorBallY, hBallY, easeOut));
      }
      ballRot = lerp(a.ballRot, b.ballRot, f);
    } else if (techId === "passing") {
      if (t < 2) {
        ballX = nearHand[0] + 20;
        ballY = nearHand[1] - 4;
      } else {
        // Lepas mulus dari ujung jari pada t = 2 menuju sasaran dada (500, 146)
        var pFrame2 = frames[2];
        var pMaxDrop2 = Math.max(
          LEN.thigh * Math.sin(pFrame2.backThigh * RAD) + LEN.shin * Math.sin(pFrame2.backShin * RAD),
          LEN.thigh * Math.sin(pFrame2.frontThigh * RAD) + LEN.shin * Math.sin(pFrame2.frontShin * RAD)
        );
        var pShoulder2 = stepPt(pFrame2.hipX, ankleFloorY - pMaxDrop2, LEN.torso, pFrame2.torsoDeg);
        var pElb2 = stepPt(pShoulder2[0] + 2, pShoulder2[1] + 8, LEN.upperArm, pFrame2.nearSh);
        var pHand2 = stepPt(pElb2[0], pElb2[1], LEN.foreArm, pFrame2.nearElb);
        var pStartX = pHand2[0] + 20;
        var pStartY = pHand2[1] - 4;
        var uPass = t - 2;
        ballX = lerp(pStartX, 500, uPass);
        ballY = lerp(pStartY, 146, uPass) - 10 * uPass * (1 - uPass);
      }
      ballRot = lerp(a.ballRot, b.ballRot, f);
    } else {
      // Shooting: lepas mulus dari ujung jari penembak lalu melengkung parabola ke ring (492, 116)
      var sFrame2 = frames[2];
      var sMaxDrop2 = Math.max(
        LEN.thigh * Math.sin(sFrame2.backThigh * RAD) + LEN.shin * Math.sin(sFrame2.backShin * RAD),
        LEN.thigh * Math.sin(sFrame2.frontThigh * RAD) + LEN.shin * Math.sin(sFrame2.frontShin * RAD)
      );
      var sShoulder2 = stepPt(sFrame2.hipX, ankleFloorY - sMaxDrop2, LEN.torso, sFrame2.torsoDeg);
      var sElb2 = stepPt(sShoulder2[0] + 2, sShoulder2[1] + 8, LEN.upperArm, sFrame2.nearSh);
      var sHand2 = stepPt(sElb2[0], sElb2[1], LEN.foreArm, sFrame2.nearElb);
      var relX = sHand2[0] + 18;
      var relY = Math.max(42, sHand2[1] - 8);

      if (t < 2) {
        ballX = nearHand[0] + 18;
        ballY = Math.max(42, nearHand[1] - 8);
      } else {
        var uShot = t - 2;
        ballX = lerp(relX, 492, uShot);
        ballY = lerp(relY, 116, uShot) - 110 * uShot * (1 - uShot);
      }
      ballRot = lerp(a.ballRot, b.ballRot, f);
    }

    // Clamp agar bola tidak pernah menembus lantai
    ballY = Math.min(LEN.floorY - LEN.ballR, ballY);

    return {
      techId: techId,
      t: t,
      phase: Math.min(3, Math.round(t)),
      torsoDeg: torsoDeg,
      headTilt: headTilt,
      hip: hip,
      hipBack: hipBack,
      hipFront: hipFront,
      backKnee: backKnee,
      backAnkle: backAnkle,
      frontKnee: frontKnee,
      frontAnkle: frontAnkle,
      shoulderMid: shoulderMid,
      farShoulder: farShoulder,
      farElbow: farElbow,
      farHand: farHand,
      nearShoulder: nearShoulder,
      nearElbow: nearElbow,
      nearHand: nearHand,
      wristDeg: wristDeg,
      ballX: ballX,
      ballY: ballY,
      ballRot: ballRot
    };
  }

  function limbSvg(points, width, color) {
    var pts = points.map(function (p) { return p[0].toFixed(1) + "," + p[1].toFixed(1); }).join(" ");
    return (
      '<polyline points="' + pts + '" fill="none" stroke-linecap="round" stroke-linejoin="round" stroke-width="' + (width + 4) + '" stroke="#12161c"/>' +
      '<polyline points="' + pts + '" fill="none" stroke-linecap="round" stroke-linejoin="round" stroke-width="' + width + '" stroke="' + color + '"/>'
    );
  }

  function shoeSvg(ankle, fillColor) {
    return (
      '<g transform="translate(' + ankle[0].toFixed(1) + " " + ankle[1].toFixed(1) + ')">' +
      '<path d="M-12 2L-8 -12L12 -10L11 5" fill="#eee9df"/>' +
      '<path d="M-12 2L12 1L22 8L36 11L38 17H-16Z" fill="' + fillColor + '" stroke="#11151d" stroke-width="2.6"/>' +
      '<path d="M-16 15.5H38" stroke="#f7eeee" stroke-width="4.5"/>' +
      '<path d="M6 5L14 11M14 5L21 10" stroke="#171b21" stroke-width="2.2"/>' +
      "</g>"
    );
  }

  function ballSvg(x, y, rot) {
    var scale = LEN.ballR / 31;
    return (
      '<g transform="translate(' + x.toFixed(1) + " " + y.toFixed(1) + ") scale(" + scale.toFixed(3) + ") rotate(" + rot.toFixed(1) + ')" stroke="#3e1e08" stroke-width="2.8">' +
      '<circle r="31" fill="#ff8528"/>' +
      '<path d="M-29 -8A31 31 0 0 0 30 8Q7 35 -29 -8" fill="#e24c12" stroke="none"/>' +
      '<path d="M-31 0H31M0 -31V31M-19 -24Q7 0 -19 24M19 -24Q-7 0 19 24" fill="none"/>' +
      "</g>"
    );
  }

  function handSvg(hand, wristDeg, isFar) {
    var fill = isFar ? "#c87148" : "#ef9e68";
    var line = isFar ? "#7e3d21" : "#9c4c2d";
    return (
      '<g transform="translate(' + hand[0].toFixed(1) + " " + hand[1].toFixed(1) + ") rotate(" + wristDeg.toFixed(1) + ')">' +
      '<path d="M-6 -5Q6 -9 13 -4L25 2Q29 8 20 6L10 3L0 7L-6 4Z" fill="' + fill + '" stroke="#151922" stroke-width="2"/>' +
      '<path d="M6 -1L20 3" stroke="' + line + '" stroke-width="1.8"/>' +
      "</g>"
    );
  }

  function renderSvg(techId, tRaw) {
    var st = computeState(techId, tRaw);
    var d = techId === "dribbling";
    var p = techId === "passing";
    var s = techId === "shooting";

    var propSvg = "";
    if (d) {
      var shadowRatio = Math.max(0.45, Math.min(1.0, (st.ballY - 120) / (LEN.floorY - LEN.ballR - 120)));
      propSvg =
        '<path d="M306 168V296 M294 282L306 296L318 282" stroke="#ff953e" stroke-width="2.6" stroke-dasharray="6 5" fill="none" opacity=".82"/>' +
        '<ellipse cx="306" cy="' + (LEN.floorY + 1) + '" rx="' + (25 * shadowRatio).toFixed(1) + '" ry="' + (5.5 * shadowRatio).toFixed(1) + '" fill="#080a0e" opacity="' + (0.35 + 0.5 * shadowRatio).toFixed(2) + '"/>';
    } else if (p) {
      propSvg =
        '<g fill="none" stroke="#ffaf64" stroke-width="2.8" opacity=".92">' +
        '<circle cx="500" cy="146" r="40"/>' +
        '<circle cx="500" cy="146" r="26"/>' +
        '<circle cx="500" cy="146" r="10" fill="#ff862e" fill-opacity=".28"/>' +
        '<path stroke-dasharray="5 7" d="M292 146H460"/>' +
        "</g>" +
        '<text x="500" y="208" text-anchor="middle" fill="#bfc5cf" font-family="DM,sans-serif" font-size="12" font-weight="700">SASARAN DADA</text>';
    } else if (s) {
      var sRef = computeState("shooting", 2);
      var relPx = sRef.ballX.toFixed(1);
      var relPy = sRef.ballY.toFixed(1);
      var arcCx = ((sRef.ballX + 492) / 2).toFixed(1);
      var arcCy = ((sRef.ballY + 116) / 2 - 55).toFixed(1);
      propSvg =
        '<g stroke-linecap="round" fill="none">' +
        '<path d="M542 36V158" stroke="#b9c5d3" stroke-width="9"/>' +
        '<path d="M460 120L474 168H516L530 120M464 134L500 168M474 122L518 162M498 122L526 146M526 134L492 168M516 122L472 162M492 122L466 146" stroke="#a5b2be" stroke-width="2"/>' +
        '<path d="M454 119H542" stroke="#ff862e" stroke-width="7"/>' +
        '<path d="M' + relPx + " " + relPy + "Q" + arcCx + " " + arcCy + ' 492 116" stroke="#ff862e" stroke-dasharray="6 7" stroke-width="2.2" opacity=".88"/>' +
        "</g>";
    }

    var bodyAngle = st.torsoDeg + 80;
    var torsoTransform = "translate(" + st.hip[0].toFixed(1) + " " + st.hip[1].toFixed(1) + ") rotate(" + bodyAngle.toFixed(1) + ")";
    var headTransform = "translate(" + st.shoulderMid[0].toFixed(1) + " " + (st.shoulderMid[1] - 16).toFixed(1) + ") rotate(" + st.headTilt.toFixed(1) + ")";

    var labelMap = {
      dribbling: "Ilustrasi animasi dribbling: menggiring bola di tempat",
      passing: "Ilustrasi animasi passing: operan dada ke sasaran",
      shooting: "Ilustrasi animasi shooting: tembakan jarak dekat menuju ring"
    };

    var patternId = "court-grid-" + techId;

    return (
      '<svg viewBox="0 0 600 360" role="img" aria-label="' + (labelMap[techId] || "Ilustrasi teknik basket") + '">' +
      "<defs>" +
      '<pattern id="' + patternId + '" width="40" height="40" patternUnits="userSpaceOnUse">' +
      '<path d="M40 0H0V40" fill="none" stroke="#ffffff" stroke-opacity=".045"/>' +
      "</pattern></defs>" +
      '<path fill="url(#' + patternId + ')" d="M0 0H600V360H0Z"/>' +
      '<g stroke="#59626f" fill="none" opacity=".62">' +
      '<path d="M0 284H600M0 ' + LEN.floorY + 'H600M152 284L70 360M448 284L530 360"/>' +
      '<ellipse cx="300" cy="' + LEN.floorY + '" rx="215" ry="22"/>' +
      '<path d="M300 284V360"/>' +
      "</g>" +
      propSvg +
      '<ellipse cx="' + st.hip[0].toFixed(1) + '" cy="' + (LEN.floorY + 2) + '" rx="96" ry="8" fill="#090c12" opacity=".65"/>' +
      // Kaki belakang
      limbSvg([st.hipBack, st.backKnee, st.backAnkle], 23, "#ba6a46") +
      shoeSvg(st.backAnkle, "#e46a20") +
      // Lengan belakang
      limbSvg([st.farShoulder, st.farElbow, st.farHand], 16, "#bb6741") +
      handSvg(st.farHand, p ? st.wristDeg * 0.85 : s && st.t >= 2 ? -10 : st.wristDeg * 0.5, true) +
      // Kaki depan
      limbSvg([st.hipFront, st.frontKnee, st.frontAnkle], 25, "#ee9d65") +
      shoeSvg(st.frontAnkle, "#ff862e") +
      // Torso & celana (terpusat di titik hip agar selalu menyatu dengan kaki)
      '<g transform="' + torsoTransform + '" stroke="#151922" stroke-width="2.8" stroke-linejoin="round">' +
      '<path d="M-34 -18L24 -12L36 22L6 34L-18 14L-38 20Z" fill="#10141b"/>' +
      '<path d="M-30 12L4 22M12 4L28 20" stroke="#ff882c" stroke-width="4.5" stroke-linecap="round"/>' +
      '<path d="M-14 -78Q4 -84 22 -74L18 -40L24 -8Q-10 -6 -32 -18L-24 -52Z" fill="#fb7922"/>' +
      '<path d="M-24 -52L-8 -58L-16 -24L2 -6L-32 -18Z" fill="#ce4b14" stroke="none"/>' +
      '<path d="M-12 -78Q4 -64 20 -73" stroke="#191e26" stroke-width="5" fill="none"/>' +
      '<path d="M-2 -44L14 -39L2 -33" fill="#ffb055" stroke="none"/>' +
      "</g>" +
      // Kepala (pandangan ke depan)
      '<g transform="' + headTransform + '" stroke="#151922" stroke-width="2.8" stroke-linejoin="round">' +
      '<rect x="-8" y="-12" width="18" height="22" rx="6" fill="#cd754b"/>' +
      '<path d="M-10 -12L-4 -38L26 -38L32 -16L36 -6L29 -4L24 10Q16 14 2 6L-10 -4Z" fill="#f2a16a"/>' +
      '<path d="M-8 -4L-18 -14L-16 -26Q-24 -34 -14 -38Q-14 -48 -2 -46Q2 -54 14 -48Q28 -54 32 -42Q42 -42 38 -32Q42 -24 29 -24L12 -26L4 -10L0 -14Z" fill="#111419"/>' +
      '<path d="M-8 -6Q-16 -16 -6 -18L-1 -12" fill="#e58d58"/>' +
      '<path d="M16 -20L26 -18M22 -14L24 -12M19 -2L26 -2" stroke="#151922" stroke-width="2.4" stroke-linecap="round"/>' +
      "</g>" +
      // Bola (ditempatkan di antara lengan belakang dan lengan depan agar pegangan terlihat alami)
      ballSvg(st.ballX, st.ballY, st.ballRot) +
      // Lengan depan & tangan
      limbSvg([st.nearShoulder, st.nearElbow, st.nearHand], 18, "#e89861") +
      handSvg(st.nearHand, st.wristDeg, false) +
      "</svg>"
    );
  }

  function getMetrics(techId, tRaw) {
    var st = computeState(techId, tRaw);
    return {
      techId: techId,
      t: st.t,
      phase: st.phase,
      upperArmLenNear: dist(st.nearShoulder, st.nearElbow),
      foreArmLenNear: dist(st.nearElbow, st.nearHand),
      upperArmLenFar: dist(st.farShoulder, st.farElbow),
      foreArmLenFar: dist(st.farElbow, st.farHand),
      thighLenFront: dist(st.hipFront, st.frontKnee),
      shinLenFront: dist(st.frontKnee, st.frontAnkle),
      ballX: st.ballX,
      ballY: st.ballY,
      ballBottom: st.ballY + LEN.ballR,
      floorY: LEN.floorY,
      handX: st.nearHand[0],
      handY: st.nearHand[1],
      backAnkleY: st.backAnkle[1],
      frontAnkleY: st.frontAnkle[1]
    };
  }

  root.BasketLab = root.BasketLab || {};
  root.BasketLab.Pose = {
    LEN: LEN,
    renderSvg: renderSvg,
    getMetrics: getMetrics
  };
})(window);
