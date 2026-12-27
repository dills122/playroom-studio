// Portable Layout Lab projects. Each value can be opened as JSON.
globalThis.PlayroomStarters = {
  "orbit": {
    "format": "playroom-connected",
    "version": 1,
    "title": "Planet Play",
    "parameter": "Tilt",
    "value": 23,
    "selected": null,
    "wide": {
      "width": 1000,
      "height": 580,
      "layers": [
        {
          "type": "art",
          "key": "sky",
          "label": "Star field",
          "x": 500,
          "y": 290,
          "width": 1000,
          "height": 580,
          "svg": "<path transform=\"translate(85 150) scale(1.33)\" fill=\"white\" stroke=\"var(--blue)\" d=\"M0-18Q1-1 14 0Q1 1 0 18Q-1 1-14 0Q-1-1 0-18Z\"/><path transform=\"translate(851 453) scale(1.13)\" fill=\"white\" stroke=\"var(--blue)\" d=\"M0-18Q1-1 14 0Q1 1 0 18Q-1 1-14 0Q-1-1 0-18Z\"/><path transform=\"translate(883 435) scale(0.6)\" fill=\"white\" stroke=\"var(--blue)\" d=\"M0-18Q1-1 14 0Q1 1 0 18Q-1 1-14 0Q-1-1 0-18Z\"/><path transform=\"translate(392 478) scale(0.73)\" fill=\"white\" stroke=\"var(--blue)\" d=\"M0-18Q1-1 14 0Q1 1 0 18Q-1 1-14 0Q-1-1 0-18Z\"/><path transform=\"translate(630 98) scale(0.67)\" fill=\"white\" stroke=\"var(--blue)\" d=\"M0-18Q1-1 14 0Q1 1 0 18Q-1 1-14 0Q-1-1 0-18Z\"/><circle cx=\"115\" cy=\"140\" r=\"4\" fill=\"white\"/><circle cx=\"114\" cy=\"493\" r=\"6\" fill=\"white\"/><circle cx=\"893\" cy=\"96\" r=\"5\" fill=\"white\"/><circle cx=\"675\" cy=\"447\" r=\"4\" fill=\"white\"/>"
        },
        {
          "key": "system",
          "type": "group",
          "label": "system",
          "x": 500,
          "y": 290,
          "bind": {
            "angle": [
              -19.5,
              19.5
            ]
          }
        },
        {
          "type": "art",
          "key": "rings",
          "label": "Inner rings",
          "x": 500,
          "y": 290,
          "width": 1000,
          "height": 580,
          "svg": "<g transform=\"translate(500 290) rotate(0) scale(1)\"><ellipse stroke-width=\"1.7\" stroke-dasharray=\"7 8\" cx=\"0\" cy=\"0\" rx=\"362\" ry=\"211\" fill=\"none\" stroke=\"currentColor\"/><g transform=\"translate(0 0) rotate(-9) scale(1)\"><ellipse cx=\"0\" cy=\"0\" rx=\"480\" ry=\"66.7\" fill=\"none\" stroke=\"var(--blue)\"/></g><circle cx=\"0\" cy=\"211\" r=\"5\" fill=\"white\"/></g>",
          "parent": "system"
        },
        {
          "key": "orbit",
          "type": "track",
          "kind": "orbit",
          "label": "orbit",
          "x": 500,
          "y": 290,
          "width": 750,
          "height": 446,
          "parent": "system"
        },
        {
          "type": "art",
          "key": "globe",
          "label": "Planet Play",
          "x": 500,
          "y": 290,
          "width": 306,
          "height": 306,
          "svg": "<g transform=\"translate(0 0) rotate(0) scale(1)\"><g stroke=\"currentColor\" fill=\"none\" stroke-width=\"3\">\n  <circle cx=\"154\" cy=\"156\" r=\"146\" fill=\"var(--ink)\"/>\n  <circle cx=\"150\" cy=\"150\" r=\"146\" fill=\"white\"/>\n  <g stroke-width=\"1.8\" transform=\"rotate(13 150 150)\">\n  <ellipse cx=\"150\" cy=\"150\" rx=\"44\" ry=\"146\"/><ellipse cx=\"150\" cy=\"150\" rx=\"95\" ry=\"146\"/><ellipse cx=\"150\" cy=\"150\" rx=\"131\" ry=\"146\"/>\n  <g transform=\"translate(150 150) scale(1 -1)\"><path d=\"M-146 0Q0 30 146 0M-134 58Q0 107 134 58M-99 107Q0 152 99 107\"/></g><g transform=\"translate(150 150) scale(1 1)\"><path d=\"M-146 0Q0 30 146 0M-134 58Q0 107 134 58M-99 107Q0 152 99 107\"/></g>\n  </g></g></g>",
          "readout": true,
          "fontSize": 55,
          "angle": -8
        },
        {
          "key": "planet0",
          "type": "control",
          "label": "Games",
          "x": 0,
          "y": 0,
          "width": 158,
          "height": 68,
          "track": "orbit",
          "parent": "system",
          "upright": true,
          "angle": -4,
          "shape": "box",
          "radius": 34,
          "svg": "<g color=\"currentColor\" stroke=\"currentColor\" stroke-width=\"1.75\" fill=\"none\" transform=\"translate(17.18 18) scale(1.33)\"><path d=\"M7 6h10q3 0 4 5l1 6q0 4-4 2l-3-3H9l-3 3q-4 2-4-2l1-6q1-5 4-5ZM6 11h4M8 9v4M16 12h.2m2-2h.2M12 6V3h3\"/></g>",
          "caption": "Games",
          "captionX": 97.17,
          "captionY": 34,
          "fontSize": 23
        },
        {
          "key": "planet1",
          "type": "control",
          "label": "Movies",
          "x": 0,
          "y": 0,
          "width": 158,
          "height": 79,
          "track": "orbit",
          "parent": "system",
          "upright": true,
          "angle": 7,
          "shape": "ellipse",
          "radius": 16,
          "svg": "<g color=\"currentColor\" stroke=\"currentColor\" stroke-width=\"1.75\" fill=\"none\" transform=\"translate(17.18 23.5) scale(1.33)\"><rect x=\"2\" y=\"4\" width=\"20\" height=\"16\" rx=\"3\"/><path d=\"M10 9v6l5-3Z\" fill=\"currentColor\"/></g>",
          "caption": "Movies",
          "captionX": 97.17,
          "captionY": 39.5,
          "fontSize": 23
        },
        {
          "key": "planet2",
          "type": "control",
          "label": "Music",
          "x": 0,
          "y": 0,
          "width": 158,
          "height": 68,
          "track": "orbit",
          "parent": "system",
          "upright": true,
          "angle": -6,
          "shape": "box",
          "radius": 16,
          "svg": "<g color=\"currentColor\" stroke=\"currentColor\" stroke-width=\"1.75\" fill=\"none\" transform=\"translate(17.18 18) scale(1.33)\"><path d=\"M9 17V6l11-3v12M9 10l11-3\"/><ellipse cx=\"6\" cy=\"17.5\" rx=\"3\" ry=\"2.5\"/><ellipse cx=\"17\" cy=\"15\" rx=\"3\" ry=\"2.5\"/></g>",
          "caption": "Music",
          "captionX": 97.17,
          "captionY": 34,
          "fontSize": 23
        },
        {
          "key": "planet3",
          "type": "control",
          "label": "Photos",
          "x": 0,
          "y": 0,
          "width": 158,
          "height": 68,
          "track": "orbit",
          "parent": "system",
          "upright": true,
          "angle": 5,
          "shape": "box",
          "radius": 34,
          "svg": "<g color=\"currentColor\" stroke=\"currentColor\" stroke-width=\"1.75\" fill=\"none\" transform=\"translate(17.18 18) scale(1.33)\"><path d=\"M6 7H3q-1 0-1 2v9q0 2 2 2h16q2 0 2-2V9q0-2-2-2h-3l-2-3H9L7 7Z\"/><circle cx=\"12\" cy=\"13\" r=\"4\"/><path d=\"M18 10h.3\"/></g>",
          "caption": "Photos",
          "captionX": 97.17,
          "captionY": 34,
          "fontSize": 23
        },
        {
          "key": "planet4",
          "type": "control",
          "label": "Mail",
          "x": 0,
          "y": 0,
          "width": 158,
          "height": 79,
          "track": "orbit",
          "parent": "system",
          "upright": true,
          "angle": -4,
          "shape": "ellipse",
          "radius": 16,
          "svg": "<g color=\"currentColor\" stroke=\"currentColor\" stroke-width=\"1.75\" fill=\"none\" transform=\"translate(17.18 23.5) scale(1.33)\"><rect x=\"2\" y=\"5\" width=\"20\" height=\"15\" rx=\"2\"/><path d=\"m3 6 9 8 9-8M3 19l6-7m12 7-6-7\"/></g>",
          "caption": "Mail",
          "captionX": 97.17,
          "captionY": 39.5,
          "fontSize": 23
        },
        {
          "key": "planet5",
          "type": "control",
          "label": "Draw",
          "x": 0,
          "y": 0,
          "width": 158,
          "height": 68,
          "track": "orbit",
          "parent": "system",
          "upright": true,
          "angle": 6,
          "shape": "box",
          "radius": 34,
          "svg": "<g color=\"currentColor\" stroke=\"currentColor\" stroke-width=\"1.75\" fill=\"none\" transform=\"translate(17.18 18) scale(1.33)\"><path d=\"m3 21 1-6L17 2q1-1 3 1t2 3L9 19Zm11-16 5 5M4 15l5 4m-2-3L17 7\"/></g>",
          "caption": "Draw",
          "captionX": 97.17,
          "captionY": 34,
          "fontSize": 23
        },
        {
          "key": "planet6",
          "type": "control",
          "label": "Club",
          "x": 0,
          "y": 0,
          "width": 103,
          "height": 103,
          "track": "orbit",
          "parent": "system",
          "upright": true,
          "angle": -8,
          "shape": "circle",
          "radius": 16,
          "svg": "<g color=\"currentColor\" stroke=\"currentColor\" stroke-width=\"1.75\" fill=\"none\" transform=\"translate(35.5 19.02) scale(1.33)\"><path d=\"M5 10A7 7 0 0 1 19 10v5q0 5-7 5t-7-5Zm7-7V1M1 11h4m14 0h4M9 15q3 3 6 0\"/><circle cx=\"9\" cy=\"11\" r=\".7\"/><circle cx=\"15\" cy=\"11\" r=\".7\"/></g>",
          "caption": "Club",
          "captionX": 51.5,
          "captionY": 73.13,
          "fontSize": 23
        },
        {
          "key": "planet7",
          "type": "control",
          "label": "Comics",
          "x": 0,
          "y": 0,
          "width": 158,
          "height": 68,
          "track": "orbit",
          "parent": "system",
          "upright": true,
          "angle": 5,
          "shape": "box",
          "radius": 16,
          "svg": "<g color=\"currentColor\" stroke=\"currentColor\" stroke-width=\"1.75\" fill=\"none\" transform=\"translate(17.18 18) scale(1.33)\"><path d=\"M3 5q3-3 12-2 7 1 7 8t-12 7l-6 4 1-6Q-1 12 3 5Z\"/><path d=\"M7 11h.2m4.5 0h.2m4.5 0h.2\"/></g>",
          "caption": "Comics",
          "captionX": 97.17,
          "captionY": 34,
          "fontSize": 23
        }
      ]
    },
    "tall": {
      "width": 520,
      "height": 775,
      "layers": [
        {
          "type": "art",
          "key": "sky",
          "label": "Star field",
          "x": 260,
          "y": 387.5,
          "width": 520,
          "height": 775,
          "svg": "<path transform=\"translate(39 266) scale(0.87)\" fill=\"white\" stroke=\"var(--blue)\" d=\"M0-18Q1-1 14 0Q1 1 0 18Q-1 1-14 0Q-1-1 0-18Z\"/><path transform=\"translate(472 511) scale(1.07)\" fill=\"white\" stroke=\"var(--blue)\" d=\"M0-18Q1-1 14 0Q1 1 0 18Q-1 1-14 0Q-1-1 0-18Z\"/><circle cx=\"445\" cy=\"212\" r=\"4\" fill=\"white\"/><circle cx=\"58\" cy=\"550\" r=\"4\" fill=\"white\"/>"
        },
        {
          "key": "system",
          "type": "group",
          "label": "system",
          "x": 260,
          "y": 387.5,
          "bind": {
            "angle": [
              -9,
              9
            ]
          }
        },
        {
          "type": "art",
          "key": "rings",
          "label": "Inner rings",
          "x": 260,
          "y": 387.5,
          "width": 520,
          "height": 775,
          "svg": "<g transform=\"translate(260 387.5) rotate(0) scale(1)\"><ellipse stroke-width=\"1.7\" stroke-dasharray=\"7 8\" cx=\"0\" cy=\"0\" rx=\"177\" ry=\"290\" fill=\"none\" stroke=\"currentColor\"/><g transform=\"translate(0 0) rotate(107) scale(1)\"><ellipse cx=\"0\" cy=\"0\" rx=\"249.6\" ry=\"89.125\" fill=\"none\" stroke=\"var(--blue)\"/></g><circle cx=\"0\" cy=\"290\" r=\"5\" fill=\"white\"/></g>",
          "parent": "system"
        },
        {
          "key": "orbit",
          "type": "track",
          "kind": "orbit",
          "label": "orbit",
          "x": 260,
          "y": 387.5,
          "width": 380,
          "height": 604,
          "parent": "system"
        },
        {
          "type": "art",
          "key": "globe",
          "label": "Planet Play",
          "x": 260,
          "y": 387.5,
          "width": 246,
          "height": 246,
          "svg": "<g transform=\"translate(0 0) rotate(0) scale(0.8)\"><g stroke=\"currentColor\" fill=\"none\" stroke-width=\"3\">\n  <circle cx=\"154\" cy=\"156\" r=\"146\" fill=\"var(--ink)\"/>\n  <circle cx=\"150\" cy=\"150\" r=\"146\" fill=\"white\"/>\n  <g stroke-width=\"1.8\" transform=\"rotate(13 150 150)\">\n  <ellipse cx=\"150\" cy=\"150\" rx=\"44\" ry=\"146\"/><ellipse cx=\"150\" cy=\"150\" rx=\"95\" ry=\"146\"/><ellipse cx=\"150\" cy=\"150\" rx=\"131\" ry=\"146\"/>\n  <g transform=\"translate(150 150) scale(1 -1)\"><path d=\"M-146 0Q0 30 146 0M-134 58Q0 107 134 58M-99 107Q0 152 99 107\"/></g><g transform=\"translate(150 150) scale(1 1)\"><path d=\"M-146 0Q0 30 146 0M-134 58Q0 107 134 58M-99 107Q0 152 99 107\"/></g>\n  </g></g></g>",
          "readout": true,
          "fontSize": 43,
          "angle": -8
        },
        {
          "key": "planet0",
          "type": "control",
          "label": "Games",
          "x": 0,
          "y": 0,
          "width": 133,
          "height": 68,
          "track": "orbit",
          "parent": "system",
          "upright": true,
          "angle": -4,
          "shape": "box",
          "radius": 34,
          "svg": "<g color=\"currentColor\" stroke=\"currentColor\" stroke-width=\"1.75\" fill=\"none\" transform=\"translate(14.43 20.5) scale(1.125)\"><path d=\"M7 6h10q3 0 4 5l1 6q0 4-4 2l-3-3H9l-3 3q-4 2-4-2l1-6q1-5 4-5ZM6 11h4M8 9v4M16 12h.2m2-2h.2M12 6V3h3\"/></g>",
          "caption": "Games",
          "captionX": 81.795,
          "captionY": 34,
          "fontSize": 20
        },
        {
          "key": "planet1",
          "type": "control",
          "label": "Movies",
          "x": 0,
          "y": 0,
          "width": 133,
          "height": 79,
          "track": "orbit",
          "parent": "system",
          "upright": true,
          "angle": 7,
          "shape": "ellipse",
          "radius": 16,
          "svg": "<g color=\"currentColor\" stroke=\"currentColor\" stroke-width=\"1.75\" fill=\"none\" transform=\"translate(14.43 26) scale(1.125)\"><rect x=\"2\" y=\"4\" width=\"20\" height=\"16\" rx=\"3\"/><path d=\"M10 9v6l5-3Z\" fill=\"currentColor\"/></g>",
          "caption": "Movies",
          "captionX": 81.795,
          "captionY": 39.5,
          "fontSize": 20
        },
        {
          "key": "planet2",
          "type": "control",
          "label": "Music",
          "x": 0,
          "y": 0,
          "width": 85,
          "height": 85,
          "track": "orbit",
          "parent": "system",
          "upright": true,
          "angle": -6,
          "shape": "circle",
          "radius": 16,
          "svg": "<g color=\"currentColor\" stroke=\"currentColor\" stroke-width=\"1.75\" fill=\"none\" transform=\"translate(29 15.4) scale(1.125)\"><path d=\"M9 17V6l11-3v12M9 10l11-3\"/><ellipse cx=\"6\" cy=\"17.5\" rx=\"3\" ry=\"2.5\"/><ellipse cx=\"17\" cy=\"15\" rx=\"3\" ry=\"2.5\"/></g>",
          "caption": "Music",
          "captionX": 42.5,
          "captionY": 60.35,
          "fontSize": 20
        },
        {
          "key": "planet3",
          "type": "control",
          "label": "Photos",
          "x": 0,
          "y": 0,
          "width": 133,
          "height": 68,
          "track": "orbit",
          "parent": "system",
          "upright": true,
          "angle": 5,
          "shape": "box",
          "radius": 34,
          "svg": "<g color=\"currentColor\" stroke=\"currentColor\" stroke-width=\"1.75\" fill=\"none\" transform=\"translate(14.43 20.5) scale(1.125)\"><path d=\"M6 7H3q-1 0-1 2v9q0 2 2 2h16q2 0 2-2V9q0-2-2-2h-3l-2-3H9L7 7Z\"/><circle cx=\"12\" cy=\"13\" r=\"4\"/><path d=\"M18 10h.3\"/></g>",
          "caption": "Photos",
          "captionX": 81.795,
          "captionY": 34,
          "fontSize": 20
        },
        {
          "key": "planet4",
          "type": "control",
          "label": "Mail",
          "x": 0,
          "y": 0,
          "width": 133,
          "height": 79,
          "track": "orbit",
          "parent": "system",
          "upright": true,
          "angle": -4,
          "shape": "ellipse",
          "radius": 16,
          "svg": "<g color=\"currentColor\" stroke=\"currentColor\" stroke-width=\"1.75\" fill=\"none\" transform=\"translate(14.43 26) scale(1.125)\"><rect x=\"2\" y=\"5\" width=\"20\" height=\"15\" rx=\"2\"/><path d=\"m3 6 9 8 9-8M3 19l6-7m12 7-6-7\"/></g>",
          "caption": "Mail",
          "captionX": 81.795,
          "captionY": 39.5,
          "fontSize": 20
        },
        {
          "key": "planet5",
          "type": "control",
          "label": "Draw",
          "x": 0,
          "y": 0,
          "width": 133,
          "height": 68,
          "track": "orbit",
          "parent": "system",
          "upright": true,
          "angle": 6,
          "shape": "box",
          "radius": 34,
          "svg": "<g color=\"currentColor\" stroke=\"currentColor\" stroke-width=\"1.75\" fill=\"none\" transform=\"translate(14.43 20.5) scale(1.125)\"><path d=\"m3 21 1-6L17 2q1-1 3 1t2 3L9 19Zm11-16 5 5M4 15l5 4m-2-3L17 7\"/></g>",
          "caption": "Draw",
          "captionX": 81.795,
          "captionY": 34,
          "fontSize": 20
        },
        {
          "key": "planet6",
          "type": "control",
          "label": "Club",
          "x": 0,
          "y": 0,
          "width": 85,
          "height": 85,
          "track": "orbit",
          "parent": "system",
          "upright": true,
          "angle": -8,
          "shape": "circle",
          "radius": 16,
          "svg": "<g color=\"currentColor\" stroke=\"currentColor\" stroke-width=\"1.75\" fill=\"none\" transform=\"translate(29 15.4) scale(1.125)\"><path d=\"M5 10A7 7 0 0 1 19 10v5q0 5-7 5t-7-5Zm7-7V1M1 11h4m14 0h4M9 15q3 3 6 0\"/><circle cx=\"9\" cy=\"11\" r=\".7\"/><circle cx=\"15\" cy=\"11\" r=\".7\"/></g>",
          "caption": "Club",
          "captionX": 42.5,
          "captionY": 60.35,
          "fontSize": 20
        },
        {
          "key": "planet7",
          "type": "control",
          "label": "Comics",
          "x": 0,
          "y": 0,
          "width": 133,
          "height": 68,
          "track": "orbit",
          "parent": "system",
          "upright": true,
          "angle": 5,
          "shape": "box",
          "radius": 16,
          "svg": "<g color=\"currentColor\" stroke=\"currentColor\" stroke-width=\"1.75\" fill=\"none\" transform=\"translate(14.43 20.5) scale(1.125)\"><path d=\"M3 5q3-3 12-2 7 1 7 8t-12 7l-6 4 1-6Q-1 12 3 5Z\"/><path d=\"M7 11h.2m4.5 0h.2m4.5 0h.2\"/></g>",
          "caption": "Comics",
          "captionX": 81.795,
          "captionY": 34,
          "fontSize": 20
        }
      ]
    }
  },
  "lift": {
    "format": "playroom-connected",
    "version": 1,
    "title": "Sky Lift",
    "parameter": "Sag",
    "value": 65,
    "selected": "item2",
    "wide": {
      "width": 1000,
      "height": 580,
      "layers": [
        {
          "type": "art",
          "key": "valley",
          "label": "Mountain valley",
          "x": 500,
          "y": 290,
          "width": 1000,
          "height": 580,
          "svg": "<g transform=\"translate(195 85) rotate(-5) scale(1)\"><text x=\"0\" y=\"0\" text-anchor=\"middle\" stroke=\"none\" font-family=\"Fredoka,sans-serif\" font-weight=\"700\" fill=\"currentColor\" font-size=\"65\" color=\"currentColor\">Sky Lift</text><path d=\"M-109.2 12q109.2-6 218.4 2l-24 5\" fill=\"none\" stroke=\"var(--blue)\" stroke-width=\"4\"/></g><path d=\"M6 546L230 407l58 50L580 377l70 72L860 405L995 546Z\" fill=\"white\" stroke=\"currentColor\" stroke-width=\"3\"/><path d=\"M538 403l17 6 21-11 15 13 9-8\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"3\"/><g transform=\"translate(40 538) rotate(0) scale(0.6)\"><path d=\"M0 0v-24m-16 9 16-39 16 39Z\" fill=\"white\" stroke=\"currentColor\" stroke-width=\"3\"/></g><g transform=\"translate(155 538) rotate(0) scale(1)\"><path d=\"M0 0v-24m-16 9 16-39 16 39Z\" fill=\"white\" stroke=\"currentColor\" stroke-width=\"3\"/></g><g transform=\"translate(270 538) rotate(0) scale(1.4)\"><path d=\"M0 0v-24m-16 9 16-39 16 39Z\" fill=\"white\" stroke=\"currentColor\" stroke-width=\"3\"/></g><g transform=\"translate(385 538) rotate(0) scale(0.8)\"><path d=\"M0 0v-24m-16 9 16-39 16 39Z\" fill=\"white\" stroke=\"currentColor\" stroke-width=\"3\"/></g><g transform=\"translate(500 538) rotate(0) scale(1.2)\"><path d=\"M0 0v-24m-16 9 16-39 16 39Z\" fill=\"white\" stroke=\"currentColor\" stroke-width=\"3\"/></g><g transform=\"translate(615 538) rotate(0) scale(0.6)\"><path d=\"M0 0v-24m-16 9 16-39 16 39Z\" fill=\"white\" stroke=\"currentColor\" stroke-width=\"3\"/></g><g transform=\"translate(730 538) rotate(0) scale(1)\"><path d=\"M0 0v-24m-16 9 16-39 16 39Z\" fill=\"white\" stroke=\"currentColor\" stroke-width=\"3\"/></g><g transform=\"translate(845 538) rotate(0) scale(1.4)\"><path d=\"M0 0v-24m-16 9 16-39 16 39Z\" fill=\"white\" stroke=\"currentColor\" stroke-width=\"3\"/></g><g transform=\"translate(960 538) rotate(0) scale(0.8)\"><path d=\"M0 0v-24m-16 9 16-39 16 39Z\" fill=\"white\" stroke=\"currentColor\" stroke-width=\"3\"/></g><g transform=\"translate(700 446.6) rotate(0) scale(0.61)\"><path d=\"M-61 14Q-85-17-51-18C-56-57 15-72 21-24Q42-33 49-9Q82-7 69 14Z\" fill=\"white\" stroke=\"currentColor\" stroke-width=\"3\"/></g><g transform=\"translate(510 168.2) rotate(0) scale(0.43)\"><path d=\"M-61 14Q-85-17-51-18C-56-57 15-72 21-24Q42-33 49-9Q82-7 69 14Z\" fill=\"white\" stroke=\"currentColor\" stroke-width=\"3\"/></g><path transform=\"translate(340 440.8) scale(0.87)\" fill=\"white\" stroke=\"var(--blue)\" d=\"M0-18Q1-1 14 0Q1 1 0 18Q-1 1-14 0Q-1-1 0-18Z\"/><path d=\"M79 543 L93 137.6 h14 L121 543Z\" fill=\"white\" stroke=\"currentColor\" stroke-width=\"3\"/><rect x=\"60\" y=\"124.6\" width=\"80\" height=\"14\" rx=\"4\" fill=\"var(--tint)\" stroke=\"currentColor\"/><path d=\"M879 543 L893 33.2 h14 L921 543Z\" fill=\"white\" stroke=\"currentColor\" stroke-width=\"3\"/><rect x=\"860\" y=\"20.2\" width=\"80\" height=\"14\" rx=\"4\" fill=\"var(--tint)\" stroke=\"currentColor\"/>"
        },
        {
          "key": "cable",
          "type": "track",
          "kind": "trail",
          "label": "cable",
          "x": 500,
          "y": 290,
          "width": 1000,
          "height": 580,
          "curve": [
            [
              100,
              135.6
            ],
            [
              330,
              106.6
            ],
            [
              670,
              48.6
            ],
            [
              900,
              31.2
            ]
          ],
          "bind": {
            "sag": [
              17.4,
              237.8
            ]
          },
          "stroke": 5
        },
        {
          "type": "connector",
          "key": "hook0",
          "label": "hook0",
          "from": "item0",
          "to": "item0",
          "kind": "straight",
          "fy": -79,
          "ty": -34,
          "stroke": 5
        },
        {
          "type": "connector",
          "key": "hook1",
          "label": "hook1",
          "from": "item1",
          "to": "item1",
          "kind": "straight",
          "fy": -79,
          "ty": -34,
          "stroke": 5
        },
        {
          "type": "connector",
          "key": "hook2",
          "label": "hook2",
          "from": "item2",
          "to": "item2",
          "kind": "straight",
          "fy": -79,
          "ty": -34,
          "stroke": 5
        },
        {
          "type": "connector",
          "key": "hook3",
          "label": "hook3",
          "from": "item3",
          "to": "item3",
          "kind": "straight",
          "fy": -79,
          "ty": -34,
          "stroke": 5
        },
        {
          "type": "connector",
          "key": "hook4",
          "label": "hook4",
          "from": "item4",
          "to": "item4",
          "kind": "straight",
          "fy": -79,
          "ty": -34,
          "stroke": 5
        },
        {
          "key": "item0",
          "type": "control",
          "label": "Village",
          "x": 0,
          "y": 79,
          "width": 112,
          "height": 100,
          "track": "cable",
          "radius": 27,
          "svg": "<circle cx=\"56\" cy=\"-29\" r=\"8\" fill=\"var(--face)\" stroke=\"currentColor\" stroke-width=\"3\"/><g transform=\"translate(0 0) rotate(0) scale(1)\"><rect x=\"13\" y=\"16\" width=\"86\" height=\"42\" rx=\"13\" fill=\"white\" stroke=\"currentColor\"/><g color=\"currentColor\" stroke=\"currentColor\" stroke-width=\"1.75\" fill=\"none\" transform=\"translate(39 20) scale(1.42)\"><path d=\"M3 20 14 3m7 17L10 3M1 20h22m-15 0 4-7 4 7\"/></g><text x=\"56\" y=\"84\" text-anchor=\"middle\" stroke=\"none\" font-family=\"Fredoka,sans-serif\" font-weight=\"700\" fill=\"currentColor\" font-size=\"24\" color=\"currentColor\">01</text></g>"
        },
        {
          "key": "item1",
          "type": "control",
          "label": "Ridge",
          "x": 0,
          "y": 79,
          "width": 112,
          "height": 100,
          "track": "cable",
          "radius": 27,
          "svg": "<circle cx=\"56\" cy=\"-29\" r=\"8\" fill=\"var(--face)\" stroke=\"currentColor\" stroke-width=\"3\"/><g transform=\"translate(0 0) rotate(0) scale(1)\"><rect x=\"13\" y=\"16\" width=\"86\" height=\"42\" rx=\"13\" fill=\"white\" stroke=\"currentColor\"/><g color=\"currentColor\" stroke=\"currentColor\" stroke-width=\"1.75\" fill=\"none\" transform=\"translate(39 20) scale(1.42)\"><path d=\"M12 21v-6Q3 16 3 6q9 0 9 9 0-11 9-12 0 9-9 10m-6 8h12\"/></g><text x=\"56\" y=\"84\" text-anchor=\"middle\" stroke=\"none\" font-family=\"Fredoka,sans-serif\" font-weight=\"700\" fill=\"currentColor\" font-size=\"24\" color=\"currentColor\">02</text></g>"
        },
        {
          "key": "item2",
          "type": "control",
          "label": "Glacier",
          "x": 0,
          "y": 79,
          "width": 112,
          "height": 100,
          "track": "cable",
          "radius": 27,
          "svg": "<circle cx=\"56\" cy=\"-29\" r=\"8\" fill=\"var(--face)\" stroke=\"currentColor\" stroke-width=\"3\"/><g transform=\"translate(0 0) rotate(0) scale(1)\"><rect x=\"13\" y=\"16\" width=\"86\" height=\"42\" rx=\"13\" fill=\"white\" stroke=\"currentColor\"/><g color=\"currentColor\" stroke=\"currentColor\" stroke-width=\"1.75\" fill=\"none\" transform=\"translate(39 20) scale(1.42)\"><path d=\"M1 20 10 4l5 9 3-5 5 12Zm6-11 3 2 2-3M5 20v-1\"/></g><text x=\"56\" y=\"84\" text-anchor=\"middle\" stroke=\"none\" font-family=\"Fredoka,sans-serif\" font-weight=\"700\" fill=\"currentColor\" font-size=\"24\" color=\"currentColor\">03</text></g>"
        },
        {
          "key": "item3",
          "type": "control",
          "label": "Lookout",
          "x": 0,
          "y": 79,
          "width": 112,
          "height": 100,
          "track": "cable",
          "radius": 27,
          "svg": "<circle cx=\"56\" cy=\"-29\" r=\"8\" fill=\"var(--face)\" stroke=\"currentColor\" stroke-width=\"3\"/><g transform=\"translate(0 0) rotate(0) scale(1)\"><rect x=\"13\" y=\"16\" width=\"86\" height=\"42\" rx=\"13\" fill=\"white\" stroke=\"currentColor\"/><g color=\"currentColor\" stroke=\"currentColor\" stroke-width=\"1.75\" fill=\"none\" transform=\"translate(39 20) scale(1.42)\"><circle cx=\"12\" cy=\"12\" r=\"5\"/><path d=\"M12 1v3m0 16v3M1 12h3m16 0h3M4 4l2 2m12 12 2 2M4 20l2-2M18 6l2-2\"/></g><text x=\"56\" y=\"84\" text-anchor=\"middle\" stroke=\"none\" font-family=\"Fredoka,sans-serif\" font-weight=\"700\" fill=\"currentColor\" font-size=\"24\" color=\"currentColor\">04</text></g>"
        },
        {
          "key": "item4",
          "type": "control",
          "label": "Summit",
          "x": 0,
          "y": 79,
          "width": 112,
          "height": 100,
          "track": "cable",
          "radius": 27,
          "svg": "<circle cx=\"56\" cy=\"-29\" r=\"8\" fill=\"var(--face)\" stroke=\"currentColor\" stroke-width=\"3\"/><g transform=\"translate(0 0) rotate(0) scale(1)\"><rect x=\"13\" y=\"16\" width=\"86\" height=\"42\" rx=\"13\" fill=\"white\" stroke=\"currentColor\"/><g color=\"currentColor\" stroke=\"currentColor\" stroke-width=\"1.75\" fill=\"none\" transform=\"translate(39 20) scale(1.42)\"><path d=\"M5 22V3q4-3 8 0t8 0v10q-4 3-8 0t-8 0M2 22h6\"/></g><text x=\"56\" y=\"84\" text-anchor=\"middle\" stroke=\"none\" font-family=\"Fredoka,sans-serif\" font-weight=\"700\" fill=\"currentColor\" font-size=\"24\" color=\"currentColor\">05</text></g>"
        }
      ]
    },
    "tall": {
      "width": 520,
      "height": 775,
      "layers": [
        {
          "type": "art",
          "key": "valley",
          "label": "Mountain valley",
          "x": 260,
          "y": 387.5,
          "width": 520,
          "height": 775,
          "svg": "<g transform=\"translate(155 116) rotate(-5) scale(1)\"><text x=\"0\" y=\"0\" text-anchor=\"middle\" stroke=\"none\" font-family=\"Fredoka,sans-serif\" font-weight=\"700\" fill=\"currentColor\" font-size=\"53\" color=\"currentColor\">Sky Lift</text><path d=\"M-89.04 12q89.04-6 178.08 2l-24 5\" fill=\"none\" stroke=\"var(--blue)\" stroke-width=\"4\"/></g><path d=\"M6 741L119.6 602l58 50L301.6 572l70 72L447.2 600L515 741Z\" fill=\"white\" stroke=\"currentColor\" stroke-width=\"3\"/><path d=\"M259.6 598l17 6 21-11 15 13 9-8\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"3\"/><g transform=\"translate(40 733) rotate(0) scale(0.6)\"><path d=\"M0 0v-24m-16 9 16-39 16 39Z\" fill=\"white\" stroke=\"currentColor\" stroke-width=\"3\"/></g><g transform=\"translate(95 733) rotate(0) scale(1)\"><path d=\"M0 0v-24m-16 9 16-39 16 39Z\" fill=\"white\" stroke=\"currentColor\" stroke-width=\"3\"/></g><g transform=\"translate(150 733) rotate(0) scale(1.4)\"><path d=\"M0 0v-24m-16 9 16-39 16 39Z\" fill=\"white\" stroke=\"currentColor\" stroke-width=\"3\"/></g><g transform=\"translate(205 733) rotate(0) scale(0.8)\"><path d=\"M0 0v-24m-16 9 16-39 16 39Z\" fill=\"white\" stroke=\"currentColor\" stroke-width=\"3\"/></g><g transform=\"translate(260 733) rotate(0) scale(1.2)\"><path d=\"M0 0v-24m-16 9 16-39 16 39Z\" fill=\"white\" stroke=\"currentColor\" stroke-width=\"3\"/></g><g transform=\"translate(315 733) rotate(0) scale(0.6)\"><path d=\"M0 0v-24m-16 9 16-39 16 39Z\" fill=\"white\" stroke=\"currentColor\" stroke-width=\"3\"/></g><g transform=\"translate(370 733) rotate(0) scale(1)\"><path d=\"M0 0v-24m-16 9 16-39 16 39Z\" fill=\"white\" stroke=\"currentColor\" stroke-width=\"3\"/></g><g transform=\"translate(425 733) rotate(0) scale(1.4)\"><path d=\"M0 0v-24m-16 9 16-39 16 39Z\" fill=\"white\" stroke=\"currentColor\" stroke-width=\"3\"/></g><g transform=\"translate(480 733) rotate(0) scale(0.8)\"><path d=\"M0 0v-24m-16 9 16-39 16 39Z\" fill=\"white\" stroke=\"currentColor\" stroke-width=\"3\"/></g><g transform=\"translate(364 596.75) rotate(0) scale(0.61)\"><path d=\"M-61 14Q-85-17-51-18C-56-57 15-72 21-24Q42-33 49-9Q82-7 69 14Z\" fill=\"white\" stroke=\"currentColor\" stroke-width=\"3\"/></g><g transform=\"translate(265.2 224.75) rotate(0) scale(0.43)\"><path d=\"M-61 14Q-85-17-51-18C-56-57 15-72 21-24Q42-33 49-9Q82-7 69 14Z\" fill=\"white\" stroke=\"currentColor\" stroke-width=\"3\"/></g><path transform=\"translate(176.8 589) scale(0.87)\" fill=\"white\" stroke=\"var(--blue)\" d=\"M0-18Q1-1 14 0Q1 1 0 18Q-1 1-14 0Q-1-1 0-18Z\"/><path d=\"M51.8 738 L65.8 411.25 h14 L93.8 738Z\" fill=\"white\" stroke=\"currentColor\" stroke-width=\"3\"/><rect x=\"32.8\" y=\"398.25\" width=\"80\" height=\"14\" rx=\"4\" fill=\"var(--tint)\" stroke=\"currentColor\"/><path d=\"M426.2 738 L440.2 39.25 h14 L468.2 738Z\" fill=\"white\" stroke=\"currentColor\" stroke-width=\"3\"/><rect x=\"407.2\" y=\"26.25\" width=\"80\" height=\"14\" rx=\"4\" fill=\"var(--tint)\" stroke=\"currentColor\"/>"
        },
        {
          "key": "cable",
          "type": "track",
          "kind": "trail",
          "label": "cable",
          "x": 260,
          "y": 387.5,
          "width": 520,
          "height": 775,
          "curve": [
            [
              72.8,
              409.25
            ],
            [
              145.6,
              339.5
            ],
            [
              343.2,
              68.25
            ],
            [
              447.2,
              37.25
            ]
          ],
          "bind": {
            "sag": [
              147,
              287
            ]
          },
          "stroke": 5
        },
        {
          "type": "connector",
          "key": "hook0",
          "label": "hook0",
          "from": "item0",
          "to": "item0",
          "kind": "straight",
          "fy": -79,
          "ty": -34,
          "stroke": 5
        },
        {
          "type": "connector",
          "key": "hook1",
          "label": "hook1",
          "from": "item1",
          "to": "item1",
          "kind": "straight",
          "fy": -79,
          "ty": -34,
          "stroke": 5
        },
        {
          "type": "connector",
          "key": "hook2",
          "label": "hook2",
          "from": "item2",
          "to": "item2",
          "kind": "straight",
          "fy": -79,
          "ty": -34,
          "stroke": 5
        },
        {
          "type": "connector",
          "key": "hook3",
          "label": "hook3",
          "from": "item3",
          "to": "item3",
          "kind": "straight",
          "fy": -79,
          "ty": -34,
          "stroke": 5
        },
        {
          "type": "connector",
          "key": "hook4",
          "label": "hook4",
          "from": "item4",
          "to": "item4",
          "kind": "straight",
          "fy": -79,
          "ty": -34,
          "stroke": 5
        },
        {
          "key": "item0",
          "type": "control",
          "label": "Village",
          "x": 0,
          "y": 79,
          "width": 93,
          "height": 86,
          "track": "cable",
          "radius": 27,
          "svg": "<circle cx=\"46.5\" cy=\"-36\" r=\"8\" fill=\"var(--face)\" stroke=\"currentColor\" stroke-width=\"3\"/><g transform=\"translate(0 0) rotate(0) scale(0.83)\"><rect x=\"13\" y=\"16\" width=\"86\" height=\"42\" rx=\"13\" fill=\"white\" stroke=\"currentColor\"/><g color=\"currentColor\" stroke=\"currentColor\" stroke-width=\"1.75\" fill=\"none\" transform=\"translate(39 20) scale(1.42)\"><path d=\"M3 20 14 3m7 17L10 3M1 20h22m-15 0 4-7 4 7\"/></g><text x=\"56\" y=\"84\" text-anchor=\"middle\" stroke=\"none\" font-family=\"Fredoka,sans-serif\" font-weight=\"700\" fill=\"currentColor\" font-size=\"24\" color=\"currentColor\">01</text></g>"
        },
        {
          "key": "item1",
          "type": "control",
          "label": "Ridge",
          "x": 0,
          "y": 79,
          "width": 93,
          "height": 86,
          "track": "cable",
          "radius": 27,
          "svg": "<circle cx=\"46.5\" cy=\"-36\" r=\"8\" fill=\"var(--face)\" stroke=\"currentColor\" stroke-width=\"3\"/><g transform=\"translate(0 0) rotate(0) scale(0.83)\"><rect x=\"13\" y=\"16\" width=\"86\" height=\"42\" rx=\"13\" fill=\"white\" stroke=\"currentColor\"/><g color=\"currentColor\" stroke=\"currentColor\" stroke-width=\"1.75\" fill=\"none\" transform=\"translate(39 20) scale(1.42)\"><path d=\"M12 21v-6Q3 16 3 6q9 0 9 9 0-11 9-12 0 9-9 10m-6 8h12\"/></g><text x=\"56\" y=\"84\" text-anchor=\"middle\" stroke=\"none\" font-family=\"Fredoka,sans-serif\" font-weight=\"700\" fill=\"currentColor\" font-size=\"24\" color=\"currentColor\">02</text></g>"
        },
        {
          "key": "item2",
          "type": "control",
          "label": "Glacier",
          "x": 0,
          "y": 79,
          "width": 93,
          "height": 86,
          "track": "cable",
          "radius": 27,
          "svg": "<circle cx=\"46.5\" cy=\"-36\" r=\"8\" fill=\"var(--face)\" stroke=\"currentColor\" stroke-width=\"3\"/><g transform=\"translate(0 0) rotate(0) scale(0.83)\"><rect x=\"13\" y=\"16\" width=\"86\" height=\"42\" rx=\"13\" fill=\"white\" stroke=\"currentColor\"/><g color=\"currentColor\" stroke=\"currentColor\" stroke-width=\"1.75\" fill=\"none\" transform=\"translate(39 20) scale(1.42)\"><path d=\"M1 20 10 4l5 9 3-5 5 12Zm6-11 3 2 2-3M5 20v-1\"/></g><text x=\"56\" y=\"84\" text-anchor=\"middle\" stroke=\"none\" font-family=\"Fredoka,sans-serif\" font-weight=\"700\" fill=\"currentColor\" font-size=\"24\" color=\"currentColor\">03</text></g>"
        },
        {
          "key": "item3",
          "type": "control",
          "label": "Lookout",
          "x": 0,
          "y": 79,
          "width": 93,
          "height": 86,
          "track": "cable",
          "radius": 27,
          "svg": "<circle cx=\"46.5\" cy=\"-36\" r=\"8\" fill=\"var(--face)\" stroke=\"currentColor\" stroke-width=\"3\"/><g transform=\"translate(0 0) rotate(0) scale(0.83)\"><rect x=\"13\" y=\"16\" width=\"86\" height=\"42\" rx=\"13\" fill=\"white\" stroke=\"currentColor\"/><g color=\"currentColor\" stroke=\"currentColor\" stroke-width=\"1.75\" fill=\"none\" transform=\"translate(39 20) scale(1.42)\"><circle cx=\"12\" cy=\"12\" r=\"5\"/><path d=\"M12 1v3m0 16v3M1 12h3m16 0h3M4 4l2 2m12 12 2 2M4 20l2-2M18 6l2-2\"/></g><text x=\"56\" y=\"84\" text-anchor=\"middle\" stroke=\"none\" font-family=\"Fredoka,sans-serif\" font-weight=\"700\" fill=\"currentColor\" font-size=\"24\" color=\"currentColor\">04</text></g>"
        },
        {
          "key": "item4",
          "type": "control",
          "label": "Summit",
          "x": 0,
          "y": 79,
          "width": 93,
          "height": 86,
          "track": "cable",
          "radius": 27,
          "svg": "<circle cx=\"46.5\" cy=\"-36\" r=\"8\" fill=\"var(--face)\" stroke=\"currentColor\" stroke-width=\"3\"/><g transform=\"translate(0 0) rotate(0) scale(0.83)\"><rect x=\"13\" y=\"16\" width=\"86\" height=\"42\" rx=\"13\" fill=\"white\" stroke=\"currentColor\"/><g color=\"currentColor\" stroke=\"currentColor\" stroke-width=\"1.75\" fill=\"none\" transform=\"translate(39 20) scale(1.42)\"><path d=\"M5 22V3q4-3 8 0t8 0v10q-4 3-8 0t-8 0M2 22h6\"/></g><text x=\"56\" y=\"84\" text-anchor=\"middle\" stroke=\"none\" font-family=\"Fredoka,sans-serif\" font-weight=\"700\" fill=\"currentColor\" font-size=\"24\" color=\"currentColor\">05</text></g>"
        }
      ]
    }
  },
  "gears": {
    "format": "playroom-connected",
    "version": 1,
    "title": "Clockwork",
    "parameter": "Turn",
    "value": 45,
    "selected": "item0",
    "wide": {
      "width": 1000,
      "height": 580,
      "layers": [
        {
          "type": "art",
          "key": "sky",
          "label": "Clockwork",
          "x": 500,
          "y": 290,
          "width": 1000,
          "height": 580,
          "svg": "<g transform=\"translate(795 515) rotate(-5) scale(1)\"><text x=\"0\" y=\"0\" text-anchor=\"middle\" stroke=\"none\" font-family=\"Fredoka,sans-serif\" font-weight=\"700\" fill=\"currentColor\" font-size=\"48\" color=\"currentColor\">Clockwork</text><path d=\"M-90.72 12q90.72-6 181.44 2l-24 5\" fill=\"none\" stroke=\"var(--blue)\" stroke-width=\"4\"/></g><path transform=\"translate(56 466) scale(0.87)\" fill=\"white\" stroke=\"var(--blue)\" d=\"M0-18Q1-1 14 0Q1 1 0 18Q-1 1-14 0Q-1-1 0-18Z\"/><path transform=\"translate(935 68) scale(0.87)\" fill=\"white\" stroke=\"var(--blue)\" d=\"M0-18Q1-1 14 0Q1 1 0 18Q-1 1-14 0Q-1-1 0-18Z\"/><path transform=\"translate(908 90) scale(0.6)\" fill=\"white\" stroke=\"var(--blue)\" d=\"M0-18Q1-1 14 0Q1 1 0 18Q-1 1-14 0Q-1-1 0-18Z\"/>"
        },
        {
          "key": "wheel0",
          "type": "group",
          "label": "wheel0",
          "x": 209,
          "y": 238,
          "bind": {
            "angle": [
              -30,
              150
            ]
          }
        },
        {
          "type": "art",
          "key": "cog0",
          "label": "Cog 1",
          "x": 209,
          "y": 238,
          "width": 368,
          "height": 368,
          "svg": "<g transform=\"translate(184 184) rotate(0) scale(1)\"><path d=\"M184 0L183.22 16.98L151.93 28.4L148.66 42.3L171.57 66.47L164.71 82.02L131.41 81.37L123.34 93.14L135.98 123.96L123.96 135.98L93.14 123.34L81.37 131.41L82.02 164.71L66.47 171.57L42.3 148.66L28.4 151.93L16.98 183.22L1.13e-14 184L-14.26 153.9L-28.4 151.93L-50.35 176.98L-66.47 171.57L-68.89 138.36L-81.37 131.41L-110.88 146.84L-123.96 135.98L-114.22 104.13L-123.34 93.14L-156.44 96.86L-164.71 82.02L-144.12 55.83L-148.66 42.3L-180.87 33.81L-183.22 16.98L-154.56 1.89e-14L-153.9 -14.26L-180.87 -33.81L-176.98 -50.35L-144.12 -55.83L-138.36 -68.89L-156.44 -96.86L-146.84 -110.88L-114.22 -104.13L-104.13 -114.22L-110.88 -146.84L-96.86 -156.44L-68.89 -138.36L-55.83 -144.12L-50.35 -176.98L-33.81 -180.87L-14.26 -153.9L-2.84e-14 -154.56L16.98 -183.22L33.81 -180.87L42.3 -148.66L55.83 -144.12L82.02 -164.71L96.86 -156.44L93.14 -123.34L104.13 -114.22L135.98 -123.96L146.84 -110.88L131.41 -81.37L138.36 -68.89L171.57 -66.47L176.98 -50.35L151.93 -28.4L153.9 -14.26Z\" fill=\"white\" stroke=\"currentColor\" stroke-width=\"3\"/><circle cx=\"0\" cy=\"0\" r=\"149.04\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"3\"/><circle cx=\"0\" cy=\"0\" r=\"51.52\" fill=\"var(--tint)\" stroke=\"currentColor\" stroke-width=\"3\"/><path d=\"M1.97e-15 -32.2L27.89 -16.1L27.89 16.1L1.97e-15 32.2L-27.89 16.1L-27.89 -16.1Z\" fill=\"white\" stroke=\"currentColor\" stroke-width=\"3\"/></g>",
          "parent": "wheel0"
        },
        {
          "key": "rim0",
          "type": "track",
          "kind": "orbit",
          "label": "rim0",
          "x": 209,
          "y": 238,
          "width": 231.84,
          "height": 231.84,
          "parent": "wheel0",
          "stroke": 0,
          "start": 0
        },
        {
          "key": "item0",
          "type": "control",
          "label": "Gear 01",
          "x": 0,
          "y": 0,
          "width": 65,
          "height": 65,
          "track": "rim0",
          "parent": "wheel0",
          "upright": true,
          "shape": "circle",
          "svg": "<g color=\"currentColor\" stroke=\"currentColor\" stroke-width=\"1.75\" fill=\"none\" transform=\"translate(14.625 14.625) scale(1.49)\"><path d=\"M7 6h10q3 0 4 5l1 6q0 4-4 2l-3-3H9l-3 3q-4 2-4-2l1-6q1-5 4-5ZM6 11h4M8 9v4M16 12h.2m2-2h.2M12 6V3h3\"/></g>"
        },
        {
          "key": "item1",
          "type": "control",
          "label": "Gear 02",
          "x": 0,
          "y": 0,
          "width": 65,
          "height": 65,
          "track": "rim0",
          "parent": "wheel0",
          "upright": true,
          "shape": "circle",
          "svg": "<g color=\"currentColor\" stroke=\"currentColor\" stroke-width=\"1.75\" fill=\"none\" transform=\"translate(14.625 14.625) scale(1.49)\"><circle cx=\"12\" cy=\"12\" r=\"5\"/><path d=\"M12 1v3m0 16v3M1 12h3m16 0h3M4 4l2 2m12 12 2 2M4 20l2-2M18 6l2-2\"/></g>"
        },
        {
          "key": "item2",
          "type": "control",
          "label": "Gear 03",
          "x": 0,
          "y": 0,
          "width": 65,
          "height": 65,
          "track": "rim0",
          "parent": "wheel0",
          "upright": true,
          "shape": "circle",
          "svg": "<g color=\"currentColor\" stroke=\"currentColor\" stroke-width=\"1.75\" fill=\"none\" transform=\"translate(14.625 14.625) scale(1.49)\"><path d=\"M9 17V6l11-3v12M9 10l11-3\"/><ellipse cx=\"6\" cy=\"17.5\" rx=\"3\" ry=\"2.5\"/><ellipse cx=\"17\" cy=\"15\" rx=\"3\" ry=\"2.5\"/></g>"
        },
        {
          "key": "item3",
          "type": "control",
          "label": "Gear 04",
          "x": 0,
          "y": 0,
          "width": 65,
          "height": 65,
          "track": "rim0",
          "parent": "wheel0",
          "upright": true,
          "shape": "circle",
          "svg": "<g color=\"currentColor\" stroke=\"currentColor\" stroke-width=\"1.75\" fill=\"none\" transform=\"translate(14.625 14.625) scale(1.49)\"><path d=\"M12 21C10 18 2 14 2 8c0-7 8-7 10-1 3-6 10-6 10 1 0 5-7 10-10 13Z\"/></g>"
        },
        {
          "key": "item4",
          "type": "control",
          "label": "Gear 05",
          "x": 0,
          "y": 0,
          "width": 65,
          "height": 65,
          "track": "rim0",
          "parent": "wheel0",
          "upright": true,
          "shape": "circle",
          "svg": "<g color=\"currentColor\" stroke=\"currentColor\" stroke-width=\"1.75\" fill=\"none\" transform=\"translate(14.625 14.625) scale(1.49)\"><path d=\"M14 1 3 14h8l-1 9 11-14h-9Z\"/></g>"
        },
        {
          "key": "item5",
          "type": "control",
          "label": "Gear 06",
          "x": 0,
          "y": 0,
          "width": 65,
          "height": 65,
          "track": "rim0",
          "parent": "wheel0",
          "upright": true,
          "shape": "circle",
          "svg": "<g color=\"currentColor\" stroke=\"currentColor\" stroke-width=\"1.75\" fill=\"none\" transform=\"translate(14.625 14.625) scale(1.49)\"><path d=\"M12 21v-6Q3 16 3 6q9 0 9 9 0-11 9-12 0 9-9 10m-6 8h12\"/></g>"
        },
        {
          "key": "wheel1",
          "type": "group",
          "label": "wheel1",
          "x": 514,
          "y": 362,
          "bind": {
            "angle": [
              38.333,
              -191.667
            ]
          }
        },
        {
          "type": "art",
          "key": "cog1",
          "label": "Cog 2",
          "x": 514,
          "y": 362,
          "width": 288,
          "height": 288,
          "svg": "<g transform=\"translate(144 144) rotate(6) scale(1)\"><path d=\"M144 0L142.95 17.36L117.45 28.95L113.1 42.89L127.51 66.92L118.51 81.8L90.54 80.21L80.21 90.54L81.8 118.51L66.92 127.51L42.89 113.1L28.95 117.45L17.36 142.95L-2.32e-14 144L-14.58 120.08L-28.95 117.45L-51.06 134.64L-66.92 127.51L-68.71 99.55L-80.21 90.54L-107.79 95.49L-118.51 81.8L-107.1 56.21L-113.1 42.89L-139.82 34.46L-142.95 17.36L-120.96 -3.89e-14L-120.08 -14.58L-139.82 -34.46L-134.64 -51.06L-107.1 -56.21L-99.55 -68.71L-107.79 -95.49L-95.49 -107.79L-68.71 -99.55L-56.21 -107.1L-51.06 -134.64L-34.46 -139.82L-14.58 -120.08L-2.22e-14 -120.96L17.36 -142.95L34.46 -139.82L42.89 -113.1L56.21 -107.1L81.8 -118.51L95.49 -107.79L90.54 -80.21L99.55 -68.71L127.51 -66.92L134.64 -51.06L117.45 -28.95L120.08 -14.58Z\" fill=\"var(--tint)\" stroke=\"currentColor\" stroke-width=\"3\"/><circle cx=\"0\" cy=\"0\" r=\"116.64\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"3\"/><circle cx=\"0\" cy=\"0\" r=\"40.32\" fill=\"var(--tint)\" stroke=\"currentColor\" stroke-width=\"3\"/><path d=\"M1.54e-15 -25.2L21.82 -12.6L21.82 12.6L1.54e-15 25.2L-21.82 12.6L-21.82 -12.6Z\" fill=\"white\" stroke=\"currentColor\" stroke-width=\"3\"/></g>",
          "parent": "wheel1"
        },
        {
          "key": "rim1",
          "type": "track",
          "kind": "orbit",
          "label": "rim1",
          "x": 514,
          "y": 362,
          "width": 181.44,
          "height": 181.44,
          "parent": "wheel1",
          "stroke": 0,
          "start": 0
        },
        {
          "key": "item6",
          "type": "control",
          "label": "Gear 07",
          "x": 0,
          "y": 0,
          "width": 65,
          "height": 65,
          "track": "rim1",
          "parent": "wheel1",
          "upright": true,
          "shape": "circle",
          "svg": "<g color=\"currentColor\" stroke=\"currentColor\" stroke-width=\"1.75\" fill=\"none\" transform=\"translate(14.625 14.625) scale(1.49)\"><path d=\"M6 7H3q-1 0-1 2v9q0 2 2 2h16q2 0 2-2V9q0-2-2-2h-3l-2-3H9L7 7Z\"/><circle cx=\"12\" cy=\"13\" r=\"4\"/><path d=\"M18 10h.3\"/></g>"
        },
        {
          "key": "item7",
          "type": "control",
          "label": "Gear 08",
          "x": 0,
          "y": 0,
          "width": 65,
          "height": 65,
          "track": "rim1",
          "parent": "wheel1",
          "upright": true,
          "shape": "circle",
          "svg": "<g color=\"currentColor\" stroke=\"currentColor\" stroke-width=\"1.75\" fill=\"none\" transform=\"translate(14.625 14.625) scale(1.49)\"><path d=\"m12 2 3 6 7 1-5 5 1 7-6-3-6 3 1-7-5-5 7-1Z\"/></g>"
        },
        {
          "key": "item8",
          "type": "control",
          "label": "Gear 09",
          "x": 0,
          "y": 0,
          "width": 65,
          "height": 65,
          "track": "rim1",
          "parent": "wheel1",
          "upright": true,
          "shape": "circle",
          "svg": "<g color=\"currentColor\" stroke=\"currentColor\" stroke-width=\"1.75\" fill=\"none\" transform=\"translate(14.625 14.625) scale(1.49)\"><path d=\"m3 21 1-6L17 2q1-1 3 1t2 3L9 19Zm11-16 5 5M4 15l5 4m-2-3L17 7\"/></g>"
        },
        {
          "key": "item9",
          "type": "control",
          "label": "Gear 10",
          "x": 0,
          "y": 0,
          "width": 65,
          "height": 65,
          "track": "rim1",
          "parent": "wheel1",
          "upright": true,
          "shape": "circle",
          "svg": "<g color=\"currentColor\" stroke=\"currentColor\" stroke-width=\"1.75\" fill=\"none\" transform=\"translate(14.625 14.625) scale(1.49)\"><path d=\"M5 10A7 7 0 0 1 19 10v5q0 5-7 5t-7-5Zm7-7V1M1 11h4m14 0h4M9 15q3 3 6 0\"/><circle cx=\"9\" cy=\"11\" r=\".7\"/><circle cx=\"15\" cy=\"11\" r=\".7\"/></g>"
        },
        {
          "key": "wheel2",
          "type": "group",
          "label": "wheel2",
          "x": 794,
          "y": 204,
          "bind": {
            "angle": [
              -32.281,
              161.404
            ]
          }
        },
        {
          "type": "art",
          "key": "cog2",
          "label": "Cog 3",
          "x": 794,
          "y": 204,
          "width": 342,
          "height": 342,
          "svg": "<g transform=\"translate(171 171) rotate(12) scale(1)\"><path d=\"M171 0L170.18 16.76L140.88 28.02L137.45 41.7L157.98 65.44L150.81 80.61L119.43 79.8L111.04 91.12L120.92 120.92L108.48 132.18L79.8 119.43L67.71 126.68L65.44 157.98L49.64 163.64L28.02 140.88L14.08 142.95L1.05e-14 171L-16.76 170.18L-28.02 140.88L-41.7 137.45L-65.44 157.98L-80.61 150.81L-79.8 119.43L-91.12 111.04L-120.92 120.92L-132.18 108.48L-119.43 79.8L-126.68 67.71L-157.98 65.44L-163.64 49.64L-140.88 28.02L-142.95 14.08L-171 2.09e-14L-170.18 -16.76L-140.88 -28.02L-137.45 -41.7L-157.98 -65.44L-150.81 -80.61L-119.43 -79.8L-111.04 -91.12L-120.92 -120.92L-108.48 -132.18L-79.8 -119.43L-67.71 -126.68L-65.44 -157.98L-49.64 -163.64L-28.02 -140.88L-14.08 -142.95L-3.14e-14 -171L16.76 -170.18L28.02 -140.88L41.7 -137.45L65.44 -157.98L80.61 -150.81L79.8 -119.43L91.12 -111.04L120.92 -120.92L132.18 -108.48L119.43 -79.8L126.68 -67.71L157.98 -65.44L163.64 -49.64L140.88 -28.02L142.95 -14.08Z\" fill=\"white\" stroke=\"currentColor\" stroke-width=\"3\"/><circle cx=\"0\" cy=\"0\" r=\"138.51\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"3\"/><circle cx=\"0\" cy=\"0\" r=\"47.88\" fill=\"var(--tint)\" stroke=\"currentColor\" stroke-width=\"3\"/><path d=\"M1.83e-15 -29.92L25.92 -14.96L25.92 14.96L1.83e-15 29.92L-25.92 14.96L-25.92 -14.96Z\" fill=\"white\" stroke=\"currentColor\" stroke-width=\"3\"/></g>",
          "parent": "wheel2"
        },
        {
          "key": "rim2",
          "type": "track",
          "kind": "orbit",
          "label": "rim2",
          "x": 794,
          "y": 204,
          "width": 215.46,
          "height": 215.46,
          "parent": "wheel2",
          "stroke": 0,
          "start": 0
        },
        {
          "key": "item10",
          "type": "control",
          "label": "Gear 11",
          "x": 0,
          "y": 0,
          "width": 65,
          "height": 65,
          "track": "rim2",
          "parent": "wheel2",
          "upright": true,
          "shape": "circle",
          "svg": "<g color=\"currentColor\" stroke=\"currentColor\" stroke-width=\"1.75\" fill=\"none\" transform=\"translate(14.625 14.625) scale(1.49)\"><rect x=\"2\" y=\"5\" width=\"20\" height=\"15\" rx=\"2\"/><path d=\"m3 6 9 8 9-8M3 19l6-7m12 7-6-7\"/></g>"
        },
        {
          "key": "item11",
          "type": "control",
          "label": "Gear 12",
          "x": 0,
          "y": 0,
          "width": 65,
          "height": 65,
          "track": "rim2",
          "parent": "wheel2",
          "upright": true,
          "shape": "circle",
          "svg": "<g color=\"currentColor\" stroke=\"currentColor\" stroke-width=\"1.75\" fill=\"none\" transform=\"translate(14.625 14.625) scale(1.49)\"><path d=\"M3 5q3-3 12-2 7 1 7 8t-12 7l-6 4 1-6Q-1 12 3 5Z\"/><path d=\"M7 11h.2m4.5 0h.2m4.5 0h.2\"/></g>"
        },
        {
          "key": "item12",
          "type": "control",
          "label": "Gear 13",
          "x": 0,
          "y": 0,
          "width": 65,
          "height": 65,
          "track": "rim2",
          "parent": "wheel2",
          "upright": true,
          "shape": "circle",
          "svg": "<g color=\"currentColor\" stroke=\"currentColor\" stroke-width=\"1.75\" fill=\"none\" transform=\"translate(14.625 14.625) scale(1.49)\"><path d=\"M7 6h10q3 0 4 5l1 6q0 4-4 2l-3-3H9l-3 3q-4 2-4-2l1-6q1-5 4-5ZM6 11h4M8 9v4M16 12h.2m2-2h.2M12 6V3h3\"/></g>"
        },
        {
          "key": "item13",
          "type": "control",
          "label": "Gear 14",
          "x": 0,
          "y": 0,
          "width": 65,
          "height": 65,
          "track": "rim2",
          "parent": "wheel2",
          "upright": true,
          "shape": "circle",
          "svg": "<g color=\"currentColor\" stroke=\"currentColor\" stroke-width=\"1.75\" fill=\"none\" transform=\"translate(14.625 14.625) scale(1.49)\"><circle cx=\"12\" cy=\"12\" r=\"5\"/><path d=\"M12 1v3m0 16v3M1 12h3m16 0h3M4 4l2 2m12 12 2 2M4 20l2-2M18 6l2-2\"/></g>"
        },
        {
          "key": "item14",
          "type": "control",
          "label": "Gear 15",
          "x": 0,
          "y": 0,
          "width": 65,
          "height": 65,
          "track": "rim2",
          "parent": "wheel2",
          "upright": true,
          "shape": "circle",
          "svg": "<g color=\"currentColor\" stroke=\"currentColor\" stroke-width=\"1.75\" fill=\"none\" transform=\"translate(14.625 14.625) scale(1.49)\"><path d=\"M9 17V6l11-3v12M9 10l11-3\"/><ellipse cx=\"6\" cy=\"17.5\" rx=\"3\" ry=\"2.5\"/><ellipse cx=\"17\" cy=\"15\" rx=\"3\" ry=\"2.5\"/></g>"
        }
      ]
    },
    "tall": {
      "width": 520,
      "height": 775,
      "layers": [
        {
          "type": "art",
          "key": "sky",
          "label": "Clockwork",
          "x": 260,
          "y": 387.5,
          "width": 520,
          "height": 775,
          "svg": "<g transform=\"translate(381 699) rotate(-5) scale(1)\"><text x=\"0\" y=\"0\" text-anchor=\"middle\" stroke=\"none\" font-family=\"Fredoka,sans-serif\" font-weight=\"700\" fill=\"currentColor\" font-size=\"37\" color=\"currentColor\">Clockwork</text><path d=\"M-69.93 12q69.93-6 139.86 2l-24 5\" fill=\"none\" stroke=\"var(--blue)\" stroke-width=\"4\"/></g><path transform=\"translate(56 661) scale(0.87)\" fill=\"white\" stroke=\"var(--blue)\" d=\"M0-18Q1-1 14 0Q1 1 0 18Q-1 1-14 0Q-1-1 0-18Z\"/><path transform=\"translate(455 68) scale(0.87)\" fill=\"white\" stroke=\"var(--blue)\" d=\"M0-18Q1-1 14 0Q1 1 0 18Q-1 1-14 0Q-1-1 0-18Z\"/><path transform=\"translate(428 90) scale(0.6)\" fill=\"white\" stroke=\"var(--blue)\" d=\"M0-18Q1-1 14 0Q1 1 0 18Q-1 1-14 0Q-1-1 0-18Z\"/>"
        },
        {
          "key": "wheel0",
          "type": "group",
          "label": "wheel0",
          "x": 178,
          "y": 201,
          "bind": {
            "angle": [
              -30,
              150
            ]
          }
        },
        {
          "type": "art",
          "key": "cog0",
          "label": "Cog 1",
          "x": 178,
          "y": 201,
          "width": 312,
          "height": 312,
          "svg": "<g transform=\"translate(156 156) rotate(0) scale(1)\"><path d=\"M156 0L155.02 17.47L127.75 29.16L123.69 43.28L140.55 67.69L132.09 83L102.45 81.7L92.66 92.66L97.26 121.97L83 132.09L56.86 118.06L43.28 123.69L34.71 152.09L17.47 155.02L8.02e-15 131.04L-14.67 130.22L-34.71 152.09L-51.52 147.25L-56.86 118.06L-69.72 110.95L-97.26 121.97L-110.31 110.31L-102.45 81.7L-110.95 69.72L-140.55 67.69L-147.25 51.52L-127.75 29.16L-130.22 14.67L-156 1.91e-14L-155.02 -17.47L-127.75 -29.16L-123.69 -43.28L-140.55 -67.69L-132.09 -83L-102.45 -81.7L-92.66 -92.66L-97.26 -121.97L-83 -132.09L-56.86 -118.06L-43.28 -123.69L-34.71 -152.09L-17.47 -155.02L-2.41e-14 -131.04L14.67 -130.22L34.71 -152.09L51.52 -147.25L56.86 -118.06L69.72 -110.95L97.26 -121.97L110.31 -110.31L102.45 -81.7L110.95 -69.72L140.55 -67.69L147.25 -51.52L127.75 -29.16L130.22 -14.67Z\" fill=\"white\" stroke=\"currentColor\" stroke-width=\"3\"/><circle cx=\"0\" cy=\"0\" r=\"126.36\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"3\"/><circle cx=\"0\" cy=\"0\" r=\"43.68\" fill=\"var(--tint)\" stroke=\"currentColor\" stroke-width=\"3\"/><path d=\"M1.67e-15 -27.3L23.64 -13.65L23.64 13.65L1.67e-15 27.3L-23.64 13.65L-23.64 -13.65Z\" fill=\"white\" stroke=\"currentColor\" stroke-width=\"3\"/></g>",
          "parent": "wheel0"
        },
        {
          "key": "rim0",
          "type": "track",
          "kind": "orbit",
          "label": "rim0",
          "x": 178,
          "y": 201,
          "width": 196.56,
          "height": 196.56,
          "parent": "wheel0",
          "stroke": 0,
          "start": 0
        },
        {
          "key": "item0",
          "type": "control",
          "label": "Gear 01",
          "x": 0,
          "y": 0,
          "width": 58,
          "height": 58,
          "track": "rim0",
          "parent": "wheel0",
          "upright": true,
          "shape": "circle",
          "svg": "<g color=\"currentColor\" stroke=\"currentColor\" stroke-width=\"1.75\" fill=\"none\" transform=\"translate(13.05 13.05) scale(1.33)\"><path d=\"M7 6h10q3 0 4 5l1 6q0 4-4 2l-3-3H9l-3 3q-4 2-4-2l1-6q1-5 4-5ZM6 11h4M8 9v4M16 12h.2m2-2h.2M12 6V3h3\"/></g>"
        },
        {
          "key": "item1",
          "type": "control",
          "label": "Gear 02",
          "x": 0,
          "y": 0,
          "width": 58,
          "height": 58,
          "track": "rim0",
          "parent": "wheel0",
          "upright": true,
          "shape": "circle",
          "svg": "<g color=\"currentColor\" stroke=\"currentColor\" stroke-width=\"1.75\" fill=\"none\" transform=\"translate(13.05 13.05) scale(1.33)\"><circle cx=\"12\" cy=\"12\" r=\"5\"/><path d=\"M12 1v3m0 16v3M1 12h3m16 0h3M4 4l2 2m12 12 2 2M4 20l2-2M18 6l2-2\"/></g>"
        },
        {
          "key": "item2",
          "type": "control",
          "label": "Gear 03",
          "x": 0,
          "y": 0,
          "width": 58,
          "height": 58,
          "track": "rim0",
          "parent": "wheel0",
          "upright": true,
          "shape": "circle",
          "svg": "<g color=\"currentColor\" stroke=\"currentColor\" stroke-width=\"1.75\" fill=\"none\" transform=\"translate(13.05 13.05) scale(1.33)\"><path d=\"M9 17V6l11-3v12M9 10l11-3\"/><ellipse cx=\"6\" cy=\"17.5\" rx=\"3\" ry=\"2.5\"/><ellipse cx=\"17\" cy=\"15\" rx=\"3\" ry=\"2.5\"/></g>"
        },
        {
          "key": "item3",
          "type": "control",
          "label": "Gear 04",
          "x": 0,
          "y": 0,
          "width": 58,
          "height": 58,
          "track": "rim0",
          "parent": "wheel0",
          "upright": true,
          "shape": "circle",
          "svg": "<g color=\"currentColor\" stroke=\"currentColor\" stroke-width=\"1.75\" fill=\"none\" transform=\"translate(13.05 13.05) scale(1.33)\"><path d=\"M12 21C10 18 2 14 2 8c0-7 8-7 10-1 3-6 10-6 10 1 0 5-7 10-10 13Z\"/></g>"
        },
        {
          "key": "item4",
          "type": "control",
          "label": "Gear 05",
          "x": 0,
          "y": 0,
          "width": 58,
          "height": 58,
          "track": "rim0",
          "parent": "wheel0",
          "upright": true,
          "shape": "circle",
          "svg": "<g color=\"currentColor\" stroke=\"currentColor\" stroke-width=\"1.75\" fill=\"none\" transform=\"translate(13.05 13.05) scale(1.33)\"><path d=\"M14 1 3 14h8l-1 9 11-14h-9Z\"/></g>"
        },
        {
          "key": "wheel1",
          "type": "group",
          "label": "wheel1",
          "x": 369,
          "y": 406,
          "bind": {
            "angle": [
              37.143,
              -185.714
            ]
          }
        },
        {
          "type": "art",
          "key": "cog1",
          "label": "Cog 2",
          "x": 369,
          "y": 406,
          "width": 252,
          "height": 252,
          "svg": "<g transform=\"translate(126 126) rotate(6) scale(1)\"><path d=\"M126 0L124.72 17.93L101.55 29.82L96.28 43.97L106 68.12L95.22 82.51L69.31 79.99L57.22 89.04L52.34 114.61L35.5 120.9L15.06 104.76L3e-14 105.84L-17.93 124.72L-35.5 120.9L-43.97 96.28L-57.22 89.04L-82.51 95.22L-95.22 82.51L-89.04 57.22L-96.28 43.97L-120.9 35.5L-124.72 17.93L-105.84 6e-14L-104.76 -15.06L-120.9 -35.5L-114.61 -52.34L-89.04 -57.22L-79.99 -69.31L-82.51 -95.22L-68.12 -106L-43.97 -96.28L-29.82 -101.55L-17.93 -124.72L-2.31e-14 -126L15.06 -104.76L29.82 -101.55L52.34 -114.61L68.12 -106L69.31 -79.99L79.99 -69.31L106 -68.12L114.61 -52.34L101.55 -29.82L104.76 -15.06Z\" fill=\"var(--tint)\" stroke=\"currentColor\" stroke-width=\"3\"/><circle cx=\"0\" cy=\"0\" r=\"102.06\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"3\"/><circle cx=\"0\" cy=\"0\" r=\"35.28\" fill=\"var(--tint)\" stroke=\"currentColor\" stroke-width=\"3\"/><path d=\"M1.35e-15 -22.05L19.1 -11.02L19.1 11.02L1.35e-15 22.05L-19.1 11.03L-19.1 -11.025Z\" fill=\"white\" stroke=\"currentColor\" stroke-width=\"3\"/></g>",
          "parent": "wheel1"
        },
        {
          "key": "rim1",
          "type": "track",
          "kind": "orbit",
          "label": "rim1",
          "x": 369,
          "y": 406,
          "width": 158.76,
          "height": 158.76,
          "parent": "wheel1",
          "stroke": 0,
          "start": 0
        },
        {
          "key": "item5",
          "type": "control",
          "label": "Gear 06",
          "x": 0,
          "y": 0,
          "width": 58,
          "height": 58,
          "track": "rim1",
          "parent": "wheel1",
          "upright": true,
          "shape": "circle",
          "svg": "<g color=\"currentColor\" stroke=\"currentColor\" stroke-width=\"1.75\" fill=\"none\" transform=\"translate(13.05 13.05) scale(1.33)\"><path d=\"M12 21v-6Q3 16 3 6q9 0 9 9 0-11 9-12 0 9-9 10m-6 8h12\"/></g>"
        },
        {
          "key": "item6",
          "type": "control",
          "label": "Gear 07",
          "x": 0,
          "y": 0,
          "width": 58,
          "height": 58,
          "track": "rim1",
          "parent": "wheel1",
          "upright": true,
          "shape": "circle",
          "svg": "<g color=\"currentColor\" stroke=\"currentColor\" stroke-width=\"1.75\" fill=\"none\" transform=\"translate(13.05 13.05) scale(1.33)\"><path d=\"M6 7H3q-1 0-1 2v9q0 2 2 2h16q2 0 2-2V9q0-2-2-2h-3l-2-3H9L7 7Z\"/><circle cx=\"12\" cy=\"13\" r=\"4\"/><path d=\"M18 10h.3\"/></g>"
        },
        {
          "key": "item7",
          "type": "control",
          "label": "Gear 08",
          "x": 0,
          "y": 0,
          "width": 58,
          "height": 58,
          "track": "rim1",
          "parent": "wheel1",
          "upright": true,
          "shape": "circle",
          "svg": "<g color=\"currentColor\" stroke=\"currentColor\" stroke-width=\"1.75\" fill=\"none\" transform=\"translate(13.05 13.05) scale(1.33)\"><path d=\"m12 2 3 6 7 1-5 5 1 7-6-3-6 3 1-7-5-5 7-1Z\"/></g>"
        },
        {
          "key": "item8",
          "type": "control",
          "label": "Gear 09",
          "x": 0,
          "y": 0,
          "width": 58,
          "height": 58,
          "track": "rim1",
          "parent": "wheel1",
          "upright": true,
          "shape": "circle",
          "svg": "<g color=\"currentColor\" stroke=\"currentColor\" stroke-width=\"1.75\" fill=\"none\" transform=\"translate(13.05 13.05) scale(1.33)\"><path d=\"m3 21 1-6L17 2q1-1 3 1t2 3L9 19Zm11-16 5 5M4 15l5 4m-2-3L17 7\"/></g>"
        },
        {
          "key": "wheel2",
          "type": "group",
          "label": "wheel2",
          "x": 160,
          "y": 595,
          "bind": {
            "angle": [
              -31.622,
              158.108
            ]
          }
        },
        {
          "type": "art",
          "key": "cog2",
          "label": "Cog 3",
          "x": 160,
          "y": 595,
          "width": 296,
          "height": 296,
          "svg": "<g transform=\"translate(148 148) rotate(12) scale(1)\"><path d=\"M148 0L146.92 17.84L120.71 29.75L116.24 44.08L131.05 68.78L121.8 84.07L93.05 82.44L82.44 93.05L84.07 121.8L68.78 131.05L44.08 116.24L29.75 120.71L17.84 146.92L-2.38e-14 148L-14.99 123.41L-29.75 120.71L-52.48 138.38L-68.78 131.05L-70.62 102.31L-82.44 93.05L-110.78 98.14L-121.8 84.07L-110.08 57.77L-116.24 44.08L-143.7 35.42L-146.92 17.84L-124.32 -4e-14L-123.41 -14.99L-143.7 -35.42L-138.38 -52.48L-110.08 -57.77L-102.31 -70.62L-110.78 -98.14L-98.14 -110.78L-70.62 -102.31L-57.77 -110.08L-52.48 -138.38L-35.42 -143.7L-14.99 -123.41L-2.28e-14 -124.32L17.84 -146.92L35.42 -143.7L44.08 -116.24L57.77 -110.08L84.07 -121.8L98.14 -110.78L93.05 -82.44L102.31 -70.62L131.05 -68.78L138.38 -52.48L120.71 -29.75L123.41 -14.99Z\" fill=\"white\" stroke=\"currentColor\" stroke-width=\"3\"/><circle cx=\"0\" cy=\"0\" r=\"119.88\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"3\"/><circle cx=\"0\" cy=\"0\" r=\"41.44\" fill=\"var(--tint)\" stroke=\"currentColor\" stroke-width=\"3\"/><path d=\"M1.59e-15 -25.9L22.43 -12.95L22.43 12.95L1.59e-15 25.9L-22.43 12.95L-22.43 -12.95Z\" fill=\"white\" stroke=\"currentColor\" stroke-width=\"3\"/></g>",
          "parent": "wheel2"
        },
        {
          "key": "rim2",
          "type": "track",
          "kind": "orbit",
          "label": "rim2",
          "x": 160,
          "y": 595,
          "width": 186.48,
          "height": 186.48,
          "parent": "wheel2",
          "stroke": 0,
          "start": 0
        },
        {
          "key": "item9",
          "type": "control",
          "label": "Gear 10",
          "x": 0,
          "y": 0,
          "width": 58,
          "height": 58,
          "track": "rim2",
          "parent": "wheel2",
          "upright": true,
          "shape": "circle",
          "svg": "<g color=\"currentColor\" stroke=\"currentColor\" stroke-width=\"1.75\" fill=\"none\" transform=\"translate(13.05 13.05) scale(1.33)\"><path d=\"M5 10A7 7 0 0 1 19 10v5q0 5-7 5t-7-5Zm7-7V1M1 11h4m14 0h4M9 15q3 3 6 0\"/><circle cx=\"9\" cy=\"11\" r=\".7\"/><circle cx=\"15\" cy=\"11\" r=\".7\"/></g>"
        },
        {
          "key": "item10",
          "type": "control",
          "label": "Gear 11",
          "x": 0,
          "y": 0,
          "width": 58,
          "height": 58,
          "track": "rim2",
          "parent": "wheel2",
          "upright": true,
          "shape": "circle",
          "svg": "<g color=\"currentColor\" stroke=\"currentColor\" stroke-width=\"1.75\" fill=\"none\" transform=\"translate(13.05 13.05) scale(1.33)\"><rect x=\"2\" y=\"5\" width=\"20\" height=\"15\" rx=\"2\"/><path d=\"m3 6 9 8 9-8M3 19l6-7m12 7-6-7\"/></g>"
        },
        {
          "key": "item11",
          "type": "control",
          "label": "Gear 12",
          "x": 0,
          "y": 0,
          "width": 58,
          "height": 58,
          "track": "rim2",
          "parent": "wheel2",
          "upright": true,
          "shape": "circle",
          "svg": "<g color=\"currentColor\" stroke=\"currentColor\" stroke-width=\"1.75\" fill=\"none\" transform=\"translate(13.05 13.05) scale(1.33)\"><path d=\"M3 5q3-3 12-2 7 1 7 8t-12 7l-6 4 1-6Q-1 12 3 5Z\"/><path d=\"M7 11h.2m4.5 0h.2m4.5 0h.2\"/></g>"
        },
        {
          "key": "item12",
          "type": "control",
          "label": "Gear 13",
          "x": 0,
          "y": 0,
          "width": 58,
          "height": 58,
          "track": "rim2",
          "parent": "wheel2",
          "upright": true,
          "shape": "circle",
          "svg": "<g color=\"currentColor\" stroke=\"currentColor\" stroke-width=\"1.75\" fill=\"none\" transform=\"translate(13.05 13.05) scale(1.33)\"><path d=\"M7 6h10q3 0 4 5l1 6q0 4-4 2l-3-3H9l-3 3q-4 2-4-2l1-6q1-5 4-5ZM6 11h4M8 9v4M16 12h.2m2-2h.2M12 6V3h3\"/></g>"
        },
        {
          "key": "item13",
          "type": "control",
          "label": "Gear 14",
          "x": 0,
          "y": 0,
          "width": 58,
          "height": 58,
          "track": "rim2",
          "parent": "wheel2",
          "upright": true,
          "shape": "circle",
          "svg": "<g color=\"currentColor\" stroke=\"currentColor\" stroke-width=\"1.75\" fill=\"none\" transform=\"translate(13.05 13.05) scale(1.33)\"><circle cx=\"12\" cy=\"12\" r=\"5\"/><path d=\"M12 1v3m0 16v3M1 12h3m16 0h3M4 4l2 2m12 12 2 2M4 20l2-2M18 6l2-2\"/></g>"
        }
      ]
    }
  },
  "garden": {
    "format": "playroom-connected",
    "version": 1,
    "title": "Bloom Box",
    "parameter": "Grow",
    "value": 53,
    "selected": "item3",
    "wide": {
      "width": 1000,
      "height": 580,
      "layers": [
        {
          "type": "art",
          "key": "sky",
          "label": "Sparkles",
          "x": 500,
          "y": 290,
          "width": 1000,
          "height": 580,
          "svg": "<path transform=\"translate(944 448) scale(1.33)\" fill=\"white\" stroke=\"var(--blue)\" d=\"M0-18Q1-1 14 0Q1 1 0 18Q-1 1-14 0Q-1-1 0-18Z\"/><path transform=\"translate(65 69) scale(1)\" fill=\"white\" stroke=\"var(--blue)\" d=\"M0-18Q1-1 14 0Q1 1 0 18Q-1 1-14 0Q-1-1 0-18Z\"/><path transform=\"translate(97 57) scale(0.53)\" fill=\"white\" stroke=\"var(--blue)\" d=\"M0-18Q1-1 14 0Q1 1 0 18Q-1 1-14 0Q-1-1 0-18Z\"/>"
        },
        {
          "type": "connector",
          "key": "stem0",
          "label": "stem0",
          "from": "pot",
          "to": "item0",
          "kind": "stem",
          "fromPort": [
            29.412,
            10
          ],
          "decoration": "<g transform=\"translate(0 0) rotate(-85) scale(1)\"><path d=\"M0 0Q7-39 53-35Q47 4 0 0Z\" fill=\"var(--face)\" stroke=\"currentColor\" stroke-width=\"3\"/></g>"
        },
        {
          "type": "connector",
          "key": "stem1",
          "label": "stem1",
          "from": "pot",
          "to": "item1",
          "kind": "stem",
          "fromPort": [
            36.275,
            10
          ],
          "decoration": "<g transform=\"translate(0 0) rotate(6) scale(1)\"><path d=\"M0 0Q7-39 53-35Q47 4 0 0Z\" fill=\"var(--face)\" stroke=\"currentColor\" stroke-width=\"3\"/></g>"
        },
        {
          "type": "connector",
          "key": "stem2",
          "label": "stem2",
          "from": "pot",
          "to": "item2",
          "kind": "stem",
          "fromPort": [
            43.137,
            10
          ],
          "decoration": "<g transform=\"translate(0 0) rotate(-85) scale(1)\"><path d=\"M0 0Q7-39 53-35Q47 4 0 0Z\" fill=\"var(--face)\" stroke=\"currentColor\" stroke-width=\"3\"/></g>"
        },
        {
          "type": "connector",
          "key": "stem3",
          "label": "stem3",
          "from": "pot",
          "to": "item3",
          "kind": "stem",
          "fromPort": [
            50,
            10
          ],
          "decoration": "<g transform=\"translate(0 0) rotate(6) scale(1)\"><path d=\"M0 0Q7-39 53-35Q47 4 0 0Z\" fill=\"var(--face)\" stroke=\"currentColor\" stroke-width=\"3\"/></g>"
        },
        {
          "type": "connector",
          "key": "stem4",
          "label": "stem4",
          "from": "pot",
          "to": "item4",
          "kind": "stem",
          "fromPort": [
            56.863,
            10
          ],
          "decoration": "<g transform=\"translate(0 0) rotate(-85) scale(1)\"><path d=\"M0 0Q7-39 53-35Q47 4 0 0Z\" fill=\"var(--face)\" stroke=\"currentColor\" stroke-width=\"3\"/></g>"
        },
        {
          "type": "connector",
          "key": "stem5",
          "label": "stem5",
          "from": "pot",
          "to": "item5",
          "kind": "stem",
          "fromPort": [
            63.725,
            10
          ],
          "decoration": "<g transform=\"translate(0 0) rotate(6) scale(1)\"><path d=\"M0 0Q7-39 53-35Q47 4 0 0Z\" fill=\"var(--face)\" stroke=\"currentColor\" stroke-width=\"3\"/></g>"
        },
        {
          "type": "connector",
          "key": "stem6",
          "label": "stem6",
          "from": "pot",
          "to": "item6",
          "kind": "stem",
          "fromPort": [
            70.588,
            10
          ],
          "decoration": "<g transform=\"translate(0 0) rotate(-85) scale(1)\"><path d=\"M0 0Q7-39 53-35Q47 4 0 0Z\" fill=\"var(--face)\" stroke=\"currentColor\" stroke-width=\"3\"/></g>"
        },
        {
          "type": "art",
          "key": "pot",
          "label": "Planter",
          "x": 500,
          "y": 502,
          "width": 306,
          "height": 128,
          "svg": "<path d=\"M10 9H296L268 121H38Z\" fill=\"var(--tint)\" stroke=\"currentColor\" stroke-width=\"3\"/><rect x=\"0\" y=\"0\" width=\"306\" height=\"30\" rx=\"10\" fill=\"white\" stroke=\"currentColor\"/><text x=\"153\" y=\"88\" text-anchor=\"middle\" stroke=\"none\" font-family=\"Fredoka,sans-serif\" font-weight=\"700\" fill=\"currentColor\" font-size=\"43\" color=\"var(--blue)\">Bloom Box</text>"
        },
        {
          "key": "item0",
          "type": "control",
          "label": "Play",
          "x": 93,
          "y": 249,
          "width": 114,
          "height": 114,
          "shape": "circle",
          "bare": true,
          "bind": {
            "dy": [
              47.122,
              -44.598
            ]
          },
          "svg": "<ellipse cx=\"91\" cy=\"57\" rx=\"20\" ry=\"20\" fill=\"var(--face)\" stroke=\"currentColor\"/><ellipse cx=\"78.2\" cy=\"83.58\" rx=\"20\" ry=\"20\" fill=\"var(--face)\" stroke=\"currentColor\"/><ellipse cx=\"49.43\" cy=\"90.15\" rx=\"20\" ry=\"20\" fill=\"var(--face)\" stroke=\"currentColor\"/><ellipse cx=\"26.37\" cy=\"71.75\" rx=\"20\" ry=\"20\" fill=\"var(--face)\" stroke=\"currentColor\"/><ellipse cx=\"26.37\" cy=\"42.25\" rx=\"20\" ry=\"20\" fill=\"var(--face)\" stroke=\"currentColor\"/><ellipse cx=\"49.43\" cy=\"23.85\" rx=\"20\" ry=\"20\" fill=\"var(--face)\" stroke=\"currentColor\"/><ellipse cx=\"78.2\" cy=\"30.42\" rx=\"20\" ry=\"20\" fill=\"var(--face)\" stroke=\"currentColor\"/><circle cx=\"57\" cy=\"57\" r=\"27\" fill=\"var(--face)\" stroke=\"currentColor\" stroke-width=\"3\"/><g color=\"currentColor\" stroke=\"currentColor\" stroke-width=\"1.75\" fill=\"none\" transform=\"translate(41 41) scale(1.33)\"><path d=\"M7 6h10q3 0 4 5l1 6q0 4-4 2l-3-3H9l-3 3q-4 2-4-2l1-6q1-5 4-5ZM6 11h4M8 9v4M16 12h.2m2-2h.2M12 6V3h3\"/></g>"
        },
        {
          "key": "item1",
          "type": "control",
          "label": "Discover",
          "x": 228.667,
          "y": 152,
          "width": 114,
          "height": 114,
          "shape": "circle",
          "bare": true,
          "bind": {
            "dy": [
              26.434,
              -25.018
            ]
          },
          "svg": "<ellipse cx=\"91\" cy=\"57\" rx=\"20\" ry=\"20\" fill=\"var(--face)\" stroke=\"currentColor\"/><ellipse cx=\"78.2\" cy=\"83.58\" rx=\"20\" ry=\"20\" fill=\"var(--face)\" stroke=\"currentColor\"/><ellipse cx=\"49.43\" cy=\"90.15\" rx=\"20\" ry=\"20\" fill=\"var(--face)\" stroke=\"currentColor\"/><ellipse cx=\"26.37\" cy=\"71.75\" rx=\"20\" ry=\"20\" fill=\"var(--face)\" stroke=\"currentColor\"/><ellipse cx=\"26.37\" cy=\"42.25\" rx=\"20\" ry=\"20\" fill=\"var(--face)\" stroke=\"currentColor\"/><ellipse cx=\"49.43\" cy=\"23.85\" rx=\"20\" ry=\"20\" fill=\"var(--face)\" stroke=\"currentColor\"/><ellipse cx=\"78.2\" cy=\"30.42\" rx=\"20\" ry=\"20\" fill=\"var(--face)\" stroke=\"currentColor\"/><circle cx=\"57\" cy=\"57\" r=\"27\" fill=\"var(--face)\" stroke=\"currentColor\" stroke-width=\"3\"/><g color=\"currentColor\" stroke=\"currentColor\" stroke-width=\"1.75\" fill=\"none\" transform=\"translate(41 41) scale(1.33)\"><circle cx=\"12\" cy=\"12\" r=\"5\"/><path d=\"M12 1v3m0 16v3M1 12h3m16 0h3M4 4l2 2m12 12 2 2M4 20l2-2M18 6l2-2\"/></g>"
        },
        {
          "key": "item2",
          "type": "control",
          "label": "Music",
          "x": 364.333,
          "y": 249,
          "width": 114,
          "height": 114,
          "shape": "circle",
          "bare": true,
          "bind": {
            "dy": [
              -51.305,
              48.557
            ]
          },
          "svg": "<ellipse cx=\"91\" cy=\"57\" rx=\"20\" ry=\"20\" fill=\"var(--face)\" stroke=\"currentColor\"/><ellipse cx=\"78.2\" cy=\"83.58\" rx=\"20\" ry=\"20\" fill=\"var(--face)\" stroke=\"currentColor\"/><ellipse cx=\"49.43\" cy=\"90.15\" rx=\"20\" ry=\"20\" fill=\"var(--face)\" stroke=\"currentColor\"/><ellipse cx=\"26.37\" cy=\"71.75\" rx=\"20\" ry=\"20\" fill=\"var(--face)\" stroke=\"currentColor\"/><ellipse cx=\"26.37\" cy=\"42.25\" rx=\"20\" ry=\"20\" fill=\"var(--face)\" stroke=\"currentColor\"/><ellipse cx=\"49.43\" cy=\"23.85\" rx=\"20\" ry=\"20\" fill=\"var(--face)\" stroke=\"currentColor\"/><ellipse cx=\"78.2\" cy=\"30.42\" rx=\"20\" ry=\"20\" fill=\"var(--face)\" stroke=\"currentColor\"/><circle cx=\"57\" cy=\"57\" r=\"27\" fill=\"var(--face)\" stroke=\"currentColor\" stroke-width=\"3\"/><g color=\"currentColor\" stroke=\"currentColor\" stroke-width=\"1.75\" fill=\"none\" transform=\"translate(41 41) scale(1.33)\"><path d=\"M9 17V6l11-3v12M9 10l11-3\"/><ellipse cx=\"6\" cy=\"17.5\" rx=\"3\" ry=\"2.5\"/><ellipse cx=\"17\" cy=\"15\" rx=\"3\" ry=\"2.5\"/></g>"
        },
        {
          "key": "item3",
          "type": "control",
          "label": "Favorites",
          "x": 500,
          "y": 152,
          "width": 114,
          "height": 114,
          "shape": "circle",
          "bare": true,
          "bind": {
            "dy": [
              -18.315,
              17.334
            ]
          },
          "svg": "<ellipse cx=\"91\" cy=\"57\" rx=\"20\" ry=\"20\" fill=\"var(--face)\" stroke=\"currentColor\"/><ellipse cx=\"78.2\" cy=\"83.58\" rx=\"20\" ry=\"20\" fill=\"var(--face)\" stroke=\"currentColor\"/><ellipse cx=\"49.43\" cy=\"90.15\" rx=\"20\" ry=\"20\" fill=\"var(--face)\" stroke=\"currentColor\"/><ellipse cx=\"26.37\" cy=\"71.75\" rx=\"20\" ry=\"20\" fill=\"var(--face)\" stroke=\"currentColor\"/><ellipse cx=\"26.37\" cy=\"42.25\" rx=\"20\" ry=\"20\" fill=\"var(--face)\" stroke=\"currentColor\"/><ellipse cx=\"49.43\" cy=\"23.85\" rx=\"20\" ry=\"20\" fill=\"var(--face)\" stroke=\"currentColor\"/><ellipse cx=\"78.2\" cy=\"30.42\" rx=\"20\" ry=\"20\" fill=\"var(--face)\" stroke=\"currentColor\"/><circle cx=\"57\" cy=\"57\" r=\"27\" fill=\"var(--face)\" stroke=\"currentColor\" stroke-width=\"3\"/><g color=\"currentColor\" stroke=\"currentColor\" stroke-width=\"1.75\" fill=\"none\" transform=\"translate(41 41) scale(1.33)\"><path d=\"M12 21C10 18 2 14 2 8c0-7 8-7 10-1 3-6 10-6 10 1 0 5-7 10-10 13Z\"/></g>"
        },
        {
          "key": "item4",
          "type": "control",
          "label": "Rush",
          "x": 635.667,
          "y": 249,
          "width": 114,
          "height": 114,
          "shape": "circle",
          "bare": true,
          "bind": {
            "dy": [
              54.204,
              -51.3
            ]
          },
          "svg": "<ellipse cx=\"91\" cy=\"57\" rx=\"20\" ry=\"20\" fill=\"var(--face)\" stroke=\"currentColor\"/><ellipse cx=\"78.2\" cy=\"83.58\" rx=\"20\" ry=\"20\" fill=\"var(--face)\" stroke=\"currentColor\"/><ellipse cx=\"49.43\" cy=\"90.15\" rx=\"20\" ry=\"20\" fill=\"var(--face)\" stroke=\"currentColor\"/><ellipse cx=\"26.37\" cy=\"71.75\" rx=\"20\" ry=\"20\" fill=\"var(--face)\" stroke=\"currentColor\"/><ellipse cx=\"26.37\" cy=\"42.25\" rx=\"20\" ry=\"20\" fill=\"var(--face)\" stroke=\"currentColor\"/><ellipse cx=\"49.43\" cy=\"23.85\" rx=\"20\" ry=\"20\" fill=\"var(--face)\" stroke=\"currentColor\"/><ellipse cx=\"78.2\" cy=\"30.42\" rx=\"20\" ry=\"20\" fill=\"var(--face)\" stroke=\"currentColor\"/><circle cx=\"57\" cy=\"57\" r=\"27\" fill=\"var(--face)\" stroke=\"currentColor\" stroke-width=\"3\"/><g color=\"currentColor\" stroke=\"currentColor\" stroke-width=\"1.75\" fill=\"none\" transform=\"translate(41 41) scale(1.33)\"><path d=\"M14 1 3 14h8l-1 9 11-14h-9Z\"/></g>"
        },
        {
          "key": "item5",
          "type": "control",
          "label": "Grow",
          "x": 771.333,
          "y": 152,
          "width": 114,
          "height": 114,
          "shape": "circle",
          "bare": true,
          "bind": {
            "dy": [
              9.738,
              -9.216
            ]
          },
          "svg": "<ellipse cx=\"91\" cy=\"57\" rx=\"20\" ry=\"20\" fill=\"var(--face)\" stroke=\"currentColor\"/><ellipse cx=\"78.2\" cy=\"83.58\" rx=\"20\" ry=\"20\" fill=\"var(--face)\" stroke=\"currentColor\"/><ellipse cx=\"49.43\" cy=\"90.15\" rx=\"20\" ry=\"20\" fill=\"var(--face)\" stroke=\"currentColor\"/><ellipse cx=\"26.37\" cy=\"71.75\" rx=\"20\" ry=\"20\" fill=\"var(--face)\" stroke=\"currentColor\"/><ellipse cx=\"26.37\" cy=\"42.25\" rx=\"20\" ry=\"20\" fill=\"var(--face)\" stroke=\"currentColor\"/><ellipse cx=\"49.43\" cy=\"23.85\" rx=\"20\" ry=\"20\" fill=\"var(--face)\" stroke=\"currentColor\"/><ellipse cx=\"78.2\" cy=\"30.42\" rx=\"20\" ry=\"20\" fill=\"var(--face)\" stroke=\"currentColor\"/><circle cx=\"57\" cy=\"57\" r=\"27\" fill=\"var(--face)\" stroke=\"currentColor\" stroke-width=\"3\"/><g color=\"currentColor\" stroke=\"currentColor\" stroke-width=\"1.75\" fill=\"none\" transform=\"translate(41 41) scale(1.33)\"><path d=\"M12 21v-6Q3 16 3 6q9 0 9 9 0-11 9-12 0 9-9 10m-6 8h12\"/></g>"
        },
        {
          "key": "item6",
          "type": "control",
          "label": "Photos",
          "x": 907,
          "y": 249,
          "width": 114,
          "height": 114,
          "shape": "circle",
          "bare": true,
          "bind": {
            "dy": [
              -55.744,
              52.758
            ]
          },
          "svg": "<ellipse cx=\"91\" cy=\"57\" rx=\"20\" ry=\"20\" fill=\"var(--face)\" stroke=\"currentColor\"/><ellipse cx=\"78.2\" cy=\"83.58\" rx=\"20\" ry=\"20\" fill=\"var(--face)\" stroke=\"currentColor\"/><ellipse cx=\"49.43\" cy=\"90.15\" rx=\"20\" ry=\"20\" fill=\"var(--face)\" stroke=\"currentColor\"/><ellipse cx=\"26.37\" cy=\"71.75\" rx=\"20\" ry=\"20\" fill=\"var(--face)\" stroke=\"currentColor\"/><ellipse cx=\"26.37\" cy=\"42.25\" rx=\"20\" ry=\"20\" fill=\"var(--face)\" stroke=\"currentColor\"/><ellipse cx=\"49.43\" cy=\"23.85\" rx=\"20\" ry=\"20\" fill=\"var(--face)\" stroke=\"currentColor\"/><ellipse cx=\"78.2\" cy=\"30.42\" rx=\"20\" ry=\"20\" fill=\"var(--face)\" stroke=\"currentColor\"/><circle cx=\"57\" cy=\"57\" r=\"27\" fill=\"var(--face)\" stroke=\"currentColor\" stroke-width=\"3\"/><g color=\"currentColor\" stroke=\"currentColor\" stroke-width=\"1.75\" fill=\"none\" transform=\"translate(41 41) scale(1.33)\"><path d=\"M6 7H3q-1 0-1 2v9q0 2 2 2h16q2 0 2-2V9q0-2-2-2h-3l-2-3H9L7 7Z\"/><circle cx=\"12\" cy=\"13\" r=\"4\"/><path d=\"M18 10h.3\"/></g>"
        }
      ]
    },
    "tall": {
      "width": 520,
      "height": 775,
      "layers": [
        {
          "type": "art",
          "key": "sky",
          "label": "Sparkles",
          "x": 260,
          "y": 387.5,
          "width": 520,
          "height": 775,
          "svg": "<path transform=\"translate(464 643) scale(1.33)\" fill=\"white\" stroke=\"var(--blue)\" d=\"M0-18Q1-1 14 0Q1 1 0 18Q-1 1-14 0Q-1-1 0-18Z\"/><path transform=\"translate(65 69) scale(1)\" fill=\"white\" stroke=\"var(--blue)\" d=\"M0-18Q1-1 14 0Q1 1 0 18Q-1 1-14 0Q-1-1 0-18Z\"/><path transform=\"translate(97 57) scale(0.53)\" fill=\"white\" stroke=\"var(--blue)\" d=\"M0-18Q1-1 14 0Q1 1 0 18Q-1 1-14 0Q-1-1 0-18Z\"/>"
        },
        {
          "type": "connector",
          "key": "stem0",
          "label": "stem0",
          "from": "pot",
          "to": "item0",
          "kind": "stem",
          "fromPort": [
            29.412,
            10
          ],
          "decoration": "<g transform=\"translate(0 0) rotate(-85) scale(1)\"><path d=\"M0 0Q7-39 53-35Q47 4 0 0Z\" fill=\"var(--face)\" stroke=\"currentColor\" stroke-width=\"3\"/></g>"
        },
        {
          "type": "connector",
          "key": "stem1",
          "label": "stem1",
          "from": "pot",
          "to": "item1",
          "kind": "stem",
          "fromPort": [
            36.275,
            10
          ],
          "decoration": "<g transform=\"translate(0 0) rotate(6) scale(1)\"><path d=\"M0 0Q7-39 53-35Q47 4 0 0Z\" fill=\"var(--face)\" stroke=\"currentColor\" stroke-width=\"3\"/></g>"
        },
        {
          "type": "connector",
          "key": "stem2",
          "label": "stem2",
          "from": "pot",
          "to": "item2",
          "kind": "stem",
          "fromPort": [
            43.137,
            10
          ],
          "decoration": "<g transform=\"translate(0 0) rotate(-85) scale(1)\"><path d=\"M0 0Q7-39 53-35Q47 4 0 0Z\" fill=\"var(--face)\" stroke=\"currentColor\" stroke-width=\"3\"/></g>"
        },
        {
          "type": "connector",
          "key": "stem3",
          "label": "stem3",
          "from": "pot",
          "to": "item3",
          "kind": "stem",
          "fromPort": [
            50,
            10
          ],
          "decoration": "<g transform=\"translate(0 0) rotate(6) scale(1)\"><path d=\"M0 0Q7-39 53-35Q47 4 0 0Z\" fill=\"var(--face)\" stroke=\"currentColor\" stroke-width=\"3\"/></g>"
        },
        {
          "type": "connector",
          "key": "stem4",
          "label": "stem4",
          "from": "pot",
          "to": "item4",
          "kind": "stem",
          "fromPort": [
            56.863,
            10
          ],
          "decoration": "<g transform=\"translate(0 0) rotate(-85) scale(1)\"><path d=\"M0 0Q7-39 53-35Q47 4 0 0Z\" fill=\"var(--face)\" stroke=\"currentColor\" stroke-width=\"3\"/></g>"
        },
        {
          "type": "connector",
          "key": "stem5",
          "label": "stem5",
          "from": "pot",
          "to": "item5",
          "kind": "stem",
          "fromPort": [
            63.725,
            10
          ],
          "decoration": "<g transform=\"translate(0 0) rotate(6) scale(1)\"><path d=\"M0 0Q7-39 53-35Q47 4 0 0Z\" fill=\"var(--face)\" stroke=\"currentColor\" stroke-width=\"3\"/></g>"
        },
        {
          "type": "connector",
          "key": "stem6",
          "label": "stem6",
          "from": "pot",
          "to": "item6",
          "kind": "stem",
          "fromPort": [
            70.588,
            10
          ],
          "decoration": "<g transform=\"translate(0 0) rotate(-85) scale(1)\"><path d=\"M0 0Q7-39 53-35Q47 4 0 0Z\" fill=\"var(--face)\" stroke=\"currentColor\" stroke-width=\"3\"/></g>"
        },
        {
          "type": "art",
          "key": "pot",
          "label": "Planter",
          "x": 260,
          "y": 697,
          "width": 306,
          "height": 128,
          "svg": "<path d=\"M10 9H296L268 121H38Z\" fill=\"var(--tint)\" stroke=\"currentColor\" stroke-width=\"3\"/><rect x=\"0\" y=\"0\" width=\"306\" height=\"30\" rx=\"10\" fill=\"white\" stroke=\"currentColor\"/><text x=\"153\" y=\"88\" text-anchor=\"middle\" stroke=\"none\" font-family=\"Fredoka,sans-serif\" font-weight=\"700\" fill=\"currentColor\" font-size=\"43\" color=\"var(--blue)\">Bloom Box</text>"
        },
        {
          "key": "item0",
          "type": "control",
          "label": "Play",
          "x": 65,
          "y": 357,
          "width": 114,
          "height": 114,
          "shape": "circle",
          "bare": true,
          "bind": {
            "dy": [
              32.817,
              -31.976
            ]
          },
          "svg": "<ellipse cx=\"91\" cy=\"57\" rx=\"20\" ry=\"20\" fill=\"var(--face)\" stroke=\"currentColor\"/><ellipse cx=\"78.2\" cy=\"83.58\" rx=\"20\" ry=\"20\" fill=\"var(--face)\" stroke=\"currentColor\"/><ellipse cx=\"49.43\" cy=\"90.15\" rx=\"20\" ry=\"20\" fill=\"var(--face)\" stroke=\"currentColor\"/><ellipse cx=\"26.37\" cy=\"71.75\" rx=\"20\" ry=\"20\" fill=\"var(--face)\" stroke=\"currentColor\"/><ellipse cx=\"26.37\" cy=\"42.25\" rx=\"20\" ry=\"20\" fill=\"var(--face)\" stroke=\"currentColor\"/><ellipse cx=\"49.43\" cy=\"23.85\" rx=\"20\" ry=\"20\" fill=\"var(--face)\" stroke=\"currentColor\"/><ellipse cx=\"78.2\" cy=\"30.42\" rx=\"20\" ry=\"20\" fill=\"var(--face)\" stroke=\"currentColor\"/><circle cx=\"57\" cy=\"57\" r=\"27\" fill=\"var(--face)\" stroke=\"currentColor\" stroke-width=\"3\"/><g color=\"currentColor\" stroke=\"currentColor\" stroke-width=\"1.75\" fill=\"none\" transform=\"translate(41 41) scale(1.33)\"><path d=\"M7 6h10q3 0 4 5l1 6q0 4-4 2l-3-3H9l-3 3q-4 2-4-2l1-6q1-5 4-5ZM6 11h4M8 9v4M16 12h.2m2-2h.2M12 6V3h3\"/></g>"
        },
        {
          "key": "item1",
          "type": "control",
          "label": "Discover",
          "x": 130,
          "y": 149,
          "width": 114,
          "height": 114,
          "shape": "circle",
          "bare": true,
          "bind": {
            "dy": [
              18.409,
              -17.937
            ]
          },
          "svg": "<ellipse cx=\"91\" cy=\"57\" rx=\"20\" ry=\"20\" fill=\"var(--face)\" stroke=\"currentColor\"/><ellipse cx=\"78.2\" cy=\"83.58\" rx=\"20\" ry=\"20\" fill=\"var(--face)\" stroke=\"currentColor\"/><ellipse cx=\"49.43\" cy=\"90.15\" rx=\"20\" ry=\"20\" fill=\"var(--face)\" stroke=\"currentColor\"/><ellipse cx=\"26.37\" cy=\"71.75\" rx=\"20\" ry=\"20\" fill=\"var(--face)\" stroke=\"currentColor\"/><ellipse cx=\"26.37\" cy=\"42.25\" rx=\"20\" ry=\"20\" fill=\"var(--face)\" stroke=\"currentColor\"/><ellipse cx=\"49.43\" cy=\"23.85\" rx=\"20\" ry=\"20\" fill=\"var(--face)\" stroke=\"currentColor\"/><ellipse cx=\"78.2\" cy=\"30.42\" rx=\"20\" ry=\"20\" fill=\"var(--face)\" stroke=\"currentColor\"/><circle cx=\"57\" cy=\"57\" r=\"27\" fill=\"var(--face)\" stroke=\"currentColor\" stroke-width=\"3\"/><g color=\"currentColor\" stroke=\"currentColor\" stroke-width=\"1.75\" fill=\"none\" transform=\"translate(41 41) scale(1.33)\"><circle cx=\"12\" cy=\"12\" r=\"5\"/><path d=\"M12 1v3m0 16v3M1 12h3m16 0h3M4 4l2 2m12 12 2 2M4 20l2-2M18 6l2-2\"/></g>"
        },
        {
          "key": "item2",
          "type": "control",
          "label": "Music",
          "x": 195,
          "y": 357,
          "width": 114,
          "height": 114,
          "shape": "circle",
          "bare": true,
          "bind": {
            "dy": [
              -35.73,
              34.814
            ]
          },
          "svg": "<ellipse cx=\"91\" cy=\"57\" rx=\"20\" ry=\"20\" fill=\"var(--face)\" stroke=\"currentColor\"/><ellipse cx=\"78.2\" cy=\"83.58\" rx=\"20\" ry=\"20\" fill=\"var(--face)\" stroke=\"currentColor\"/><ellipse cx=\"49.43\" cy=\"90.15\" rx=\"20\" ry=\"20\" fill=\"var(--face)\" stroke=\"currentColor\"/><ellipse cx=\"26.37\" cy=\"71.75\" rx=\"20\" ry=\"20\" fill=\"var(--face)\" stroke=\"currentColor\"/><ellipse cx=\"26.37\" cy=\"42.25\" rx=\"20\" ry=\"20\" fill=\"var(--face)\" stroke=\"currentColor\"/><ellipse cx=\"49.43\" cy=\"23.85\" rx=\"20\" ry=\"20\" fill=\"var(--face)\" stroke=\"currentColor\"/><ellipse cx=\"78.2\" cy=\"30.42\" rx=\"20\" ry=\"20\" fill=\"var(--face)\" stroke=\"currentColor\"/><circle cx=\"57\" cy=\"57\" r=\"27\" fill=\"var(--face)\" stroke=\"currentColor\" stroke-width=\"3\"/><g color=\"currentColor\" stroke=\"currentColor\" stroke-width=\"1.75\" fill=\"none\" transform=\"translate(41 41) scale(1.33)\"><path d=\"M9 17V6l11-3v12M9 10l11-3\"/><ellipse cx=\"6\" cy=\"17.5\" rx=\"3\" ry=\"2.5\"/><ellipse cx=\"17\" cy=\"15\" rx=\"3\" ry=\"2.5\"/></g>"
        },
        {
          "key": "item3",
          "type": "control",
          "label": "Favorites",
          "x": 260,
          "y": 149,
          "width": 114,
          "height": 114,
          "shape": "circle",
          "bare": true,
          "bind": {
            "dy": [
              -12.755,
              12.428
            ]
          },
          "svg": "<ellipse cx=\"91\" cy=\"57\" rx=\"20\" ry=\"20\" fill=\"var(--face)\" stroke=\"currentColor\"/><ellipse cx=\"78.2\" cy=\"83.58\" rx=\"20\" ry=\"20\" fill=\"var(--face)\" stroke=\"currentColor\"/><ellipse cx=\"49.43\" cy=\"90.15\" rx=\"20\" ry=\"20\" fill=\"var(--face)\" stroke=\"currentColor\"/><ellipse cx=\"26.37\" cy=\"71.75\" rx=\"20\" ry=\"20\" fill=\"var(--face)\" stroke=\"currentColor\"/><ellipse cx=\"26.37\" cy=\"42.25\" rx=\"20\" ry=\"20\" fill=\"var(--face)\" stroke=\"currentColor\"/><ellipse cx=\"49.43\" cy=\"23.85\" rx=\"20\" ry=\"20\" fill=\"var(--face)\" stroke=\"currentColor\"/><ellipse cx=\"78.2\" cy=\"30.42\" rx=\"20\" ry=\"20\" fill=\"var(--face)\" stroke=\"currentColor\"/><circle cx=\"57\" cy=\"57\" r=\"27\" fill=\"var(--face)\" stroke=\"currentColor\" stroke-width=\"3\"/><g color=\"currentColor\" stroke=\"currentColor\" stroke-width=\"1.75\" fill=\"none\" transform=\"translate(41 41) scale(1.33)\"><path d=\"M12 21C10 18 2 14 2 8c0-7 8-7 10-1 3-6 10-6 10 1 0 5-7 10-10 13Z\"/></g>"
        },
        {
          "key": "item4",
          "type": "control",
          "label": "Rush",
          "x": 325,
          "y": 357,
          "width": 114,
          "height": 114,
          "shape": "circle",
          "bare": true,
          "bind": {
            "dy": [
              37.749,
              -36.781
            ]
          },
          "svg": "<ellipse cx=\"91\" cy=\"57\" rx=\"20\" ry=\"20\" fill=\"var(--face)\" stroke=\"currentColor\"/><ellipse cx=\"78.2\" cy=\"83.58\" rx=\"20\" ry=\"20\" fill=\"var(--face)\" stroke=\"currentColor\"/><ellipse cx=\"49.43\" cy=\"90.15\" rx=\"20\" ry=\"20\" fill=\"var(--face)\" stroke=\"currentColor\"/><ellipse cx=\"26.37\" cy=\"71.75\" rx=\"20\" ry=\"20\" fill=\"var(--face)\" stroke=\"currentColor\"/><ellipse cx=\"26.37\" cy=\"42.25\" rx=\"20\" ry=\"20\" fill=\"var(--face)\" stroke=\"currentColor\"/><ellipse cx=\"49.43\" cy=\"23.85\" rx=\"20\" ry=\"20\" fill=\"var(--face)\" stroke=\"currentColor\"/><ellipse cx=\"78.2\" cy=\"30.42\" rx=\"20\" ry=\"20\" fill=\"var(--face)\" stroke=\"currentColor\"/><circle cx=\"57\" cy=\"57\" r=\"27\" fill=\"var(--face)\" stroke=\"currentColor\" stroke-width=\"3\"/><g color=\"currentColor\" stroke=\"currentColor\" stroke-width=\"1.75\" fill=\"none\" transform=\"translate(41 41) scale(1.33)\"><path d=\"M14 1 3 14h8l-1 9 11-14h-9Z\"/></g>"
        },
        {
          "key": "item5",
          "type": "control",
          "label": "Grow",
          "x": 390,
          "y": 149,
          "width": 114,
          "height": 114,
          "shape": "circle",
          "bare": true,
          "bind": {
            "dy": [
              6.782,
              -6.608
            ]
          },
          "svg": "<ellipse cx=\"91\" cy=\"57\" rx=\"20\" ry=\"20\" fill=\"var(--face)\" stroke=\"currentColor\"/><ellipse cx=\"78.2\" cy=\"83.58\" rx=\"20\" ry=\"20\" fill=\"var(--face)\" stroke=\"currentColor\"/><ellipse cx=\"49.43\" cy=\"90.15\" rx=\"20\" ry=\"20\" fill=\"var(--face)\" stroke=\"currentColor\"/><ellipse cx=\"26.37\" cy=\"71.75\" rx=\"20\" ry=\"20\" fill=\"var(--face)\" stroke=\"currentColor\"/><ellipse cx=\"26.37\" cy=\"42.25\" rx=\"20\" ry=\"20\" fill=\"var(--face)\" stroke=\"currentColor\"/><ellipse cx=\"49.43\" cy=\"23.85\" rx=\"20\" ry=\"20\" fill=\"var(--face)\" stroke=\"currentColor\"/><ellipse cx=\"78.2\" cy=\"30.42\" rx=\"20\" ry=\"20\" fill=\"var(--face)\" stroke=\"currentColor\"/><circle cx=\"57\" cy=\"57\" r=\"27\" fill=\"var(--face)\" stroke=\"currentColor\" stroke-width=\"3\"/><g color=\"currentColor\" stroke=\"currentColor\" stroke-width=\"1.75\" fill=\"none\" transform=\"translate(41 41) scale(1.33)\"><path d=\"M12 21v-6Q3 16 3 6q9 0 9 9 0-11 9-12 0 9-9 10m-6 8h12\"/></g>"
        },
        {
          "key": "item6",
          "type": "control",
          "label": "Photos",
          "x": 455,
          "y": 357,
          "width": 114,
          "height": 114,
          "shape": "circle",
          "bare": true,
          "bind": {
            "dy": [
              -38.822,
              37.827
            ]
          },
          "svg": "<ellipse cx=\"91\" cy=\"57\" rx=\"20\" ry=\"20\" fill=\"var(--face)\" stroke=\"currentColor\"/><ellipse cx=\"78.2\" cy=\"83.58\" rx=\"20\" ry=\"20\" fill=\"var(--face)\" stroke=\"currentColor\"/><ellipse cx=\"49.43\" cy=\"90.15\" rx=\"20\" ry=\"20\" fill=\"var(--face)\" stroke=\"currentColor\"/><ellipse cx=\"26.37\" cy=\"71.75\" rx=\"20\" ry=\"20\" fill=\"var(--face)\" stroke=\"currentColor\"/><ellipse cx=\"26.37\" cy=\"42.25\" rx=\"20\" ry=\"20\" fill=\"var(--face)\" stroke=\"currentColor\"/><ellipse cx=\"49.43\" cy=\"23.85\" rx=\"20\" ry=\"20\" fill=\"var(--face)\" stroke=\"currentColor\"/><ellipse cx=\"78.2\" cy=\"30.42\" rx=\"20\" ry=\"20\" fill=\"var(--face)\" stroke=\"currentColor\"/><circle cx=\"57\" cy=\"57\" r=\"27\" fill=\"var(--face)\" stroke=\"currentColor\" stroke-width=\"3\"/><g color=\"currentColor\" stroke=\"currentColor\" stroke-width=\"1.75\" fill=\"none\" transform=\"translate(41 41) scale(1.33)\"><path d=\"M6 7H3q-1 0-1 2v9q0 2 2 2h16q2 0 2-2V9q0-2-2-2h-3l-2-3H9L7 7Z\"/><circle cx=\"12\" cy=\"13\" r=\"4\"/><path d=\"M18 10h.3\"/></g>"
        }
      ]
    }
  },
  "hive": {
    "format": "playroom-connected",
    "version": 1,
    "title": "Hive Mind",
    "parameter": "Spacing",
    "value": 8,
    "selected": "item6",
    "wide": {
      "width": 1000,
      "height": 580,
      "layers": [
        {
          "type": "art",
          "key": "sky",
          "label": "Bee and title",
          "x": 500,
          "y": 290,
          "width": 1000,
          "height": 580,
          "svg": "<g transform=\"translate(500 65) rotate(0) scale(1)\"><text x=\"0\" y=\"0\" text-anchor=\"middle\" stroke=\"none\" font-family=\"Fredoka,sans-serif\" font-weight=\"700\" fill=\"currentColor\" font-size=\"44\" color=\"currentColor\">Hive Mind</text><path d=\"M-83.16 12q83.16-6 166.32 2l-24 5\" fill=\"none\" stroke=\"var(--blue)\" stroke-width=\"4\"/></g><g transform=\"translate(915 516) rotate(-25) scale(1)\"><ellipse cx=\"-8\" cy=\"-18\" rx=\"13\" ry=\"24\" fill=\"white\" stroke=\"currentColor\"/><ellipse cx=\"12\" cy=\"-21\" rx=\"13\" ry=\"21\" fill=\"white\" stroke=\"currentColor\"/><ellipse cx=\"0\" cy=\"0\" rx=\"33\" ry=\"20\" fill=\"var(--tint)\" stroke=\"currentColor\"/><path d=\"M-14-16v32m14 2v-36\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"6\"/><circle cx=\"17\" cy=\"-3\" r=\"3\" fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"3\"/></g><path d=\"M26 520q57-96 63-19t-51-6\" stroke-dasharray=\"6 8\" stroke=\"var(--blue)\"/>"
        },
        {
          "type": "joint",
          "key": "flight",
          "label": "flight",
          "x": 38,
          "y": 495
        },
        {
          "type": "connector",
          "key": "flightpath",
          "label": "flightpath",
          "from": "flight",
          "to": "$selected",
          "kind": "cable",
          "sag": 105,
          "accent": true,
          "dash": "6 8"
        },
        {
          "key": "swarm",
          "type": "group",
          "label": "swarm",
          "x": 500,
          "y": 290,
          "bind": {
            "scaleX": [
              1.04,
              1.25
            ],
            "scaleY": [
              1.04,
              1.25
            ]
          }
        },
        {
          "key": "item0",
          "type": "control",
          "label": "Cell 01",
          "x": 326,
          "y": 178,
          "width": 116,
          "height": 128.8,
          "parent": "swarm",
          "upright": true,
          "shape": "polygon",
          "points": [
            [
              50,
              0
            ],
            [
              93.301,
              25
            ],
            [
              93.301,
              75
            ],
            [
              50,
              100
            ],
            [
              6.699,
              75
            ],
            [
              6.699,
              25
            ]
          ],
          "svg": "<text x=\"58\" y=\"72.4\" text-anchor=\"middle\" stroke=\"none\" font-family=\"Fredoka,sans-serif\" font-weight=\"700\" fill=\"currentColor\" font-size=\"27.84\" color=\"var(--blue)\">01</text>"
        },
        {
          "key": "item1",
          "type": "control",
          "label": "Cell 02",
          "x": 442,
          "y": 178,
          "width": 116,
          "height": 128.8,
          "parent": "swarm",
          "upright": true,
          "shape": "polygon",
          "points": [
            [
              50,
              0
            ],
            [
              93.301,
              25
            ],
            [
              93.301,
              75
            ],
            [
              50,
              100
            ],
            [
              6.699,
              75
            ],
            [
              6.699,
              25
            ]
          ],
          "svg": "<g color=\"currentColor\" stroke=\"currentColor\" stroke-width=\"1.75\" fill=\"none\" transform=\"translate(31.9 38.3) scale(2.18)\"><circle cx=\"12\" cy=\"12\" r=\"5\"/><path d=\"M12 1v3m0 16v3M1 12h3m16 0h3M4 4l2 2m12 12 2 2M4 20l2-2M18 6l2-2\"/></g>"
        },
        {
          "key": "item2",
          "type": "control",
          "label": "Cell 03",
          "x": 558,
          "y": 178,
          "width": 116,
          "height": 128.8,
          "parent": "swarm",
          "upright": true,
          "shape": "polygon",
          "points": [
            [
              50,
              0
            ],
            [
              93.301,
              25
            ],
            [
              93.301,
              75
            ],
            [
              50,
              100
            ],
            [
              6.699,
              75
            ],
            [
              6.699,
              25
            ]
          ],
          "svg": "<g color=\"currentColor\" stroke=\"currentColor\" stroke-width=\"1.75\" fill=\"none\" transform=\"translate(31.9 38.3) scale(2.18)\"><path d=\"M9 17V6l11-3v12M9 10l11-3\"/><ellipse cx=\"6\" cy=\"17.5\" rx=\"3\" ry=\"2.5\"/><ellipse cx=\"17\" cy=\"15\" rx=\"3\" ry=\"2.5\"/></g>"
        },
        {
          "key": "item3",
          "type": "control",
          "label": "Cell 04",
          "x": 674,
          "y": 178,
          "width": 116,
          "height": 128.8,
          "parent": "swarm",
          "upright": true,
          "shape": "polygon",
          "points": [
            [
              50,
              0
            ],
            [
              93.301,
              25
            ],
            [
              93.301,
              75
            ],
            [
              50,
              100
            ],
            [
              6.699,
              75
            ],
            [
              6.699,
              25
            ]
          ],
          "svg": "<text x=\"58\" y=\"72.4\" text-anchor=\"middle\" stroke=\"none\" font-family=\"Fredoka,sans-serif\" font-weight=\"700\" fill=\"currentColor\" font-size=\"27.84\" color=\"var(--blue)\">04</text>"
        },
        {
          "key": "item4",
          "type": "control",
          "label": "Cell 05",
          "x": 268,
          "y": 290,
          "width": 116,
          "height": 128.8,
          "parent": "swarm",
          "upright": true,
          "shape": "polygon",
          "points": [
            [
              50,
              0
            ],
            [
              93.301,
              25
            ],
            [
              93.301,
              75
            ],
            [
              50,
              100
            ],
            [
              6.699,
              75
            ],
            [
              6.699,
              25
            ]
          ],
          "svg": "<g color=\"currentColor\" stroke=\"currentColor\" stroke-width=\"1.75\" fill=\"none\" transform=\"translate(31.9 38.3) scale(2.18)\"><path d=\"M14 1 3 14h8l-1 9 11-14h-9Z\"/></g>"
        },
        {
          "key": "item5",
          "type": "control",
          "label": "Cell 06",
          "x": 384,
          "y": 290,
          "width": 116,
          "height": 128.8,
          "parent": "swarm",
          "upright": true,
          "shape": "polygon",
          "points": [
            [
              50,
              0
            ],
            [
              93.301,
              25
            ],
            [
              93.301,
              75
            ],
            [
              50,
              100
            ],
            [
              6.699,
              75
            ],
            [
              6.699,
              25
            ]
          ],
          "svg": "<g color=\"currentColor\" stroke=\"currentColor\" stroke-width=\"1.75\" fill=\"none\" transform=\"translate(31.9 38.3) scale(2.18)\"><path d=\"M12 21v-6Q3 16 3 6q9 0 9 9 0-11 9-12 0 9-9 10m-6 8h12\"/></g>"
        },
        {
          "key": "item6",
          "type": "control",
          "label": "Cell 07",
          "x": 500,
          "y": 290,
          "width": 116,
          "height": 128.8,
          "parent": "swarm",
          "upright": true,
          "shape": "polygon",
          "points": [
            [
              50,
              0
            ],
            [
              93.301,
              25
            ],
            [
              93.301,
              75
            ],
            [
              50,
              100
            ],
            [
              6.699,
              75
            ],
            [
              6.699,
              25
            ]
          ],
          "svg": "<text x=\"58\" y=\"72.4\" text-anchor=\"middle\" stroke=\"none\" font-family=\"Fredoka,sans-serif\" font-weight=\"700\" fill=\"currentColor\" font-size=\"27.84\" color=\"var(--blue)\">07</text>"
        },
        {
          "key": "item7",
          "type": "control",
          "label": "Cell 08",
          "x": 616,
          "y": 290,
          "width": 116,
          "height": 128.8,
          "parent": "swarm",
          "upright": true,
          "shape": "polygon",
          "points": [
            [
              50,
              0
            ],
            [
              93.301,
              25
            ],
            [
              93.301,
              75
            ],
            [
              50,
              100
            ],
            [
              6.699,
              75
            ],
            [
              6.699,
              25
            ]
          ],
          "svg": "<g color=\"currentColor\" stroke=\"currentColor\" stroke-width=\"1.75\" fill=\"none\" transform=\"translate(31.9 38.3) scale(2.18)\"><path d=\"m12 2 3 6 7 1-5 5 1 7-6-3-6 3 1-7-5-5 7-1Z\"/></g>"
        },
        {
          "key": "item8",
          "type": "control",
          "label": "Cell 09",
          "x": 732,
          "y": 290,
          "width": 116,
          "height": 128.8,
          "parent": "swarm",
          "upright": true,
          "shape": "polygon",
          "points": [
            [
              50,
              0
            ],
            [
              93.301,
              25
            ],
            [
              93.301,
              75
            ],
            [
              50,
              100
            ],
            [
              6.699,
              75
            ],
            [
              6.699,
              25
            ]
          ],
          "svg": "<g color=\"currentColor\" stroke=\"currentColor\" stroke-width=\"1.75\" fill=\"none\" transform=\"translate(31.9 38.3) scale(2.18)\"><path d=\"m3 21 1-6L17 2q1-1 3 1t2 3L9 19Zm11-16 5 5M4 15l5 4m-2-3L17 7\"/></g>"
        },
        {
          "key": "item9",
          "type": "control",
          "label": "Cell 10",
          "x": 326,
          "y": 402,
          "width": 116,
          "height": 128.8,
          "parent": "swarm",
          "upright": true,
          "shape": "polygon",
          "points": [
            [
              50,
              0
            ],
            [
              93.301,
              25
            ],
            [
              93.301,
              75
            ],
            [
              50,
              100
            ],
            [
              6.699,
              75
            ],
            [
              6.699,
              25
            ]
          ],
          "svg": "<text x=\"58\" y=\"72.4\" text-anchor=\"middle\" stroke=\"none\" font-family=\"Fredoka,sans-serif\" font-weight=\"700\" fill=\"currentColor\" font-size=\"27.84\" color=\"var(--blue)\">10</text>"
        },
        {
          "key": "item10",
          "type": "control",
          "label": "Cell 11",
          "x": 442,
          "y": 402,
          "width": 116,
          "height": 128.8,
          "parent": "swarm",
          "upright": true,
          "shape": "polygon",
          "points": [
            [
              50,
              0
            ],
            [
              93.301,
              25
            ],
            [
              93.301,
              75
            ],
            [
              50,
              100
            ],
            [
              6.699,
              75
            ],
            [
              6.699,
              25
            ]
          ],
          "svg": "<g color=\"currentColor\" stroke=\"currentColor\" stroke-width=\"1.75\" fill=\"none\" transform=\"translate(31.9 38.3) scale(2.18)\"><rect x=\"2\" y=\"5\" width=\"20\" height=\"15\" rx=\"2\"/><path d=\"m3 6 9 8 9-8M3 19l6-7m12 7-6-7\"/></g>"
        },
        {
          "key": "item11",
          "type": "control",
          "label": "Cell 12",
          "x": 558,
          "y": 402,
          "width": 116,
          "height": 128.8,
          "parent": "swarm",
          "upright": true,
          "shape": "polygon",
          "points": [
            [
              50,
              0
            ],
            [
              93.301,
              25
            ],
            [
              93.301,
              75
            ],
            [
              50,
              100
            ],
            [
              6.699,
              75
            ],
            [
              6.699,
              25
            ]
          ],
          "svg": "<g color=\"currentColor\" stroke=\"currentColor\" stroke-width=\"1.75\" fill=\"none\" transform=\"translate(31.9 38.3) scale(2.18)\"><path d=\"M3 5q3-3 12-2 7 1 7 8t-12 7l-6 4 1-6Q-1 12 3 5Z\"/><path d=\"M7 11h.2m4.5 0h.2m4.5 0h.2\"/></g>"
        },
        {
          "key": "item12",
          "type": "control",
          "label": "Cell 13",
          "x": 674,
          "y": 402,
          "width": 116,
          "height": 128.8,
          "parent": "swarm",
          "upright": true,
          "shape": "polygon",
          "points": [
            [
              50,
              0
            ],
            [
              93.301,
              25
            ],
            [
              93.301,
              75
            ],
            [
              50,
              100
            ],
            [
              6.699,
              75
            ],
            [
              6.699,
              25
            ]
          ],
          "svg": "<text x=\"58\" y=\"72.4\" text-anchor=\"middle\" stroke=\"none\" font-family=\"Fredoka,sans-serif\" font-weight=\"700\" fill=\"currentColor\" font-size=\"27.84\" color=\"var(--blue)\">13</text>"
        }
      ]
    },
    "tall": {
      "width": 520,
      "height": 775,
      "layers": [
        {
          "type": "art",
          "key": "sky",
          "label": "Bee and title",
          "x": 260,
          "y": 387.5,
          "width": 520,
          "height": 775,
          "svg": "<g transform=\"translate(260 97) rotate(0) scale(1)\"><text x=\"0\" y=\"0\" text-anchor=\"middle\" stroke=\"none\" font-family=\"Fredoka,sans-serif\" font-weight=\"700\" fill=\"currentColor\" font-size=\"52\" color=\"currentColor\">Hive Mind</text><path d=\"M-98.28 12q98.28-6 196.56 2l-24 5\" fill=\"none\" stroke=\"var(--blue)\" stroke-width=\"4\"/></g><g transform=\"translate(435 711) rotate(-25) scale(1)\"><ellipse cx=\"-8\" cy=\"-18\" rx=\"13\" ry=\"24\" fill=\"white\" stroke=\"currentColor\"/><ellipse cx=\"12\" cy=\"-21\" rx=\"13\" ry=\"21\" fill=\"white\" stroke=\"currentColor\"/><ellipse cx=\"0\" cy=\"0\" rx=\"33\" ry=\"20\" fill=\"var(--tint)\" stroke=\"currentColor\"/><path d=\"M-14-16v32m14 2v-36\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"6\"/><circle cx=\"17\" cy=\"-3\" r=\"3\" fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"3\"/></g><path d=\"M26 715q57-96 63-19t-51-6\" stroke-dasharray=\"6 8\" stroke=\"var(--blue)\"/>"
        },
        {
          "type": "joint",
          "key": "flight",
          "label": "flight",
          "x": 38,
          "y": 690
        },
        {
          "type": "connector",
          "key": "flightpath",
          "label": "flightpath",
          "from": "flight",
          "to": "$selected",
          "kind": "cable",
          "sag": 105,
          "accent": true,
          "dash": "6 8"
        },
        {
          "key": "swarm",
          "type": "group",
          "label": "swarm",
          "x": 260,
          "y": 387.5,
          "bind": {
            "scaleX": [
              1.04,
              1.17
            ],
            "scaleY": [
              1.04,
              1.17
            ]
          }
        },
        {
          "key": "item0",
          "type": "control",
          "label": "Cell 01",
          "x": 176,
          "y": 223.5,
          "width": 84,
          "height": 94.3,
          "parent": "swarm",
          "upright": true,
          "shape": "polygon",
          "points": [
            [
              50,
              0
            ],
            [
              93.301,
              25
            ],
            [
              93.301,
              75
            ],
            [
              50,
              100
            ],
            [
              6.699,
              75
            ],
            [
              6.699,
              25
            ]
          ],
          "svg": "<text x=\"42\" y=\"55.15\" text-anchor=\"middle\" stroke=\"none\" font-family=\"Fredoka,sans-serif\" font-weight=\"700\" fill=\"currentColor\" font-size=\"20.16\" color=\"var(--blue)\">01</text>"
        },
        {
          "key": "item1",
          "type": "control",
          "label": "Cell 02",
          "x": 260,
          "y": 223.5,
          "width": 84,
          "height": 94.3,
          "parent": "swarm",
          "upright": true,
          "shape": "polygon",
          "points": [
            [
              50,
              0
            ],
            [
              93.301,
              25
            ],
            [
              93.301,
              75
            ],
            [
              50,
              100
            ],
            [
              6.699,
              75
            ],
            [
              6.699,
              25
            ]
          ],
          "svg": "<g color=\"currentColor\" stroke=\"currentColor\" stroke-width=\"1.75\" fill=\"none\" transform=\"translate(23.1 28.25) scale(1.58)\"><circle cx=\"12\" cy=\"12\" r=\"5\"/><path d=\"M12 1v3m0 16v3M1 12h3m16 0h3M4 4l2 2m12 12 2 2M4 20l2-2M18 6l2-2\"/></g>"
        },
        {
          "key": "item2",
          "type": "control",
          "label": "Cell 03",
          "x": 344,
          "y": 223.5,
          "width": 84,
          "height": 94.3,
          "parent": "swarm",
          "upright": true,
          "shape": "polygon",
          "points": [
            [
              50,
              0
            ],
            [
              93.301,
              25
            ],
            [
              93.301,
              75
            ],
            [
              50,
              100
            ],
            [
              6.699,
              75
            ],
            [
              6.699,
              25
            ]
          ],
          "svg": "<g color=\"currentColor\" stroke=\"currentColor\" stroke-width=\"1.75\" fill=\"none\" transform=\"translate(23.1 28.25) scale(1.58)\"><path d=\"M9 17V6l11-3v12M9 10l11-3\"/><ellipse cx=\"6\" cy=\"17.5\" rx=\"3\" ry=\"2.5\"/><ellipse cx=\"17\" cy=\"15\" rx=\"3\" ry=\"2.5\"/></g>"
        },
        {
          "key": "item3",
          "type": "control",
          "label": "Cell 04",
          "x": 134,
          "y": 305.5,
          "width": 84,
          "height": 94.3,
          "parent": "swarm",
          "upright": true,
          "shape": "polygon",
          "points": [
            [
              50,
              0
            ],
            [
              93.301,
              25
            ],
            [
              93.301,
              75
            ],
            [
              50,
              100
            ],
            [
              6.699,
              75
            ],
            [
              6.699,
              25
            ]
          ],
          "svg": "<text x=\"42\" y=\"55.15\" text-anchor=\"middle\" stroke=\"none\" font-family=\"Fredoka,sans-serif\" font-weight=\"700\" fill=\"currentColor\" font-size=\"20.16\" color=\"var(--blue)\">04</text>"
        },
        {
          "key": "item4",
          "type": "control",
          "label": "Cell 05",
          "x": 218,
          "y": 305.5,
          "width": 84,
          "height": 94.3,
          "parent": "swarm",
          "upright": true,
          "shape": "polygon",
          "points": [
            [
              50,
              0
            ],
            [
              93.301,
              25
            ],
            [
              93.301,
              75
            ],
            [
              50,
              100
            ],
            [
              6.699,
              75
            ],
            [
              6.699,
              25
            ]
          ],
          "svg": "<g color=\"currentColor\" stroke=\"currentColor\" stroke-width=\"1.75\" fill=\"none\" transform=\"translate(23.1 28.25) scale(1.58)\"><path d=\"M14 1 3 14h8l-1 9 11-14h-9Z\"/></g>"
        },
        {
          "key": "item5",
          "type": "control",
          "label": "Cell 06",
          "x": 302,
          "y": 305.5,
          "width": 84,
          "height": 94.3,
          "parent": "swarm",
          "upright": true,
          "shape": "polygon",
          "points": [
            [
              50,
              0
            ],
            [
              93.301,
              25
            ],
            [
              93.301,
              75
            ],
            [
              50,
              100
            ],
            [
              6.699,
              75
            ],
            [
              6.699,
              25
            ]
          ],
          "svg": "<g color=\"currentColor\" stroke=\"currentColor\" stroke-width=\"1.75\" fill=\"none\" transform=\"translate(23.1 28.25) scale(1.58)\"><path d=\"M12 21v-6Q3 16 3 6q9 0 9 9 0-11 9-12 0 9-9 10m-6 8h12\"/></g>"
        },
        {
          "key": "item6",
          "type": "control",
          "label": "Cell 07",
          "x": 386,
          "y": 305.5,
          "width": 84,
          "height": 94.3,
          "parent": "swarm",
          "upright": true,
          "shape": "polygon",
          "points": [
            [
              50,
              0
            ],
            [
              93.301,
              25
            ],
            [
              93.301,
              75
            ],
            [
              50,
              100
            ],
            [
              6.699,
              75
            ],
            [
              6.699,
              25
            ]
          ],
          "svg": "<text x=\"42\" y=\"55.15\" text-anchor=\"middle\" stroke=\"none\" font-family=\"Fredoka,sans-serif\" font-weight=\"700\" fill=\"currentColor\" font-size=\"20.16\" color=\"var(--blue)\">07</text>"
        },
        {
          "key": "item7",
          "type": "control",
          "label": "Cell 08",
          "x": 176,
          "y": 387.5,
          "width": 84,
          "height": 94.3,
          "parent": "swarm",
          "upright": true,
          "shape": "polygon",
          "points": [
            [
              50,
              0
            ],
            [
              93.301,
              25
            ],
            [
              93.301,
              75
            ],
            [
              50,
              100
            ],
            [
              6.699,
              75
            ],
            [
              6.699,
              25
            ]
          ],
          "svg": "<g color=\"currentColor\" stroke=\"currentColor\" stroke-width=\"1.75\" fill=\"none\" transform=\"translate(23.1 28.25) scale(1.58)\"><path d=\"m12 2 3 6 7 1-5 5 1 7-6-3-6 3 1-7-5-5 7-1Z\"/></g>"
        },
        {
          "key": "item8",
          "type": "control",
          "label": "Cell 09",
          "x": 260,
          "y": 387.5,
          "width": 84,
          "height": 94.3,
          "parent": "swarm",
          "upright": true,
          "shape": "polygon",
          "points": [
            [
              50,
              0
            ],
            [
              93.301,
              25
            ],
            [
              93.301,
              75
            ],
            [
              50,
              100
            ],
            [
              6.699,
              75
            ],
            [
              6.699,
              25
            ]
          ],
          "svg": "<g color=\"currentColor\" stroke=\"currentColor\" stroke-width=\"1.75\" fill=\"none\" transform=\"translate(23.1 28.25) scale(1.58)\"><path d=\"m3 21 1-6L17 2q1-1 3 1t2 3L9 19Zm11-16 5 5M4 15l5 4m-2-3L17 7\"/></g>"
        },
        {
          "key": "item9",
          "type": "control",
          "label": "Cell 10",
          "x": 344,
          "y": 387.5,
          "width": 84,
          "height": 94.3,
          "parent": "swarm",
          "upright": true,
          "shape": "polygon",
          "points": [
            [
              50,
              0
            ],
            [
              93.301,
              25
            ],
            [
              93.301,
              75
            ],
            [
              50,
              100
            ],
            [
              6.699,
              75
            ],
            [
              6.699,
              25
            ]
          ],
          "svg": "<text x=\"42\" y=\"55.15\" text-anchor=\"middle\" stroke=\"none\" font-family=\"Fredoka,sans-serif\" font-weight=\"700\" fill=\"currentColor\" font-size=\"20.16\" color=\"var(--blue)\">10</text>"
        },
        {
          "key": "item10",
          "type": "control",
          "label": "Cell 11",
          "x": 134,
          "y": 469.5,
          "width": 84,
          "height": 94.3,
          "parent": "swarm",
          "upright": true,
          "shape": "polygon",
          "points": [
            [
              50,
              0
            ],
            [
              93.301,
              25
            ],
            [
              93.301,
              75
            ],
            [
              50,
              100
            ],
            [
              6.699,
              75
            ],
            [
              6.699,
              25
            ]
          ],
          "svg": "<g color=\"currentColor\" stroke=\"currentColor\" stroke-width=\"1.75\" fill=\"none\" transform=\"translate(23.1 28.25) scale(1.58)\"><rect x=\"2\" y=\"5\" width=\"20\" height=\"15\" rx=\"2\"/><path d=\"m3 6 9 8 9-8M3 19l6-7m12 7-6-7\"/></g>"
        },
        {
          "key": "item11",
          "type": "control",
          "label": "Cell 12",
          "x": 218,
          "y": 469.5,
          "width": 84,
          "height": 94.3,
          "parent": "swarm",
          "upright": true,
          "shape": "polygon",
          "points": [
            [
              50,
              0
            ],
            [
              93.301,
              25
            ],
            [
              93.301,
              75
            ],
            [
              50,
              100
            ],
            [
              6.699,
              75
            ],
            [
              6.699,
              25
            ]
          ],
          "svg": "<g color=\"currentColor\" stroke=\"currentColor\" stroke-width=\"1.75\" fill=\"none\" transform=\"translate(23.1 28.25) scale(1.58)\"><path d=\"M3 5q3-3 12-2 7 1 7 8t-12 7l-6 4 1-6Q-1 12 3 5Z\"/><path d=\"M7 11h.2m4.5 0h.2m4.5 0h.2\"/></g>"
        },
        {
          "key": "item12",
          "type": "control",
          "label": "Cell 13",
          "x": 302,
          "y": 469.5,
          "width": 84,
          "height": 94.3,
          "parent": "swarm",
          "upright": true,
          "shape": "polygon",
          "points": [
            [
              50,
              0
            ],
            [
              93.301,
              25
            ],
            [
              93.301,
              75
            ],
            [
              50,
              100
            ],
            [
              6.699,
              75
            ],
            [
              6.699,
              25
            ]
          ],
          "svg": "<text x=\"42\" y=\"55.15\" text-anchor=\"middle\" stroke=\"none\" font-family=\"Fredoka,sans-serif\" font-weight=\"700\" fill=\"currentColor\" font-size=\"20.16\" color=\"var(--blue)\">13</text>"
        },
        {
          "key": "item13",
          "type": "control",
          "label": "Cell 14",
          "x": 386,
          "y": 469.5,
          "width": 84,
          "height": 94.3,
          "parent": "swarm",
          "upright": true,
          "shape": "polygon",
          "points": [
            [
              50,
              0
            ],
            [
              93.301,
              25
            ],
            [
              93.301,
              75
            ],
            [
              50,
              100
            ],
            [
              6.699,
              75
            ],
            [
              6.699,
              25
            ]
          ],
          "svg": "<g color=\"currentColor\" stroke=\"currentColor\" stroke-width=\"1.75\" fill=\"none\" transform=\"translate(23.1 28.25) scale(1.58)\"><circle cx=\"12\" cy=\"12\" r=\"5\"/><path d=\"M12 1v3m0 16v3M1 12h3m16 0h3M4 4l2 2m12 12 2 2M4 20l2-2M18 6l2-2\"/></g>"
        },
        {
          "key": "item14",
          "type": "control",
          "label": "Cell 15",
          "x": 176,
          "y": 551.5,
          "width": 84,
          "height": 94.3,
          "parent": "swarm",
          "upright": true,
          "shape": "polygon",
          "points": [
            [
              50,
              0
            ],
            [
              93.301,
              25
            ],
            [
              93.301,
              75
            ],
            [
              50,
              100
            ],
            [
              6.699,
              75
            ],
            [
              6.699,
              25
            ]
          ],
          "svg": "<g color=\"currentColor\" stroke=\"currentColor\" stroke-width=\"1.75\" fill=\"none\" transform=\"translate(23.1 28.25) scale(1.58)\"><path d=\"M9 17V6l11-3v12M9 10l11-3\"/><ellipse cx=\"6\" cy=\"17.5\" rx=\"3\" ry=\"2.5\"/><ellipse cx=\"17\" cy=\"15\" rx=\"3\" ry=\"2.5\"/></g>"
        },
        {
          "key": "item15",
          "type": "control",
          "label": "Cell 16",
          "x": 260,
          "y": 551.5,
          "width": 84,
          "height": 94.3,
          "parent": "swarm",
          "upright": true,
          "shape": "polygon",
          "points": [
            [
              50,
              0
            ],
            [
              93.301,
              25
            ],
            [
              93.301,
              75
            ],
            [
              50,
              100
            ],
            [
              6.699,
              75
            ],
            [
              6.699,
              25
            ]
          ],
          "svg": "<text x=\"42\" y=\"55.15\" text-anchor=\"middle\" stroke=\"none\" font-family=\"Fredoka,sans-serif\" font-weight=\"700\" fill=\"currentColor\" font-size=\"20.16\" color=\"var(--blue)\">16</text>"
        },
        {
          "key": "item16",
          "type": "control",
          "label": "Cell 17",
          "x": 344,
          "y": 551.5,
          "width": 84,
          "height": 94.3,
          "parent": "swarm",
          "upright": true,
          "shape": "polygon",
          "points": [
            [
              50,
              0
            ],
            [
              93.301,
              25
            ],
            [
              93.301,
              75
            ],
            [
              50,
              100
            ],
            [
              6.699,
              75
            ],
            [
              6.699,
              25
            ]
          ],
          "svg": "<g color=\"currentColor\" stroke=\"currentColor\" stroke-width=\"1.75\" fill=\"none\" transform=\"translate(23.1 28.25) scale(1.58)\"><path d=\"M14 1 3 14h8l-1 9 11-14h-9Z\"/></g>"
        }
      ]
    }
  },
  "tree": {
    "format": "playroom-connected",
    "version": 1,
    "title": "Idea Tree",
    "parameter": "Reach",
    "value": 73,
    "selected": "root",
    "wide": {
      "width": 1000,
      "height": 580,
      "layers": [
        {
          "type": "art",
          "key": "sky",
          "label": "Star field",
          "x": 500,
          "y": 290,
          "width": 1000,
          "height": 580,
          "svg": "<path transform=\"translate(70 404) scale(0.87)\" fill=\"white\" stroke=\"var(--blue)\" d=\"M0-18Q1-1 14 0Q1 1 0 18Q-1 1-14 0Q-1-1 0-18Z\"/><path transform=\"translate(900 492) scale(1.27)\" fill=\"white\" stroke=\"var(--blue)\" d=\"M0-18Q1-1 14 0Q1 1 0 18Q-1 1-14 0Q-1-1 0-18Z\"/><path transform=\"translate(110 470) scale(1.47)\" fill=\"white\" stroke=\"var(--blue)\" d=\"M0-18Q1-1 14 0Q1 1 0 18Q-1 1-14 0Q-1-1 0-18Z\"/><path transform=\"translate(826 506) scale(0.87)\" fill=\"white\" stroke=\"var(--blue)\" d=\"M0-18Q1-1 14 0Q1 1 0 18Q-1 1-14 0Q-1-1 0-18Z\"/><path transform=\"translate(302 68) scale(0.87)\" fill=\"white\" stroke=\"var(--blue)\" d=\"M0-18Q1-1 14 0Q1 1 0 18Q-1 1-14 0Q-1-1 0-18Z\"/><circle cx=\"695\" cy=\"92\" r=\"4\" fill=\"white\"/><circle cx=\"182\" cy=\"491\" r=\"4\" fill=\"white\"/><circle cx=\"717\" cy=\"460\" r=\"4\" fill=\"white\"/>"
        },
        {
          "type": "connector",
          "key": "trunk0",
          "label": "trunk0",
          "from": "root",
          "to": "fork0",
          "kind": "curve",
          "branch": true,
          "bend": 0.86
        },
        {
          "type": "connector",
          "key": "twig0",
          "label": "twig0",
          "from": "fork0",
          "to": "leaf0",
          "kind": "curve",
          "branch": true,
          "bend": 0.86
        },
        {
          "type": "connector",
          "key": "twig1",
          "label": "twig1",
          "from": "fork0",
          "to": "leaf1",
          "kind": "curve",
          "branch": true,
          "bend": 0.86
        },
        {
          "type": "connector",
          "key": "twig2",
          "label": "twig2",
          "from": "fork0",
          "to": "leaf2",
          "kind": "curve",
          "branch": true,
          "bend": 0.86
        },
        {
          "type": "connector",
          "key": "trunk1",
          "label": "trunk1",
          "from": "root",
          "to": "fork1",
          "kind": "curve",
          "branch": true,
          "bend": 0.86
        },
        {
          "type": "connector",
          "key": "twig3",
          "label": "twig3",
          "from": "fork1",
          "to": "leaf3",
          "kind": "curve",
          "branch": true,
          "bend": 0.86
        },
        {
          "type": "connector",
          "key": "twig4",
          "label": "twig4",
          "from": "fork1",
          "to": "leaf4",
          "kind": "curve",
          "branch": true,
          "bend": 0.86
        },
        {
          "type": "connector",
          "key": "twig5",
          "label": "twig5",
          "from": "fork1",
          "to": "leaf5",
          "kind": "curve",
          "branch": true,
          "bend": 0.86
        },
        {
          "type": "connector",
          "key": "trunk2",
          "label": "trunk2",
          "from": "root",
          "to": "fork2",
          "kind": "curve",
          "branch": true,
          "bend": 0.86
        },
        {
          "type": "connector",
          "key": "twig6",
          "label": "twig6",
          "from": "fork2",
          "to": "leaf6",
          "kind": "curve",
          "branch": true,
          "bend": 0.86
        },
        {
          "type": "connector",
          "key": "twig7",
          "label": "twig7",
          "from": "fork2",
          "to": "leaf7",
          "kind": "curve",
          "branch": true,
          "bend": 0.86
        },
        {
          "type": "connector",
          "key": "twig8",
          "label": "twig8",
          "from": "fork2",
          "to": "leaf8",
          "kind": "curve",
          "branch": true,
          "bend": 0.86
        },
        {
          "key": "bough0",
          "type": "track",
          "kind": "arc",
          "label": "bough0",
          "x": 170,
          "y": 226,
          "width": 160,
          "height": 160,
          "span": 180,
          "start": 180,
          "stroke": 0,
          "bind": {
            "width": [
              142,
              218
            ],
            "height": [
              199,
              247
            ],
            "dy": [
              0,
              29
            ]
          }
        },
        {
          "key": "bough1",
          "type": "track",
          "kind": "arc",
          "label": "bough1",
          "x": 500,
          "y": 180,
          "width": 160,
          "height": 160,
          "span": 180,
          "start": 180,
          "stroke": 0,
          "bind": {
            "width": [
              142,
              218
            ],
            "height": [
              199,
              247
            ],
            "dy": [
              0,
              0
            ]
          }
        },
        {
          "key": "bough2",
          "type": "track",
          "kind": "arc",
          "label": "bough2",
          "x": 830,
          "y": 226,
          "width": 160,
          "height": 160,
          "span": 180,
          "start": 180,
          "stroke": 0,
          "bind": {
            "width": [
              142,
              218
            ],
            "height": [
              199,
              247
            ],
            "dy": [
              0,
              29
            ]
          }
        },
        {
          "key": "leaf0",
          "type": "control",
          "label": "Sky",
          "x": 0,
          "y": 0,
          "width": 89,
          "height": 86,
          "track": "bough0",
          "angle": -9,
          "shape": "path",
          "path": "M32 0H81q8 0 8 8V54q0 32-32 32H8q-8 0-8-8V32Q0 0 32 0Z",
          "caption": "Sky",
          "captionY": 61.92,
          "fontSize": 19,
          "svg": "<g color=\"currentColor\" stroke=\"currentColor\" stroke-width=\"1.75\" fill=\"none\" transform=\"translate(29.5 14.24) scale(1.25)\"><circle cx=\"12\" cy=\"12\" r=\"5\"/><path d=\"M12 1v3m0 16v3M1 12h3m16 0h3M4 4l2 2m12 12 2 2M4 20l2-2M18 6l2-2\"/></g>"
        },
        {
          "key": "leaf1",
          "type": "control",
          "label": "Earth",
          "x": 0,
          "y": 0,
          "width": 89,
          "height": 86,
          "track": "bough0",
          "angle": 4,
          "shape": "path",
          "path": "M32 0H81q8 0 8 8V54q0 32-32 32H8q-8 0-8-8V32Q0 0 32 0Z",
          "caption": "Earth",
          "captionY": 61.92,
          "fontSize": 19,
          "svg": "<g color=\"currentColor\" stroke=\"currentColor\" stroke-width=\"1.75\" fill=\"none\" transform=\"translate(29.5 14.24) scale(1.25)\"><path d=\"M12 21v-6Q3 16 3 6q9 0 9 9 0-11 9-12 0 9-9 10m-6 8h12\"/></g>"
        },
        {
          "key": "leaf2",
          "type": "control",
          "label": "Sea",
          "x": 0,
          "y": 0,
          "width": 89,
          "height": 86,
          "track": "bough0",
          "angle": 10,
          "shape": "path",
          "path": "M32 0H81q8 0 8 8V54q0 32-32 32H8q-8 0-8-8V32Q0 0 32 0Z",
          "caption": "Sea",
          "captionY": 61.92,
          "fontSize": 19,
          "svg": "<g color=\"currentColor\" stroke=\"currentColor\" stroke-width=\"1.75\" fill=\"none\" transform=\"translate(29.5 14.24) scale(1.25)\"><path d=\"m12 2 3 6 7 1-5 5 1 7-6-3-6 3 1-7-5-5 7-1Z\"/></g>"
        },
        {
          "key": "leaf3",
          "type": "control",
          "label": "Sketch",
          "x": 0,
          "y": 0,
          "width": 89,
          "height": 86,
          "track": "bough1",
          "angle": -9,
          "shape": "path",
          "path": "M32 0H81q8 0 8 8V54q0 32-32 32H8q-8 0-8-8V32Q0 0 32 0Z",
          "caption": "Sketch",
          "captionY": 61.92,
          "fontSize": 19,
          "svg": "<g color=\"currentColor\" stroke=\"currentColor\" stroke-width=\"1.75\" fill=\"none\" transform=\"translate(29.5 14.24) scale(1.25)\"><path d=\"m3 21 1-6L17 2q1-1 3 1t2 3L9 19Zm11-16 5 5M4 15l5 4m-2-3L17 7\"/></g>"
        },
        {
          "key": "leaf4",
          "type": "control",
          "label": "Build",
          "x": 0,
          "y": 0,
          "width": 89,
          "height": 86,
          "track": "bough1",
          "angle": 4,
          "shape": "path",
          "path": "M32 0H81q8 0 8 8V54q0 32-32 32H8q-8 0-8-8V32Q0 0 32 0Z",
          "caption": "Build",
          "captionY": 61.92,
          "fontSize": 19,
          "svg": "<g color=\"currentColor\" stroke=\"currentColor\" stroke-width=\"1.75\" fill=\"none\" transform=\"translate(29.5 14.24) scale(1.25)\"><path d=\"M7 6h10q3 0 4 5l1 6q0 4-4 2l-3-3H9l-3 3q-4 2-4-2l1-6q1-5 4-5ZM6 11h4M8 9v4M16 12h.2m2-2h.2M12 6V3h3\"/></g>"
        },
        {
          "key": "leaf5",
          "type": "control",
          "label": "Mix",
          "x": 0,
          "y": 0,
          "width": 89,
          "height": 86,
          "track": "bough1",
          "angle": 10,
          "shape": "path",
          "path": "M32 0H81q8 0 8 8V54q0 32-32 32H8q-8 0-8-8V32Q0 0 32 0Z",
          "caption": "Mix",
          "captionY": 61.92,
          "fontSize": 19,
          "svg": "<g color=\"currentColor\" stroke=\"currentColor\" stroke-width=\"1.75\" fill=\"none\" transform=\"translate(29.5 14.24) scale(1.25)\"><path d=\"M9 17V6l11-3v12M9 10l11-3\"/><ellipse cx=\"6\" cy=\"17.5\" rx=\"3\" ry=\"2.5\"/><ellipse cx=\"17\" cy=\"15\" rx=\"3\" ry=\"2.5\"/></g>"
        },
        {
          "key": "leaf6",
          "type": "control",
          "label": "Post",
          "x": 0,
          "y": 0,
          "width": 89,
          "height": 86,
          "track": "bough2",
          "angle": -9,
          "shape": "path",
          "path": "M32 0H81q8 0 8 8V54q0 32-32 32H8q-8 0-8-8V32Q0 0 32 0Z",
          "caption": "Post",
          "captionY": 61.92,
          "fontSize": 19,
          "svg": "<g color=\"currentColor\" stroke=\"currentColor\" stroke-width=\"1.75\" fill=\"none\" transform=\"translate(29.5 14.24) scale(1.25)\"><rect x=\"2\" y=\"5\" width=\"20\" height=\"15\" rx=\"2\"/><path d=\"m3 6 9 8 9-8M3 19l6-7m12 7-6-7\"/></g>"
        },
        {
          "key": "leaf7",
          "type": "control",
          "label": "Show",
          "x": 0,
          "y": 0,
          "width": 89,
          "height": 86,
          "track": "bough2",
          "angle": 4,
          "shape": "path",
          "path": "M32 0H81q8 0 8 8V54q0 32-32 32H8q-8 0-8-8V32Q0 0 32 0Z",
          "caption": "Show",
          "captionY": 61.92,
          "fontSize": 19,
          "svg": "<g color=\"currentColor\" stroke=\"currentColor\" stroke-width=\"1.75\" fill=\"none\" transform=\"translate(29.5 14.24) scale(1.25)\"><path d=\"M6 7H3q-1 0-1 2v9q0 2 2 2h16q2 0 2-2V9q0-2-2-2h-3l-2-3H9L7 7Z\"/><circle cx=\"12\" cy=\"13\" r=\"4\"/><path d=\"M18 10h.3\"/></g>"
        },
        {
          "key": "leaf8",
          "type": "control",
          "label": "Meet",
          "x": 0,
          "y": 0,
          "width": 89,
          "height": 86,
          "track": "bough2",
          "angle": 10,
          "shape": "path",
          "path": "M32 0H81q8 0 8 8V54q0 32-32 32H8q-8 0-8-8V32Q0 0 32 0Z",
          "caption": "Meet",
          "captionY": 61.92,
          "fontSize": 19,
          "svg": "<g color=\"currentColor\" stroke=\"currentColor\" stroke-width=\"1.75\" fill=\"none\" transform=\"translate(29.5 14.24) scale(1.25)\"><path d=\"M5 10A7 7 0 0 1 19 10v5q0 5-7 5t-7-5Zm7-7V1M1 11h4m14 0h4M9 15q3 3 6 0\"/><circle cx=\"9\" cy=\"11\" r=\".7\"/><circle cx=\"15\" cy=\"11\" r=\".7\"/></g>"
        },
        {
          "key": "fork0",
          "type": "control",
          "label": "Explore",
          "x": 170,
          "y": 371,
          "width": 158,
          "height": 62,
          "radius": 18,
          "angle": -4
        },
        {
          "key": "fork1",
          "type": "control",
          "label": "Make",
          "x": 500,
          "y": 319,
          "width": 158,
          "height": 62,
          "radius": 18,
          "angle": 3
        },
        {
          "key": "fork2",
          "type": "control",
          "label": "Share",
          "x": 830,
          "y": 371,
          "width": 158,
          "height": 62,
          "radius": 18,
          "angle": -4
        },
        {
          "key": "root",
          "type": "control",
          "label": "Idea Tree",
          "x": 500,
          "y": 510,
          "width": 266,
          "height": 108,
          "shape": "ellipse",
          "fontSize": 38
        }
      ]
    },
    "tall": {
      "width": 520,
      "height": 775,
      "layers": [
        {
          "type": "art",
          "key": "sky",
          "label": "Star field",
          "x": 260,
          "y": 387.5,
          "width": 520,
          "height": 775,
          "svg": "<path transform=\"translate(56 96) scale(1.4)\" fill=\"white\" stroke=\"var(--blue)\" d=\"M0-18Q1-1 14 0Q1 1 0 18Q-1 1-14 0Q-1-1 0-18Z\"/><path transform=\"translate(474 682) scale(0.87)\" fill=\"white\" stroke=\"var(--blue)\" d=\"M0-18Q1-1 14 0Q1 1 0 18Q-1 1-14 0Q-1-1 0-18Z\"/><path transform=\"translate(68 322) scale(0.87)\" fill=\"white\" stroke=\"var(--blue)\" d=\"M0-18Q1-1 14 0Q1 1 0 18Q-1 1-14 0Q-1-1 0-18Z\"/><path transform=\"translate(54 491) scale(0.87)\" fill=\"white\" stroke=\"var(--blue)\" d=\"M0-18Q1-1 14 0Q1 1 0 18Q-1 1-14 0Q-1-1 0-18Z\"/>"
        },
        {
          "type": "connector",
          "key": "trunk0",
          "label": "trunk0",
          "from": "fork1",
          "to": "fork0",
          "kind": "elbow",
          "branch": true,
          "bend": 1
        },
        {
          "type": "connector",
          "key": "twig0",
          "label": "twig0",
          "from": "fork0",
          "to": "leaf0",
          "kind": "elbow",
          "branch": true,
          "bend": 1
        },
        {
          "type": "connector",
          "key": "twig1",
          "label": "twig1",
          "from": "fork0",
          "to": "leaf1",
          "kind": "elbow",
          "branch": true,
          "bend": 1
        },
        {
          "type": "connector",
          "key": "twig2",
          "label": "twig2",
          "from": "fork0",
          "to": "leaf2",
          "kind": "elbow",
          "branch": true,
          "bend": 1
        },
        {
          "type": "connector",
          "key": "trunk1",
          "label": "trunk1",
          "from": "fork2",
          "to": "fork1",
          "kind": "elbow",
          "branch": true,
          "bend": 1
        },
        {
          "type": "connector",
          "key": "twig3",
          "label": "twig3",
          "from": "fork1",
          "to": "leaf3",
          "kind": "elbow",
          "branch": true,
          "bend": 1
        },
        {
          "type": "connector",
          "key": "twig4",
          "label": "twig4",
          "from": "fork1",
          "to": "leaf4",
          "kind": "elbow",
          "branch": true,
          "bend": 1
        },
        {
          "type": "connector",
          "key": "twig5",
          "label": "twig5",
          "from": "fork1",
          "to": "leaf5",
          "kind": "elbow",
          "branch": true,
          "bend": 1
        },
        {
          "type": "connector",
          "key": "trunk2",
          "label": "trunk2",
          "from": "root",
          "to": "fork2",
          "kind": "elbow",
          "branch": true,
          "bend": 1
        },
        {
          "type": "connector",
          "key": "twig6",
          "label": "twig6",
          "from": "fork2",
          "to": "leaf6",
          "kind": "elbow",
          "branch": true,
          "bend": 1
        },
        {
          "type": "connector",
          "key": "twig7",
          "label": "twig7",
          "from": "fork2",
          "to": "leaf7",
          "kind": "elbow",
          "branch": true,
          "bend": 1
        },
        {
          "type": "connector",
          "key": "twig8",
          "label": "twig8",
          "from": "fork2",
          "to": "leaf8",
          "kind": "elbow",
          "branch": true,
          "bend": 1
        },
        {
          "key": "bough0",
          "type": "track",
          "kind": "arc",
          "label": "bough0",
          "x": 322,
          "y": 146,
          "width": 160,
          "height": 160,
          "span": 180,
          "start": 180,
          "stroke": 0,
          "bind": {
            "width": [
              200,
              240
            ],
            "height": [
              28,
              72
            ],
            "dy": [
              0,
              0
            ]
          }
        },
        {
          "key": "bough1",
          "type": "track",
          "kind": "arc",
          "label": "bough1",
          "x": 322,
          "y": 340,
          "width": 160,
          "height": 160,
          "span": 180,
          "start": 180,
          "stroke": 0,
          "bind": {
            "width": [
              200,
              240
            ],
            "height": [
              28,
              72
            ],
            "dy": [
              0,
              0
            ]
          }
        },
        {
          "key": "bough2",
          "type": "track",
          "kind": "arc",
          "label": "bough2",
          "x": 322,
          "y": 534,
          "width": 160,
          "height": 160,
          "span": 180,
          "start": 180,
          "stroke": 0,
          "bind": {
            "width": [
              200,
              240
            ],
            "height": [
              28,
              72
            ],
            "dy": [
              0,
              0
            ]
          }
        },
        {
          "key": "leaf0",
          "type": "control",
          "label": "Sky",
          "x": 0,
          "y": 0,
          "width": 82,
          "height": 80,
          "track": "bough0",
          "angle": -9,
          "shape": "path",
          "path": "M32 0H74q8 0 8 8V48q0 32-32 32H8q-8 0-8-8V32Q0 0 32 0Z",
          "caption": "Sky",
          "captionY": 57.6,
          "fontSize": 19,
          "svg": "<g color=\"currentColor\" stroke=\"currentColor\" stroke-width=\"1.75\" fill=\"none\" transform=\"translate(26 12.2) scale(1.25)\"><circle cx=\"12\" cy=\"12\" r=\"5\"/><path d=\"M12 1v3m0 16v3M1 12h3m16 0h3M4 4l2 2m12 12 2 2M4 20l2-2M18 6l2-2\"/></g>"
        },
        {
          "key": "leaf1",
          "type": "control",
          "label": "Earth",
          "x": 0,
          "y": 0,
          "width": 82,
          "height": 80,
          "track": "bough0",
          "angle": 4,
          "shape": "path",
          "path": "M32 0H74q8 0 8 8V48q0 32-32 32H8q-8 0-8-8V32Q0 0 32 0Z",
          "caption": "Earth",
          "captionY": 57.6,
          "fontSize": 19,
          "svg": "<g color=\"currentColor\" stroke=\"currentColor\" stroke-width=\"1.75\" fill=\"none\" transform=\"translate(26 12.2) scale(1.25)\"><path d=\"M12 21v-6Q3 16 3 6q9 0 9 9 0-11 9-12 0 9-9 10m-6 8h12\"/></g>"
        },
        {
          "key": "leaf2",
          "type": "control",
          "label": "Sea",
          "x": 0,
          "y": 0,
          "width": 82,
          "height": 80,
          "track": "bough0",
          "angle": 10,
          "shape": "path",
          "path": "M32 0H74q8 0 8 8V48q0 32-32 32H8q-8 0-8-8V32Q0 0 32 0Z",
          "caption": "Sea",
          "captionY": 57.6,
          "fontSize": 19,
          "svg": "<g color=\"currentColor\" stroke=\"currentColor\" stroke-width=\"1.75\" fill=\"none\" transform=\"translate(26 12.2) scale(1.25)\"><path d=\"m12 2 3 6 7 1-5 5 1 7-6-3-6 3 1-7-5-5 7-1Z\"/></g>"
        },
        {
          "key": "leaf3",
          "type": "control",
          "label": "Sketch",
          "x": 0,
          "y": 0,
          "width": 82,
          "height": 80,
          "track": "bough1",
          "angle": -9,
          "shape": "path",
          "path": "M32 0H74q8 0 8 8V48q0 32-32 32H8q-8 0-8-8V32Q0 0 32 0Z",
          "caption": "Sketch",
          "captionY": 57.6,
          "fontSize": 19,
          "svg": "<g color=\"currentColor\" stroke=\"currentColor\" stroke-width=\"1.75\" fill=\"none\" transform=\"translate(26 12.2) scale(1.25)\"><path d=\"m3 21 1-6L17 2q1-1 3 1t2 3L9 19Zm11-16 5 5M4 15l5 4m-2-3L17 7\"/></g>"
        },
        {
          "key": "leaf4",
          "type": "control",
          "label": "Build",
          "x": 0,
          "y": 0,
          "width": 82,
          "height": 80,
          "track": "bough1",
          "angle": 4,
          "shape": "path",
          "path": "M32 0H74q8 0 8 8V48q0 32-32 32H8q-8 0-8-8V32Q0 0 32 0Z",
          "caption": "Build",
          "captionY": 57.6,
          "fontSize": 19,
          "svg": "<g color=\"currentColor\" stroke=\"currentColor\" stroke-width=\"1.75\" fill=\"none\" transform=\"translate(26 12.2) scale(1.25)\"><path d=\"M7 6h10q3 0 4 5l1 6q0 4-4 2l-3-3H9l-3 3q-4 2-4-2l1-6q1-5 4-5ZM6 11h4M8 9v4M16 12h.2m2-2h.2M12 6V3h3\"/></g>"
        },
        {
          "key": "leaf5",
          "type": "control",
          "label": "Mix",
          "x": 0,
          "y": 0,
          "width": 82,
          "height": 80,
          "track": "bough1",
          "angle": 10,
          "shape": "path",
          "path": "M32 0H74q8 0 8 8V48q0 32-32 32H8q-8 0-8-8V32Q0 0 32 0Z",
          "caption": "Mix",
          "captionY": 57.6,
          "fontSize": 19,
          "svg": "<g color=\"currentColor\" stroke=\"currentColor\" stroke-width=\"1.75\" fill=\"none\" transform=\"translate(26 12.2) scale(1.25)\"><path d=\"M9 17V6l11-3v12M9 10l11-3\"/><ellipse cx=\"6\" cy=\"17.5\" rx=\"3\" ry=\"2.5\"/><ellipse cx=\"17\" cy=\"15\" rx=\"3\" ry=\"2.5\"/></g>"
        },
        {
          "key": "leaf6",
          "type": "control",
          "label": "Post",
          "x": 0,
          "y": 0,
          "width": 82,
          "height": 80,
          "track": "bough2",
          "angle": -9,
          "shape": "path",
          "path": "M32 0H74q8 0 8 8V48q0 32-32 32H8q-8 0-8-8V32Q0 0 32 0Z",
          "caption": "Post",
          "captionY": 57.6,
          "fontSize": 19,
          "svg": "<g color=\"currentColor\" stroke=\"currentColor\" stroke-width=\"1.75\" fill=\"none\" transform=\"translate(26 12.2) scale(1.25)\"><rect x=\"2\" y=\"5\" width=\"20\" height=\"15\" rx=\"2\"/><path d=\"m3 6 9 8 9-8M3 19l6-7m12 7-6-7\"/></g>"
        },
        {
          "key": "leaf7",
          "type": "control",
          "label": "Show",
          "x": 0,
          "y": 0,
          "width": 82,
          "height": 80,
          "track": "bough2",
          "angle": 4,
          "shape": "path",
          "path": "M32 0H74q8 0 8 8V48q0 32-32 32H8q-8 0-8-8V32Q0 0 32 0Z",
          "caption": "Show",
          "captionY": 57.6,
          "fontSize": 19,
          "svg": "<g color=\"currentColor\" stroke=\"currentColor\" stroke-width=\"1.75\" fill=\"none\" transform=\"translate(26 12.2) scale(1.25)\"><path d=\"M6 7H3q-1 0-1 2v9q0 2 2 2h16q2 0 2-2V9q0-2-2-2h-3l-2-3H9L7 7Z\"/><circle cx=\"12\" cy=\"13\" r=\"4\"/><path d=\"M18 10h.3\"/></g>"
        },
        {
          "key": "leaf8",
          "type": "control",
          "label": "Meet",
          "x": 0,
          "y": 0,
          "width": 82,
          "height": 80,
          "track": "bough2",
          "angle": 10,
          "shape": "path",
          "path": "M32 0H74q8 0 8 8V48q0 32-32 32H8q-8 0-8-8V32Q0 0 32 0Z",
          "caption": "Meet",
          "captionY": 57.6,
          "fontSize": 19,
          "svg": "<g color=\"currentColor\" stroke=\"currentColor\" stroke-width=\"1.75\" fill=\"none\" transform=\"translate(26 12.2) scale(1.25)\"><path d=\"M5 10A7 7 0 0 1 19 10v5q0 5-7 5t-7-5Zm7-7V1M1 11h4m14 0h4M9 15q3 3 6 0\"/><circle cx=\"9\" cy=\"11\" r=\".7\"/><circle cx=\"15\" cy=\"11\" r=\".7\"/></g>"
        },
        {
          "key": "fork0",
          "type": "control",
          "label": "Explore",
          "x": 88,
          "y": 240,
          "width": 144,
          "height": 62,
          "radius": 18,
          "angle": -4
        },
        {
          "key": "fork1",
          "type": "control",
          "label": "Make",
          "x": 88,
          "y": 434,
          "width": 144,
          "height": 62,
          "radius": 18,
          "angle": 3
        },
        {
          "key": "fork2",
          "type": "control",
          "label": "Share",
          "x": 88,
          "y": 628,
          "width": 144,
          "height": 62,
          "radius": 18,
          "angle": -4
        },
        {
          "key": "root",
          "type": "control",
          "label": "Idea Tree",
          "x": 317,
          "y": 705,
          "width": 266,
          "height": 108,
          "shape": "ellipse",
          "fontSize": 38
        }
      ]
    }
  }
}
